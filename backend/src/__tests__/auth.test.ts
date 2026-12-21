import { randomUUID } from 'node:crypto';
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from 'jose';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { buildApp, type BuildAppDeps } from '../app.js';
import {
  computeEffectiveIdentity,
  createAllowlistCache,
  createJwtVerifier,
  resolveIdentity,
  type AllowlistRecord,
  type IdentityDbClient,
  type PersonaSummary,
} from '../plugins/auth.js';

const ISSUER = 'https://test-project.supabase.co/auth/v1';
const AUDIENCE = 'authenticated';

const clientPersona: PersonaSummary = {
  id: '00000000-0000-0000-0000-0000000000c1',
  code: 'C01',
  displayName: 'Laura Bennett',
  organisationName: 'PepsiCo',
  jobTitle: 'VP Digital',
  platformSide: 'client',
  defaultRoleLabel: 'Client Approver',
};

const pmPersona: PersonaSummary = {
  id: '00000000-0000-0000-0000-0000000000p1',
  code: 'U01',
  displayName: 'Rachel Kim',
  organisationName: 'IBM',
  jobTitle: 'Program Manager',
  platformSide: 'vendor',
  defaultRoleLabel: 'Project Manager',
};

type TestKey = Awaited<ReturnType<typeof generateKeyPair>>['privateKey'];
let privateKey: TestKey;
let otherPrivateKey: TestKey;
let verifier: ReturnType<typeof createJwtVerifier>;

async function signTestJwt(
  claims: Record<string, unknown>,
  opts: { key?: TestKey; iss?: string; aud?: string; exp?: string | number } = {}
) {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: 'ES256', kid: 'test-kid-1' })
    .setIssuer(opts.iss ?? ISSUER)
    .setAudience(opts.aud ?? AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(opts.exp ?? '10m')
    .sign(opts.key ?? privateKey);
}

beforeAll(async () => {
  const pair = await generateKeyPair('ES256');
  privateKey = pair.privateKey;
  const pubJwk = await exportJWK(pair.publicKey);
  pubJwk.kid = 'test-kid-1';
  pubJwk.alg = 'ES256';
  pubJwk.use = 'sig';

  const otherPair = await generateKeyPair('ES256');
  otherPrivateKey = otherPair.privateKey;

  verifier = createJwtVerifier({
    issuer: ISSUER,
    audience: AUDIENCE,
    keySet: createLocalJWKSet({ keys: [pubJwk] }),
  });
});

