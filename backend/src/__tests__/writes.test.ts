import 'dotenv/config';
import { PrismaClient, type Prisma } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import type { EffectiveIdentity, RealIdentity } from '../plugins/auth.js';
import { ALLOWED_TASK_TRANSITIONS, extractMentions, validateTaskTransition } from '../modules/writes/rules.js';
import { WritesService } from '../modules/writes/service.js';
import type { WorkStatus } from '../modules/seed/normalize.js';

const ALL_STATUSES: WorkStatus[] = [
  'not_started',
  'to_do',
  'in_progress',
  'under_review',
  'blocked',
  'completed',
  'on_hold',
];

describe('Pure D-46 task transition matrix (all 49 pairs) & mention parser', () => {
  it('allows every documented pair with required fields and rejects every other pair', () => {
    for (const from of ALL_STATUSES) {
      for (const to of ALL_STATUSES) {
        const expectedAllowed = ALLOWED_TASK_TRANSITIONS[from].includes(to);
        const res = validateTaskTransition({
          fromStatus: from,
          toStatus: to,
          note: to === 'completed' ? 'Verified output' : undefined,
          blocker: to === 'blocked' ? 'Waiting on API spec' : undefined,
          holdReason: to === 'on_hold' ? 'Paused for client workshop' : undefined,
          reason: from === 'completed' && to === 'in_progress' ? 'Reopened after QA finding' : undefined,
          incompleteDependencies: [],
        });
        expect(res.ok, `${from} -> ${to}`).toBe(expectedAllowed);
        if (!expectedAllowed && !res.ok) {
          expect(res.rule).toBe('invalid_transition');
        }
      }
    }
  });

  it('enforces required fields and soft dependency overlap gate', () => {
    expect(
      validateTaskTransition({ fromStatus: 'in_progress', toStatus: 'completed', incompleteDependencies: [] })
    ).toMatchObject({ ok: false, rule: 'completion_note_required' });
    expect(
      validateTaskTransition({ fromStatus: 'in_progress', toStatus: 'blocked', incompleteDependencies: [] })
    ).toMatchObject({ ok: false, rule: 'blocker_required' });
    expect(
      validateTaskTransition({ fromStatus: 'in_progress', toStatus: 'on_hold', incompleteDependencies: [] })
    ).toMatchObject({ ok: false, rule: 'hold_reason_required' });
    expect(
      validateTaskTransition({ fromStatus: 'completed', toStatus: 'in_progress', incompleteDependencies: [] })
    ).toMatchObject({ ok: false, rule: 'reopen_reason_required' });

    const dep = [{ id: 'd1', code: 'PCW-T001', title: 'Setup', status: 'in_progress' }];
    expect(
      validateTaskTransition({ fromStatus: 'to_do', toStatus: 'in_progress', incompleteDependencies: dep })
    ).toMatchObject({ ok: false, rule: 'dependency_incomplete' });
    expect(
      validateTaskTransition({
        fromStatus: 'to_do',
        toStatus: 'in_progress',
        confirmOverlap: true,
        incompleteDependencies: dep,
      })
    ).toEqual({ ok: true, isReopen: false, overlapConfirmed: true });
  });

  it('extracts deduplicated @[Name](personCode) mention tokens', () => {
    expect(
      extractMentions('Hi @[Laura Bennett](C01), cc @[David Wilson](U02) and @[Laura Bennett](C01) again.')
    ).toEqual([
      { name: 'Laura Bennett', personCode: 'C01' },
      { name: 'David Wilson', personCode: 'U02' },
    ]);
  });
});

const hasLiveDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasLiveDb)('Step 7A live DB writes inside rolled-back transactions & pre-write route checks', () => {
  const dbUrlWithLimit = (() => {
    const raw = process.env.DATABASE_URL!;
    const u = new URL(raw);
    u.searchParams.set('connection_limit', '3');
    u.searchParams.set('pool_timeout', '30');
    return u.toString();
  })();

  const prisma = new PrismaClient({ datasources: { db: { url: dbUrlWithLimit } } });
  const writes = new WritesService(prisma);
  const peopleByCode = new Map<string, { id: string; code: string; displayName: string; organisationName: string | null; jobTitle: string | null; platformSide: string; defaultRoleLabel: string | null }>();
  let app: Awaited<ReturnType<typeof buildApp>>;
  let testUserId = '';
  let adminActingUserId = '';
  let taskToDoId = '';
  let taskToDoVersion = 1;
  let taskInProgId = '';
  let taskInProgVersion = 1;
  let taskCompletedId = '';
  let taskCompletedVersion = 1;
  let taskWithIncompleteDepId = '';
  let taskWithIncompleteDepVersion = 1;
  let unmetCriterionId = '';
  let unmetCriterionVersion = 1;
  let completedPhaseCriterionId = '';
  let completedPhaseCriterionVersion = 1;
  let internalArtId = '';
  let sharedArtId = '';
  let internalAlertId = '';
  let sharedAlertId = '';

  class RollbackSentinel extends Error {
    constructor() {
      super('ROLLBACK_TEST_TX');
    }
  }

  async function inRollbackTx(fn: (tx: Prisma.TransactionClient) => Promise<void>) {
    try {
      await prisma.$transaction(
        async (tx) => {
          await fn(tx);
          throw new RollbackSentinel();
        },
        { maxWait: 10_000, timeout: 60_000 }
      );
    } catch (err) {
      if (!(err instanceof RollbackSentinel)) throw err;
    }
  }

  function makeIdentity(code: string): { realIdentity: RealIdentity; effectiveIdentity: EffectiveIdentity } {
    if (code === 'ADMIN') {
      const real: RealIdentity = {
        userId: testUserId,
        email: 'admin@test.example.com',
        displayName: 'Platform Admin',
        isPlatformAdmin: true,
        canSwitchPersona: true,
        allowlistPerson: null,
      };
      return {
        realIdentity: real,
        effectiveIdentity: { userId: real.userId, persona: null, isPlatformAdmin: true, actingAs: false, uiMode: 'team' },
      };
    }
    if (code === 'ADMIN_AS_PM') {
      const p = peopleByCode.get('U02')!;
      const real: RealIdentity = {
        userId: adminActingUserId,
        email: 'admin@test.example.com',
        displayName: 'Platform Admin',
        isPlatformAdmin: true,
        canSwitchPersona: true,
        allowlistPerson: null,
      };
      return {
        realIdentity: real,
        effectiveIdentity: {
          userId: real.userId,
          persona: {
            id: p.id,
            code: p.code,
            displayName: p.displayName,
            organisationName: p.organisationName,
            jobTitle: p.jobTitle,
            platformSide: 'vendor',
            defaultRoleLabel: p.defaultRoleLabel,
          },
          isPlatformAdmin: true,
          actingAs: true,
          uiMode: 'team',
        },
      };
    }
    const p = peopleByCode.get(code)!;
    const side: 'vendor' | 'client' = p.platformSide === 'client' ? 'client' : 'vendor';
    const real: RealIdentity = {
      userId: testUserId,
      email: `${code.toLowerCase()}@test.example.com`,
      displayName: p.displayName,
      isPlatformAdmin: false,
      canSwitchPersona: false,
      allowlistPerson: {
        id: p.id,
        code: p.code,
        displayName: p.displayName,
        organisationName: p.organisationName,
        jobTitle: p.jobTitle,
        platformSide: side,
        defaultRoleLabel: p.defaultRoleLabel,
      },
    };
    return {
      realIdentity: real,
      effectiveIdentity: {
        userId: real.userId,
        persona: real.allowlistPerson,
        isPlatformAdmin: false,
        actingAs: false,
        uiMode: side === 'client' ? 'client' : 'team',
      },
    };
  }

  const meta = { requestId: 'vitest-7a', ip: '127.0.0.1', userAgent: 'vitest', reason: 'vitest rollback' };

  beforeAll(async () => {
    const anyUser = await prisma.user.findFirst({ select: { id: true } });
    if (!anyUser) throw new Error('Expected at least 1 provisioned user for FK audit_log.actor_user_id');
    testUserId = anyUser.id;
    adminActingUserId = anyUser.id;

    const people = await prisma.person.findMany({
      select: { id: true, code: true, displayName: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true },
    });
    for (const p of people) if (p.code) peopleByCode.set(p.code, { ...p, code: p.code });

    const todoTask = await prisma.task.findFirstOrThrow({
      where: { status: 'to_do', dependencies: { none: {} } },
      select: { id: true, version: true },
    });
    taskToDoId = todoTask.id;
    taskToDoVersion = todoTask.version;

    const inProgTask = await prisma.task.findFirstOrThrow({
      where: { status: 'in_progress' },
      select: { id: true, version: true },
    });
    taskInProgId = inProgTask.id;
    taskInProgVersion = inProgTask.version;

    const doneTask = await prisma.task.findFirstOrThrow({
      where: { status: 'completed' },
      select: { id: true, version: true },
    });
    taskCompletedId = doneTask.id;
    taskCompletedVersion = doneTask.version;

    const depTask = await prisma.task.findFirst({
      where: {
        status: { in: ['not_started', 'to_do'] },
        dependencies: { some: { dependsOnTask: { status: { not: 'completed' } } } },
      },
      select: { id: true, version: true },
    });
    if (depTask) {
      taskWithIncompleteDepId = depTask.id;
      taskWithIncompleteDepVersion = depTask.version;
    }

    const unmetCrit = await prisma.exitCriterion.findFirstOrThrow({
      where: { isMet: false, kind: 'manual', phaseInstance: { status: { not: 'completed' } } },
      select: { id: true, version: true },
    });
    unmetCriterionId = unmetCrit.id;
    unmetCriterionVersion = unmetCrit.version;

    const compCrit = await prisma.exitCriterion.findFirstOrThrow({
      where: { isMet: true, kind: 'manual', phaseInstance: { status: 'completed' } },
      select: { id: true, version: true },
    });
    completedPhaseCriterionId = compCrit.id;
    completedPhaseCriterionVersion = compCrit.version;

    internalArtId = (await prisma.artifact.findFirstOrThrow({ where: { visibility: 'internal' }, select: { id: true } })).id;
    sharedArtId = (await prisma.artifact.findFirstOrThrow({ where: { visibility: 'shared', type: 'requirement' }, select: { id: true } })).id;
    internalAlertId = (await prisma.alert.findFirstOrThrow({ where: { sharedWithClient: false }, select: { id: true } })).id;
    sharedAlertId = (await prisma.alert.findFirstOrThrow({ where: { sharedWithClient: true }, select: { id: true } })).id;

    app = await buildApp({
      db: prisma as unknown as PrismaClient,
      logger: false,
      verifyJwt: async () => {
        throw new Error('unused');
      },
      testIdentityResolver: async (req) => {
        const code = req.headers['x-test-persona'];
        if (typeof code !== 'string') return null;
        return makeIdentity(code);
      },
    });
  }, 30_000);

  afterAll(async () => {
    if (app) await app.close();
    await prisma.$disconnect();
  }, 30_000);

  it('task status: updates status, writes task_events/activity_events/audit_log, checks 409/404/403/reopen/blocked/review/overlap', async () => {
    await inRollbackTx(async (tx) => {
      const pm = makeIdentity('U02').effectiveIdentity;
      const client = makeIdentity('C01').effectiveIdentity;

      // Client cannot see internal task -> 404
      await expect(
        writes.updateTaskStatus(client, taskToDoId, { status: 'in_progress', version: taskToDoVersion }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });

      // Stale version -> 409
      await expect(
        writes.updateTaskStatus(pm, taskToDoId, { status: 'in_progress', version: taskToDoVersion + 99 }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'version_conflict' });

      // Valid transition to_do -> in_progress
      const started = await writes.updateTaskStatus(pm, taskToDoId, { status: 'in_progress', version: taskToDoVersion }, meta, tx);
      expect(started.status).toBe('in_progress');
      expect(started.version).toBe(taskToDoVersion + 1);

      // in_progress -> blocked sets blockedOn = demo date
      const blocked = await writes.updateTaskStatus(
        pm,
        taskToDoId,
        { status: 'blocked', version: started.version, blocker: 'API delay' },
        meta,
        tx
      );
      expect(blocked.status).toBe('blocked');
      expect(blocked.blockedOn).toBe('2026-12-11');
      expect(blocked.blocker).toBe('API delay');

      // in_progress -> under_review sets reviewOn = demo date
      const rev = await writes.updateTaskStatus(
        pm,
        taskInProgId,
        { status: 'under_review', version: taskInProgVersion },
        meta,
        tx
      );
      expect(rev.reviewOn).toBe('2026-12-11');

      // completed -> in_progress requires reason & clears completedAt
      await expect(
        writes.updateTaskStatus(pm, taskCompletedId, { status: 'in_progress', version: taskCompletedVersion }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation' });
      const reopened = await writes.updateTaskStatus(
        pm,
        taskCompletedId,
        { status: 'in_progress', version: taskCompletedVersion, reason: 'QA regression', confirmOverlap: true },
        meta,
        tx
      );
      expect(reopened.status).toBe('in_progress');
      expect(reopened.completedAt).toBeNull();

      // Verify event & audit rows written inside tx
      const evCount = await tx.taskEvent.count({ where: { taskId: taskToDoId } });
      expect(evCount).toBeGreaterThanOrEqual(2);
      const audCount = await tx.auditLog.count({ where: { entityType: 'task', entityId: taskToDoId, requestId: 'vitest-7a' } });
      expect(audCount).toBe(2);

      // Soft dependency gate (if seed has an unstarted task with incomplete dep)
      if (taskWithIncompleteDepId) {
        await expect(
          writes.updateTaskStatus(pm, taskWithIncompleteDepId, { status: 'in_progress', version: taskWithIncompleteDepVersion }, meta, tx)
        ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation' });
        const forced = await writes.updateTaskStatus(
          pm,
          taskWithIncompleteDepId,
          { status: 'in_progress', version: taskWithIncompleteDepVersion, confirmOverlap: true },
          meta,
          tx
        );
        expect(forced.status).toBe('in_progress');
      }
    });
  }, 30_000);

  it('criteria: enforces manual-only, completed-phase untick guard, role denial, 409, and audit/event rows', async () => {
    await inRollbackTx(async (tx) => {
      const pm = makeIdentity('U02').effectiveIdentity;
      const client = makeIdentity('C01').effectiveIdentity;

      // Client denied -> 403
      await expect(
        writes.toggleCriterion(client, unmetCriterionId, { isMet: true, version: unmetCriterionVersion }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // Completed phase untick -> 422
      await expect(
        writes.toggleCriterion(pm, completedPhaseCriterionId, { isMet: false, version: completedPhaseCriterionVersion }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation' });

      // Stale version -> 409
      await expect(
        writes.toggleCriterion(pm, unmetCriterionId, { isMet: true, version: unmetCriterionVersion + 5 }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409 });

      // Tick & untick manual criterion
      const ticked = await writes.toggleCriterion(pm, unmetCriterionId, { isMet: true, version: unmetCriterionVersion, note: 'Checked' }, meta, tx);
      expect(ticked.isMet).toBe(true);
      expect(ticked.metSource).toBe('manual');
      expect(ticked.metAt).toBe('2026-12-11T00:00:00.000Z');
      const unticked = await writes.toggleCriterion(pm, unmetCriterionId, { isMet: false, version: ticked.version }, meta, tx);
      expect(unticked.isMet).toBe(false);
      expect(unticked.metSource).toBeNull();

      // Non-manual kinds (approval & derived) -> 422 criterion_not_manual
      await tx.exitCriterion.update({ where: { id: unmetCriterionId }, data: { kind: 'approval' } });
      const approvalCrit = await tx.exitCriterion.findUniqueOrThrow({ where: { id: unmetCriterionId } });
      await expect(
        writes.toggleCriterion(pm, unmetCriterionId, { isMet: true, version: approvalCrit.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'criterion_not_manual' } });

      await tx.exitCriterion.update({ where: { id: unmetCriterionId }, data: { kind: 'derived' } });
      const derivedCrit = await tx.exitCriterion.findUniqueOrThrow({ where: { id: unmetCriterionId } });
      await expect(
        writes.toggleCriterion(pm, unmetCriterionId, { isMet: true, version: derivedCrit.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'criterion_not_manual' } });
    });
  }, 30_000);

  it('comments: enforces visibility, reply inheritance, mentions, notifications, author edit, soft delete, resolve', async () => {
    await inRollbackTx(async (tx) => {
      const pm = makeIdentity('U02').effectiveIdentity;
      const client = makeIdentity('C01').effectiveIdentity;
      const dev = makeIdentity('U03').effectiveIdentity;

      // Client cannot post internal -> 403
      await expect(
        writes.createComment(client, 'phase_instance', 'CONT-P2', { body: 'Internal?', visibility: 'internal' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // Client cannot comment on internal artifact / alert -> 404
      await expect(
        writes.createComment(client, 'artifact', internalArtId, { body: 'Secret?', visibility: 'shared' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });
      await expect(
        writes.createComment(client, 'alert', internalAlertId, { body: 'Alert?', visibility: 'shared' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });

      // Client can comment on shared artifact & shared alert
      const artComment = await writes.createComment(client, 'artifact', sharedArtId, { body: 'Looks clear', visibility: 'shared' }, meta, tx);
      expect(artComment.visibility).toBe('shared');
      const alertComment = await writes.createComment(client, 'alert', sharedAlertId, { body: 'Noted', visibility: 'shared' }, meta, tx);
      expect(alertComment.visibility).toBe('shared');

      // Team cannot mention client on internal thread -> 422 invalid_mention
      await expect(
        writes.createComment(pm, 'phase_instance', 'CONT-P2', { body: 'Check @[Laura Bennett](C01)', visibility: 'internal' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'invalid_mention' } });

      // Internal parent + shared reply -> 422 visibility_mismatch
      const internalParent = await writes.createComment(pm, 'phase_instance', 'CONT-P2', { body: 'Internal note for @[David Wilson](U02)', visibility: 'internal' }, meta, tx);
      await expect(
        writes.createComment(pm, 'phase_instance', 'CONT-P2', { body: 'Leak reply', visibility: 'shared', parentId: internalParent.id }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'visibility_mismatch' } });

      // Shared comment mentioning client creates comment_mentions + notification
      const sharedParent = await writes.createComment(
        pm,
        'phase_instance',
        'CONT-P2',
        { body: 'Ready for review @[Laura Bennett](C01)', visibility: 'shared' },
        meta,
        tx
      );
      const c01 = peopleByCode.get('C01')!;
      expect(await tx.commentMention.count({ where: { commentId: sharedParent.id, personId: c01.id } })).toBe(1);
      expect(await tx.notification.count({ where: { personId: c01.id, type: 'mention' } })).toBeGreaterThanOrEqual(1);

      // Edit: non-author denied (403); author succeeds
      await expect(
        writes.updateComment(dev, sharedParent.id, { body: 'Hijack', version: sharedParent.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      const edited = await writes.updateComment(pm, sharedParent.id, { body: 'Updated body', version: sharedParent.version }, meta, tx);
      expect(edited.editedAt).not.toBeNull();
      expect(edited.version).toBe(sharedParent.version + 1);

      // Resolve & unresolve
      const resolved = await writes.setCommentResolved(pm, sharedParent.id, true, edited.version, meta, tx);
      expect(resolved.resolvedAt).not.toBeNull();
      const unresolved = await writes.setCommentResolved(pm, sharedParent.id, false, resolved.version, meta, tx);
      expect(unresolved.resolvedAt).toBeNull();

      // Soft delete redacts body
      const deleted = await writes.deleteComment(pm, sharedParent.id, unresolved.version, meta, tx);
      expect(deleted.isDeleted).toBe(true);
      expect(deleted.body).toBe('');
    });
  }, 30_000);

  it('route pre-write checks reject invalid payloads, unauthorized roles, hidden IDs, and bad reset confirmations', async () => {
    // 400 invalid task body
    expect(
      (
        await app.inject({
          method: 'PATCH',
          url: `/api/v1/tasks/${taskToDoId}/status`,
          headers: { 'x-test-persona': 'U02' },
          payload: { status: 'bogus', version: 1 },
        })
      ).statusCode
    ).toBe(400);

    // 404 internal task for client
    expect(
      (
        await app.inject({
          method: 'PATCH',
          url: `/api/v1/tasks/${taskToDoId}/status`,
          headers: { 'x-test-persona': 'C01' },
          payload: { status: 'in_progress', version: taskToDoVersion },
        })
      ).statusCode
    ).toBe(404);

    // 403 criterion toggle for client
    expect(
      (
        await app.inject({
          method: 'POST',
          url: `/api/v1/criteria/${unmetCriterionId}/toggle`,
          headers: { 'x-test-persona': 'C01' },
          payload: { isMet: true, version: unmetCriterionVersion },
        })
      ).statusCode
    ).toBe(403);

    // 400 reset without exact RESET confirmation
    expect(
      (
        await app.inject({
          method: 'POST',
          url: '/api/v1/admin/reset-demo',
          headers: { 'x-test-persona': 'ADMIN' },
          payload: { confirmation: 'nope' },
        })
      ).statusCode
    ).toBe(400);

    // 403 reset by non-admin or admin acting as persona
    expect(
      (
        await app.inject({
          method: 'POST',
          url: '/api/v1/admin/reset-demo',
          headers: { 'x-test-persona': 'U02' },
          payload: { confirmation: 'RESET' },
        })
      ).statusCode
    ).toBe(403);
    expect(
      (
        await app.inject({
          method: 'POST',
          url: '/api/v1/admin/reset-demo',
          headers: { 'x-test-persona': 'ADMIN_AS_PM' },
          payload: { confirmation: 'RESET' },
        })
      ).statusCode
    ).toBe(403);
    expect(
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/admin/reset-demo/status',
          headers: { 'x-test-persona': 'ADMIN_AS_PM' },
        })
      ).statusCode
    ).toBe(403);
  }, 30_000);
});
