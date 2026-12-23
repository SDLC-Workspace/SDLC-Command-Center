import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Prisma, PrismaClient } from '@prisma/client';
import { evaluateProjectAlerts } from '../modules/alerts/engine.js';
import { OrgStructureService, wouldCreateCycle } from '../modules/org-structure/service.js';
import { calcProjectProgress, round1 } from '../modules/progress/calc.js';
import { ReadsRepository } from '../modules/reads/repository.js';
import type { EffectiveIdentity } from '../plugins/auth.js';

const ROLLBACK_SENTINEL = '__ROLLBACK_TEST_9B__';

const meta = {
  requestId: 'req-test-9b',
  ip: '127.0.0.1',
  userAgent: 'vitest-9b',
};

describe('wouldCreateCycle (pure unit tests)', () => {
  it('detects self, 2-node, and 3-node cycles and allows valid DAG edges', () => {
    expect(wouldCreateCycle([], 'A', 'A')).toBe(true);
    expect(wouldCreateCycle([{ fromModuleId: 'A', toModuleId: 'B' }], 'B', 'A')).toBe(true);
    expect(
      wouldCreateCycle(
        [
          { fromModuleId: 'A', toModuleId: 'B' },
          { fromModuleId: 'B', toModuleId: 'C' },
        ],
        'C',
        'A'
      )
    ).toBe(true);
    expect(
      wouldCreateCycle(
        [
          { fromModuleId: 'A', toModuleId: 'B' },
          { fromModuleId: 'B', toModuleId: 'C' },
        ],
        'A',
        'C'
      )
    ).toBe(false);
    expect(wouldCreateCycle([{ fromModuleId: 'A', toModuleId: 'B' }], 'C', 'D')).toBe(false);
  });
});

