import 'dotenv/config';
import { PrismaClient, type Prisma } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { evaluateProjectAlerts, evaluateRulesPure, type EngineSnapshot, type RuleConfigState } from '../modules/alerts/engine.js';
import type { EffectiveIdentity } from '../plugins/auth.js';
import {
  ALLOWED_ALERT_TRANSITIONS,
  isApprovalCriterion,
  validateAlertAction,
  validatePhaseTransition,
  type AlertAction,
  type AlertStatus,
} from '../modules/writes/rules7b.js';
import { Writes7bService } from '../modules/writes/service7b.js';
import { evaluateAlertsResponseDto } from '../modules/writes/schemas7b.js';

describe('Step 7B pure workflow rules: phase transitions, alert state machine & engine fixtures', () => {
  it('enforces phase soft gating, approval-phase completion guard, override, and reopen rules', () => {
    // Gating overlap on not_started -> in_progress when previous phase isn't completed
    expect(
      validatePhaseTransition({
        phase: 'development',
        fromStatus: 'not_started',
        toStatus: 'in_progress',
        previousPhaseStatus: 'under_review',
        unmetRequiredCriteria: [],
        canOverride: true,
      })
    ).toMatchObject({ ok: false, rule: 'gating_overlap' });
    expect(
      validatePhaseTransition({
        phase: 'development',
        fromStatus: 'not_started',
        toStatus: 'in_progress',
        previousPhaseStatus: 'under_review',
        unmetRequiredCriteria: [],
        confirmOverlap: true,
        reason: 'Parallel API prep',
        canOverride: true,
      })
    ).toMatchObject({ ok: true, overlapConfirmed: true });

    // Approval phase cannot complete via /transition
    expect(
      validatePhaseTransition({
        phase: 'analysis',
        fromStatus: 'in_progress',
        toStatus: 'completed',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: [],
        canOverride: true,
      })
    ).toMatchObject({ ok: false, rule: 'approval_required' });

    // Internal phase with unmet criteria needs PM override + reason
    const unmet = [{ id: 'c1', code: 'EC-1', text: 'Build passing' }];
    expect(
      validatePhaseTransition({
        phase: 'development',
        fromStatus: 'in_progress',
        toStatus: 'completed',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: unmet,
        canOverride: true,
      })
    ).toMatchObject({ ok: false, rule: 'criteria_unmet' });
    expect(
      validatePhaseTransition({
        phase: 'development',
        fromStatus: 'in_progress',
        toStatus: 'completed',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: unmet,
        override: true,
        reason: 'Temporary waiver',
        canOverride: false,
      })
    ).toMatchObject({ ok: false, statusCode: 403, rule: 'override_forbidden' });
    expect(
      validatePhaseTransition({
        phase: 'development',
        fromStatus: 'in_progress',
        toStatus: 'completed',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: unmet,
        override: true,
        reason: 'Temporary waiver',
        canOverride: true,
      })
    ).toMatchObject({ ok: true, overrideApplied: true });

    // Reopen requires reason
    expect(
      validatePhaseTransition({
        phase: 'analysis',
        fromStatus: 'completed',
        toStatus: 'in_progress',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: [],
        canOverride: true,
      })
    ).toMatchObject({ ok: false, rule: 'reopen_reason_required' });
    expect(
      validatePhaseTransition({
        phase: 'analysis',
        fromStatus: 'completed',
        toStatus: 'in_progress',
        previousPhaseStatus: 'completed',
        unmetRequiredCriteria: [],
        reason: 'New CR arrived',
        canOverride: true,
      })
    ).toMatchObject({ ok: true, isReopen: true });

    // isApprovalCriterion fallback for seeded criteria
    expect(isApprovalCriterion({ kind: 'approval', position: 1, text: 'Anything' })).toBe(true);
    expect(isApprovalCriterion({ kind: 'manual', position: 4, text: 'Client approval of requirements' })).toBe(true);
    expect(isApprovalCriterion({ kind: 'manual', position: 2, text: 'NFRs referenced' })).toBe(false);
  });

  it('validates the alert lifecycle state machine and required fields', () => {
    const allStatuses: AlertStatus[] = ['open', 'acknowledged', 'snoozed', 'resolved'];
    const allActions: AlertAction[] = ['acknowledge', 'snooze', 'assign', 'resolve', 'reopen', 'share', 'unshare'];
    for (const st of allStatuses) {
      for (const act of allActions) {
        const res = validateAlertAction(
          st,
          act,
          { snoozedUntil: '2026-12-20', assigneeId: 'u1', clientText: 'Safe notice' },
          '2026-12-11'
        );
        expect(res.ok, `${st} -> ${act}`).toBe(ALLOWED_ALERT_TRANSITIONS[st].includes(act));
      }
    }
    expect(validateAlertAction('open', 'snooze', { snoozedUntil: '2026-12-10' }, '2026-12-11')).toMatchObject({
      ok: false,
      rule: 'snooze_date_past',
    });
    expect(validateAlertAction('open', 'share', { clientText: '  ' }, '2026-12-11')).toMatchObject({
      ok: false,
      rule: 'client_text_required',
    });
  });

  it('evaluates rules engine fixtures accurately (R02, R06, R07, R09, PHASE_BEHIND_PLAN, REQUIREMENT_WITHOUT_TEST)', () => {
    const snapshot: EngineSnapshot = {
      projectId: 'p1',
      demoDate: '2026-12-11',
      phases: [
        { id: 'ph1', code: 'M1-P1', moduleId: 'm1', moduleCode: 'M1', moduleName: 'Mod 1', phase: 'planning', phaseNo: 1, status: 'completed', plannedEnd: '2026-11-01', blockedOn: null, criteriaMet: 4, criteriaTotal: 4 },
        { id: 'ph2', code: 'M1-P2', moduleId: 'm1', moduleCode: 'M1', moduleName: 'Mod 1', phase: 'analysis', phaseNo: 2, status: 'under_review', plannedEnd: '2026-12-01', blockedOn: null, criteriaMet: 3, criteriaTotal: 4 },
        { id: 'ph3', code: 'M1-P3', moduleId: 'm1', moduleCode: 'M1', moduleName: 'Mod 1', phase: 'design', phaseNo: 3, status: 'in_progress', plannedEnd: '2026-12-20', blockedOn: null, criteriaMet: 2, criteriaTotal: 4 },
        { id: 'ph4', code: 'M1-P4', moduleId: 'm1', moduleCode: 'M1', moduleName: 'Mod 1', phase: 'development', phaseNo: 4, status: 'blocked', plannedEnd: '2026-12-25', blockedOn: '2026-12-01', criteriaMet: 1, criteriaTotal: 4 },
        { id: 'ph5', code: 'M1-P5', moduleId: 'm1', moduleCode: 'M1', moduleName: 'Mod 1', phase: 'testing', phaseNo: 5, status: 'in_progress', plannedEnd: '2026-12-30', blockedOn: null, criteriaMet: 0, criteriaTotal: 4 },
      ],
      requirements: [{ id: 'r1', key: 'FR-M1-01', code: 'FR-M1-01', title: 'Req 1', moduleId: 'm1', hasLinkedTestCase: false }],
      approvals: [
        { id: 'a1', code: 'APR-1', phaseInstanceId: 'ph2', phaseCode: 'M1-P2', moduleId: 'm1', phaseNo: 2, status: 'pending', requestedDate: '2026-12-01', decidedDate: null, invalidatedReason: null },
        { id: 'a2', code: 'APR-2', phaseInstanceId: 'ph1', phaseCode: 'M1-P1', moduleId: 'm1', phaseNo: 1, status: 'invalidated', requestedDate: '2026-11-01', decidedDate: '2026-11-02', invalidatedReason: 'edited' },
        { id: 'a3', code: 'APR-3', phaseInstanceId: 'ph3', phaseCode: 'M1-P3', moduleId: 'm1', phaseNo: 3, status: 'approved', requestedDate: '2026-11-10', decidedDate: '2026-11-15', invalidatedReason: null },
      ],
      documents: [
        { id: 'd1', code: 'DOC-M1-P1-01', title: 'Plan', moduleId: 'm1', moduleCode: 'M1', phaseInstanceId: 'ph1', phaseNo: 1, versionCount: 2, latestEffectiveDate: '2026-12-10' },
      ],
      pullRequests: [{ code: 'PR-1', phaseCode: 'M1-P4', moduleId: 'm1', phaseInstanceId: 'ph4', idleDays: 8 }],
      buildFailures: [{ subjectRef: 'M1-P5', moduleId: 'm1', phaseInstanceId: 'ph5', consecutiveFailures: 4 }],
    };

    const cfgs = new Map<string, RuleConfigState>([
      ['R06', { enabled: true, params: { pending_days: 3 } }],
      ['R07', { enabled: true, params: { blocked_days: 3 } }],
      ['R09', { enabled: true, params: {} }],
      ['R02', { enabled: true, params: {} }],
    ]);
    const res = evaluateRulesPure(snapshot, cfgs);
    const keys = new Set(res.candidates.map((c) => c.ruleKey));
    expect(keys.has('PHASE_BEHIND_PLAN')).toBe(true);
    expect(keys.has('REQUIREMENT_WITHOUT_TEST')).toBe(true);
    expect(keys.has('PR_IDLE')).toBe(true);
    expect(keys.has('MAIN_BUILD_FAILING')).toBe(true);
    expect(keys.has('R02')).toBe(true);
    expect(keys.has('R06')).toBe(true);
    expect(keys.has('R07')).toBe(true);
    expect(keys.has('R09')).toBe(true);
  });
});

const hasLiveDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasLiveDb)('Step 7B live DB transactions (rolled back): approvals, invalidation, alerts', () => {
  const dbUrlWithLimit = (() => {
    const raw = process.env.DATABASE_URL!;
    const u = new URL(raw);
    u.searchParams.set('connection_limit', '3');
    u.searchParams.set('pool_timeout', '30');
    return u.toString();
  })();
  const prisma = new PrismaClient({ datasources: { db: { url: dbUrlWithLimit } } });
  const writes7b = new Writes7bService(prisma);
  const byCode = new Map<string, { id: string; code: string; displayName: string; organisationName: string | null; jobTitle: string | null; platformSide: string; defaultRoleLabel: string | null }>();
  let anyUserId = '';

  class RollbackSentinel extends Error {
    constructor() {
      super('ROLLBACK_7B');
    }
  }
  async function inRollbackTx(fn: (tx: Prisma.TransactionClient) => Promise<void>) {
    try {
      await prisma.$transaction(async (tx) => {
        await fn(tx);
        throw new RollbackSentinel();
      }, { maxWait: 10_000, timeout: 60_000 });
    } catch (err) {
      if (!(err instanceof RollbackSentinel)) throw err;
    }
  }
  function idFor(code: string): EffectiveIdentity {
    if (code === 'ADMIN') {
      return { userId: anyUserId, persona: null, isPlatformAdmin: true, actingAs: false, uiMode: 'team' };
    }
    const p = byCode.get(code)!;
    const side: 'vendor' | 'client' = p.platformSide === 'client' ? 'client' : 'vendor';
    return {
      userId: anyUserId,
      persona: {
        id: p.id, code: p.code, displayName: p.displayName, organisationName: p.organisationName,
        jobTitle: p.jobTitle, platformSide: side, defaultRoleLabel: p.defaultRoleLabel,
      },
      isPlatformAdmin: false,
      actingAs: false,
      uiMode: side === 'client' ? 'client' : 'team',
    };
  }
  const meta = { requestId: 'vitest-7b', ip: '127.0.0.1', userAgent: 'vitest', reason: 'vitest 7b' };

  beforeAll(async () => {
    anyUserId = (await prisma.user.findFirstOrThrow({ select: { id: true } })).id;
    const people = await prisma.person.findMany({
      select: { id: true, code: true, displayName: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true },
    });
    for (const p of people) if (p.code) byCode.set(p.code, { ...p, code: p.code });
  }, 30_000);

  afterAll(async () => {
    await prisma.$disconnect();
  }, 30_000);

  it('refuses Admin without persona & wrong role on approvals; approves CONT-P2 as C01; rejects & withdraws with 409 guards', async () => {
    await inRollbackTx(async (tx) => {
      const apr = await tx.approvalRequest.findFirstOrThrow({ where: { code: 'APR-CONT-07' } });

      // Platform Admin without persona refused (D-99)
      await expect(
        writes7b.decideApproval(idFor('ADMIN'), apr.id, { decision: 'approve', version: apr.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // PM cannot approve Analysis approval (only Client Approver)
      await expect(
        writes7b.decideApproval(idFor('U02'), apr.id, { decision: 'approve', version: apr.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // Reject without comment -> 422
      await expect(
        writes7b.decideApproval(idFor('C01'), apr.id, { decision: 'reject', version: apr.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'reject_comment_required' } });

      // C01 approves APR-CONT-07 -> EC-CONT-P2-4 met & CONT-P2 completed
      const dec = await writes7b.decideApproval(idFor('C01'), apr.id, { decision: 'approve', version: apr.version }, meta, tx);
      expect(dec.status).toBe('approved');
      expect(dec.phaseStatus).toBe('completed');

      // Second decision on non-pending approval -> 409 approval_not_pending
      await expect(
        writes7b.decideApproval(idFor('C01'), apr.id, { decision: 'approve', version: dec.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'approval_not_pending' });

      // Withdraw pending APR-SRCH-04 as PM
      const srch = await tx.approvalRequest.findFirstOrThrow({ where: { code: 'APR-SRCH-04' } });
      const wd = await writes7b.withdrawApproval(idFor('U02'), srch.id, { version: srch.version, reason: 'Updating deck' }, meta, tx);
      expect(wd.status).toBe('withdrawn');
    });
  }, 30_000);

  it('new document version invalidates approved phase approval, rebuilds chunks, un-meets criterion, flags later phases', async () => {
    await inRollbackTx(async (tx) => {
      const doc = await tx.artifact.findFirstOrThrow({ where: { code: 'DOC-ABOUT-P2-01' } });
      const res = await writes7b.createArtifactVersion(
        idFor('U02'),
        doc.id,
        { contentMarkdown: '# Updated SRS\n\n## Changes\nUpdated section.', changeNote: 'CR test edit', version: doc.version },
        meta,
        tx
      );
      expect(res.chunksCreated).toBeGreaterThanOrEqual(1);
      expect(res.invalidatedApprovals.length).toBeGreaterThanOrEqual(1);
      expect(res.phaseMovedToUnderReview).toBe(true);

      const p2 = await tx.phaseInstance.findFirstOrThrow({ where: { code: 'ABOUT-P2' } });
      expect(p2.status).toBe('under_review');
      const p3 = await tx.phaseInstance.findFirstOrThrow({ where: { code: 'ABOUT-P3' } });
      expect(p3.upstreamReopened).toBe(true);
    });
  }, 30_000);

  it('alert lifecycle: acknowledge -> snooze -> resolve -> reopen -> share -> unshare (client denied)', async () => {
    await inRollbackTx(async (tx) => {
      const al = await tx.alert.findFirstOrThrow({ where: { code: 'AL-003' } });
      const pm = idFor('U02');
      const client = idFor('C01');

      // Client cannot see unshared alert -> 404
      await expect(
        writes7b.performAlertAction(client, al.id, 'acknowledge', { version: al.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });

      const ack = await writes7b.performAlertAction(pm, al.id, 'acknowledge', { version: al.version }, meta, tx);
      expect(ack.status).toBe('acknowledged');
      const snz = await writes7b.performAlertAction(pm, al.id, 'snooze', { version: ack.version, snoozedUntil: '2026-12-20' }, meta, tx);
      expect(snz.status).toBe('snoozed');
      const rsv = await writes7b.performAlertAction(pm, al.id, 'resolve', { version: snz.version }, meta, tx);
      expect(rsv.status).toBe('resolved');
      const rop = await writes7b.performAlertAction(pm, al.id, 'reopen', { version: rsv.version }, meta, tx);
      expect(rop.status).toBe('open');
      const sh = await writes7b.performAlertAction(pm, al.id, 'share', { version: rop.version, clientText: 'Reviewing PR delay.' }, meta, tx);
      expect(sh.sharedWithClient).toBe(true);
      const un = await writes7b.performAlertAction(pm, al.id, 'unshare', { version: sh.version }, meta, tx);
      expect(un.sharedWithClient).toBe(false);
    });
  }, 30_000);

  it('Step 10 Part A #4: dual acknowledgment (Deployment, required_rule = all: PM + Client Approver)', async () => {
    await inRollbackTx(async (tx) => {
      const ph = await tx.phaseInstance.findFirstOrThrow({
        where: { code: 'ABOUT-P6' },
        include: { exitCriteria: { orderBy: { position: 'asc' } } },
      });
      // Mark all non-approval criteria met so we can request Deployment acknowledgment
      for (const c of ph.exitCriteria) {
        if (c.position !== 4 && !c.isMet) {
          await tx.exitCriterion.update({ where: { id: c.id }, data: { isMet: true, metSource: 'manual' } });
        }
      }
      const req = await writes7b.requestApproval(idFor('U02'), ph.id, { note: 'Ready for go-live ack' }, meta, tx);
      expect(req.kind).toBe('acknowledgment');
      expect(req.requiredRule).toBe('all');
      expect(req.requiredCount).toBe(2);
      expect(req.status).toBe('pending');
      expect(req.phaseStatus).toBe('under_review');

      // Find the designated PM and Client Approver from the returned approvers
      const pmCode = req.approvers.find((a) => a.code?.startsWith('U'))!.code!;
      const clientCode = req.approvers.find((a) => a.code?.startsWith('C'))!.code!;

      // First vote (PM): stays pending (1 of 2)
      const first = await writes7b.decideApproval(
        idFor(pmCode),
        req.id,
        { decision: 'approve', comment: 'PM ack', version: req.version },
        meta,
        tx
      );
      expect(first.status).toBe('pending');
      expect(first.phaseStatus).toBe('under_review');

      // Second vote (Client Approver): becomes acknowledged & phase completed (2 of 2)
      const second = await writes7b.decideApproval(
        idFor(clientCode),
        req.id,
        { decision: 'approve', comment: 'Client ack', version: first.version },
        meta,
        tx
      );
      expect(second.status).toBe('acknowledged');
      expect(second.phaseStatus).toBe('completed');
    });
  }, 30_000);

  it('Step 10B: evaluateProjectAlerts skips cleanly under advisory lock contention and releases lock afterwards', async () => {
    const pr001 = await prisma.project.findFirstOrThrow({ where: { code: 'PR-001' }, select: { id: true } });
    const stubProj = await prisma.project.findFirst({ where: { isStub: true }, select: { id: true } });
    const holder = new PrismaClient({ datasources: { db: { url: dbUrlWithLimit } } });

    try {
      await holder.$transaction(
        async (tx) => {
          const [{ locked }] = await tx.$queryRaw<Array<{ locked: boolean }>>`
            SELECT pg_try_advisory_lock(720702) AS locked
          `;
          expect(locked).toBe(true);
          try {
            const skippedRes = await evaluateProjectAlerts(prisma, pr001.id);
            const parsedSkipped = evaluateAlertsResponseDto.parse(skippedRes);
            expect(parsedSkipped).toMatchObject({
              projectId: pr001.id,
              created: 0,
              reopened: 0,
              autoResolved: 0,
              evaluatedRuleKeys: [],
              candidatesFound: 0,
              skipped: true,
              message: 'Evaluation already running.',
            });
          } finally {
            await tx.$queryRaw`SELECT pg_advisory_unlock(720702)`;
          }
        },
        { maxWait: 10_000, timeout: 30_000 }
      );
    } finally {
      await holder.$disconnect();
    }

    // After holder releases lock, evaluation proceeds cleanly (use stub project to avoid mutating PR-001)
    if (stubProj) {
      const ranRes = await evaluateProjectAlerts(prisma, stubProj.id);
      const parsedRan = evaluateAlertsResponseDto.parse(ranRes);
      expect(parsedRan).toMatchObject({
        projectId: stubProj.id,
        created: 0,
        reopened: 0,
        autoResolved: 0,
        skipped: false,
      });
    }

    // Confirm advisory lock was released after evaluateProjectAlerts returned
    const reacquired = await prisma.$transaction(async (tx) => {
      const [{ locked }] = await tx.$queryRaw<Array<{ locked: boolean }>>`
        SELECT pg_try_advisory_lock(720702) AS locked
      `;
      if (locked) {
        await tx.$queryRaw`SELECT pg_advisory_unlock(720702)`;
      }
      return locked;
    });
    expect(reacquired).toBe(true);
  }, 30_000);
});
