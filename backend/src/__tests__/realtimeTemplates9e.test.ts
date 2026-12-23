import { PrismaClient } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { OrgStructureService } from '../modules/org-structure/service.js';
import {
  canUserReceiveSignal,
  SupabaseRealtimeBroadcaster,
  type RealtimeEmitInput,
} from '../modules/realtime/broadcaster.js';
import { TemplatesService } from '../modules/templates/service.js';
import type { EffectiveIdentity } from '../plugins/auth.js';

const hasLiveDb = Boolean(process.env.DATABASE_URL);
const ROLLBACK_SENTINEL = '__STEP9E_TEST_ROLLBACK__';

function makeMeta(tag: string) {
  return { requestId: `req-9e-${tag}`, ip: '127.0.0.1', userAgent: 'vitest-9e' };
}

describe('Step 9E Part 1: Realtime Broadcast recipient filtering (pure)', () => {
  const projA = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const projB = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  const mod1 = '11111111-1111-4111-8111-111111111111';
  const mod2 = '22222222-2222-4222-8222-222222222222';
  const pAdmin = '00000000-0000-4000-8000-000000000001';
  const pPm = '00000000-0000-4000-8000-000000000002';
  const pClient = '00000000-0000-4000-8000-000000000003';

  const adminNoPersona = {
    id: 'u-admin',
    isPlatformAdmin: true,
    activePersonaId: null,
    linkedPersonId: null,
    memberships: [],
  };

  const adminViewingAsClient = {
    id: 'u-admin-client',
    isPlatformAdmin: true,
    activePersonaId: pClient,
    linkedPersonId: null,
    memberships: [
      {
        projectId: projA,
        personId: pClient,
        role: 'client_approver',
        status: 'active',
        removedAt: null,
        moduleRestricted: true,
        allowedModuleIds: [mod1],
      },
    ],
  };

  const pmOnA = {
    id: 'u-pm',
    isPlatformAdmin: false,
    activePersonaId: null,
    linkedPersonId: pPm,
    memberships: [
      {
        projectId: projA,
        personId: pPm,
        role: 'project_manager',
        status: 'active',
        removedAt: null,
        moduleRestricted: false,
        allowedModuleIds: [],
      },
    ],
  };

  const clientRestrictedOnA = {
    id: 'u-client',
    isPlatformAdmin: false,
    activePersonaId: null,
    linkedPersonId: pClient,
    memberships: [
      {
        projectId: projA,
        personId: pClient,
        role: 'client_viewer',
        status: 'active',
        removedAt: null,
        moduleRestricted: true,
        allowedModuleIds: [mod1],
      },
    ],
  };

  it('never sends internal-only, admin-only, or team-only signals to client personas (even admin viewing as client)', () => {
    const internalTask: RealtimeEmitInput = {
      type: 'task.updated',
      projectId: projA,
      moduleId: mod1,
      targetType: 'task',
      targetId: 't-1',
      visibility: 'internal',
    };
    const internalComment: RealtimeEmitInput = {
      type: 'comment.updated',
      projectId: projA,
      moduleId: mod1,
      targetType: 'comment',
      targetId: 'c-1',
      visibility: 'internal',
    };
    const templateEdit: RealtimeEmitInput = {
      type: 'template.updated',
      projectId: projA,
      targetType: 'template',
      targetId: 'tpl-1',
      visibility: 'internal',
      teamOnly: true,
    };
    const clientCrud: RealtimeEmitInput = {
      type: 'client.updated',
      projectId: null,
      targetType: 'client',
      targetId: 'cl-1',
      visibility: 'internal',
      adminOnly: true,
    };

    for (const sig of [internalTask, internalComment, templateEdit, clientCrud]) {
      expect(canUserReceiveSignal(adminNoPersona, sig)).toBe(true);
      expect(canUserReceiveSignal(adminViewingAsClient, sig)).toBe(false);
      expect(canUserReceiveSignal(clientRestrictedOnA, sig)).toBe(false);
    }

    expect(canUserReceiveSignal(pmOnA, internalTask)).toBe(true);
    expect(canUserReceiveSignal(pmOnA, templateEdit)).toBe(true);
    expect(canUserReceiveSignal(pmOnA, clientCrud)).toBe(false);
  });

  it('enforces project membership and module restrictions on shared signals', () => {
    const sharedMod1: RealtimeEmitInput = {
      type: 'criterion.updated',
      projectId: projA,
      moduleId: mod1,
      targetType: 'exit_criterion',
      targetId: 'cr-1',
      visibility: 'shared',
    };
    const sharedMod2: RealtimeEmitInput = {
      type: 'criterion.updated',
      projectId: projA,
      moduleId: mod2,
      targetType: 'exit_criterion',
      targetId: 'cr-2',
      visibility: 'shared',
    };
    const sharedProjB: RealtimeEmitInput = {
      type: 'phase.updated',
      projectId: projB,
      targetType: 'phase_instance',
      targetId: 'ph-2',
      visibility: 'shared',
    };

    expect(canUserReceiveSignal(clientRestrictedOnA, sharedMod1)).toBe(true);
    expect(canUserReceiveSignal(clientRestrictedOnA, sharedMod2)).toBe(false);
    expect(canUserReceiveSignal(clientRestrictedOnA, sharedProjB)).toBe(false);
    expect(canUserReceiveSignal(adminViewingAsClient, sharedMod1)).toBe(true);
    expect(canUserReceiveSignal(adminViewingAsClient, sharedMod2)).toBe(false);
    expect(canUserReceiveSignal(pmOnA, sharedProjB)).toBe(false);
    expect(canUserReceiveSignal(adminNoPersona, sharedProjB)).toBe(true);
    expect(canUserReceiveSignal({ ...adminNoPersona, linkedPersonId: pAdmin }, { ...sharedMod1, personIds: [pPm] })).toBe(false);
    expect(canUserReceiveSignal(pmOnA, { ...sharedMod1, personIds: [pPm] })).toBe(true);
  });

  it('publishes strictly signal-only payloads to private user:{uid} topics', async () => {
    type CapturedBroadcastBody = {
      messages?: Array<{ topic: string; event: string; private: boolean; payload: Record<string, unknown> }>;
    };
    const captured: { body: CapturedBroadcastBody | null } = { body: null };
    const mockPrisma = {
      user: {
        findMany: async () => [
          {
            id: 'u-admin',
            isPlatformAdmin: true,
            activePersonaId: null,
            linkedPerson: null,
            activePersona: null,
          },
          {
            id: 'u-client',
            isPlatformAdmin: false,
            activePersonaId: null,
            linkedPerson: {
              id: pClient,
              memberships: [
                {
                  projectId: projA,
                  personId: pClient,
                  role: 'client_viewer',
                  status: 'active',
                  removedAt: null,
                  moduleRestricted: false,
                  moduleAccess: [],
                },
              ],
            },
            activePersona: null,
          },
        ],
      },
    } as unknown as PrismaClient;

    const broadcaster = new SupabaseRealtimeBroadcaster(mockPrisma, {
      supabaseUrl: 'https://example.supabase.co',
      serviceRoleKey: 'test-key-only',
      fetchImpl: async (_url, init) => {
        captured.body = JSON.parse(String(init?.body ?? '{}')) as CapturedBroadcastBody;
        return new Response('{}', { status: 202 });
      },
    });

    const result = await broadcaster.publish({
      type: 'comment.updated',
      projectId: projA,
      targetType: 'comment',
      targetId: 'c-99',
      visibility: 'internal',
    });

    expect(result.sent).toBe(1);
    expect(result.recipients).toEqual(['u-admin']);
    expect(captured.body?.messages).toHaveLength(1);
    const msg = captured.body!.messages![0];
    expect(msg.topic).toBe('user:u-admin');
    expect(msg.event).toBe('signal');
    expect(msg.private).toBe(true);
    expect(Object.keys(msg.payload).sort()).toEqual(['projectId', 'targetId', 'targetType', 'type']);
  });
});

