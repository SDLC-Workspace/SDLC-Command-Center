import type { Prisma } from '@prisma/client';
import { isClientRole, type ProjectRole } from '../identity-access/policy.js';
import type { WriteDb } from '../writes/tx.js';

export type NotificationType =
  | 'approval_requested'
  | 'approval_approved'
  | 'approval_acknowledged'
  | 'approval_rejected'
  | 'approval_invalidated'
  | 'mention'
  | 'reply'
  | 'phase_status_changed'
  | 'alert_created'
  | 'alert_escalated'
  | 'task_due_soon'
  | 'invitation_accepted';

export type PrefCategory = 'approvals' | 'mentions' | 'assigned_tasks' | 'alerts' | 'replies';

export const PREFERENCE_CATEGORIES: ReadonlyArray<{
  category: PrefCategory;
  label: string;
  description: string;
}> = [
  { category: 'approvals', label: 'Approvals', description: 'Approval requests and decisions.' },
  { category: 'mentions', label: 'Mentions', description: 'When someone mentions you.' },
  { category: 'assigned_tasks', label: 'Assigned tasks', description: 'Due-soon tasks and phase status changes.' },
  { category: 'alerts', label: 'Alerts', description: 'Alerts from projects you can access.' },
  { category: 'replies', label: 'Replies', description: 'New replies in conversations you started.' },
];

export const NOTIFICATION_TYPE_TO_CATEGORY: Record<NotificationType, PrefCategory> = {
  approval_requested: 'approvals',
  approval_approved: 'approvals',
  approval_acknowledged: 'approvals',
  approval_rejected: 'approvals',
  approval_invalidated: 'approvals',
  mention: 'mentions',
  reply: 'replies',
  phase_status_changed: 'assigned_tasks',
  task_due_soon: 'assigned_tasks',
  alert_created: 'alerts',
  alert_escalated: 'alerts',
  invitation_accepted: 'approvals',
};

export interface NotifyInput {
  projectId: string;
  type: NotificationType;
  visibility: 'internal' | 'shared';
  moduleId?: string | null;
  targetKey: string;
  demoDate: string;
  actorPersonId?: string | null;
  candidatePersonIds: string[];
  title: string;
  /** Optional safe client-facing title when visibility is shared. Never include internal details here. */
  clientTitle?: string;
  payload?: Record<string, unknown>;
  deepLink?: string | null;
}

export interface NotifyResult {
  createdCount: number;
  skippedDuplicates: number;
  recipientIds: string[];
}

/**
 * Single transactional notification producer (ARCHITECTURE.md §27.2, Step 7C Part 1).
 * Enforces:
 *  - Actor never receives their own notification
 *  - Client roles never receive internal notifications
 *  - Module-restricted members only receive notifications for allowed modules
 *  - Honors notification_preferences (channel='in_app', default true when row absent)
 *  - De-duplicates by (personId, type, payload.targetKey, payload.demoDate) inside caller's transaction
 */
export async function notify(tx: WriteDb, input: NotifyInput): Promise<NotifyResult> {
  const uniqueCandidates = [...new Set(input.candidatePersonIds.filter(Boolean))].filter(
    (pid) => pid !== (input.actorPersonId ?? null)
  );
  if (uniqueCandidates.length === 0) {
    return { createdCount: 0, skippedDuplicates: 0, recipientIds: [] };
  }

  const members = await tx.projectMember.findMany({
    where: {
      projectId: input.projectId,
      personId: { in: uniqueCandidates },
      status: 'active',
    },
    select: {
      personId: true,
      role: true,
      moduleRestricted: true,
      moduleAccess: { select: { moduleId: true } },
    },
  });

  const allowedByRole = new Map<string, boolean>(); // personId -> isClient
  for (const m of members) {
    const client = isClientRole(m.role as ProjectRole);
    if (input.visibility === 'internal' && client) continue;
    if (input.moduleId && m.moduleRestricted) {
      const hasModule = m.moduleAccess.some((ma) => ma.moduleId === input.moduleId);
      if (!hasModule) continue;
    }
    allowedByRole.set(m.personId, client);
  }

  const scopedIds = [...allowedByRole.keys()];
  if (scopedIds.length === 0) {
    return { createdCount: 0, skippedDuplicates: 0, recipientIds: [] };
  }

  const category = NOTIFICATION_TYPE_TO_CATEGORY[input.type];
  const disabledPrefs = await tx.notificationPreference.findMany({
    where: {
      projectId: input.projectId,
      personId: { in: scopedIds },
      type: category,
      channel: 'in_app',
      enabled: false,
    },
    select: { personId: true },
  });
  const disabledSet = new Set(disabledPrefs.map((p) => p.personId));
  const enabledIds = scopedIds.filter((pid) => !disabledSet.has(pid));
  if (enabledIds.length === 0) {
    return { createdCount: 0, skippedDuplicates: 0, recipientIds: [] };
  }

  // De-duplicate by (personId, type, payload.targetKey, payload.demoDate)
  const existing = await tx.notification.findMany({
    where: {
      projectId: input.projectId,
      personId: { in: enabledIds },
      type: input.type,
    },
    select: { personId: true, payload: true },
  });
  const alreadyNotified = new Set<string>();
  for (const row of existing) {
    const pl = row.payload && typeof row.payload === 'object' && !Array.isArray(row.payload)
      ? (row.payload as Record<string, unknown>)
      : null;
    if (pl && pl.targetKey === input.targetKey && pl.demoDate === input.demoDate) {
      alreadyNotified.add(row.personId);
    }
  }

  const finalIds = enabledIds.filter((pid) => !alreadyNotified.has(pid));
  const skippedDuplicates = enabledIds.length - finalIds.length;
  if (finalIds.length === 0) {
    return { createdCount: 0, skippedDuplicates, recipientIds: [] };
  }

  const basePayload: Record<string, unknown> = {
    ...(input.payload ?? {}),
    targetKey: input.targetKey,
    demoDate: input.demoDate,
    visibility: input.visibility,
  };

  await tx.notification.createMany({
    data: finalIds.map((personId) => {
      const isClient = allowedByRole.get(personId) === true;
      return {
        projectId: input.projectId,
        personId,
        type: input.type,
        title: isClient ? (input.clientTitle ?? input.title) : input.title,
        payload: basePayload as Prisma.InputJsonValue,
        deepLink: input.deepLink ?? null,
      };
    }),
  });

  return { createdCount: finalIds.length, skippedDuplicates, recipientIds: finalIds };
}

export async function getActiveProjectPmIds(tx: WriteDb, projectId: string): Promise<string[]> {
  const rows = await tx.projectMember.findMany({
    where: { projectId, status: 'active', role: 'project_manager' },
    select: { personId: true },
  });
  return rows.map((r) => r.personId);
}

export async function getActiveProjectTeamIds(tx: WriteDb, projectId: string): Promise<string[]> {
  const rows = await tx.projectMember.findMany({
    where: {
      projectId,
      status: 'active',
      role: { in: ['project_manager', 'developer', 'tester', 'designer'] },
    },
    select: { personId: true },
  });
  return rows.map((r) => r.personId);
}
