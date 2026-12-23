import { Prisma, PrismaClient } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PhaseCrudService } from '../modules/phase-crud/service.js';
import { calcPhaseProgress } from '../modules/progress/calc.js';
import type { EffectiveIdentity } from '../plugins/auth.js';
import type { RequestMeta } from '../modules/writes/tx.js';

const ROLLBACK = Symbol('ROLLBACK');

const meta: RequestMeta = {
  requestId: 'req-test-9b2',
  ip: '127.0.0.1',
  userAgent: 'vitest',
  reason: 'Step 9B-2 tests',
};

describe('Step 9B-2 phase-tab CRUD (rolled-back transactions)', () => {
  const prisma = new PrismaClient();
  let adminId: EffectiveIdentity;
  let pmId: EffectiveIdentity;
  let devId: EffectiveIdentity;
  let clientId: EffectiveIdentity;
  let devPersonId: string;
  let pmPersonId: string;
  let projectId: string;
  let devPhaseId: string;
  let analysisPhaseId: string;
  let planningPhaseId: string;
  let designElementId: string;
  let testCaseId: string;

  async function inRollbackTx(fn: (tx: Prisma.TransactionClient) => Promise<void>) {
    try {
      await prisma.$transaction(
        async (tx) => {
          await fn(tx);
          throw ROLLBACK;
        },
        { maxWait: 10_000, timeout: 60_000 }
      );
    } catch (err) {
      if (err !== ROLLBACK) throw err;
    }
  }

  beforeAll(async () => {
    const [adminUser, project, pmMember, devMember, clientMember, designEl, testCase] = await Promise.all([
      prisma.user.findFirstOrThrow({ where: { isPlatformAdmin: true } }),
      prisma.project.findFirstOrThrow({ where: { code: 'PR-001' } }),
      prisma.projectMember.findFirstOrThrow({
        where: { project: { code: 'PR-001' }, role: 'project_manager', status: 'active' },
        include: { person: true },
      }),
      prisma.projectMember.findFirstOrThrow({
        where: { project: { code: 'PR-001' }, role: 'developer', status: 'active' },
        include: { person: true },
      }),
      prisma.projectMember.findFirstOrThrow({
        where: { project: { code: 'PR-001' }, role: 'client_approver', status: 'active' },
        include: { person: true },
      }),
      prisma.artifact.findFirstOrThrow({ where: { project: { code: 'PR-001' }, type: 'design_element', archivedAt: null } }),
      prisma.artifact.findFirstOrThrow({ where: { project: { code: 'PR-001' }, type: 'test_case', archivedAt: null } }),
    ]);

    projectId = project.id;
    pmPersonId = pmMember.personId;
    devPersonId = devMember.personId;
    designElementId = designEl.id;
    testCaseId = testCase.id;

    const [devPh, analysisPh, planPh] = await Promise.all([
      prisma.phaseInstance.findFirstOrThrow({ where: { projectId, module: { archivedAt: null }, phase: 'development' } }),
      prisma.phaseInstance.findFirstOrThrow({ where: { projectId, module: { archivedAt: null }, phase: 'analysis' } }),
      prisma.phaseInstance.findFirstOrThrow({ where: { projectId, module: { archivedAt: null }, phase: 'planning' } }),
    ]);
    devPhaseId = devPh.id;
    analysisPhaseId = analysisPh.id;
    planningPhaseId = planPh.id;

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
        id: pmMember.person.id,
        code: pmMember.person.code,
        displayName: pmMember.person.displayName,
        organisationName: pmMember.person.organisationName,
        jobTitle: pmMember.person.jobTitle,
        platformSide: 'vendor',
        defaultRoleLabel: pmMember.person.defaultRoleLabel,
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'team',
    };
    devId = {
      userId: adminUser.id,
      persona: {
        id: devMember.person.id,
        code: devMember.person.code,
        displayName: devMember.person.displayName,
        organisationName: devMember.person.organisationName,
        jobTitle: devMember.person.jobTitle,
        platformSide: 'vendor',
        defaultRoleLabel: devMember.person.defaultRoleLabel,
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'team',
    };
    clientId = {
      userId: adminUser.id,
      persona: {
        id: clientMember.person.id,
        code: clientMember.person.code,
        displayName: clientMember.person.displayName,
        organisationName: clientMember.person.organisationName,
        jobTitle: clientMember.person.jobTitle,
        platformSide: 'client',
        defaultRoleLabel: clientMember.person.defaultRoleLabel,
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode: 'client',
    };
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('creates, edits, archives tasks with RBAC, Share toggle, member validation, and 409 version checks', async () => {
    const svc = new PhaseCrudService(prisma);

    await inRollbackTx(async (tx) => {
      // Client cannot create task
      await expect(svc.createTask(clientId, devPhaseId, { title: 'Client task' }, meta, tx)).rejects.toMatchObject({
        statusCode: 403,
      });

      // Developer cannot create shared task
      await expect(
        svc.createTask(devId, devPhaseId, { title: 'Dev shared', visibility: 'shared' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // Non-member assignee rejected
      const outsider = await tx.person.create({
        data: { displayName: 'Outsider Test', email: 'outsider-9b2@example.com', platformSide: 'vendor' },
      });
      await expect(
        svc.createTask(pmId, devPhaseId, { title: 'Bad member', assigneeId: outsider.id }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'invalid_member' } });

      // Date range check
      await expect(
        svc.createTask(pmId, devPhaseId, { title: 'Bad dates', startDate: '2026-12-10', dueDate: '2026-12-01' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'invalid_date_range' } });

      // Developer creates internal task in own phase (development)
      const devTask = await svc.createTask(
        devId,
        devPhaseId,
        {
          title: 'Build 9B-2 task',
          description: 'Internal note',
          assigneeId: devPersonId,
          reviewerId: pmPersonId,
          priority: 'High',
          startDate: '2026-12-05',
          dueDate: '2026-12-15',
          estHours: 4.5,
        },
        meta,
        tx
      );
      expect(devTask.status).toBe('to_do');
      expect(devTask.visibility).toBe('internal');
      expect(devTask.estHours).toBe(4.5);

      // Developer cannot share existing task
      await expect(
        svc.updateTask(devId, devTask.id, { visibility: 'shared', version: devTask.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // PM shares and updates task
      const updated = await svc.updateTask(
        pmId,
        devTask.id,
        { title: 'Build 9B-2 task edited', visibility: 'shared', priority: 'Critical', version: devTask.version },
        meta,
        tx
      );
      expect(updated.title).toBe('Build 9B-2 task edited');
      expect(updated.visibility).toBe('shared');
      expect(updated.priority).toBe('Critical');
      expect(updated.version).toBeGreaterThan(devTask.version);

      // Stale version -> 409
      await expect(
        svc.updateTask(pmId, devTask.id, { title: 'Stale', version: devTask.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'version_conflict' });

      // Archive task
      const archived = await svc.updateTask(
        adminId,
        devTask.id,
        { archived: true, version: updated.version },
        meta,
        tx
      );
      expect(archived.isArchived).toBe(true);

      const audits = await tx.auditLog.count({
        where: { entityType: 'task', entityId: devTask.id },
      });
      expect(audits).toBe(3);
    });
  }, 60_000);

  it('adds, edits, reorders, and removes exit criteria without touching templates and updates dynamic progress', async () => {
    const svc = new PhaseCrudService(prisma);

    await inRollbackTx(async (tx) => {
      const tplBefore = await tx.exitCriteriaTemplate.count();
      const beforeList = await tx.exitCriterion.findMany({
        where: { phaseInstanceId: planningPhaseId },
        orderBy: { position: 'asc' },
      });

      // Developer cannot customize criteria
      await expect(svc.createCriterion(devId, planningPhaseId, { text: 'Nope' }, meta, tx)).rejects.toMatchObject({
        statusCode: 403,
      });

      // PM adds criterion
      const added = await svc.createCriterion(
        pmId,
        planningPhaseId,
        { text: 'Custom 9B-2 check', required: true },
        meta,
        tx
      );
      expect(added.position).toBe(beforeList.length + 1);
      expect(added.kind).toBe('manual');
      expect(added.required).toBe(true);

      // Edit text & required flag
      const edited = await svc.updateCriterion(
        pmId,
        added.id,
        { text: 'Custom 9B-2 check updated', required: false, version: added.version },
        meta,
        tx
      );
      expect(edited.text).toBe('Custom 9B-2 check updated');
      expect(edited.required).toBe(false);

      // Invalid reorder (missing id) -> 422
      await expect(
        svc.reorderCriteria(pmId, planningPhaseId, { criterionIds: [added.id] }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'invalid_order' } });

      // Move newly added criterion to position 1
      const desiredOrder = [added.id, ...beforeList.map((c) => c.id)];
      const reordered = await svc.reorderCriteria(pmId, planningPhaseId, { criterionIds: desiredOrder }, meta, tx);
      expect(reordered.items[0].id).toBe(added.id);
      expect(reordered.items[0].position).toBe(1);

      // Dynamic progress check (extra unmet criterion lowers denominator ratio)
      const metAfterAdd = reordered.items.filter((c) => c.isMet).length;
      const pctAfterAdd = calcPhaseProgress(metAfterAdd, reordered.items.length);

      // Remove added criterion
      const removed = await svc.deleteCriterion(adminId, added.id, meta, tx);
      expect(removed.deletedId).toBe(added.id);
      expect(removed.criteriaTotal).toBe(beforeList.length);
      const pctAfterRemove = calcPhaseProgress(removed.criteriaMet, removed.criteriaTotal);
      if (removed.criteriaMet > 0) {
        expect(pctAfterRemove).toBeGreaterThan(pctAfterAdd);
      }

      // Project-level templates remain completely untouched
      const tplAfter = await tx.exitCriteriaTemplate.count();
      expect(tplAfter).toBe(tplBefore);
    });
  }, 60_000);

  it('creates and edits requirements with auto REQ-n key, KB-oriented links, Share toggle, and milestones CRUD', async () => {
    const svc = new PhaseCrudService(prisma);

    await inRollbackTx(async (tx) => {
      // Client cannot create requirement
      await expect(svc.createRequirement(clientId, analysisPhaseId, { title: 'Nope' }, meta, tx)).rejects.toMatchObject({
        statusCode: 403,
      });

      // Dev cannot share requirement
      await expect(
        svc.createRequirement(devId, analysisPhaseId, { title: 'Shared req', visibility: 'shared' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // PM creates internal requirement with linked design element & test case
      const req1 = await svc.createRequirement(
        pmId,
        analysisPhaseId,
        {
          title: '9B-2 requirement',
          description: 'Must allow editing',
          priority: 'Must',
          acceptanceCriteria: 'Saves with optimistic locking',
          source: 'Stakeholder workshop',
          status: 'Active',
          designElementIds: [designElementId],
          testCaseIds: [testCaseId],
        },
        meta,
        tx
      );
      expect(req1.key).toMatch(/^REQ-\d+$/);
      expect(req1.visibility).toBe('internal');
      expect(req1.linksIn.some((l) => l.linkType === 'satisfied_by' && l.artifact.id === designElementId)).toBe(true);
      expect(req1.linksIn.some((l) => l.linkType === 'verifies' && l.artifact.id === testCaseId)).toBe(true);

      // Second requirement gets incremented REQ-n
      const req2 = await svc.createRequirement(pmId, analysisPhaseId, { title: '9B-2 second' }, meta, tx);
      const n1 = Number(req1.key.replace('REQ-', ''));
      const n2 = Number(req2.key.replace('REQ-', ''));
      expect(n2).toBe(n1 + 1);

      // Update requirement, share, and clear test link
      const updatedReq = await svc.updateRequirement(
        pmId,
        req1.id,
        {
          title: '9B-2 requirement updated',
          visibility: 'shared',
          testCaseIds: [],
          version: req1.version,
        },
        meta,
        tx
      );
      expect(updatedReq.title).toBe('9B-2 requirement updated');
      expect(updatedReq.visibility).toBe('shared');
      expect(updatedReq.linksIn.some((l) => l.linkType === 'verifies')).toBe(false);
      expect(updatedReq.linksIn.some((l) => l.linkType === 'satisfied_by')).toBe(true);

      // Editing non-requirement rejected
      await expect(
        svc.updateRequirement(pmId, designElementId, { title: 'Wrong type', version: 1 }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 422, details: { rule: 'unsupported_artifact_type' } });

      // Client cannot see internal req2 options for test_case
      const clientOpts = await svc.listArtifactOptions(clientId, projectId, 'design_element,test_case');
      expect(clientOpts.items.every((i) => i.type !== 'test_case' && i.visibility === 'shared')).toBe(true);

      // Milestones: dev cannot create project-level milestone
      await expect(
        svc.createMilestone(devId, projectId, { title: 'Project MS', dueDate: '2026-12-30' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // PM creates project-level milestone and edits to phase-linked
      const ms = await svc.createMilestone(
        pmId,
        projectId,
        { title: '9B-2 Milestone', dueDate: '2026-12-20' },
        meta,
        tx
      );
      expect(ms.scope).toBe('project');
      expect(ms.visibility).toBe('shared');
      expect(ms.code).toMatch(/^M\d+$/);

      const msEdited = await svc.updateMilestone(
        pmId,
        ms.id,
        { title: '9B-2 Milestone Done', dueDate: '2026-12-21', phaseInstanceId: planningPhaseId, status: 'done', version: ms.version },
        meta,
        tx
      );
      expect(msEdited.scope).toBe('phase');
      expect(msEdited.status).toBe('done');
      expect(msEdited.dueDate).toBe('2026-12-21');

      // Stale milestone version -> 409
      await expect(
        svc.updateMilestone(pmId, ms.id, { title: 'Stale', version: ms.version }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'version_conflict' });
    });
  }, 60_000);
});
