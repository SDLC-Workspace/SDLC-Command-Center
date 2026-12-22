import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, isClientRole, type PhaseName, type ProjectRole, type RoleName } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope, type AccessScope } from '../identity-access/scoped.js';
import { notify } from '../notifications-activity/notify.js';
import type { WorkStatus } from '../seed/normalize.js';
import { extractMentions, validateTaskTransition } from './rules.js';
import type { CreateCommentBody, CriterionToggleBody, TaskStatusBody, UpdateCommentBody } from './schemas.js';
import {
  getDemoDateInTx,
  isoDateToUtcMidnight,
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeActivityEvent,
  writeAuditLog,
  type RequestMeta,
  type WriteDb,
} from './tx.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function toIsoDateTime(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null;
}

export interface CommentTargetContext {
  projectId: string;
  projectCode: string;
  moduleId: string | null;
  moduleCode: string | null;
  targetType: 'phase_instance' | 'artifact' | 'alert';
  targetId: string;
  targetRef: string | null;
  phase: PhaseName | undefined;
  isClient: boolean;
  projectRole: ProjectRole | null;
  moduleRestricted: boolean;
  moduleAllowed: boolean;
  extraOwnPhases: PhaseName[];
  deepLink: string;
}

async function resolveTargetForComment(
  tx: WriteDb,
  scope: AccessScope,
  targetType: 'phase_instance' | 'artifact' | 'alert',
  targetIdOrCode: string
): Promise<CommentTargetContext> {
  if (targetType === 'phase_instance') {
    const ph = assertFoundOrNotFound(
      await tx.phaseInstance.findFirst({
        where: UUID_RE.test(targetIdOrCode) ? { id: targetIdOrCode } : { code: targetIdOrCode },
        include: {
          project: { select: { id: true, code: true } },
          module: { select: { id: true, code: true } },
        },
      }),
      'Phase not found.'
    );
    scope.assertProject(ph.projectId);
    const modAllowed = ph.moduleId ? scope.canViewModule(ph.projectId, ph.moduleId) : !scope.allowedModulesFor(ph.projectId);
    if (!modAllowed) throw new AppError(404, 'not_found', 'Phase not found.');
    const info = scope.memberships.get(ph.projectId);
    const deepLink = ph.module
      ? `/projects/${encodeURIComponent(ph.project.code)}/modules/${encodeURIComponent(ph.module.code ?? ph.module.id)}/phases/${encodeURIComponent(ph.phase)}?tab=discussion`
      : `/projects/${encodeURIComponent(ph.project.code)}/workspace`;
    return {
      projectId: ph.projectId,
      projectCode: ph.project.code,
      moduleId: ph.moduleId,
      moduleCode: ph.module?.code ?? null,
      targetType: 'phase_instance',
      targetId: ph.id,
      targetRef: ph.code,
      phase: ph.phase as PhaseName,
      isClient: scope.isClientFor(ph.projectId),
      projectRole: scope.roleFor(ph.projectId),
      moduleRestricted: info?.moduleRestricted ?? false,
      moduleAllowed: modAllowed,
      extraOwnPhases: scope.extraOwnPhasesFor(ph.projectId),
      deepLink,
    };
  }

  if (targetType === 'artifact') {
    const art = assertFoundOrNotFound(
      await tx.artifact.findFirst({
        where: UUID_RE.test(targetIdOrCode) ? { id: targetIdOrCode, archivedAt: null } : { code: targetIdOrCode, archivedAt: null },
        include: {
          project: { select: { id: true, code: true } },
          module: { select: { id: true, code: true } },
          phaseInstance: { select: { phase: true } },
        },
      }),
      'Artifact not found.'
    );
    scope.assertProject(art.projectId);
    const isClient = scope.isClientFor(art.projectId);
    if (isClient && art.visibility !== 'shared') {
      throw new AppError(404, 'not_found', 'Artifact not found.');
    }
    const modAllowed = art.moduleId ? scope.canViewModule(art.projectId, art.moduleId) : !scope.allowedModulesFor(art.projectId);
    if (!modAllowed) throw new AppError(404, 'not_found', 'Artifact not found.');
    const info = scope.memberships.get(art.projectId);
    const deepLink =
      art.module && art.phaseInstance
        ? `/projects/${encodeURIComponent(art.project.code)}/modules/${encodeURIComponent(art.module.code ?? art.module.id)}/phases/${encodeURIComponent(art.phaseInstance.phase)}`
        : `/projects/${encodeURIComponent(art.project.code)}/library`;
    return {
      projectId: art.projectId,
      projectCode: art.project.code,
      moduleId: art.moduleId,
      moduleCode: art.module?.code ?? null,
      targetType: 'artifact',
      targetId: art.id,
      targetRef: art.code ?? art.key,
      phase: art.phaseInstance?.phase as PhaseName | undefined,
      isClient,
      projectRole: scope.roleFor(art.projectId),
      moduleRestricted: info?.moduleRestricted ?? false,
      moduleAllowed: modAllowed,
      extraOwnPhases: scope.extraOwnPhasesFor(art.projectId),
      deepLink,
    };
  }

  const alert = assertFoundOrNotFound(
    await tx.alert.findFirst({
      where: UUID_RE.test(targetIdOrCode) ? { id: targetIdOrCode } : { code: targetIdOrCode },
      include: {
        project: { select: { id: true, code: true } },
        module: { select: { id: true, code: true } },
        phaseInstance: { select: { phase: true } },
      },
    }),
    'Alert not found.'
  );
  scope.assertProject(alert.projectId);
  const isClient = scope.isClientFor(alert.projectId);
  if (isClient && !alert.sharedWithClient) {
    throw new AppError(404, 'not_found', 'Alert not found.');
  }
  const modAllowed = alert.moduleId ? scope.canViewModule(alert.projectId, alert.moduleId) : !scope.allowedModulesFor(alert.projectId);
  if (!modAllowed) throw new AppError(404, 'not_found', 'Alert not found.');
  const info = scope.memberships.get(alert.projectId);
  return {
    projectId: alert.projectId,
    projectCode: alert.project.code,
    moduleId: alert.moduleId,
    moduleCode: alert.module?.code ?? null,
    targetType: 'alert',
    targetId: alert.id,
    targetRef: alert.code,
    phase: alert.phaseInstance?.phase as PhaseName | undefined,
    isClient,
    projectRole: scope.roleFor(alert.projectId),
    moduleRestricted: info?.moduleRestricted ?? false,
    moduleAllowed: modAllowed,
    extraOwnPhases: scope.extraOwnPhasesFor(alert.projectId),
    deepLink: `/projects/${encodeURIComponent(alert.project.code)}/alerts`,
  };
}

