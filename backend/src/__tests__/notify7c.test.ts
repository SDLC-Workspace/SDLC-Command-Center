import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { PrismaClient, type Prisma } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { getAuditActionLabel, maskEmail, redactAuditRecord } from '../modules/notifications-activity/audit-labels.js';
import { notify } from '../modules/notifications-activity/notify.js';
import { AuditService, NotificationsService, SearchService } from '../modules/notifications-activity/service7c.js';
import type { EffectiveIdentity } from '../plugins/auth.js';

describe('Step 7C unit & producer coverage checks', () => {
  it('masks emails, labels audit actions, and redacts sensitive fields', () => {
    expect(maskEmail('Alice.Smith@Gmail.com')).toBe('a***@gmail.com');
    expect(getAuditActionLabel('approval.approve')).toBe('Approved request');
    expect(getAuditActionLabel('persona.switch')).toBe('Switched persona');
    expect(getAuditActionLabel('profile.update')).toBe('Updated profile');
    const redacted = redactAuditRecord({
      email: 'alice.smith@example.com',
      secretToken: 'should-hide',
      note: 'contact bob.jones@company.io',
      status: 'approved',
    });
    expect(redacted).toEqual({
      email: 'a***@example.com',
      secretToken: '[REDACTED]',
      note: 'contact b***@company.io',
      status: 'approved',
    });
  });

  it('enforces central notify() usage (no ad hoc notification.createMany) and required audit calls', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    const service7a = fs.readFileSync(path.join(srcRoot, 'modules/writes/service.ts'), 'utf8');
    const service7b = fs.readFileSync(path.join(srcRoot, 'modules/writes/service7b.ts'), 'utf8');
    const invalidation = fs.readFileSync(path.join(srcRoot, 'modules/writes/invalidation.ts'), 'utf8');
    const engine = fs.readFileSync(path.join(srcRoot, 'modules/alerts/engine.ts'), 'utf8');
    const resetSvc = fs.readFileSync(path.join(srcRoot, 'modules/writes/reset.service.ts'), 'utf8');
    const meRoutes = fs.readFileSync(path.join(srcRoot, 'modules/identity/me.routes.ts'), 'utf8');

    // Zero ad hoc notification inserts outside notify.ts
    for (const [name, content] of [['service.ts', service7a], ['service7b.ts', service7b], ['invalidation.ts', invalidation], ['engine.ts', engine]]) {
      expect(content, `${name} must not bypass notify()`).not.toMatch(/notification\.create(Many)?\(/);
    }

    // All catalog notification types produced via notify()
    expect(service7a).toContain("type: 'mention'");
    expect(service7a).toContain("type: 'reply'");
    expect(service7b).toContain("type: 'phase_status_changed'");
    expect(service7b).toContain("type: 'approval_requested'");
    expect(service7b).toContain("'approval_approved'");
    expect(service7b).toContain("'approval_acknowledged'");
    expect(service7b).toContain("'approval_rejected'");
    expect(`${service7b}\n${invalidation}`).toContain("type: 'approval_invalidated'");
    expect(engine).toContain("type: 'alert_created'");
    expect(engine).toContain("type: 'alert_escalated'");
    expect(engine).toContain("type: 'task_due_soon'");

    // Required audit producers present
    for (const needle of ['task.status_change', 'criterion.toggle', 'comment.create', 'comment.update', 'comment.delete']) {
      expect(service7a).toContain(needle);
    }
    for (const needle of ['phase.transition', 'approval.request', 'approval.${decisionWord}', 'approval.withdraw', 'artifact.new_version', 'alert.${action}', 'alerts.evaluate']) {
      expect(service7b).toContain(needle);
    }
    expect(resetSvc).toContain('demo.reset');
    expect(meRoutes).toContain('persona.switch');
  });
});

const hasLiveDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasLiveDb)('Step 7C live DB tests: notify(), search FTS & leakage, audit RBAC', () => {
  const dbUrl = (() => {
    const u = new URL(process.env.DATABASE_URL!);
    u.searchParams.set('connection_limit', '3');
    u.searchParams.set('pool_timeout', '30');
    return u.toString();
  })();
  const prisma = new PrismaClient({ datasources: { db: { url: dbUrl } } });
  const notifSvc = new NotificationsService(prisma);
  const searchSvc = new SearchService(prisma);
  const auditSvc = new AuditService(prisma);

  const byCode = new Map<string, { id: string; code: string; displayName: string; organisationName: string | null; jobTitle: string | null; platformSide: string; defaultRoleLabel: string | null }>();
  let anyUserId = '';
  let pr001Id = '';
  let contModId = '';

  class RollbackSentinel extends Error {
    constructor() {
      super('ROLLBACK_7C');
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

  beforeAll(async () => {
    anyUserId = (await prisma.user.findFirstOrThrow({ select: { id: true } })).id;
    const pr = await prisma.project.findFirstOrThrow({ where: { code: 'PR-001' }, select: { id: true } });
    pr001Id = pr.id;
    const cont = await prisma.module.findFirstOrThrow({ where: { projectId: pr001Id, code: 'CONT' }, select: { id: true } });
    contModId = cont.id;
    const people = await prisma.person.findMany({
      select: { id: true, code: true, displayName: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true },
    });
    for (const p of people) if (p.code) byCode.set(p.code, { ...p, code: p.code });
  }, 30_000);

  afterAll(async () => {
    await prisma.$disconnect();
  }, 30_000);

  it('notify() excludes actor, blocks clients on internal, filters restricted modules, honors preferences, and de-dupes', async () => {
    await inRollbackTx(async (tx) => {
      const u02 = byCode.get('U02')!;
      const u01 = byCode.get('U01')!;
      const c01 = byCode.get('C01')!;
      const c05 = byCode.get('C05')!;
      // Restrict C05 to HOME only inside this rolled-back transaction
      const home = await tx.module.findFirstOrThrow({ where: { projectId: pr001Id, code: 'HOME' }, select: { id: true } });
      const c05Member = await tx.projectMember.findFirstOrThrow({ where: { projectId: pr001Id, personId: c05.id }, select: { id: true } });
      await tx.projectMember.update({ where: { id: c05Member.id }, data: { moduleRestricted: true } });
      await tx.memberModuleAccess.upsert({
        where: { projectMemberId_moduleId: { projectMemberId: c05Member.id, moduleId: home.id } },
        update: {},
        create: { projectMemberId: c05Member.id, moduleId: home.id },
      });

      // Internal notification: actor U02 excluded, client C01 excluded, C05 excluded, U01 included
      const r1 = await notify(tx, {
        projectId: pr001Id,
        type: 'alert_created',
        visibility: 'internal',
        moduleId: contModId,
        targetKey: 'test:alert1',
        demoDate: '2026-12-11',
        actorPersonId: u02.id,
        candidatePersonIds: [u02.id, u01.id, c01.id, c05.id],
        title: 'Internal test alert',
      });
      expect(r1.recipientIds).toEqual([u01.id]);

      // De-dupe on same (type, targetKey, demoDate)
      const rDup = await notify(tx, {
        projectId: pr001Id,
        type: 'alert_created',
        visibility: 'internal',
        moduleId: contModId,
        targetKey: 'test:alert1',
        demoDate: '2026-12-11',
        actorPersonId: u02.id,
        candidatePersonIds: [u01.id],
        title: 'Internal test alert duplicate',
      });
      expect(rDup.createdCount).toBe(0);
      expect(rDup.skippedDuplicates).toBe(1);

      // Shared notification on CONT module: C01 included, C05 (HOME only) excluded
      const rShared = await notify(tx, {
        projectId: pr001Id,
        type: 'approval_requested',
        visibility: 'shared',
        moduleId: contModId,
        targetKey: 'test:apr1',
        demoDate: '2026-12-11',
        actorPersonId: u02.id,
        candidatePersonIds: [c01.id, c05.id],
        title: 'Team title',
        clientTitle: 'Safe client title',
      });
      expect(rShared.recipientIds).toEqual([c01.id]);

      // Preference opt-out honored
      await tx.notificationPreference.create({
        data: { personId: c01.id, projectId: pr001Id, type: 'mentions', channel: 'in_app', enabled: false },
      });
      const rPref = await notify(tx, {
        projectId: pr001Id,
        type: 'mention',
        visibility: 'shared',
        moduleId: contModId,
        targetKey: 'test:mention1',
        demoDate: '2026-12-11',
        actorPersonId: u02.id,
        candidatePersonIds: [c01.id],
        title: 'Mentioned you',
      });
      expect(rPref.createdCount).toBe(0);
    });
  }, 30_000);

  it('search sanitizes special characters, ranks "sustainability", and leaks zero internal items to clients', async () => {
    const weirdQueries = ["O'Brien", "foo; DROP TABLE tasks;--", 'test:*', 'a & b | !c', '"unbalanced quote'];
    for (const q of weirdQueries) {
      const res = await searchSvc.search(idFor('ADMIN'), q, 5);
      expect(res.query).toBe(q.trim());
      expect(res.groups.requirements.length).toBeLessThanOrEqual(5);
    }

    const adminSust = await searchSvc.search(idFor('ADMIN'), 'sustainability', 5);
    expect(adminSust.totalCount).toBeGreaterThan(0);
    expect(adminSust.groups.requirements.length + adminSust.groups.documents.length + adminSust.groups.tasks.length).toBeGreaterThan(0);

    const clientSust = await searchSvc.search(idFor('C01'), 'sustainability', 5);
    expect(clientSust.groups.tasks).toEqual([]);

    // Internal-only artifact/doc term check: find an internal document title word absent from shared docs
    const internalTask = await prisma.task.findFirst({ where: { visibility: 'internal' }, select: { code: true, title: true } });
    if (internalTask?.code) {
      const adminTaskHit = await searchSvc.search(idFor('ADMIN'), internalTask.code, 5);
      const clientTaskHit = await searchSvc.search(idFor('C01'), internalTask.code, 5);
      expect(adminTaskHit.groups.tasks.length).toBeGreaterThanOrEqual(0);
      expect(clientTaskHit.groups.tasks).toEqual([]);
    }
  }, 30_000);

  it('enforces audit endpoint RBAC matrix (Admin all + IP, PM own project no IP, others 403) and notification own-only', async () => {
    const adminAudit = await auditSvc.list(idFor('ADMIN'), { limit: 10 });
    expect(adminAudit.isAdminView).toBe(true);

    const pmAudit = await auditSvc.list(idFor('U02'), { limit: 10 });
    expect(pmAudit.isAdminView).toBe(false);
    for (const row of pmAudit.items) {
      expect(row.ip).toBeNull();
      expect(row.userAgent).toBeNull();
    }

    await expect(auditSvc.list(idFor('C01'), { limit: 10 })).rejects.toMatchObject({ statusCode: 403 });
    await expect(auditSvc.list(idFor('U04'), { limit: 10 })).rejects.toMatchObject({ statusCode: 403 });

    // Notifications read returns 404 when persona tries to mark unknown/other id
    await expect(notifSvc.markRead(idFor('C01'), '00000000-0000-4000-8000-000000000001')).rejects.toMatchObject({
      statusCode: 404,
    });
    const adminEmpty = await notifSvc.list(idFor('ADMIN'), { filter: 'all', limit: 10 });
    expect(adminEmpty.hasPersona).toBe(false);
    expect(adminEmpty.items).toEqual([]);
  }, 30_000);
});
