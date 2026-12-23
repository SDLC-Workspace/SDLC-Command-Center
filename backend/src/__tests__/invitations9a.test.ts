import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { PrismaClient, type Prisma } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import type { AdminAuthProvider } from '../modules/invitations/adminAuth.js';
import { acceptInvitationInTx, InvitationsService } from '../modules/invitations/service.js';
import {
  deriveNameFromEmail,
  generateInviteToken,
  generateRevokedTokenHash,
  hashInviteToken,
  tokensMatchHash,
} from '../modules/invitations/token.js';
import { createAllowlistCache, type EffectiveIdentity, type RealIdentity } from '../plugins/auth.js';

class MockAdminAuth implements AdminAuthProvider {
  public available = true;
  public usersByEmail = new Map<string, string>();
  public passwordsByUserId = new Map<string, string>();

  isAvailable() {
    return this.available;
  }
  async ensureAuthUser(email: string) {
    const key = email.toLowerCase();
    const existing = this.usersByEmail.get(key);
    if (existing) return { userId: existing, created: false };
    const id = randomUUID();
    this.usersByEmail.set(key, id);
    return { userId: id, created: true };
  }
  async setUserPassword(userId: string, password: string) {
    this.passwordsByUserId.set(userId, password);
  }
  async deleteUser(userId: string) {
    for (const [e, id] of this.usersByEmail.entries()) {
      if (id === userId) this.usersByEmail.delete(e);
    }
    this.passwordsByUserId.delete(userId);
  }
}

describe('Step 9A pure token helpers', () => {
  it('hashes 32-byte tokens with SHA-256, compares in constant time, derives clean names', () => {
    const { rawToken, tokenHash } = generateInviteToken();
    expect(rawToken.length).toBeGreaterThanOrEqual(40);
    expect(tokenHash).toMatch(/^[0-9a-f]{64}$/);
    expect(tokenHash).not.toBe(rawToken);
    expect(tokensMatchHash(rawToken, tokenHash)).toBe(true);
    expect(tokensMatchHash(`${rawToken}x`, tokenHash)).toBe(false);
    expect(tokensMatchHash(rawToken, 'not-a-hash')).toBe(false);
    expect(tokensMatchHash(rawToken, generateRevokedTokenHash())).toBe(false);
    expect(deriveNameFromEmail('priya.sharma+demo@example.com')).toBe('Priya Sharma');
    expect(deriveNameFromEmail('alex_dev@example.com')).toBe('Alex Dev');
  });
});

const hasLiveDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasLiveDb)('Step 9A invitations: rolled-back DB lifecycle, RBAC & HTTP route tests', () => {
  const dbUrlWithLimit = (() => {
    const raw = process.env.DATABASE_URL!;
    const u = new URL(raw);
    u.searchParams.set('connection_limit', '3');
    u.searchParams.set('pool_timeout', '30');
    return u.toString();
  })();
  const prisma = new PrismaClient({ datasources: { db: { url: dbUrlWithLimit } } });
  const mockAuth = new MockAdminAuth();
  const allowCache = createAllowlistCache(30_000);
  const service = new InvitationsService(prisma, mockAuth, allowCache, ['https://app.test.example.com']);
  const byCode = new Map<string, { id: string; code: string; displayName: string; organisationName: string | null; jobTitle: string | null; platformSide: string; defaultRoleLabel: string | null }>();
  let anyUserId = '';
  let pr001Id = '';
  let homeModuleId = '';

  class RollbackSentinel extends Error {
    constructor() {
      super('ROLLBACK_9A');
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

  function idFor(code: string): { realIdentity: RealIdentity; effectiveIdentity: EffectiveIdentity } {
    if (code === 'ADMIN') {
      const real: RealIdentity = {
        userId: anyUserId,
        email: 'admin@test.example.com',
        displayName: 'Platform Admin',
        isPlatformAdmin: true,
        canSwitchPersona: true,
        allowlistPerson: null,
      };
      return {
        realIdentity: real,
        effectiveIdentity: { userId: anyUserId, persona: null, isPlatformAdmin: true, actingAs: false, uiMode: 'team' },
      };
    }
    const p = byCode.get(code)!;
    const side: 'vendor' | 'client' = p.platformSide === 'client' ? 'client' : 'vendor';
    const real: RealIdentity = {
      userId: anyUserId,
      email: `${code.toLowerCase()}@test.example.com`,
      displayName: p.displayName,
      isPlatformAdmin: false,
      canSwitchPersona: false,
      allowlistPerson: {
        id: p.id, code: p.code, displayName: p.displayName, organisationName: p.organisationName,
        jobTitle: p.jobTitle, platformSide: side, defaultRoleLabel: p.defaultRoleLabel,
      },
    };
    return {
      realIdentity: real,
      effectiveIdentity: {
        userId: anyUserId,
        persona: real.allowlistPerson,
        isPlatformAdmin: false,
        actingAs: false,
        uiMode: side === 'client' ? 'client' : 'team',
      },
    };
  }

  const meta = { requestId: 'vitest-9a', ip: '127.0.0.1', userAgent: 'vitest', reason: 'vitest 9a' };

  beforeAll(async () => {
    anyUserId = (await prisma.user.findFirstOrThrow({ select: { id: true } })).id;
    pr001Id = (await prisma.project.findFirstOrThrow({ where: { code: 'PR-001' }, select: { id: true } })).id;
    homeModuleId = (await prisma.module.findFirstOrThrow({ where: { projectId: pr001Id, code: 'HOME' }, select: { id: true } })).id;
    const people = await prisma.person.findMany({
      select: { id: true, code: true, displayName: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true },
    });
    for (const p of people) if (p.code) byCode.set(p.code, { ...p, code: p.code });
  }, 30_000);

  afterAll(async () => {
    await prisma.$disconnect();
  }, 30_000);

  it('lifecycle inside rolled-back tx: create, hashed token, duplicate 409, role limits, accept, single-use, inviter notification, restricted modules', async () => {
    await inRollbackTx(async (tx) => {
      const email = 'priya.9a@test.example.com';
      const pm = idFor('U02').effectiveIdentity;
      const client = idFor('C01').effectiveIdentity;
      const dev = idFor('U06').effectiveIdentity;

      // Clients and developers cannot invite (403)
      await expect(
        service.createInvitation(client, pr001Id, { email, role: 'client_viewer' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      await expect(
        service.createInvitation(dev, pr001Id, { email, role: 'developer' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });

      // Invalid module ID -> 400
      await expect(
        service.createInvitation(pm, pr001Id, { email, role: 'client_viewer', moduleIds: [randomUUID()] }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 400, code: 'invalid_modules' });

      // PM creates restricted invitation with explicit name
      const created = await service.createInvitation(
        pm,
        pr001Id,
        { email, inviteeName: 'Priya Test', role: 'client_viewer', moduleIds: [homeModuleId] },
        meta,
        tx
      );
      expect(created.inviteUrl).toContain('/accept-invitation?token=');
      const rawToken = new URL(created.inviteUrl).searchParams.get('token')!;

      // Token is stored hashed, never raw
      const stored = await tx.invitation.findUniqueOrThrow({ where: { id: created.invitation.id } });
      expect(stored.tokenHash).toBe(hashInviteToken(rawToken));
      expect(stored.tokenHash).not.toBe(rawToken);
      expect(stored.inviteeName).toBe('Priya Test');

      // Duplicate pending invitation -> 409
      await expect(
        service.createInvitation(pm, pr001Id, { email, role: 'client_viewer' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 409, code: 'pending_invitation_exists' });

      // Resend rotates token hash and bumps version
      const resent = await service.resendInvitation(pm, created.invitation.id, meta, tx);
      const newToken = new URL(resent.inviteUrl).searchParams.get('token')!;
      expect(newToken).not.toBe(rawToken);
      const storedAfterResend = await tx.invitation.findUniqueOrThrow({
        where: { id: created.invitation.id },
        include: {
          project: { select: { id: true, code: true, name: true } },
          inviter: { select: { displayName: true } },
        },
      });
      expect(storedAfterResend.tokenHash).toBe(hashInviteToken(newToken));
      expect(storedAfterResend.version).toBe(stored.version + 1);

      // Accept via shared transaction helper (uses mock authUserId)
      const authUserId = mockAuth.usersByEmail.get(email)!;
      const accepted = await acceptInvitationInTx(tx, {
        invitation: storedAfterResend as never,
        authUserId,
        email,
        meta,
      });
      expect(accepted.role).toBe('client_viewer');
      expect(accepted.allowlist.isPlatformAdmin).toBe(false);
      expect(accepted.allowlist.person?.displayName).toBe('Priya Test');
      expect(accepted.allowlist.person?.platformSide).toBe('client');

      // Verify DB rows created inside tx
      const member = await tx.projectMember.findFirstOrThrow({
        where: { projectId: pr001Id, personId: accepted.allowlist.personId! },
        include: { moduleAccess: true },
      });
      expect(member.moduleRestricted).toBe(true);
      expect(member.moduleAccess.map((m) => m.moduleId)).toEqual([homeModuleId]);

      const inviterNotif = await tx.notification.findFirst({
        where: { projectId: pr001Id, personId: pm.persona!.id, type: 'invitation_accepted' },
      });
      expect(inviterNotif).not.toBeNull();

      const auditAcc = await tx.auditLog.findFirst({
        where: { entityId: created.invitation.id, action: 'invitation.accept' },
      });
      expect(auditAcc).not.toBeNull();
      expect(JSON.stringify(auditAcc?.after)).not.toContain(email);

      // Single-use: second accept fails 409
      await expect(
        acceptInvitationInTx(tx, {
          invitation: storedAfterResend as never,
          authUserId,
          email,
          meta,
        })
      ).rejects.toMatchObject({ statusCode: 409 });

      // Revoking an already accepted invitation fails 409
      await expect(service.revokeInvitation(pm, created.invitation.id, meta, tx)).rejects.toMatchObject({
        statusCode: 409,
        code: 'invitation_not_pending',
      });

      // KB-coded reconciliation counts remain 18 even with extra invited person/member
      const kbPeople = await tx.person.count({ where: { code: { not: null } } });
      const extraPeople = await tx.person.count({ where: { code: null } });
      expect(kbPeople).toBe(18);
      expect(extraPeople).toBeGreaterThanOrEqual(1);
    });
  }, 30_000);

  it('revoke invalidates token & disables non-admin allowlist entry without touching Platform Admin', async () => {
    await inRollbackTx(async (tx) => {
      const admin = idFor('ADMIN').effectiveIdentity;
      const email = 'revoked.9a@test.example.com';

      const created = await service.createInvitation(admin, pr001Id, { email, role: 'developer' }, meta, tx);
      const oldHash = (await tx.invitation.findUniqueOrThrow({ where: { id: created.invitation.id } })).tokenHash;

      // Seed a non-admin allow-list entry to verify revoke disables it
      const fakePerson = await tx.person.create({
        data: { code: null, displayName: 'Temp Dev', email, platformSide: 'vendor' },
      });
      const allow = await tx.accountAllowlist.create({
        data: { email, personId: fakePerson.id, isPlatformAdmin: false, canSwitchPersona: false },
      });

      const revoked = await service.revokeInvitation(admin, created.invitation.id, meta, tx);
      expect(revoked.invitation.status).toBe('revoked');

      const after = await tx.invitation.findUniqueOrThrow({ where: { id: created.invitation.id } });
      expect(after.tokenHash).not.toBe(oldHash);
      expect(after.revokedAt).not.toBeNull();

      const afterAllow = await tx.accountAllowlist.findUniqueOrThrow({ where: { id: allow.id } });
      expect(afterAllow.disabledAt).not.toBeNull();
    });
  }, 30_000);

  it('HTTP routes enforce 400, 403, 404, 429 rate limits, 503 unavailable, and non-enumerating lookup shape', async () => {
    const localMock = new MockAdminAuth();
    const app = await buildApp({
      db: prisma,
      adminAuth: localMock,
      inviteLookupRateLimitMax: 2,
      inviteAcceptRateLimitMax: 2,
      logger: false,
      verifyJwt: async () => {
        throw new Error('unused');
      },
      testIdentityResolver: async (req) => {
        const who = req.headers['x-test-persona'];
        if (typeof who !== 'string') return null;
        return idFor(who);
      },
    });

    try {
      // 403 for client and developer
      expect((await app.inject({ method: 'GET', url: '/api/v1/projects/PR-001/invitations', headers: { 'x-test-persona': 'C01' } })).statusCode).toBe(403);
      expect((await app.inject({ method: 'GET', url: '/api/v1/projects/PR-001/invitations', headers: { 'x-test-persona': 'U06' } })).statusCode).toBe(403);
      expect((await app.inject({ method: 'GET', url: '/api/v1/projects/PR-001/invitations', headers: { 'x-test-persona': 'ADMIN' } })).statusCode).toBe(200);

      // 400 validation error
      expect((await app.inject({
        method: 'POST',
        url: '/api/v1/projects/PR-001/invitations',
        headers: { 'x-test-persona': 'ADMIN' },
        payload: { email: 'not-an-email', role: 'developer' },
      })).statusCode).toBe(400);

      // 404 unknown invitation
      expect((await app.inject({
        method: 'POST',
        url: `/api/v1/invitations/${randomUUID()}/revoke`,
        headers: { 'x-test-persona': 'ADMIN' },
      })).statusCode).toBe(404);

      // Public lookup returns identical neutral shape for unknown token (no enumeration)
      const l1 = await app.inject({ method: 'GET', url: '/api/v1/invitations/lookup?token=unknown-token-value-123' });
      expect(l1.statusCode).toBe(200);
      expect(l1.json()).toEqual({
        state: 'invalid',
        projectName: null,
        projectCode: null,
        role: null,
        invitedByName: null,
        expiresAt: null,
        maskedEmail: null,
        inviteeName: null,
      });
      const l2 = await app.inject({ method: 'GET', url: '/api/v1/invitations/lookup?token=unknown-token-value-456' });
      expect(l2.statusCode).toBe(200);
      // 3rd call hits 429 rate limit
      const l3 = await app.inject({ method: 'GET', url: '/api/v1/invitations/lookup?token=unknown-token-value-789' });
      expect(l3.statusCode).toBe(429);

      // Accept rate limit: 400/400 then 429
      const a1 = await app.inject({ method: 'POST', url: '/api/v1/invitations/accept', payload: { token: 'bad-token-123456', password: 'ValidPassword123!' } });
      expect(a1.statusCode).toBe(400);
      const a2 = await app.inject({ method: 'POST', url: '/api/v1/invitations/accept', payload: { token: 'bad-token-654321', password: 'ValidPassword123!' } });
      expect(a2.statusCode).toBe(400);
      const a3 = await app.inject({ method: 'POST', url: '/api/v1/invitations/accept', payload: { token: 'bad-token-999999', password: 'ValidPassword123!' } });
      expect(a3.statusCode).toBe(429);

      // 503 invitations_unavailable when service-role key missing (health still 200!)
      localMock.available = false;
      expect((await app.inject({ method: 'GET', url: '/api/v1/health' })).statusCode).toBe(200);
      const s503 = await app.inject({
        method: 'POST',
        url: '/api/v1/projects/PR-001/invitations',
        headers: { 'x-test-persona': 'ADMIN' },
        payload: { email: 'x@test.example.com', role: 'developer' },
      });
      expect(s503.statusCode).toBe(503);
      expect(s503.json().error.code).toBe('invitations_unavailable');
    } finally {
      await app.close();
    }
  }, 30_000);
});