async function listAllowedMentionableMembers(
  tx: WriteDb,
  target: CommentTargetContext,
  visibility: 'internal' | 'shared'
) {
  const members = await tx.projectMember.findMany({
    where: { projectId: target.projectId, status: 'active' },
    include: {
      person: {
        select: {
          id: true,
          code: true,
          displayName: true,
          email: true,
          defaultRoleLabel: true,
          deletedAt: true,
        },
      },
      moduleAccess: { select: { moduleId: true } },
    },
    orderBy: { person: { displayName: 'asc' } },
  });

  return members.filter((m) => {
    if (m.person.deletedAt !== null) return false;
    const role = m.role as ProjectRole;
    if (visibility === 'internal' && isClientRole(role)) return false;
    if (m.moduleRestricted) {
      if (!target.moduleId) return false;
      if (!m.moduleAccess.some((a) => a.moduleId === target.moduleId)) return false;
    }
    return true;
  });
}

async function findAdminCommentCreators(tx: WriteDb, commentIds: string[]): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  if (commentIds.length === 0) return map;
  const audits = await tx.auditLog.findMany({
    where: { action: 'comment.create', entityType: 'comment', entityId: { in: commentIds } },
    select: { entityId: true, actorUserId: true },
  });
  for (const a of audits) {
    if (a.entityId && a.actorUserId) map.set(a.entityId, a.actorUserId);
  }
  return map;
}

function shapeCommentDto(
  c: {
    id: string;
    code: string | null;
    parentCommentId: string | null;
    body: string;
    visibility: string;
    postedDate: Date | null;
    authorId: string | null;
    resolvedAt: Date | null;
    editedAt: Date | null;
    deletedAt: Date | null;
    version: number;
    author: { id: string; code: string | null; displayName: string; defaultRoleLabel: string | null } | null;
  },
  ctx: {
    identity: EffectiveIdentity;
    scope: AccessScope;
    projectId: string;
    parentAuthorId: string | null;
    adminCreatorUserId: string | null;
  }
) {
  const isDeleted = c.deletedAt !== null;
  const isClient = ctx.scope.isClientFor(ctx.projectId);
  const role = ctx.scope.roleFor(ctx.projectId);
  const isPmOrAdmin = ctx.scope.isAdminNoPersona || role === 'project_manager';
  const isAuthor =
    c.authorId !== null
      ? ctx.identity.persona?.id === c.authorId
      : ctx.scope.isAdminNoPersona && ctx.adminCreatorUserId === ctx.identity.userId;
  const isThreadAuthor =
    c.parentCommentId !== null
      ? ctx.identity.persona?.id != null && ctx.parentAuthorId === ctx.identity.persona.id
      : isAuthor;
  return {
    id: c.id,
    code: c.code,
    parentCommentId: c.parentCommentId,
    body: isDeleted ? '' : c.body,
    visibility: c.visibility as 'internal' | 'shared',
    postedDate: toIsoDate(c.postedDate),
    authorName: c.author?.displayName ?? (c.authorId === null ? 'Platform Admin' : null),
    authorCode: c.author?.code ?? null,
    authorRole: c.author?.defaultRoleLabel ?? (c.authorId === null ? 'Platform Admin' : null),
    authorIsAdmin: c.authorId === null,
    resolvedAt: toIsoDateTime(c.resolvedAt),
    editedAt: toIsoDateTime(c.editedAt),
    deletedAt: toIsoDateTime(c.deletedAt),
    isDeleted,
    version: c.version,
    canEdit: !isDeleted && isAuthor,
    canDelete: !isDeleted && (isAuthor || isPmOrAdmin),
    canResolve: !isDeleted && (isThreadAuthor || isAuthor || !isClient),
  };
}

