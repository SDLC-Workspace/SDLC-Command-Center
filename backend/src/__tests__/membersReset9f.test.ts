import { PrismaClient } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import {
  beginResetEvaluationHold,
  endResetEvaluationHold,
  evaluateProjectAlerts,
  resetEvaluationHoldStateForTest,
} from '../modules/alerts/engine.js';
import { MembersService } from '../modules/members/service.js';
import { ReadsRepository } from '../modules/reads/repository.js';
import { canUserReceiveSignal } from '../modules/realtime/broadcaster.js';
import { ResetDemoService } from '../modules/writes/reset.service.js';
import type { EffectiveIdentity } from '../plugins/auth.js';

const hasLiveDb = Boolean(process.env.DATABASE_URL);
const ROLLBACK_SENTINEL = '__STEP9F_TEST_ROLLBACK__';

function makeMeta(tag: string) {
  return { requestId: `req-9f-${tag}`, ip: '127.0.0.1', userAgent: 'vitest-9f' };
}

describe.skipIf(!hasLiveDb)('Step 9F: Member management & Reset race fix', () => {
  let prisma: PrismaClient;
  let adminUser: { id: string; email: string; displayName: string };
  let pr001Id: string;
  let adminIdentity: EffectiveIdentity;
  let pmIdentity: EffectiveIdentity;
  let devIdentity: EffectiveIdentity;
  let clientIdentity: EffectiveIdentity;
  let pmMemberId: string;
  let devMemberId: string;
  let devPersonId: string;
  let modHomeId: string;

  beforeAll(async () => {
    prisma = new PrismaClient();
    adminUser = await prisma.user.findFirstOrThrow({ where: { isPlatformAdmin: true, status: 'active' } });
    const pr = await prisma.project.findUniqueOrThrow({ where: { code: 'PR-001' } });
    pr001Id = pr.id;
    const mod = await prisma.module.findFirstOrThrow({ where: { projectId: pr.id, code: 'HOME' } });
    modHomeId = mod.id;

    const pmM = await prisma.projectMember.findFirstOrThrow({
      where: { projectId: pr.id, role: 'project_manager', status: 'active', person: { code: { not: null } } },
      include: { person: true },
    });
    const devM = await prisma.projectMember.findFirstOrThrow({
      where: { projectId: pr.id, role: 'developer', status: 'active', person: { code: { not: null } } },
      include: { person: true },
    });
    const cliM = await prisma.projectMember.findFirstOrThrow({
      where: { projectId: pr.id, role: 'client_approver', status: 'active', person: { code: { not: null } } },
      include: { person: true },
    });

    pmMemberId = pmM.id;
    devMemberId = devM.id;
    devPersonId = devM.personId;

    adminIdentity = { userId: adminUser.id, isPlatformAdmin: true, actingAs: false, persona: null, uiMode: 'team' };
    const toPersona = (p: typeof pmM.person, label: string, side: 'vendor' | 'client') => ({
      id: p.id,
      code: p.code,
      displayName: p.displayName,
      organisationName: p.organisationName,
      jobTitle: p.jobTitle,
      platformSide: side,
      defaultRoleLabel: label,
    });
    pmIdentity = { userId: adminUser.id, isPlatformAdmin: false, actingAs: true, persona: toPersona(pmM.person, 'Project Manager', 'vendor'), uiMode: 'team' };
    devIdentity = { userId: adminUser.id, isPlatformAdmin: false, actingAs: true, persona: toPersona(devM.person, 'Developer', 'vendor'), uiMode: 'team' };
    clientIdentity = { userId: adminUser.id, isPlatformAdmin: false, actingAs: true, persona: toPersona(cliM.person, 'Client Approver', 'client'), uiMode: 'client' };
  });

  afterAll(async () => {
    resetEvaluationHoldStateForTest();
    await prisma.$disconnect();
  });

  it('enforces RBAC, self-protection, last-PM guard, phaseRights preservation, removal effects, leakage & reactivation', async () => {
    const svc = new MembersService(prisma);

    // Non-managers denied
    await expect(
      svc.updateMember(devIdentity, 'PR-001', devMemberId, { role: 'tester', version: 1 }, makeMeta('dev-denied'))
    ).rejects.toMatchObject({ statusCode: 403 });
    await expect(
      svc.updateMember(clientIdentity, 'PR-001', devMemberId, { role: 'tester', version: 1 }, makeMeta('cli-denied'))
    ).rejects.toMatchObject({ statusCode: 403 });

    // Self-change & self-remove refused
    await expect(
      svc.updateMember(pmIdentity, 'PR-001', pmMemberId, { role: 'developer', version: 1 }, makeMeta('self-role'))
    ).rejects.toMatchObject({ statusCode: 422, details: expect.objectContaining({ rule: 'self_modification_forbidden' }) });
    await expect(
      svc.removeMember(pmIdentity, 'PR-001', pmMemberId, 1, makeMeta('self-rm'))
    ).rejects.toMatchObject({ statusCode: 422, details: expect.objectContaining({ rule: 'self_modification_forbidden' }) });

    await prisma
      .$transaction(async (tx) => {
        // Ensure phaseRights survive role/module edits
        const origPhaseRights = { design: { canEdit: true } };
        await tx.projectMember.update({
          where: { id: devMemberId },
          data: { phaseRights: origPhaseRights },
        });
        const seededDev = await tx.projectMember.findUniqueOrThrow({ where: { id: devMemberId } });

        // Last PM guard: Admin cannot demote/remove the only active PM on PR-001
        const activePms = await tx.projectMember.count({
          where: { projectId: pr001Id, role: 'project_manager', status: 'active', removedAt: null },
        });
        if (activePms === 1) {
          const pmRow = await tx.projectMember.findUniqueOrThrow({ where: { id: pmMemberId } });
          await expect(
            svc.updateMember(adminIdentity, 'PR-001', pmMemberId, { role: 'developer', version: pmRow.version }, makeMeta('last-pm-demote'), tx)
          ).rejects.toMatchObject({ statusCode: 422, details: expect.objectContaining({ rule: 'last_project_manager' }) });
          await expect(
            svc.removeMember(adminIdentity, 'PR-001', pmMemberId, pmRow.version, makeMeta('last-pm-rm'), tx)
          ).rejects.toMatchObject({ statusCode: 422, details: expect.objectContaining({ rule: 'last_project_manager' }) });
        }

        // Optimistic concurrency 409
        await expect(
          svc.updateMember(pmIdentity, 'PR-001', devMemberId, { role: 'tester', version: seededDev.version + 99 }, makeMeta('stale'), tx)
        ).rejects.toMatchObject({ statusCode: 409, code: 'version_conflict' });

        // Valid role + module restriction update preserves phaseRights
        const updated = await svc.updateMember(
          pmIdentity,
          'PR-001',
          devMemberId,
          { role: 'tester', moduleRestricted: true, moduleIds: [modHomeId], version: seededDev.version },
          makeMeta('role-upd'),
          tx
        );
        expect(updated.role).toBe('tester');
        expect(updated.moduleRestricted).toBe(true);
        expect(updated.allowedModuleIds).toEqual([modHomeId]);
        expect(updated.version).toBeGreaterThan(seededDev.version);

        const afterEdit = await tx.projectMember.findUniqueOrThrow({ where: { id: devMemberId } });
        expect(afterEdit.phaseRights).toEqual(origPhaseRights);

        // Soft removal lists open tasks (no silent change) and ends Realtime eligibility
        const removedRes = await svc.removeMember(pmIdentity, 'PR-001', devMemberId, updated.version, makeMeta('rm-dev'), tx);
        expect(removedRes.member.status).toBe('removed');
        expect(removedRes.member.isFormerMember).toBe(true);
        expect(Array.isArray(removedRes.openTasks)).toBe(true);

        // Confirm Realtime pure predicate excludes removed member immediately
        expect(
          canUserReceiveSignal(
            {
              id: 'u-dev',
              isPlatformAdmin: false,
              activePersonaId: null,
              linkedPersonId: devPersonId,
              memberships: [
                {
                  projectId: pr001Id,
                  personId: devPersonId,
                  role: 'tester',
                  status: 'removed',
                  removedAt: new Date(),
                  moduleRestricted: false,
                  allowedModuleIds: [],
                },
              ],
            },
            { type: 'criterion.updated', projectId: pr001Id, targetType: 'exit_criterion', targetId: 'x', visibility: 'shared' }
          )
        ).toBe(false);

        // Reactivation restores active status cleanly
        const reactivated = await svc.reactivateMember(
          pmIdentity,
          'PR-001',
          devMemberId,
          { role: 'developer', version: removedRes.member.version },
          makeMeta('react-dev'),
          tx
        );
        expect(reactivated.status).toBe('active');
        expect(reactivated.removedAt).toBeNull();
        expect(reactivated.role).toBe('developer');

        throw new Error(ROLLBACK_SENTINEL);
      }, { maxWait: 10_000, timeout: 45_000 })
      .catch((err) => {
        if (!String(err).includes(ROLLBACK_SENTINEL)) throw err;
      });

    // Verify reads repo returns 404/403 when persona has no active membership (e.g. non-member outsider)
    const repo = new ReadsRepository(prisma);
    await expect(
      repo.getProjectDashboard(
        {
          userId: adminUser.id,
          isPlatformAdmin: false,
          actingAs: true,
          persona: {
            id: '00000000-0000-4000-8000-999999999999',
            code: null,
            displayName: 'Removed Outsider',
            organisationName: null,
            jobTitle: null,
            platformSide: 'client',
            defaultRoleLabel: 'Client Viewer',
          },
          uiMode: 'client',
        },
        'PR-001'
      )
    ).rejects.toMatchObject({ statusCode: 404 });
  }, 60_000);

  it('HTTP routes enforce 400 validation and 403 for clients', async () => {
    const app = await buildApp({
      db: prisma,
      logger: false,
      testIdentityResolver: async (req) => {
        const hdr = req.headers['x-test-role'];
        if (hdr === 'client') {
          return {
            realIdentity: {
              userId: adminUser.id,
              email: adminUser.email,
              displayName: adminUser.displayName,
              isPlatformAdmin: false,
              canSwitchPersona: false,
              allowlistPerson: clientIdentity.persona,
            },
            effectiveIdentity: clientIdentity,
          };
        }
        return null;
      },
    });
    try {
      const r1 = await app.inject({
        method: 'PATCH',
        url: `/api/v1/projects/PR-001/members/${devMemberId}`,
        headers: { 'x-test-role': 'client' },
        payload: { role: 'tester', version: 1 },
      });
      expect(r1.statusCode).toBe(403);

      const r2 = await app.inject({
        method: 'DELETE',
        url: `/api/v1/projects/PR-001/members/${devMemberId}`,
        headers: { 'x-test-role': 'client' },
      });
      expect(r2.statusCode).toBe(400);
    } finally {
      await app.close();
    }
  });

  it('Reset hold blocks new alert evaluations and concurrent Reset + eval yields exactly 7 alerts and 92/92', async () => {
    // 1. In-process hold skips evaluation immediately with zero DB mutations
    beginResetEvaluationHold();
    try {
      const skipped = await evaluateProjectAlerts(prisma, pr001Id);
      expect(skipped.skipped).toBe(true);
      expect(skipped.created).toBe(0);
    } finally {
      endResetEvaluationHold(0);
    }

    // 2. Fire Reset + concurrent evaluation together
    const resetSvc = new ResetDemoService(prisma);
    resetSvc.startReset(adminIdentity, makeMeta('race-reset'));
    const concurrentEval = await evaluateProjectAlerts(prisma, pr001Id);
    expect(concurrentEval.skipped).toBe(true);

    await resetSvc.waitForIdle();
    const status = resetSvc.getStatus(adminIdentity);
    expect(status.status).toBe('succeeded');
    expect(status.reconciliation?.passed).toBe(92);
    expect(status.reconciliation?.failed).toBe(0);
    expect(await prisma.alert.count()).toBe(7);

    // 3. Cooldown (10s) still blocks trailing evaluations immediately after Reset finishes
    const trailingEval = await evaluateProjectAlerts(prisma, pr001Id);
    expect(trailingEval.skipped).toBe(true);

    resetEvaluationHoldStateForTest();
  }, 120_000);
});