describe.skipIf(!hasLiveDb)('Step 9E live DB: RLS policy & S26 Templates', () => {
  let prisma: PrismaClient;
  let adminIdentity: EffectiveIdentity;
  let pmIdentity: EffectiveIdentity;
  let clientIdentity: EffectiveIdentity;
  let pr001Id: string;
  let cl001Id: string;

  beforeAll(async () => {
    prisma = new PrismaClient();
    const pr = await prisma.project.findUniqueOrThrow({ where: { code: 'PR-001' } });
    const cl = await prisma.client.findUniqueOrThrow({ where: { code: 'CL-001' } });
    pr001Id = pr.id;
    cl001Id = cl.id;

    const pmMember = await prisma.projectMember.findFirstOrThrow({
      where: { projectId: pr.id, role: 'project_manager', status: 'active', person: { code: { not: null } } },
      include: { person: true },
    });
    const clientMember = await prisma.projectMember.findFirstOrThrow({
      where: { projectId: pr.id, role: 'client_approver', status: 'active', person: { code: { not: null } } },
      include: { person: true },
    });
    const adminUser = await prisma.user.findFirstOrThrow({ where: { isPlatformAdmin: true, status: 'active' } });

    adminIdentity = {
      userId: adminUser.id,
      isPlatformAdmin: true,
      actingAs: false,
      persona: null,
      uiMode: 'team',
    };
    pmIdentity = {
      userId: adminUser.id,
      isPlatformAdmin: false,
      actingAs: true,
      persona: {
        id: pmMember.person.id,
        code: pmMember.person.code,
        displayName: pmMember.person.displayName,
        organisationName: pmMember.person.organisationName,
        jobTitle: pmMember.person.jobTitle,
        platformSide: 'vendor',
        defaultRoleLabel: 'Project Manager',
      },
      uiMode: 'team',
    };
    clientIdentity = {
      userId: adminUser.id,
      isPlatformAdmin: false,
      actingAs: true,
      persona: {
        id: clientMember.person.id,
        code: clientMember.person.code,
        displayName: clientMember.person.displayName,
        organisationName: clientMember.person.organisationName,
        jobTitle: clientMember.person.jobTitle,
        platformSide: 'client',
        defaultRoleLabel: 'Client Approver',
      },
      uiMode: 'client',
    };
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('enforces the single RLS policy on realtime.messages (own topic allowed, other refused, zero public policies)', async () => {
    const policies = await prisma.$queryRaw<
      Array<{ schemaname: string; tablename: string; policyname: string; cmd: string; roles: string[] }>
    >`SELECT schemaname, tablename, policyname, cmd, roles::text[] FROM pg_policies WHERE schemaname IN ('public', 'realtime')`;

    expect(policies.filter((p) => p.schemaname === 'public')).toHaveLength(0);
    const rtPolicies = policies.filter((p) => p.schemaname === 'realtime');
    expect(rtPolicies).toHaveLength(1);
    expect(rtPolicies[0].tablename).toBe('messages');
    expect(rtPolicies[0].cmd).toBe('SELECT');
    expect(rtPolicies[0].roles).toEqual(['authenticated']);

    const uidA = '11111111-1111-4111-8111-111111111111';
    const uidB = '22222222-2222-4222-8222-222222222222';
    await prisma.$transaction(async (tx) => {
      await tx.$executeRawUnsafe(`SELECT set_config('request.jwt.claims', '{"sub":"${uidA}","role":"authenticated"}', true)`);
      await tx.$executeRawUnsafe(`SELECT set_config('request.jwt.claim.sub', '${uidA}', true)`);
      await tx.$executeRawUnsafe(`SELECT set_config('realtime.topic', 'user:${uidA}', true)`);
      const own = await tx.$queryRawUnsafe<Array<{ ok: boolean }>>(
        `SELECT ((SELECT realtime.topic()) = ('user:' || (SELECT auth.uid())::text)) AS ok`
      );
      expect(own[0]?.ok).toBe(true);

      await tx.$executeRawUnsafe(`SELECT set_config('realtime.topic', 'user:${uidB}', true)`);
      const other = await tx.$queryRawUnsafe<Array<{ ok: boolean }>>(
        `SELECT ((SELECT realtime.topic()) = ('user:' || (SELECT auth.uid())::text)) AS ok`
      );
      expect(other[0]?.ok).toBe(false);
    });
  });

  it('supports S26 templates workflows, RBAC, versioning, future-only criteria, and unlinked project copy', async () => {
    const tplService = new TemplatesService(prisma);
    const orgService = new OrgStructureService(prisma);

    // Client persona blocked on all 3 template reads
    await expect(tplService.listStructureTemplates(clientIdentity)).rejects.toMatchObject({ statusCode: 403 });
    await expect(tplService.listDocumentTemplates(clientIdentity)).rejects.toMatchObject({ statusCode: 403 });
    await expect(tplService.getExitCriteriaDefaults(clientIdentity)).rejects.toMatchObject({ statusCode: 403 });

    const sysDocs = await tplService.listDocumentTemplates(pmIdentity);
    expect(sysDocs.items.filter((d) => d.scope === 'system')).toHaveLength(5);

    const sysStructs = await tplService.listStructureTemplates(adminIdentity);
    expect(sysStructs.items.filter((s) => s.scope === 'system')).toHaveLength(2);

    // PM cannot edit system document template or system exit criteria defaults
    await expect(
      tplService.updateDocumentTemplate(pmIdentity, sysDocs.items[0].id, { markdown: '# nope', version: sysDocs.items[0].version }, makeMeta('pm-sys-doc'))
    ).rejects.toMatchObject({ statusCode: 403 });
    await expect(
      tplService.upsertExitCriteriaDefaults(
        pmIdentity,
        { scope: 'system', phase: 'planning', items: [{ title: 'Blocked', kind: 'manual', required: true }] },
        makeMeta('pm-sys-crit')
      )
    ).rejects.toMatchObject({ statusCode: 403 });

    await prisma
      .$transaction(async (tx) => {
        // 1. PM saves PR-001 structure as custom template
        const saved = await tplService.saveProjectAsTemplate(
          pmIdentity,
          'PR-001',
          { name: 'Test 9E Saved Structure', description: 'Rollback test' },
          makeMeta('save-struct'),
          tx
        );
        expect(saved.scope).toBe('custom');
        expect(saved.categoryCount).toBe(4);
        expect(saved.moduleCount).toBe(10);

        // 2. Admin creates project from saved template (copies categories & modules, never linked)
        const webTpl = sysStructs.items.find((s) => s.name === 'Web application')!;
        const proj = await orgService.createProject(
          adminIdentity,
          cl001Id,
          { name: 'Test 9E Template Project', structureTemplateId: webTpl.id },
          makeMeta('proj-from-tpl'),
          tx
        );
        const copiedCats = await tx.category.count({ where: { projectId: proj.id } });
        const copiedMods = await tx.module.count({ where: { projectId: proj.id } });
        const copiedPhases = await tx.phaseInstance.count({ where: { projectId: proj.id, moduleId: { not: null } } });
        expect(copiedCats).toBe(webTpl.categoryCount);
        expect(copiedMods).toBe(webTpl.moduleCount);
        expect(copiedPhases).toBe(webTpl.moduleCount * 7);

        // Deleting custom template leaves project untouched
        const delRes = await tplService.deleteStructureTemplate(pmIdentity, saved.id, makeMeta('del-struct'), tx);
        expect(delRes.deleted).toBe(true);
        expect(await tx.category.count({ where: { projectId: proj.id } })).toBe(webTpl.categoryCount);

        // 3. PM clones system doc template to PR-001 and edits it (version bumps 1 -> 2)
        const cloned = await tplService.cloneDocumentTemplate(
          pmIdentity,
          sysDocs.items[0].id,
          { projectId: 'PR-001', name: 'PR-001 Feasibility Custom' },
          makeMeta('clone-doc'),
          tx
        );
        expect(cloned.scope).toBe('project');
        expect(cloned.templateVersion).toBe(1);

        const edited = await tplService.updateDocumentTemplate(
          pmIdentity,
          cloned.id,
          { markdown: '# Updated Feasibility\n\n{{summary}}', version: cloned.version },
          makeMeta('edit-doc'),
          tx
        );
        expect(edited.templateVersion).toBe(2);

        // 4. PM sets project exit criteria defaults for planning; existing PR-001 criteria unchanged; new module gets new defaults
        const beforeExistingCount = await tx.exitCriterion.count({ where: { projectId: pr001Id } });
        const customCrit = await tplService.upsertExitCriteriaDefaults(
          pmIdentity,
          {
            scope: 'project',
            projectId: pr001Id,
            phase: 'planning',
            items: [
              { title: 'Custom planning gate A', kind: 'manual', required: true },
              { title: 'Custom planning gate B', kind: 'approval', required: true },
            ],
          },
          makeMeta('edit-crit'),
          tx
        );
        expect(customCrit.itemCount).toBe(2);
        expect(await tx.exitCriterion.count({ where: { projectId: pr001Id } })).toBe(beforeExistingCount);

        const newMod = await orgService.createModule(
          pmIdentity,
          'PR-001',
          { name: 'Test 9E Future Module' },
          makeMeta('new-mod'),
          tx
        );
        const modPlanningCriteria = await tx.exitCriterion.findMany({
          where: { phaseInstance: { moduleId: newMod.id, phase: 'planning' } },
          orderBy: { position: 'asc' },
        });
        expect(modPlanningCriteria.map((c) => c.text)).toEqual([
          'Custom planning gate A',
          'Custom planning gate B',
        ]);

        throw new Error(ROLLBACK_SENTINEL);
      }, { maxWait: 10_000, timeout: 45_000 })
      .catch((err) => {
        if (!String(err).includes(ROLLBACK_SENTINEL)) throw err;
      });
  }, 45_000);
});
