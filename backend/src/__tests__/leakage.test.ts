import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import type { EffectiveIdentity, RealIdentity } from '../plugins/auth.js';

const hasLiveDb = Boolean(process.env.DATABASE_URL);

describe('Test-only identity injection production guard', () => {
  it('throws SECURITY VIOLATION if testIdentityResolver is supplied with NODE_ENV=production', async () => {
    const prev = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    try {
      await expect(
        buildApp({
          logger: false,
          verifyJwt: async () => {
            throw new Error('unused');
          },
          testIdentityResolver: async () => null,
        })
      ).rejects.toThrow(/SECURITY VIOLATION/);
    } finally {
      process.env.NODE_ENV = prev;
    }
  });
});

describe.skipIf(!hasLiveDb)('Live DB: RBAC leakage, Step 4 parity, query counts, timings', () => {
  let queryCount = 0;
  const dbUrlWithLimit = (() => {
    const raw = process.env.DATABASE_URL!;
    const u = new URL(raw);
    u.searchParams.set('connection_limit', '3');
    u.searchParams.set('pool_timeout', '30');
    return u.toString();
  })();
  const prisma = new PrismaClient({
    datasources: { db: { url: dbUrlWithLimit } },
    log: [
      { emit: 'event', level: 'query' },
      { emit: 'event', level: 'error' },
    ],
  });
  prisma.$on('query', (e) => {
    // Ignore Prisma pool liveness pings ("SELECT 1") emitted under parallel pool contention
    if (e.query.trim() === 'SELECT 1') return;
    queryCount += 1;
  });
  prisma.$on('error', (e) => {
    console.error('PRISMA_ERR:', e.message);
  });

  const personByCode = new Map<string, { id: string; code: string; displayName: string; organisationName: string | null; jobTitle: string | null; platformSide: string; defaultRoleLabel: string | null }>();
  let app: Awaited<ReturnType<typeof buildApp>>;
  let restrictedMemberId: string | null = null;
  let homeModuleId: string | null = null;
  let internalDocId = '';
  let internalAlertId = '';
  let sharedAlertId = '';
  let internalDefectId = '';

  async function asPersona(code: string) {
    if (code === 'ADMIN') {
      const real: RealIdentity = {
        userId: '00000000-0000-0000-0000-000000000001',
        email: 'admin@test.example.com',
        displayName: 'Platform Admin',
        isPlatformAdmin: true,
        canSwitchPersona: true,
        allowlistPerson: null,
      };
      const eff: EffectiveIdentity = { userId: real.userId, persona: null, isPlatformAdmin: true, actingAs: false, uiMode: 'team' };
      return { realIdentity: real, effectiveIdentity: eff };
    }
    const p = personByCode.get(code)!;
    const side: 'vendor' | 'client' = p.platformSide === 'client' ? 'client' : 'vendor';
    const real: RealIdentity = {
      userId: `00000000-0000-0000-0000-${p.id.slice(-12)}`,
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
    const eff: EffectiveIdentity = {
      userId: real.userId,
      persona: real.allowlistPerson,
      isPlatformAdmin: false,
      actingAs: false,
      uiMode: side === 'client' ? 'client' : 'team',
    };
    return { realIdentity: real, effectiveIdentity: eff };
  }

  async function callAs(personaCode: string, url: string) {
    queryCount = 0;
    const start = performance.now();
    const res = await app.inject({
      method: 'GET',
      url,
      headers: { 'x-test-persona': personaCode },
    });
    const ms = performance.now() - start;
    return { res, queries: queryCount, ms, bytes: Buffer.byteLength(res.body, 'utf8') };
  }

  beforeAll(async () => {
    const people = await prisma.person.findMany({
      select: { id: true, code: true, displayName: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true },
    });
    for (const p of people) if (p.code) personByCode.set(p.code, { ...p, code: p.code });

    const budDoc = await prisma.artifact.findFirstOrThrow({ where: { code: 'PCW-BUD-001' }, select: { id: true } });
    internalDocId = budDoc.id;
    const intAlert = await prisma.alert.findFirstOrThrow({ where: { sharedWithClient: false }, select: { id: true } });
    internalAlertId = intAlert.id;
    const shAlert = await prisma.alert.findFirstOrThrow({ where: { sharedWithClient: true }, select: { id: true } });
    sharedAlertId = shAlert.id;
    const defArt = await prisma.artifact.findFirstOrThrow({ where: { type: 'defect' }, select: { id: true } });
    internalDefectId = defArt.id;

    // Temporarily restrict C05 (Nadia Farouk) to HOME only — cleanly reverted in afterAll
    const home = await prisma.module.findFirstOrThrow({ where: { code: 'HOME' }, select: { id: true } });
    homeModuleId = home.id;
    const c05 = personByCode.get('C05')!;
    const mem = await prisma.projectMember.findFirstOrThrow({ where: { personId: c05.id }, select: { id: true } });
    restrictedMemberId = mem.id;
    await prisma.projectMember.update({ where: { id: mem.id }, data: { moduleRestricted: true } });
    await prisma.memberModuleAccess.upsert({
      where: { projectMemberId_moduleId: { projectMemberId: mem.id, moduleId: home.id } },
      update: {},
      create: { projectMemberId: mem.id, moduleId: home.id },
    });

    app = await buildApp({
      db: prisma as unknown as PrismaClient,
      logger: false,
      verifyJwt: async () => {
        throw new Error('unused in live RBAC test');
      },
      testIdentityResolver: async (req) => {
        const code = req.headers['x-test-persona'];
        if (typeof code !== 'string') return null;
        return asPersona(code);
      },
    });
  }, 30_000);

  afterAll(async () => {
    try {
      if (restrictedMemberId && homeModuleId) {
        await prisma.memberModuleAccess.deleteMany({ where: { projectMemberId: restrictedMemberId } });
        await prisma.projectMember.update({ where: { id: restrictedMemberId }, data: { moduleRestricted: false } });
      }
    } finally {
      if (app) await app.close();
      await prisma.$disconnect();
    }
  }, 30_000);

  it('returns exact Step 4 parity numbers for Admin and PM (U02)', async () => {
    for (const who of ['ADMIN', 'U02']) {
      const { res } = await callAs(who, '/api/v1/projects/PR-001/dashboard');
      expect(res.statusCode).toBe(200);
      const body = res.json();
      expect(body.stats.projectProgress, who).toBe(73.8);
      expect(body.stats.projectProgressExact, who).toBe(73.75);
      expect(body.stats.openAlerts, who).toBe(6);
      expect(body.stats.pendingApprovals, who).toBe(3);
      expect(body.stats.tasksByStatus, who).toEqual({
        not_started: 2,
        to_do: 5,
        in_progress: 10,
        under_review: 2,
        blocked: 1,
        completed: 74,
        on_hold: 1,
      });
      expect(body.stats.overdueTaskCodes, who).toEqual(['PCW-T070', 'PCW-T080']);
      expect(body.stats.blockedTaskCodes, who).toEqual(['PCW-T080']);
      expect(body.stats.delayedPhaseCount, who).toBe(3);
      expect(body.categoryRollups.map((c: { name: string; progress: number }) => [c.name, c.progress])).toEqual([
        ['Corporate Information', 80.6],
        ['Brands & Communication', 58.3],
        ['User Experience', 72.9],
        ['Platform & Infrastructure', 87.5],
      ]);
      expect(body.phaseWiseProgress.map((p: { progress: number }) => p.progress)).toEqual([
        100, 97.5, 97.5, 67.5, 47.5, 32.5,
      ]);
    }
  }, 30_000);

  it('leaks ZERO internal rows to Client Approver (C01) & Client Viewer (C04), returns 404 on internal IDs, 403 on internal routes', async () => {
    const dbInternalDocs = await prisma.artifact.count({ where: { visibility: 'internal' } });
    const dbSharedDocs = await prisma.artifact.count({ where: { visibility: 'shared' } });
    const dbInternalAlerts = await prisma.alert.count({ where: { sharedWithClient: false } });
    const dbSharedAlerts = await prisma.alert.count({ where: { sharedWithClient: true } });

    const dbDocTotal = await prisma.artifact.count({ where: { type: { in: ['document', 'file', 'link', 'design_file'] }, archivedAt: null } });
    expect(dbDocTotal).toBe(71);
    const teamLibRes = (await callAs('U02', '/api/v1/projects/PR-001/library?limit=200')).res;
    expect(teamLibRes.statusCode).toBe(200);
    expect(teamLibRes.json().items.length).toBe(71);
    expect(teamLibRes.json().nextCursor).toBeNull();
    expect(teamLibRes.json().items.every((i: { type: string }) => ['document', 'file', 'link', 'design_file'].includes(i.type))).toBe(true);
    expect(dbInternalDocs).toBe(117);
    expect(dbSharedDocs).toBe(234);
    expect(dbInternalAlerts).toBe(5);
    expect(dbSharedAlerts).toBe(2);

    for (const client of ['C01', 'C04']) {
      // Admin-only routes -> 403
      expect((await callAs(client, '/api/v1/clients')).res.statusCode).toBe(403);
      expect((await callAs(client, '/api/v1/clients/CL-001/dashboard')).res.statusCode).toBe(403);
      // Team-only routes -> 403
      expect((await callAs(client, '/api/v1/projects/PR-001/risks')).res.statusCode).toBe(403);
      expect((await callAs(client, '/api/v1/projects/PR-001/budget')).res.statusCode).toBe(403);
      expect((await callAs(client, '/api/v1/projects/PR-001/members')).res.statusCode).toBe(403);
      expect((await callAs(client, '/api/v1/phases/HOME-P7/monitoring')).res.statusCode).toBe(403);

      // Direct internal IDs -> 404 (no existence leak!)
      expect((await callAs(client, `/api/v1/artifacts/${internalDocId}`)).res.statusCode).toBe(404);
      expect((await callAs(client, `/api/v1/artifacts/${internalDocId}/versions/1`)).res.statusCode).toBe(404);
      expect((await callAs(client, `/api/v1/artifacts/${internalDefectId}`)).res.statusCode).toBe(404);
      expect((await callAs(client, `/api/v1/alerts/${internalAlertId}`)).res.statusCode).toBe(404);

      // Shared alert is visible WITH redacted fallback text (no internal title/ruleKey/detail)
      const shAlertRes = (await callAs(client, `/api/v1/alerts/${sharedAlertId}`)).res;
      expect(shAlertRes.statusCode).toBe(200);
      expect(shAlertRes.json().clientText).toBe('Shared delivery notice — contact your project manager for details.');
      expect(shAlertRes.json().ruleKey).toBeNull();
      expect(shAlertRes.json().detail).toBeNull();

      // Alerts list returns ONLY the 2 shared alerts
      const alertsList = (await callAs(client, '/api/v1/projects/PR-001/alerts?limit=200')).res.json();
      expect(alertsList.items.length).toBe(dbSharedAlerts);
      expect(alertsList.items.every((a: { sharedWithClient: boolean }) => a.sharedWithClient)).toBe(true);

      // Library returns ONLY document-type shared artifacts (69 for clients; 71 for team)
      const lib1 = (await callAs(client, '/api/v1/projects/PR-001/library?limit=200')).res;
      expect(lib1.statusCode).toBe(200);
      const libBody = lib1.json();
      expect(libBody.items.length).toBe(69);
      expect(libBody.nextCursor).toBeNull();
      expect(libBody.items.every((i: { visibility: string }) => i.visibility === 'shared')).toBe(true);
      expect(libBody.items.every((i: { type: string }) => ['document', 'file', 'link', 'design_file'].includes(i.type))).toBe(true);

      // Library strictly rejects non-document artifact types
      expect((await callAs(client, '/api/v1/projects/PR-001/library?type=requirement')).res.statusCode).toBe(400);

      // Step 7A new read endpoints: zero leakage for clients
      expect((await callAs(client, `/api/v1/artifacts/${internalDocId}/comments`)).res.statusCode).toBe(404);
      expect((await callAs(client, `/api/v1/alerts/${internalAlertId}/comments`)).res.statusCode).toBe(404);
      expect((await callAs(client, `/api/v1/mentionables?targetType=phase_instance&targetId=CONT-P2&visibility=internal`)).res.statusCode).toBe(403);
      const clientMentionables = (await callAs(client, `/api/v1/mentionables?targetType=phase_instance&targetId=CONT-P2&visibility=shared`)).res;
      expect(clientMentionables.statusCode).toBe(200);
      expect(clientMentionables.json().items.every((p: { email: string | null }) => p.email === null)).toBe(true);
      expect((await callAs(client, '/api/v1/admin/reset-demo/status')).res.statusCode).toBe(403);

      // Tasks (all 95 internal) -> empty list with reason
      const tasksRes = (await callAs(client, '/api/v1/phases/CONT-P2/tasks')).res.json();
      expect(tasksRes.items).toEqual([]);
      expect(tasksRes.reason).toBe('no_shared_items');

      // Internal-only tabs hidden in phase detail availableTabs
      const phaseRes = (await callAs(client, '/api/v1/phases/HOME-P5')).res.json();
      expect(phaseRes.availableTabs).not.toContain('defects');

      // Meetings: client sees ONLY the 9 shared meetings (COM-04 and COM-10 excluded)
      const meetingsRes = (await callAs(client, '/api/v1/projects/PR-001/meetings')).res;
      expect(meetingsRes.statusCode).toBe(200);
      expect(meetingsRes.json().items.length).toBe(9);
      expect(meetingsRes.json().items.every((m: { visibility: string }) => m.visibility === 'shared')).toBe(true);

      // Milestones + timeline union: 14 shared milestones on PROJECT-P1
      const msRes = (await callAs(client, '/api/v1/phases/PROJECT-P1/milestones')).res;
      expect(msRes.statusCode).toBe(200);
      expect(msRes.json().items.length).toBe(14);
      expect(msRes.json().timeline.length).toBeGreaterThanOrEqual(14);

      // Step 6B Part B: Module overview new fields (isArchived, recentActivity visibility, members email/phases redacted)
      const modOv = (await callAs(client, '/api/v1/modules/CONT/overview')).res;
      expect(modOv.statusCode).toBe(200);
      const ovBody = modOv.json();
      expect(typeof ovBody.isArchived).toBe('boolean');
      expect(ovBody.isArchived).toBe(false);
      expect(ovBody.recentActivity.every((ev: { visibility: string }) => ev.visibility === 'shared')).toBe(true);
      expect(ovBody.members.length).toBeGreaterThan(0);
      expect(ovBody.members.every((m: { email: string | null }) => m.email === null)).toBe(true);
      expect(ovBody.members.every((m: { phases: string[] }) => m.phases.length === 0)).toBe(true);
    }

    // Team sees emails and task-derived phases on module overview
    const teamModOv = (await callAs('U02', '/api/v1/modules/CONT/overview')).res;
    expect(teamModOv.statusCode).toBe(200);
    const teamOvBody = teamModOv.json();
    expect(teamOvBody.isArchived).toBe(false);
    expect(teamOvBody.members.some((m: { email: string | null }) => Boolean(m.email))).toBe(true);
    expect(teamOvBody.members.some((m: { phases: string[] }) => m.phases.length > 0)).toBe(true);
    expect(teamOvBody.recentActivity.length).toBeLessThanOrEqual(10);

    // Team sees all 11 meetings
    const teamMeetings = (await callAs('U02', '/api/v1/projects/PR-001/meetings')).res;
    expect(teamMeetings.statusCode).toBe(200);
    expect(teamMeetings.json().items.length).toBe(11);

    // Verify Developer / QA / Designer CAN see internal items & routes, cannot manage clients
    for (const devRole of ['U06', 'U10', 'U05']) {
      expect((await callAs(devRole, '/api/v1/clients')).res.statusCode).toBe(403);
      expect((await callAs(devRole, `/api/v1/artifacts/${internalDocId}`)).res.statusCode).toBe(200);
      expect((await callAs(devRole, `/api/v1/alerts/${internalAlertId}`)).res.statusCode).toBe(200);
      expect((await callAs(devRole, '/api/v1/projects/PR-001/risks')).res.statusCode).toBe(200);
    }

    // Admin sees all 3 clients
    const clientsRes = (await callAs('ADMIN', '/api/v1/clients')).res;
    expect(clientsRes.statusCode).toBe(200);
    expect(clientsRes.json().items.length).toBe(3);
  }, 60_000);

  it('enforces module_restricted access on C05 (HOME only) across structure, dashboard, module, phase, alerts, library', async () => {
    const struct = (await callAs('C05', '/api/v1/projects/PR-001/structure')).res.json();
    const visibleMods = struct.categories.flatMap((c: { modules: Array<{ code: string }> }) => c.modules.map((m) => m.code));
    expect(visibleMods).toEqual(['HOME']);

    const dash = (await callAs('C05', '/api/v1/projects/PR-001/dashboard')).res.json();
    expect(dash.grid.map((g: { moduleCode: string }) => g.moduleCode)).toEqual(['HOME']);

    expect((await callAs('C05', '/api/v1/modules/HOME/overview')).res.statusCode).toBe(200);
    expect((await callAs('C05', '/api/v1/modules/SUST/overview')).res.statusCode).toBe(404);
    expect((await callAs('C05', '/api/v1/phases/CONT-P2')).res.statusCode).toBe(404);
    expect((await callAs('C05', '/api/v1/alerts/' + sharedAlertId)).res.statusCode).toBe(404);

    const lib = (await callAs('C05', '/api/v1/projects/PR-001/library?limit=200')).res.json();
    expect(lib.items.every((i: { moduleCode: string | null }) => i.moduleCode === 'HOME')).toBe(true);

    // Restricted member C05 must not appear in members of a module they cannot access (SUST),
    // and must appear on HOME.
    const adminSust = (await callAs('ADMIN', '/api/v1/modules/SUST/overview')).res.json();
    expect(adminSust.members.some((m: { personCode: string | null }) => m.personCode === 'C05')).toBe(false);
    const adminHome = (await callAs('ADMIN', '/api/v1/modules/HOME/overview')).res.json();
    expect(adminHome.members.some((m: { personCode: string | null }) => m.personCode === 'C05')).toBe(true);
  }, 30_000);

  it('stays <= 12 queries, < 300 KB payload, and logs team-vs-client diff & timings', async () => {
    const homeStats = [];
    const dashStats = [];
    const modStats = [];
    for (let i = 0; i < 3; i++) {
      homeStats.push(await callAs('U02', '/api/v1/home'));
      dashStats.push(await callAs('U02', '/api/v1/projects/PR-001/dashboard'));
      modStats.push(await callAs('U02', '/api/v1/modules/HOME/overview'));
    }

    for (const s of [...homeStats, ...dashStats, ...modStats]) {
      expect(s.res.statusCode, s.res.body).toBe(200);
      expect(s.queries).toBeLessThanOrEqual(12);
      expect(s.bytes).toBeLessThan(300 * 1024);
    }
    expect(homeStats.every((s) => s.queries === 11)).toBe(true);
    expect(dashStats.every((s) => s.queries === 11)).toBe(true);
    expect(modStats.every((s) => s.queries === 10)).toBe(true);

    const p50 = (arr: number[]) => [...arr].sort((a, b) => a - b)[Math.floor(arr.length / 2)];
    const p95 = (arr: number[]) => [...arr].sort((a, b) => a - b)[arr.length - 1];

    // Team vs client counts
    const teamAlerts = (await callAs('U02', '/api/v1/projects/PR-001/alerts?limit=200')).res.json().items.length;
    const clientAlerts = (await callAs('C01', '/api/v1/projects/PR-001/alerts?limit=200')).res.json().items.length;
    const teamDocs = (await callAs('U02', '/api/v1/projects/PR-001/library?type=document&limit=200')).res.json().items.length;
    const clientDocs = (await callAs('C01', '/api/v1/projects/PR-001/library?type=document&limit=200')).res.json().items.length;
    const teamComments = (await callAs('U02', '/api/v1/phases/HOME-P2/comments')).res.json().items.length;
    const clientComments = (await callAs('C01', '/api/v1/phases/HOME-P2/comments')).res.json().items.length;
    const teamTasks = (await callAs('U02', '/api/v1/phases/CONT-P2/tasks')).res.json().items.length;
    const clientTasks = (await callAs('C01', '/api/v1/phases/CONT-P2/tasks')).res.json().items.length;

    console.log(
      'METRICS_SUMMARY:',
      JSON.stringify({
        queries: {
          home: homeStats[0].queries,
          dashboard: dashStats[0].queries,
          moduleOverview: modStats[0].queries,
        },
        bytes: {
          home: homeStats[0].bytes,
          dashboard: dashStats[0].bytes,
          moduleOverview: modStats[0].bytes,
        },
        timingsMs: {
          home: { p50: Math.round(p50(homeStats.map((x) => x.ms))), p95: Math.round(p95(homeStats.map((x) => x.ms))) },
          dashboard: { p50: Math.round(p50(dashStats.map((x) => x.ms))), p95: Math.round(p95(dashStats.map((x) => x.ms))) },
          moduleOverview: { p50: Math.round(p50(modStats.map((x) => x.ms))), p95: Math.round(p95(modStats.map((x) => x.ms))) },
        },
        teamVsClient: {
          alerts: { team: teamAlerts, client: clientAlerts },
          documents: { team: teamDocs, client: clientDocs },
          commentsHomeP2: { team: teamComments, client: clientComments },
          tasksContP2: { team: teamTasks, client: clientTasks },
        },
      })
    );
  }, 60_000);
});