function createFakeDb(initial: {
  allowlist?: AllowlistRecord[];
  activePersonaIdByUser?: Record<string, string | null>;
  personAuthUserId?: Record<string, string | null>;
}) {
  const allowlist = initial.allowlist ?? [];
  const activePersonaIdByUser = new Map<string, string | null>(Object.entries(initial.activePersonaIdByUser ?? {}));
  const personAuthUserId = new Map<string, string | null>(Object.entries(initial.personAuthUserId ?? {}));
  const usersById = new Map<string, { id: string; email: string; displayName: string; isPlatformAdmin: boolean; activePersonaId: string | null }>();
  const auditLogs: Array<Record<string, unknown>> = [];
  const personas = [clientPersona, pmPersona];

  const userUpsert = vi.fn(async (args: Parameters<IdentityDbClient['user']['upsert']>[0]) => {
    const id = args.where.id;
    const existing = usersById.get(id);
    const activePersonaId = existing ? (activePersonaIdByUser.get(id) ?? existing.activePersonaId) : (activePersonaIdByUser.get(id) ?? null);
    const rec = {
      id,
      email: args.create.email,
      displayName: args.create.displayName,
      isPlatformAdmin: args.create.isPlatformAdmin,
      activePersonaId,
    };
    usersById.set(id, rec);
    return rec;
  });

  const db = {
    accountAllowlist: {
      findFirst: vi.fn(async ({ where }: { where: { email: string; disabledAt: null } }) => {
        return allowlist.find((a) => a.email === where.email && a.disabledAt === null) ?? null;
      }),
    },
    user: {
      upsert: userUpsert,
      findUnique: vi.fn(async ({ where }: { where: { id: string } }) => {
        const activeId = activePersonaIdByUser.get(where.id) ?? null;
        const p = activeId ? personas.find((x) => x.id === activeId) ?? null : null;
        return { activePersonaId: activeId, activePersona: p ? { code: p.code, displayName: p.displayName } : null };
      }),
      update: vi.fn(async ({ where, data }: { where: { id: string }; data: { activePersonaId: string | null } }) => {
        activePersonaIdByUser.set(where.id, data.activePersonaId);
        const existing = usersById.get(where.id);
        if (existing) existing.activePersonaId = data.activePersonaId;
        return existing ?? null;
      }),
    },
    person: {
      findUnique: vi.fn(async ({ where }: { where: { id: string } }) => {
        const p = personas.find((x) => x.id === where.id);
        if (!p) return null;
        return { ...p, authUserId: personAuthUserId.get(p.id) ?? null };
      }),
      update: vi.fn(async ({ where, data }: { where: { id: string }; data: { authUserId: string } }) => {
        personAuthUserId.set(where.id, data.authUserId);
        return {};
      }),
      findMany: vi.fn(async () =>
        personas.map((p) => ({
          ...p,
          memberships: [{ role: p.platformSide === 'client' ? 'client_approver' : 'project_manager', project: { code: 'PR-001' } }],
        }))
      ),
      findFirst: vi.fn(async ({ where }: { where: { code: string } }) => personas.find((x) => x.code === where.code) ?? null),
    },
    projectMember: {
      findMany: vi.fn(async ({ where }: { where: { personId: string } }) => {
        const p = personas.find((x) => x.id === where.personId);
        if (!p) return [];
        return [
          {
            role: p.platformSide === 'client' ? 'client_approver' : 'project_manager',
            moduleRestricted: false,
            project: {
              id: 'proj-1',
              code: 'PR-001',
              name: 'PepsiCo Corporate Website Development',
              client: { name: 'PepsiCo' },
            },
          },
        ];
      }),
    },
    auditLog: {
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
        auditLogs.push(data);
        return data;
      }),
    },
  };

  return { db, userUpsert, usersById, auditLogs, personAuthUserId };
}

describe('JWT verification (local ES256 JWKS)', () => {
  it('accepts a valid token', async () => {
    const token = await signTestJwt({ sub: 'u-1', email: 'admin@example.com', email_verified: true });
    const payload = await verifier(token);
    expect(payload.sub).toBe('u-1');
    expect(payload.email).toBe('admin@example.com');
  });

  it('rejects expired, wrong-aud, wrong-iss, and tampered tokens with 401', async () => {
    const expired = await signTestJwt({ sub: 'u-1', email: 'a@example.com' }, { exp: Math.floor(Date.now() / 1000) - 60 });
    const wrongAud = await signTestJwt({ sub: 'u-1', email: 'a@example.com' }, { aud: 'anon' });
    const wrongIss = await signTestJwt({ sub: 'u-1', email: 'a@example.com' }, { iss: 'https://evil.example/auth/v1' });
    const tampered = await signTestJwt({ sub: 'u-1', email: 'a@example.com' }, { key: otherPrivateKey });

    for (const bad of [expired, wrongAud, wrongIss, tampered]) {
      await expect(verifier(bad)).rejects.toMatchObject({ statusCode: 401, code: 'unauthenticated' });
    }
  });
});

describe('Effective identity rules', () => {
  it('resolves non-admin to allow-list persona with matching uiMode', () => {
    const res = computeEffectiveIdentity({
      userId: 'u-c1',
      isPlatformAdmin: false,
      allowlistPerson: clientPersona,
      activePersona: null,
    });
    expect(res.persona?.code).toBe('C01');
    expect(res.actingAs).toBe(false);
    expect(res.uiMode).toBe('client');
  });

  it('resolves admin with no activePersona to Platform Admin team view', () => {
    const res = computeEffectiveIdentity({
      userId: 'u-adm',
      isPlatformAdmin: true,
      allowlistPerson: null,
      activePersona: null,
    });
    expect(res.persona).toBeNull();
    expect(res.actingAs).toBe(false);
    expect(res.uiMode).toBe('team');
  });

  it('resolves admin with activePersona to actingAs=true and persona uiMode', () => {
    const res = computeEffectiveIdentity({
      userId: 'u-adm',
      isPlatformAdmin: true,
      allowlistPerson: null,
      activePersona: clientPersona,
    });
    expect(res.persona?.code).toBe('C01');
    expect(res.actingAs).toBe(true);
    expect(res.uiMode).toBe('client');
  });
});

