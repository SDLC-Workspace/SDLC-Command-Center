import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import {
  ALERT_EVAL_LOCK_KEY,
  beginResetEvaluationHold,
  endResetEvaluationHold,
} from '../alerts/engine.js';
import { defaultBundlePath, loadSeedBundle } from '../../seed/loader.js';
import { reconcileSeededData } from '../seed/reconcile.js';
import { noopBroadcaster, type RealtimeBroadcaster } from '../realtime/broadcaster.js';
import { writeAuditLog, type RequestMeta } from './tx.js';

export interface ResetJobStatus {
  jobId: string | null;
  status: 'idle' | 'running' | 'succeeded' | 'failed';
  startedAt: string | null;
  finishedAt: string | null;
  error: string | null;
  reconciliation: {
    totalChecks: number;
    passed: number;
    failed: number;
  } | null;
  businessChecksum: string | null;
}

function assertAdminWithoutPersona(identity: EffectiveIdentity): void {
  const isAdminNoPersona = identity.isPlatformAdmin && !identity.actingAs && !identity.persona;
  if (!isAdminNoPersona) {
    throw new AppError(403, 'forbidden', 'Only Platform Admin (without an active persona) can reset demo data.');
  }
}

/**
 * Single-flight background Reset Demo Data service (Step 7A Part 5, D-112).
 * Restores business data atomically from the committed seed bundle while preserving
 * users, account_allowlist, audit_log, people (with auth_user_id), clients, projects,
 * project_members, member_module_access, categories, modules, and module_dependencies.
 */
export class ResetDemoService {
  private state: ResetJobStatus = {
    jobId: null,
    status: 'idle',
    startedAt: null,
    finishedAt: null,
    error: null,
    reconciliation: null,
    businessChecksum: null,
  };
  private activePromise: Promise<void> | null = null;

  constructor(
    private readonly prisma: PrismaClient,
    private readonly broadcaster: RealtimeBroadcaster = noopBroadcaster
  ) {}

  getStatus(identity: EffectiveIdentity): ResetJobStatus {
    assertAdminWithoutPersona(identity);
    return { ...this.state };
  }

  startReset(identity: EffectiveIdentity, meta: RequestMeta): ResetJobStatus {
    assertAdminWithoutPersona(identity);
    if (this.state.status === 'running') {
      throw new AppError(409, 'reset_already_running', 'A demo data reset is already in progress.');
    }

    const jobId = randomUUID();
    this.state = {
      jobId,
      status: 'running',
      startedAt: new Date().toISOString(),
      finishedAt: null,
      error: null,
      reconciliation: null,
      businessChecksum: null,
    };

    this.activePromise = this.executeJob(jobId, identity, meta).finally(() => {
      this.activePromise = null;
    });

    return { ...this.state };
  }

  /** Exposed strictly for tests / graceful shutdown. */
  async waitForIdle(): Promise<void> {
    if (this.activePromise) {
      await this.activePromise;
    }
  }

  private async withAlertLockHeld<T>(fn: () => Promise<T>): Promise<T> {
    const lockClient = new PrismaClient();
    const maxWaitMs = 20_000;
    const pollMs = 250;
    try {
      return await lockClient.$transaction(
        async (tx) => {
          const deadline = Date.now() + maxWaitMs;
          let locked = false;
          while (Date.now() < deadline) {
            const rows = await tx.$queryRaw<Array<{ locked: boolean }>>`
              SELECT pg_try_advisory_lock(${ALERT_EVAL_LOCK_KEY}) AS locked
            `;
            if (rows[0]?.locked) {
              locked = true;
              break;
            }
            await new Promise((r) => setTimeout(r, pollMs));
          }
          if (!locked) {
            throw new AppError(409, 'reset_busy', 'An alert evaluation is still running. Try Reset again shortly.');
          }
          try {
            return await fn();
          } finally {
            await tx.$queryRaw`SELECT pg_advisory_unlock(${ALERT_EVAL_LOCK_KEY})`.catch(() => {});
          }
        },
        { maxWait: 10_000, timeout: 240_000 }
      );
    } finally {
      await lockClient.$disconnect().catch(() => {});
    }
  }

  private async executeJob(jobId: string, identity: EffectiveIdentity, meta: RequestMeta): Promise<void> {
    // Step 9F Part 2: Hold new evaluations immediately, wait for any in-flight evaluation via the
    // shared Postgres advisory lock, run Reset + reconciliation while holding it, then keep
    // evaluations paused for 10 seconds afterwards so no trailing evaluation mutates alerts.
    beginResetEvaluationHold();
    try {
      await this.withAlertLockHeld(async () => {
        const [expectedUsersCount, expectedLinkedPeopleCount] = await Promise.all([
          this.prisma.user.count(),
          this.prisma.person.count({ where: { authUserId: { not: null } } }),
        ]);

        const loadResult = await loadSeedBundle({
          prisma: this.prisma,
          bundlePath: defaultBundlePath(),
          resetDemoData: true,
        });

        const reconcile = await reconcileSeededData(this.prisma, {
          mode: 'reset',
          expectedUsersCount,
          expectedLinkedPeopleCount,
        });

        await writeAuditLog(this.prisma, {
          projectId: null,
          actorUserId: identity.userId,
          actingPersonId: null,
          action: 'demo.reset',
          entityType: 'system',
          entityId: jobId,
          before: null,
          after: {
            seedRunId: loadResult.seedRunId,
            bundleSha256: loadResult.sha256,
            businessChecksum: loadResult.businessChecksum,
            totalChecks: reconcile.totalChecks,
            passed: reconcile.passed,
            failed: reconcile.failed,
          },
          reason: meta.reason ?? 'Admin demo data reset',
          meta,
        });

        if (reconcile.failed > 0) {
          const failedNames = reconcile.checks
            .filter((c) => !c.pass)
            .map((c) => `${c.check} (exp=${c.expected} act=${c.actual})`)
            .join('; ');
          this.state = {
            ...this.state,
            status: 'failed',
            finishedAt: new Date().toISOString(),
            error: `Reconciliation failed (${reconcile.failed}/${reconcile.totalChecks}): ${failedNames}`,
            reconciliation: {
              totalChecks: reconcile.totalChecks,
              passed: reconcile.passed,
              failed: reconcile.failed,
            },
            businessChecksum: loadResult.businessChecksum,
          };
          return;
        }

        this.state = {
          ...this.state,
          status: 'succeeded',
          finishedAt: new Date().toISOString(),
          error: null,
          reconciliation: {
            totalChecks: reconcile.totalChecks,
            passed: reconcile.passed,
            failed: reconcile.failed,
          },
          businessChecksum: loadResult.businessChecksum,
        };
        this.broadcaster.publishAfterCommit({
          type: 'reset.completed',
          projectId: null,
          targetType: 'system',
          targetId: jobId,
          visibility: 'shared',
        });
      });
    } catch (err) {
      this.state = {
        ...this.state,
        status: 'failed',
        finishedAt: new Date().toISOString(),
        error: err instanceof Error ? err.message : String(err),
      };
    } finally {
      endResetEvaluationHold(10_000);
    }
  }
}