function shapeTaskDto(t: {
  id: string;
  code: string | null;
  title: string;
  status: string;
  priority: string | null;
  visibility: string;
  startDate: Date | null;
  dueDate: Date | null;
  completedAt: Date | null;
  reviewOn: Date | null;
  blockedOn: Date | null;
  note: string | null;
  blocker: string | null;
  holdReason: string | null;
  estHours: unknown;
  actHours: unknown;
  version: number;
  assignee: { displayName: string } | null;
  reviewer: { displayName: string } | null;
  dependencies: Array<{
    dependsOnTask: { id: string; code: string | null; title: string; status: string; visibility: string };
  }>;
}, isClient: boolean) {
  return {
    id: t.id,
    code: t.code,
    title: t.title,
    status: t.status as WorkStatus,
    priority: t.priority,
    visibility: t.visibility as 'internal' | 'shared',
    assigneeName: t.assignee?.displayName ?? null,
    reviewerName: t.reviewer?.displayName ?? null,
    startDate: toIsoDate(t.startDate),
    dueDate: toIsoDate(t.dueDate),
    completedAt: toIsoDate(t.completedAt),
    reviewOn: toIsoDate(t.reviewOn),
    blockedOn: toIsoDate(t.blockedOn),
    note: t.note,
    blocker: t.blocker,
    holdReason: t.holdReason,
    estHours: t.estHours !== null && t.estHours !== undefined ? Number(t.estHours) : null,
    actHours: t.actHours !== null && t.actHours !== undefined ? Number(t.actHours) : null,
    version: t.version,
    dependencies: t.dependencies
      .filter((d) => !isClient || d.dependsOnTask.visibility === 'shared')
      .map((d) => ({
        id: d.dependsOnTask.id,
        code: d.dependsOnTask.code,
        title: d.dependsOnTask.title,
        status: d.dependsOnTask.status as WorkStatus,
      })),
  };
}

export class WritesService {
  constructor(private readonly prisma: PrismaClient) {}

  /**
   * PATCH /api/v1/tasks/:id/status
   */
  async updateTaskStatus(
    identity: EffectiveIdentity,
    taskIdOrCode: string,
    body: TaskStatusBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const task = assertFoundOrNotFound(
        await tx.task.findFirst({
          where: UUID_RE.test(taskIdOrCode) ? { id: taskIdOrCode, archivedAt: null } : { code: taskIdOrCode, archivedAt: null },
          include: {
            phaseInstance: { select: { id: true, phase: true } },
            assignee: { select: { displayName: true } },
            reviewer: { select: { displayName: true } },
            dependencies: {
              include: {
                dependsOnTask: { select: { id: true, code: true, title: true, status: true, visibility: true } },
              },
            },
          },
        }),
        'Task not found.'
      );

      scope.assertProject(task.projectId);
      const isClient = scope.isClientFor(task.projectId);
      if (isClient && task.visibility !== 'shared') {
        throw new AppError(404, 'not_found', 'Task not found.');
      }
      const modAllowed = task.moduleId ? scope.canViewModule(task.projectId, task.moduleId) : !scope.allowedModulesFor(task.projectId);
      if (!modAllowed) {
        throw new AppError(404, 'not_found', 'Task not found.');
      }

      const info = scope.memberships.get(task.projectId);
      const allowed = can(identity, 'task.update', {
        projectRole: scope.roleFor(task.projectId),
        phase: task.phaseInstance.phase as PhaseName,
        moduleRestricted: info?.moduleRestricted ?? false,
        moduleAllowed: modAllowed,
        extraOwnPhases: scope.extraOwnPhasesFor(task.projectId),
      });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to update this task.');
      }

      const incompleteDeps = task.dependencies
        .map((d) => d.dependsOnTask)
        .filter((dep) => dep.status !== 'completed');

      const check = validateTaskTransition({
        fromStatus: task.status as WorkStatus,
        toStatus: body.status,
        note: body.note,
        blocker: body.blocker,
        holdReason: body.holdReason,
        reason: body.reason,
        confirmOverlap: body.confirmOverlap,
        incompleteDependencies: incompleteDeps,
      });
      if (!check.ok) {
        throw workflowRuleViolation(check.rule, check.message, check.details);
      }