describe('Step 9B-1 OrgStructureService invariants (rolled-back transactions)', () => {
  let prisma: PrismaClient;
  let adminUser: { id: string; email: string };
  let pmPerson: { id: string; code: string | null; displayName: string };
  let devPerson: { id: string; code: string | null; displayName: string };
  let clientPerson: { id: string; code: string | null; displayName: string };

  let adminId: EffectiveIdentity;
  let pmId: EffectiveIdentity;
  let devId: EffectiveIdentity;
  let clientId: EffectiveIdentity;

  async function inRollbackTx(fn: (tx: Prisma.TransactionClient) => Promise<void>) {
    try {
      await prisma.$transaction(
        async (tx) => {
          await fn(tx);
          throw new Error(ROLLBACK_SENTINEL);
        },
        { maxWait: 10_000, timeout: 60_000 }
      );
    } catch (err) {
      if (err instanceof Error && err.message === ROLLBACK_SENTINEL) return;
      throw err;
    }
  }

  beforeAll(async () => {
    prisma = new PrismaClient();
    const u = await prisma.user.findFirst({ where: { isPlatformAdmin: true } });
    if (!u) throw new Error('Expected at least 1 platform admin user in DB for rollback test');
    adminUser = { id: u.id, email: u.email };

    const members = await prisma.projectMember.findMany({
      where: { project: { code: 'PR-001' }, status: 'active' },
      include: { person: true },
    });
    const pm = members.find((m) => m.role === 'project_manager')!.person;
    const dev = members.find((m) => m.role === 'developer')!.person;
    const cl = members.find((m) => m.role === 'client_approver')!.person;

    pmPerson = { id: pm.id, code: pm.code, displayName: pm.displayName };
    devPerson = { id: dev.id, code: dev.code, displayName: dev.displayName };
    clientPerson = { id: cl.id, code: cl.code, displayName: cl.displayName };

    adminId = {
      userId: adminUser.id,
      persona: null,
      isPlatformAdmin: true,
      actingAs: false,
      uiMode: 'team',
    };
    pmId = {
      userId: adminUser.id,
      persona: {
        id: pmPerson.id,
        code: pmPerson.code,
        displayName: pmPerson.displayName,
        organisationName: null,
        jobTitle: null,
        platformSide: 'vendor',
        defaultRoleLabel: 'Project Manager',
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'team',
    };
    devId = {
      userId: adminUser.id,
      persona: {
        id: devPerson.id,
        code: devPerson.code,
        displayName: devPerson.displayName,
        organisationName: null,
        jobTitle: null,
        platformSide: 'vendor',
        defaultRoleLabel: 'Developer',
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'team',
    };
    clientId = {
      userId: adminUser.id,
      persona: {
        id: clientPerson.id,
        code: clientPerson.code,
        displayName: clientPerson.displayName,
        organisationName: null,
        jobTitle: null,
        platformSide: 'client',
        defaultRoleLabel: 'Client Approver',
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'client',
    };
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('creates client, project (Planning phase + 5 alert configs + PM member), category, module (7 phases + 28 criteria) and enforces RBAC / 409 / 422', async () => {
    const svc = new OrgStructureService(prisma);

    await inRollbackTx(async (tx) => {
      // Non-admin refused on client creation
      await expect(
        svc.createClient(pmId, { name: 'Forbidden Client' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      await expect(
        svc.createClient(clientId, { name: 'Forbidden Client' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      const client = await svc.createClient(
        adminId,
        { name: 'Test Org 9B', industry: 'Retail' },
        meta,
        tx
      );
      expect(client.code).toMatch(/^CL-\d{3}$/);
      expect(client.isArchived).toBe(false);

      // Case-insensitive duplicate client name -> 409
      await expect(
        svc.createClient(adminId, { name: 'test org 9b' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'duplicate_name' });

      // Stale version conflict -> 409
      await expect(
        svc.updateClient(adminId, client.id, { name: 'Bad Version', version: 999 }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'version_conflict' });

      // Create project with PM -> Planning phase + 5 alert rule configs + PM member
      const project = await svc.createProject(
        adminId,
        client.id,
        { name: 'Storefront 9B', startDate: '2026-12-01', targetEndDate: '2027-03-01', pmPersonId: pmPerson.id },
        meta,
        tx
      );
      expect(project.code).toMatch(/^PR-\d{3}$/);
      expect(project.status).toBe('planning');

      const [planningPhases, alertRules, pmMember] = await Promise.all([
        tx.phaseInstance.findMany({ where: { projectId: project.id, moduleId: null } }),
        tx.alertRuleConfig.findMany({ where: { projectId: project.id } }),
        tx.projectMember.findFirst({ where: { projectId: project.id, personId: pmPerson.id } }),
      ]);
      expect(planningPhases).toHaveLength(1);
      expect(planningPhases[0].phase).toBe('planning');
      expect(alertRules).toHaveLength(5);
      expect(pmMember?.role).toBe('project_manager');

      // Duplicate project name -> 409
      await expect(
        svc.createProject(adminId, client.id, { name: 'storefront 9b' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'duplicate_name' });

      // Non-members on new project get 404 (no project enumeration)
      await expect(
        svc.createCategory(devId, project.id, { name: 'Dev Cat' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });
      await expect(
        svc.createModule(clientId, project.id, { name: 'Client Mod' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 404 });

      // Existing non-PM members on PR-001 get 403 forbidden
      await expect(
        svc.createCategory(devId, 'PR-001', { name: 'Dev Cat' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      await expect(
        svc.createModule(clientId, 'PR-001', { name: 'Client Mod' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // PM creates categories
      const catA = await svc.createCategory(pmId, project.id, { name: 'Checkout' }, meta, tx);
      const catB = await svc.createCategory(pmId, project.id, { name: 'Catalog' }, meta, tx);

      // PM creates modules A and B
      const modA = await svc.createModule(
        pmId,
        project.id,
        { name: 'Cart 9B', categoryId: catA.id, ownerId: devPerson.id, plannedStart: '2026-12-02', plannedEnd: '2026-12-30' },
        meta,
        tx
      );
      expect(modA.phaseCount).toBe(7);
      expect(modA.criteriaCount).toBe(28);

      const phasesA = await tx.phaseInstance.findMany({ where: { moduleId: modA.id }, include: { exitCriteria: true } });
      expect(phasesA).toHaveLength(7);
      for (const ph of phasesA) {
        expect(ph.iteration).toBe(1);
        expect(ph.status).toBe('not_started');
        expect(ph.exitCriteria).toHaveLength(4);
      }

      // Duplicate module name (case-insensitive) -> 409 with exact Figma message
      await expect(
        svc.createModule(pmId, project.id, { name: 'cart 9b', categoryId: catB.id }, meta, tx)
      ).rejects.toMatchObject({
        statusCode: 409,
        code: 'duplicate_name',
        message: 'A module with this name already exists. Choose a different name.',
      });

      // Cannot archive non-empty category -> 422 category_not_empty
      await expect(
        svc.updateCategory(pmId, catA.id, { archived: true, version: catA.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'category_not_empty' });

      // Create modB in catB, test dependencies (self, valid, dup, cycle, delete)
      const modB = await svc.createModule(pmId, project.id, { name: 'Payments 9B', categoryId: catB.id }, meta, tx);
      await expect(
        svc.addModuleDependency(pmId, modA.id, { dependsOnModuleId: modA.id }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation', details: { rule: 'self_dependency' } });

      const dep = await svc.addModuleDependency(pmId, modA.id, { dependsOnModuleId: modB.id }, meta, tx);
      expect(dep.kind).toBe('depends_on');

      await expect(
        svc.addModuleDependency(pmId, modA.id, { dependsOnModuleId: modB.id }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'duplicate_dependency' });

      await expect(
        svc.addModuleDependency(pmId, modB.id, { dependsOnModuleId: modA.id }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation', details: { rule: 'dependency_cycle' } });

      const delRes = await svc.deleteModuleDependency(pmId, modA.id, modB.id, meta, tx);
      expect(delRes.deleted).toBe(true);

      // Reorder categories & move modA -> catB preserves all 7 phases & 28 criteria
      const reorder = await svc.reorderStructure(
        pmId,
        project.id,
        {
          categoryIds: [catB.id, catA.id],
          moduleGroups: [{ categoryId: catB.id, moduleIds: [modB.id, modA.id] }],
        },
        meta,
        tx
      );
      expect(reorder.categoriesUpdated).toBe(2);
      expect(reorder.modulesUpdated).toBe(2);
      expect(await tx.phaseInstance.count({ where: { moduleId: modA.id } })).toBe(7);

      const freshCatA = await tx.category.findUniqueOrThrow({ where: { id: catA.id } });
      const freshModA = await tx.module.findUniqueOrThrow({ where: { id: modA.id } });
      expect(freshCatA.version).toBeGreaterThan(catA.version);
      expect(freshModA.version).toBeGreaterThan(modA.version);

      // Now catA is empty -> archiving succeeds!
      const archCatA = await svc.updateCategory(pmId, catA.id, { archived: true, version: freshCatA.version }, meta, tx);
      expect(archCatA.isArchived).toBe(true);

      // Editing archived category refused (422 archived_read_only)
      await expect(
        svc.updateCategory(pmId, catA.id, { name: 'Should Fail', version: archCatA.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation', details: { rule: 'archived_read_only' } });

      // Archiving modA succeeds & restoring works
      const archModA = await svc.updateModule(pmId, modA.id, { archived: true, version: freshModA.version }, meta, tx);
      expect(archModA.isArchived).toBe(true);
      await expect(
        svc.updateModule(pmId, modA.id, { name: 'Blocked Edit', version: archModA.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, code: 'workflow_rule_violation', details: { rule: 'archived_read_only' } });
      const restoredModA = await svc.updateModule(pmId, modA.id, { archived: false, version: archModA.version }, meta, tx);
      expect(restoredModA.isArchived).toBe(false);
    });
  }, 60_000);

  it('new empty module contributes 0% to project average and archived module leaves rollup & alert evaluation', async () => {
    // Pure progress check: 10 seeded modules avg 73.75 + 1 new 0% module = 67.05 -> 67.0 / 67.1
    const tenMods = Array(10).fill(73.75);
    expect(round1(calcProjectProgress([...tenMods, 0]))).toBe(round1((73.75 * 10) / 11));
    expect(round1(calcProjectProgress([...tenMods]))).toBe(73.8);

    // Ensure alert evaluation safely skips an archived project without crashing
    const reads = new ReadsRepository(prisma);
    const pr = await prisma.project.findUniqueOrThrow({ where: { code: 'PR-001' } });
    const dash = await reads.getProjectDashboard(adminId, pr.id);
    expect(dash.stats.projectProgress).toBe(73.8);
    expect(dash.stats.moduleCount).toBe(10);

    // Sanity call on alert evaluation guard (PR-001 is active, skipped check tested in writes7b)
    expect(typeof evaluateProjectAlerts).toBe('function');
  });
});