describe('Allow-list & HTTP endpoints', () => {
  it('denies non-allow-listed and unconfirmed accounts without creating users rows', async () => {
    const { db, userUpsert } = createFakeDb({ allowlist: [] });
    await expect(
      resolveIdentity({
        prisma: db as unknown as IdentityDbClient,
        payload: { sub: 'u-stranger', email: 'stranger@example.com', email_verified: true },
        cache: createAllowlistCache(30_000),
      })
    ).rejects.toMatchObject({ statusCode: 403, code: 'account_not_allowed' });

    await expect(
      resolveIdentity({
        prisma: db as unknown as IdentityDbClient,
        payload: { sub: 'u-unconf', email: 'admin@example.com', user_metadata: { email_verified: false } },
        cache: createAllowlistCache(30_000),
      })
    ).rejects.toMatchObject({ statusCode: 403, code: 'account_not_allowed' });

    expect(userUpsert).not.toHaveBeenCalled();
  });

  it('returns 409 when allow-list persona is already linked to a different user', async () => {
    const { db, userUpsert } = createFakeDb({
      allowlist: [
        {
          id: 'al-1',
          email: 'other@example.com',
          personId: clientPersona.id,
          isPlatformAdmin: false,
          canSwitchPersona: false,
          note: null,
          disabledAt: null,
          person: clientPersona,
        },
      ],
      personAuthUserId: { [clientPersona.id]: 'different-user-id' },
    });

    await expect(
      resolveIdentity({
        prisma: db as unknown as IdentityDbClient,
        payload: { sub: 'new-user-id', email: 'other@example.com', email_verified: true },
        cache: createAllowlistCache(30_000),
      })
    ).rejects.toMatchObject({ statusCode: 409, code: 'persona_link_conflict' });
    expect(userUpsert).not.toHaveBeenCalled();
  });

  it('serves /me, enforces persona_forbidden for non-switchers, audits admin switches, and wraps errors with requestId', async () => {
    const adminId = randomUUID();
    const viewerId = randomUUID();
    const { db, auditLogs, usersById } = createFakeDb({
      allowlist: [
        {
          id: 'al-admin',
          email: 'admin@example.com',
          personId: null,
          isPlatformAdmin: true,
          canSwitchPersona: true,
          note: 'Admin',
          disabledAt: null,
          person: null,
        },
        {
          id: 'al-client',
          email: 'client@example.com',
          personId: clientPersona.id,
          isPlatformAdmin: false,
          canSwitchPersona: false,
          note: 'Client',
          disabledAt: null,
          person: clientPersona,
        },
      ],
    });

    const app = await buildApp({
      db: db as unknown as BuildAppDeps['db'],
      verifyJwt: verifier,
      frontendOrigins: ['http://localhost:5173'],
      getDemoDate: async () => '2026-12-11',
      rateLimitMax: 30,
      logger: false,
    });

    try {
      // Public health
      const h = await app.inject({ method: 'GET', url: '/api/v1/health' });
      expect(h.statusCode).toBe(200);
      expect(h.headers['x-request-id']).toBeTruthy();

      // Missing bearer -> 401 envelope
      const unauth = await app.inject({ method: 'GET', url: '/api/v1/me', headers: { 'x-request-id': 'req-test-401' } });
      expect(unauth.statusCode).toBe(401);
      expect(unauth.json()).toMatchObject({ error: { code: 'unauthenticated', requestId: 'req-test-401' } });

      // Non-allow-listed bearer -> 403 account_not_allowed, zero users created
      const strangerTok = await signTestJwt({ sub: 'stranger-id', email: 'nobody@example.com', email_verified: true });
      const denied = await app.inject({
        method: 'GET',
        url: '/api/v1/me',
        headers: { authorization: `Bearer ${strangerTok}` },
      });
      expect(denied.statusCode).toBe(403);
      expect(denied.json().error.code).toBe('account_not_allowed');
      expect(usersById.has('stranger-id')).toBe(false);

      // Client user: /me OK, /me/personas & POST /me/persona refused (403 persona_forbidden)
      const clientTok = await signTestJwt({ sub: viewerId, email: 'client@example.com', email_verified: true });
      const clientMe = await app.inject({ method: 'GET', url: '/api/v1/me', headers: { authorization: `Bearer ${clientTok}` } });
      expect(clientMe.statusCode).toBe(200);
      expect(clientMe.json().uiMode).toBe('client');
      expect(clientMe.json().canSwitchPersona).toBe(false);

      const forbidList = await app.inject({
        method: 'GET',
        url: '/api/v1/me/personas',
        headers: { authorization: `Bearer ${clientTok}` },
      });
      expect(forbidList.statusCode).toBe(403);
      expect(forbidList.json().error.code).toBe('persona_forbidden');

      const forbidSwitch = await app.inject({
        method: 'POST',
        url: '/api/v1/me/persona',
        headers: { authorization: `Bearer ${clientTok}` },
        payload: { personCode: 'U01' },
      });
      expect(forbidSwitch.statusCode).toBe(403);
      expect(forbidSwitch.json().error.code).toBe('persona_forbidden');

      // Admin user: list personas, switch to C01, audit log written, clear back to null
      const adminTok = await signTestJwt({ sub: adminId, email: 'admin@example.com', email_verified: true });
      const listRes = await app.inject({
        method: 'GET',
        url: '/api/v1/me/personas',
        headers: { authorization: `Bearer ${adminTok}` },
      });
      expect(listRes.statusCode).toBe(200);
      expect(listRes.json().personas.length).toBe(2);

      const switchRes = await app.inject({
        method: 'POST',
        url: '/api/v1/me/persona',
        headers: { authorization: `Bearer ${adminTok}`, 'x-request-id': 'req-switch-1' },
        payload: { personCode: 'C01' },
      });
      expect(switchRes.statusCode).toBe(200);
      expect(switchRes.json().actingAs).toBe(true);
      expect(switchRes.json().uiMode).toBe('client');
      expect(switchRes.json().persona.code).toBe('C01');
      expect(auditLogs).toHaveLength(1);
      expect(auditLogs[0]).toMatchObject({
        actorUserId: adminId,
        actingPersonId: clientPersona.id,
        action: 'persona.switch',
        requestId: 'req-switch-1',
      });

      const clearRes = await app.inject({
        method: 'POST',
        url: '/api/v1/me/persona',
        headers: { authorization: `Bearer ${adminTok}` },
        payload: { personCode: null },
      });
      expect(clearRes.statusCode).toBe(200);
      expect(clearRes.json().actingAs).toBe(false);
      expect(clearRes.json().persona).toBeNull();
      expect(auditLogs).toHaveLength(2);
      expect(auditLogs[1].action).toBe('persona.clear');

      // Unknown route -> 404 envelope
      const nf = await app.inject({ method: 'GET', url: '/api/v1/does-not-exist' });
      expect(nf.statusCode).toBe(404);
      expect(nf.json().error.code).toBe('not_found');
    } finally {
      await app.close();
    }
  });

  it('enforces rate limit on /api/v1/me* while leaving /health open', async () => {
    const { db } = createFakeDb({ allowlist: [] });
    const app = await buildApp({
      db: db as unknown as BuildAppDeps['db'],
      verifyJwt: verifier,
      frontendOrigins: ['http://localhost:5173'],
      getDemoDate: async () => '2026-12-11',
      rateLimitMax: 2,
      logger: false,
    });
    try {
      const r1 = await app.inject({ method: 'GET', url: '/api/v1/me' });
      const r2 = await app.inject({ method: 'GET', url: '/api/v1/me' });
      const r3 = await app.inject({ method: 'GET', url: '/api/v1/me' });
      expect(r1.statusCode).toBe(401);
      expect(r2.statusCode).toBe(401);
      expect(r3.statusCode).toBe(429);
      expect(r3.json().error.code).toBe('rate_limited');

      const health = await app.inject({ method: 'GET', url: '/api/v1/health' });
      expect(health.statusCode).toBe(200);
    } finally {
      await app.close();
    }
  });
});