      if (task.version !== body.version) {
        throw versionConflict(task.version, shapeTaskDto(task, isClient));
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      const updateData: Prisma.TaskUpdateManyMutationInput = {
        status: body.status,
      };
      if (body.status === 'completed') {
        updateData.completedAt = demoUtc;
        updateData.note = body.note?.trim() ?? null;
      } else if (body.status === 'blocked') {
        updateData.blockedOn = demoUtc;
        updateData.blocker = body.blocker?.trim() ?? null;
      } else if (body.status === 'on_hold') {
        updateData.holdReason = body.holdReason?.trim() ?? null;
      } else if (body.status === 'under_review') {
        updateData.reviewOn = demoUtc;
      } else if (check.isReopen) {
        updateData.completedAt = null;
        if (body.note?.trim()) updateData.note = body.note.trim();
      }

      const updatedCount = await tx.task.updateMany({
        where: { id: task.id, version: body.version },
        data: updateData,
      });
      if (updatedCount.count === 0) {
        const latest = await tx.task.findUnique({
          where: { id: task.id },
          include: {
            assignee: { select: { displayName: true } },
            reviewer: { select: { displayName: true } },
            dependencies: {
              include: {
                dependsOnTask: { select: { id: true, code: true, title: true, status: true, visibility: true } },
              },
            },
          },
        });
        throw versionConflict(latest?.version ?? task.version, latest ? shapeTaskDto(latest, isClient) : undefined);
      }

      const after = await tx.task.findUniqueOrThrow({
        where: { id: task.id },
        include: {
          assignee: { select: { displayName: true } },
          reviewer: { select: { displayName: true } },
          dependencies: {
            include: {
              dependsOnTask: { select: { id: true, code: true, title: true, status: true, visibility: true } },
            },
          },
        },
      });

      const eventNoteParts: string[] = [];
      eventNoteParts.push(`${task.status} -> ${body.status}`);
      if (check.isReopen && body.reason?.trim()) eventNoteParts.push(`Reopen reason: ${body.reason.trim()}`);
      if (body.status === 'completed' && body.note?.trim()) eventNoteParts.push(body.note.trim());
      if (body.status === 'blocked' && body.blocker?.trim()) eventNoteParts.push(`Blocker: ${body.blocker.trim()}`);
      if (body.status === 'on_hold' && body.holdReason?.trim()) eventNoteParts.push(`Hold: ${body.holdReason.trim()}`);
      if (check.overlapConfirmed) {
        const depCodes = incompleteDeps.map((d) => d.code ?? d.title).join(', ');
        eventNoteParts.push(`Overlap confirmed (incomplete dependencies: ${depCodes})`);
      }

      await tx.taskEvent.create({
        data: {
          projectId: task.projectId,
          taskId: task.id,
          eventDate: demoUtc,
          eventType: check.isReopen ? 'reopen' : 'status_change',
          note: eventNoteParts.join(' · '),
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: task.projectId,
        moduleId: task.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: check.isReopen ? 'reopened' : 'updated_status',
        targetType: 'task',
        targetRef: task.code,
        targetId: task.id,
        summary: `Task ${task.code ?? task.title}: ${task.status} → ${body.status}${check.overlapConfirmed ? ' (overlap confirmed)' : ''}`,
        visibility: task.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: task.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: check.isReopen ? 'task.reopen' : 'task.status_change',
        entityType: 'task',
        entityId: task.id,
        before: {
          status: task.status,
          completedAt: toIsoDate(task.completedAt),
          reviewOn: toIsoDate(task.reviewOn),
          blockedOn: toIsoDate(task.blockedOn),
          note: task.note,
          blocker: task.blocker,
          holdReason: task.holdReason,
          version: task.version,
        },
        after: {
          status: after.status,
          completedAt: toIsoDate(after.completedAt),
          reviewOn: toIsoDate(after.reviewOn),
          blockedOn: toIsoDate(after.blockedOn),
          note: after.note,
          blocker: after.blocker,
          holdReason: after.holdReason,
          overlapConfirmed: check.overlapConfirmed,
          version: after.version,
        },
        reason: body.reason?.trim() || meta.reason || null,
        meta,
      });

      return shapeTaskDto(after, isClient);
    });
  }

  /**
   * POST /api/v1/criteria/:id/toggle
   */
  async toggleCriterion(
    identity: EffectiveIdentity,
    criterionIdOrCode: string,
    body: CriterionToggleBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const criterion = assertFoundOrNotFound(
        await tx.exitCriterion.findFirst({
          where: UUID_RE.test(criterionIdOrCode) ? { id: criterionIdOrCode } : { code: criterionIdOrCode },
          include: {
            phaseInstance: { select: { id: true, code: true, moduleId: true, phase: true, status: true } },
            metByPerson: { select: { displayName: true } },
          },
        }),
        'Exit criterion not found.'
      );

      scope.assertProject(criterion.projectId);
      const modAllowed = criterion.phaseInstance.moduleId
        ? scope.canViewModule(criterion.projectId, criterion.phaseInstance.moduleId)
        : !scope.allowedModulesFor(criterion.projectId);
      if (!modAllowed) {
        throw new AppError(404, 'not_found', 'Exit criterion not found.');
      }

      const info = scope.memberships.get(criterion.projectId);
      const allowed = can(identity, 'criterion.toggle', {
        projectRole: scope.roleFor(criterion.projectId),
        phase: criterion.phaseInstance.phase as PhaseName,
        moduleRestricted: info?.moduleRestricted ?? false,
        moduleAllowed: modAllowed,
        extraOwnPhases: scope.extraOwnPhasesFor(criterion.projectId),
      });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to update this exit criterion.');
      }

      if (criterion.kind !== 'manual') {
        throw workflowRuleViolation(
          'criterion_not_manual',
          `Only manual exit criteria can be toggled (this criterion is "${criterion.kind}").`
        );
      }

      if (!body.isMet && criterion.phaseInstance.status === 'completed') {
        throw workflowRuleViolation(
          'phase_completed',
          'Cannot untick an exit criterion on a Completed phase until the phase is reopened.'
        );
      }

      if (criterion.version !== body.version) {
        throw versionConflict(criterion.version, {
          id: criterion.id,
          code: criterion.code,
          position: criterion.position,
          text: criterion.text,
          kind: criterion.kind,
          required: criterion.required,
          isMet: criterion.isMet,
          metSource: criterion.metSource,
          metByName: criterion.metByPerson?.displayName ?? null,
          metAt: toIsoDateTime(criterion.metAt),
          evidenceNote: criterion.evidenceNote,
          version: criterion.version,
        });
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      const updatedCount = await tx.exitCriterion.updateMany({
        where: { id: criterion.id, version: body.version },
        data: body.isMet
          ? {
              isMet: true,
              metBy: identity.persona?.id ?? null,
              metAt: demoUtc,
              metSource: 'manual',
              evidenceNote: body.note?.trim() ?? criterion.evidenceNote,
            }
          : {
              isMet: false,
              metBy: null,
              metAt: null,
              metSource: null,
              evidenceNote: body.note?.trim() ?? null,
            },
      });
      if (updatedCount.count === 0) {
        const latest = await tx.exitCriterion.findUnique({ where: { id: criterion.id } });
        throw versionConflict(latest?.version ?? criterion.version);
      }

      const after = await tx.exitCriterion.findUniqueOrThrow({
        where: { id: criterion.id },
        include: { metByPerson: { select: { displayName: true } } },
      });

      await tx.phaseEvent.create({
        data: {
          projectId: criterion.projectId,
          phaseInstanceId: criterion.phaseInstanceId,
          eventDate: demoUtc,
          status: criterion.phaseInstance.status,
          eventType: 'criterion_toggled',
          note: `${criterion.code ?? `C${criterion.position}`} ${body.isMet ? 'marked met' : 'marked unmet'}${body.note?.trim() ? `: ${body.note.trim()}` : ''}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: criterion.projectId,
        moduleId: criterion.phaseInstance.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: body.isMet ? 'criterion_met' : 'criterion_unmet',
        targetType: 'exit_criterion',
        targetRef: criterion.code ?? criterion.phaseInstance.code,
        targetId: criterion.id,
        summary: `Exit criterion ${body.isMet ? 'met' : 'unmarked'}: ${criterion.text}`,
        visibility: 'shared',
      });

      await writeAuditLog(tx, {
        projectId: criterion.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'criterion.toggle',
        entityType: 'exit_criterion',
        entityId: criterion.id,
        before: {
          isMet: criterion.isMet,
          metSource: criterion.metSource,
          metAt: toIsoDateTime(criterion.metAt),
          evidenceNote: criterion.evidenceNote,
          version: criterion.version,
        },
        after: {
          isMet: after.isMet,
          metSource: after.metSource,
          metAt: toIsoDateTime(after.metAt),
          evidenceNote: after.evidenceNote,
          version: after.version,
        },
        reason: body.note?.trim() || meta.reason || null,
        meta,
      });

      return {
        id: after.id,
        code: after.code,
        position: after.position,
        text: after.text,
        kind: after.kind as 'manual' | 'approval' | 'derived',
        required: after.required,
        isMet: after.isMet,
        metSource: after.metSource as 'manual' | 'approval' | 'derived' | null,
        metByName: after.metByPerson?.displayName ?? null,
        metAt: toIsoDateTime(after.metAt),
        evidenceNote: after.evidenceNote,
        version: after.version,
      };
    });
  }

  /**
   * GET /api/v1/artifacts/:id/comments and GET /api/v1/alerts/:id/comments
   */
  async getCommentsForTarget(
    identity: EffectiveIdentity,
    targetType: 'artifact' | 'alert',
    targetIdOrCode: string
  ) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const target = await resolveTargetForComment(this.prisma, scope, targetType, targetIdOrCode);
    const visFilter = scope.visibilityFilter(target.projectId);
    const rows = await this.prisma.comment.findMany({
      where: {
        projectId: target.projectId,
        targetType,
        targetId: target.targetId,
        ...visFilter,
      },
      orderBy: [{ postedDate: 'asc' }, { createdAt: 'asc' }],
      include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
    });

    const adminIds = rows.filter((c) => c.authorId === null && c.deletedAt === null).map((c) => c.id);
    const adminCreators = scope.isAdminNoPersona ? await findAdminCommentCreators(this.prisma, adminIds) : new Map<string, string>();
    const parentAuthors = new Map<string, string | null>();
    for (const c of rows) parentAuthors.set(c.id, c.authorId);

    return {
      items: rows.map((c) =>
        shapeCommentDto(c, {
          identity,
          scope,
          projectId: target.projectId,
          parentAuthorId: c.parentCommentId ? (parentAuthors.get(c.parentCommentId) ?? null) : null,
          adminCreatorUserId: adminCreators.get(c.id) ?? null,
        })
      ),
      reason: rows.length === 0 ? (target.isClient ? 'no_shared_items' : 'no_data') : null,
    };
  }

  /**
   * POST /api/v1/{phases|artifacts|alerts}/:id/comments
   */
  async createComment(
    identity: EffectiveIdentity,
    targetType: 'phase_instance' | 'artifact' | 'alert',
    targetIdOrCode: string,
    body: CreateCommentBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const target = await resolveTargetForComment(tx, scope, targetType, targetIdOrCode);

      let parent: { id: string; visibility: string; authorId: string | null; projectId: string; targetId: string } | null = null;
      if (body.parentId) {
        parent = await tx.comment.findFirst({
          where: { id: body.parentId, projectId: target.projectId },
          select: { id: true, visibility: true, authorId: true, projectId: true, targetId: true },
        });
        if (!parent || (target.isClient && parent.visibility !== 'shared')) {
          throw new AppError(404, 'not_found', 'Parent comment not found.');
        }
        // Ensure parent belongs to this target (or same module for phase threads)
        if (targetType === 'phase_instance') {
          const validIds = target.moduleId ? [target.targetId, target.moduleId] : [target.targetId];
          if (!validIds.includes(parent.targetId)) {
            throw new AppError(404, 'not_found', 'Parent comment not found.');
          }
        } else if (parent.targetId !== target.targetId) {
          throw new AppError(404, 'not_found', 'Parent comment not found.');
        }
      }

      // Check visibility permissions and reply inheritance rule
      const requestedVis: 'internal' | 'shared' | undefined = body.visibility;
      if (target.isClient && requestedVis === 'internal') {
        throw new AppError(403, 'forbidden', 'Client roles can only post client-visible comments.');
      }

      let effectiveVis: 'internal' | 'shared';
      if (parent) {
        if (parent.visibility === 'internal' && requestedVis === 'shared') {
          throw workflowRuleViolation(
            'visibility_mismatch',
            'A client-visible reply cannot be posted under an internal comment.'
          );
        }
        effectiveVis = parent.visibility as 'internal' | 'shared';
      } else {
        effectiveVis = target.isClient ? 'shared' : (requestedVis ?? 'internal');
      }

      const allowed = can(identity, 'comment.create', {
        projectRole: target.projectRole,
        phase: target.phase,
        visibility: effectiveVis,
        moduleRestricted: target.moduleRestricted,
        moduleAllowed: target.moduleAllowed,
        extraOwnPhases: target.extraOwnPhases,
      });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to post this comment.');
      }

      // Validate mentions against thread visibility
      const mentions = extractMentions(body.body);
      const mentionedPeople: Array<{ id: string; code: string | null; displayName: string }> = [];
      if (mentions.length > 0) {
        const mentionables = await listAllowedMentionableMembers(tx, target, effectiveVis);
        const byCode = new Map<string, { id: string; code: string | null; displayName: string }>();
        for (const m of mentionables) {
          if (m.person.code) {
            byCode.set(m.person.code, {
              id: m.person.id,
              code: m.person.code,
              displayName: m.person.displayName,
            });
          }
        }
        const invalid: string[] = [];
        for (const tok of mentions) {
          const found = byCode.get(tok.personCode);
          if (!found) invalid.push(tok.personCode);
          else mentionedPeople.push(found);
        }
        if (invalid.length > 0) {
          throw workflowRuleViolation(
            'invalid_mention',
            `Mentioned user(s) cannot view this thread: ${invalid.join(', ')}.`,
            { invalidPersonCodes: invalid }
          );
        }
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      const created = await tx.comment.create({
        data: {
          projectId: target.projectId,
          targetType: target.targetType,
          targetId: target.targetId,
          parentCommentId: parent?.id ?? null,
          authorId: identity.persona?.id ?? null,
          body: body.body,
          visibility: effectiveVis,
          postedDate: demoUtc,
        },
        include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
      });

      const actorName = identity.persona?.displayName ?? 'Platform Admin';
      const mentionedIds: string[] = [];
      if (mentionedPeople.length > 0) {
        await tx.commentMention.createMany({
          data: mentionedPeople.map((p) => ({ commentId: created.id, personId: p.id })),
          skipDuplicates: true,
        });
        for (const p of mentionedPeople) mentionedIds.push(p.id);
        await notify(tx, {
          projectId: target.projectId,
          type: 'mention',
          visibility: effectiveVis,
          moduleId: target.moduleId,
          targetKey: `comment:${created.id}`,
          demoDate,
          actorPersonId: identity.persona?.id ?? null,
          candidatePersonIds: mentionedIds,
          title: `${actorName} mentioned you${target.targetRef ? ` on ${target.targetRef}` : ''}`,
          payload: {
            commentId: created.id,
            targetType: target.targetType,
            targetId: target.targetId,
            targetRef: target.targetRef,
          },
          deepLink: target.deepLink,
        });
      }

      if (parent?.authorId) {
        await notify(tx, {
          projectId: target.projectId,
          type: 'reply',
          visibility: effectiveVis,
          moduleId: target.moduleId,
          targetKey: `comment_reply:${created.id}`,
          demoDate,
          actorPersonId: identity.persona?.id ?? null,
          candidatePersonIds: [parent.authorId],
          title: `${actorName} replied to your comment${target.targetRef ? ` on ${target.targetRef}` : ''}`,
          payload: {
            commentId: created.id,
            parentCommentId: parent.id,
            targetType: target.targetType,
            targetId: target.targetId,
            targetRef: target.targetRef,
          },
          deepLink: target.deepLink,
        });
      }

      await writeActivityEvent(tx, {
        projectId: target.projectId,
        moduleId: target.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: parent ? 'replied' : 'commented',
        targetType: 'comment',
        targetRef: target.targetRef,
        targetId: created.id,
        summary: `${identity.persona?.displayName ?? 'Platform Admin'} ${parent ? 'replied' : 'commented'} on ${target.targetRef ?? target.targetType}`,
        visibility: effectiveVis,
      });

      await writeAuditLog(tx, {
        projectId: target.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'comment.create',
        entityType: 'comment',
        entityId: created.id,
        before: null,
        after: {
          targetType: target.targetType,
          targetId: target.targetId,
          parentCommentId: parent?.id ?? null,
          visibility: effectiveVis,
          mentionCodes: mentionedPeople.map((p) => p.code),
          version: created.version,
        },
        reason: meta.reason ?? null,
        meta,
      });

      return shapeCommentDto(created, {
        identity,
        scope,
        projectId: target.projectId,
        parentAuthorId: parent?.authorId ?? null,
        adminCreatorUserId: created.authorId === null ? identity.userId : null,
      });
    });
  }

  /**
   * PATCH /api/v1/comments/:id (author only)
   */
  async updateComment(
    identity: EffectiveIdentity,
    commentId: string,
    body: UpdateCommentBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(commentId)) throw new AppError(404, 'not_found', 'Comment not found.');
      const scope = await resolveAccessScope(tx, identity);
      const comment = assertFoundOrNotFound(
        await tx.comment.findUnique({
          where: { id: commentId },
          include: {
            author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } },
            parent: { select: { authorId: true } },
            mentions: { select: { personId: true } },
          },
        }),
        'Comment not found.'
      );
      scope.assertProject(comment.projectId);
      const isClient = scope.isClientFor(comment.projectId);
      if (isClient && comment.visibility !== 'shared') {
        throw new AppError(404, 'not_found', 'Comment not found.');
      }

      let adminCreatorUserId: string | null = null;
      if (comment.authorId === null) {
        const creators = await findAdminCommentCreators(tx, [comment.id]);
        adminCreatorUserId = creators.get(comment.id) ?? null;
      }
      const isAuthor =
        comment.authorId !== null
          ? identity.persona?.id === comment.authorId
          : scope.isAdminNoPersona && adminCreatorUserId === identity.userId;
      if (!isAuthor) {
        throw new AppError(403, 'forbidden', 'Only the comment author can edit this comment.');
      }
      if (comment.deletedAt !== null) {
        throw workflowRuleViolation('comment_deleted', 'Deleted comments cannot be edited.');
      }
      if (comment.version !== body.version) {
        throw versionConflict(
          comment.version,
          shapeCommentDto(comment, {
            identity,
            scope,
            projectId: comment.projectId,
            parentAuthorId: comment.parent?.authorId ?? null,
            adminCreatorUserId,
          })
        );
      }

      // Re-validate mentions if target is supported
      const mentions = extractMentions(body.body);
      const mentionedPeople: Array<{ id: string; code: string | null; displayName: string }> = [];
      let resolvedTarget: CommentTargetContext | null = null;
      if (mentions.length > 0 && ['phase_instance', 'artifact', 'alert'].includes(comment.targetType)) {
        resolvedTarget = await resolveTargetForComment(
          tx,
          scope,
          comment.targetType as 'phase_instance' | 'artifact' | 'alert',
          comment.targetId
        );
        const mentionables = await listAllowedMentionableMembers(tx, resolvedTarget, comment.visibility as 'internal' | 'shared');
        const byCode = new Map(
          mentionables
            .filter((m) => m.person.code)
            .map((m) => [m.person.code!, { id: m.person.id, code: m.person.code, displayName: m.person.displayName }])
        );
        const invalid: string[] = [];
        for (const tok of mentions) {
          const found = byCode.get(tok.personCode);
          if (!found) invalid.push(tok.personCode);
          else mentionedPeople.push(found);
        }
        if (invalid.length > 0) {
          throw workflowRuleViolation('invalid_mention', `Mentioned user(s) cannot view this thread: ${invalid.join(', ')}.`, {
            invalidPersonCodes: invalid,
          });
        }
      }

      const updatedCount = await tx.comment.updateMany({
        where: { id: comment.id, version: body.version },
        data: { body: body.body, editedAt: new Date() },
      });
      if (updatedCount.count === 0) {
        const latest = await tx.comment.findUnique({ where: { id: comment.id } });
        throw versionConflict(latest?.version ?? comment.version);
      }

      const existingMentionIds = new Set(comment.mentions.map((m) => m.personId));
      await tx.commentMention.deleteMany({ where: { commentId: comment.id } });
      if (mentionedPeople.length > 0) {
        await tx.commentMention.createMany({
          data: mentionedPeople.map((p) => ({ commentId: comment.id, personId: p.id })),
          skipDuplicates: true,
        });
        const newMentions = mentionedPeople.filter((p) => !existingMentionIds.has(p.id));
        if (newMentions.length > 0) {
          const demoDate = await getDemoDateInTx(tx);
          const actorName = identity.persona?.displayName ?? 'Platform Admin';
          await notify(tx, {
            projectId: comment.projectId,
            type: 'mention',
            visibility: comment.visibility as 'internal' | 'shared',
            moduleId: resolvedTarget?.moduleId ?? null,
            targetKey: `comment:${comment.id}`,
            demoDate,
            actorPersonId: identity.persona?.id ?? null,
            candidatePersonIds: newMentions.map((p) => p.id),
            title: `${actorName} mentioned you${resolvedTarget?.targetRef ? ` on ${resolvedTarget.targetRef}` : ''}`,
            payload: {
              commentId: comment.id,
              targetType: comment.targetType,
              targetId: comment.targetId,
            },
            deepLink: resolvedTarget?.deepLink ?? null,
          });
        }
      }

      const after = await tx.comment.findUniqueOrThrow({
        where: { id: comment.id },
        include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
      });

      await writeAuditLog(tx, {
        projectId: comment.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'comment.update',
        entityType: 'comment',
        entityId: comment.id,
        before: { body: comment.body, version: comment.version },
        after: { body: after.body, version: after.version },
        reason: meta.reason ?? null,
        meta,
      });

      return shapeCommentDto(after, {
        identity,
        scope,
        projectId: comment.projectId,
        parentAuthorId: comment.parent?.authorId ?? null,
        adminCreatorUserId,
      });
    });
  }

  /**
   * DELETE /api/v1/comments/:id (author or PM/Admin; soft delete)
   */
  async deleteComment(
    identity: EffectiveIdentity,
    commentId: string,
    version: number | undefined,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(commentId)) throw new AppError(404, 'not_found', 'Comment not found.');
      const scope = await resolveAccessScope(tx, identity);
      const comment = assertFoundOrNotFound(
        await tx.comment.findUnique({
          where: { id: commentId },
          include: {
            author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } },
            parent: { select: { authorId: true } },
          },
        }),
        'Comment not found.'
      );
      scope.assertProject(comment.projectId);
      const isClient = scope.isClientFor(comment.projectId);
      if (isClient && comment.visibility !== 'shared') {
        throw new AppError(404, 'not_found', 'Comment not found.');
      }

      let adminCreatorUserId: string | null = null;
      if (comment.authorId === null) {
        const creators = await findAdminCommentCreators(tx, [comment.id]);
        adminCreatorUserId = creators.get(comment.id) ?? null;
      }
      const isAuthor =
        comment.authorId !== null
          ? identity.persona?.id === comment.authorId
          : scope.isAdminNoPersona && adminCreatorUserId === identity.userId;
      const role = scope.roleFor(comment.projectId);
      const isPmOrAdmin = scope.isAdminNoPersona || role === 'project_manager';
      if (!isAuthor && !isPmOrAdmin) {
        throw new AppError(403, 'forbidden', 'Only the comment author or a project manager can delete this comment.');
      }
      if (comment.deletedAt !== null) {
        return shapeCommentDto(comment, {
          identity,
          scope,
          projectId: comment.projectId,
          parentAuthorId: comment.parent?.authorId ?? null,
          adminCreatorUserId,
        });
      }
      if (version !== undefined && comment.version !== version) {
        throw versionConflict(comment.version);
      }

      const after = await tx.comment.update({
        where: { id: comment.id },
        data: { deletedAt: new Date() },
        include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
      });

      await writeAuditLog(tx, {
        projectId: comment.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'comment.delete',
        entityType: 'comment',
        entityId: comment.id,
        before: { body: comment.body, deletedAt: null, version: comment.version },
        after: { deletedAt: toIsoDateTime(after.deletedAt), version: after.version },
        reason: meta.reason ?? null,
        meta,
      });

      return shapeCommentDto(after, {
        identity,
        scope,
        projectId: comment.projectId,
        parentAuthorId: comment.parent?.authorId ?? null,
        adminCreatorUserId,
      });
    });
  }

  /**
   * POST /api/v1/comments/:id/resolve and /unresolve
   */
  async setCommentResolved(
    identity: EffectiveIdentity,
    commentId: string,
    resolved: boolean,
    version: number | undefined,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(commentId)) throw new AppError(404, 'not_found', 'Comment not found.');
      const scope = await resolveAccessScope(tx, identity);
      const comment = assertFoundOrNotFound(
        await tx.comment.findUnique({
          where: { id: commentId },
          include: {
            author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } },
            parent: { select: { authorId: true } },
          },
        }),
        'Comment not found.'
      );
      scope.assertProject(comment.projectId);
      const isClient = scope.isClientFor(comment.projectId);
      if (isClient && comment.visibility !== 'shared') {
        throw new AppError(404, 'not_found', 'Comment not found.');
      }
      if (comment.deletedAt !== null) {
        throw workflowRuleViolation('comment_deleted', 'Deleted comments cannot be resolved.');
      }

      let adminCreatorUserId: string | null = null;
      if (comment.authorId === null) {
        const creators = await findAdminCommentCreators(tx, [comment.id]);
        adminCreatorUserId = creators.get(comment.id) ?? null;
      }
      const isAuthor =
        comment.authorId !== null
          ? identity.persona?.id === comment.authorId
          : scope.isAdminNoPersona && adminCreatorUserId === identity.userId;
      const isThreadAuthor =
        comment.parentCommentId !== null
          ? identity.persona?.id != null && comment.parent?.authorId === identity.persona.id
          : isAuthor;
      if (!isThreadAuthor && !isAuthor && isClient) {
        throw new AppError(403, 'forbidden', 'Only the thread author or delivery team can resolve comments.');
      }
      if (version !== undefined && comment.version !== version) {
        throw versionConflict(comment.version);
      }

      const after = await tx.comment.update({
        where: { id: comment.id },
        data: { resolvedAt: resolved ? new Date() : null },
        include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
      });

      await writeAuditLog(tx, {
        projectId: comment.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: resolved ? 'comment.resolve' : 'comment.unresolve',
        entityType: 'comment',
        entityId: comment.id,
        before: { resolvedAt: toIsoDateTime(comment.resolvedAt), version: comment.version },
        after: { resolvedAt: toIsoDateTime(after.resolvedAt), version: after.version },
        reason: meta.reason ?? null,
        meta,
      });

      return shapeCommentDto(after, {
        identity,
        scope,
        projectId: comment.projectId,
        parentAuthorId: comment.parent?.authorId ?? null,
        adminCreatorUserId,
      });
    });
  }

  /**
   * GET /api/v1/mentionables?targetType=&targetId=&visibility=
   */
  async getMentionables(
    identity: EffectiveIdentity,
    targetType: 'phase_instance' | 'artifact' | 'alert',
    targetIdOrCode: string,
    visibility: 'internal' | 'shared'
  ) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const target = await resolveTargetForComment(this.prisma, scope, targetType, targetIdOrCode);
    if (target.isClient && visibility === 'internal') {
      throw new AppError(403, 'forbidden', 'Client roles cannot query internal thread mentionables.');
    }
    const members = await listAllowedMentionableMembers(this.prisma, target, visibility);
    return {
      items: members.map((m) => ({
        id: m.person.id,
        code: m.person.code,
        name: m.person.displayName,
        role: m.role as RoleName,
        roleLabel: m.person.defaultRoleLabel,
        email: target.isClient ? null : m.person.email,
      })),
    };
  }
}
