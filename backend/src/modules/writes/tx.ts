import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';

export type WriteDb = PrismaClient | Prisma.TransactionClient;

export interface RequestMeta {
  requestId: string;
  ip?: string | null;
  userAgent?: string | null;
  reason?: string | null;
}

export function workflowRuleViolation(
  rule: string,
  message: string,
  extraDetails: Record<string, unknown> = {}
): AppError {
  return new AppError(422, 'workflow_rule_violation', message, { rule, ...extraDetails });
}

export function versionConflict(currentVersion: number, current?: unknown): AppError {
  return new AppError(
    409,
    'version_conflict',
    'Someone else changed this. Reload to see the latest version.',
    current === undefined ? { currentVersion } : { currentVersion, current }
  );
}

/**
 * Runs work inside a single DB transaction. When an existing transaction client is injected
 * (e.g., Vitest rollback tests), reuses it directly without nesting.
 */
export async function withWriteTx<T>(
  prisma: PrismaClient,
  injectedTx: Prisma.TransactionClient | undefined,
  fn: (tx: Prisma.TransactionClient) => Promise<T>
): Promise<T> {
  if (injectedTx) {
    return fn(injectedTx);
  }
  return prisma.$transaction((tx) => fn(tx), { maxWait: 10_000, timeout: 30_000 });
}

export async function getDemoDateInTx(tx: WriteDb): Promise<string> {
  const rows = await tx.$queryRaw<Array<{ demo_date: string }>>`
    SELECT public.app_demo_date()::text AS demo_date
  `;
  return rows[0]?.demo_date ?? '2026-12-11';
}

export function isoDateToUtcMidnight(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

export interface AuditEntry {
  projectId: string | null;
  actorUserId: string;
  actingPersonId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  reason?: string | null;
  meta: RequestMeta;
}

export async function writeAuditLog(tx: WriteDb, entry: AuditEntry): Promise<void> {
  await tx.auditLog.create({
    data: {
      projectId: entry.projectId,
      actorUserId: entry.actorUserId,
      actingPersonId: entry.actingPersonId,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      before: (entry.before ?? undefined) as Prisma.InputJsonValue | undefined,
      after: (entry.after ?? undefined) as Prisma.InputJsonValue | undefined,
      reason: entry.reason ?? entry.meta.reason ?? null,
      requestId: entry.meta.requestId,
      ip: entry.meta.ip ?? null,
      userAgent: entry.meta.userAgent ?? null,
    },
  });
}

export interface ActivityEventEntry {
  projectId: string;
  moduleId: string | null;
  demoDate: string;
  actorId: string | null;
  verb: string;
  targetType: string;
  targetRef: string | null;
  targetId: string;
  summary: string;
  visibility: 'internal' | 'shared';
}

export async function writeActivityEvent(tx: WriteDb, entry: ActivityEventEntry): Promise<void> {
  await tx.activityEvent.create({
    data: {
      projectId: entry.projectId,
      moduleId: entry.moduleId,
      eventDate: isoDateToUtcMidnight(entry.demoDate),
      actorId: entry.actorId,
      verb: entry.verb,
      targetType: entry.targetType,
      targetRef: entry.targetRef,
      targetId: entry.targetId,
      summary: entry.summary,
      visibility: entry.visibility,
    },
  });
}
