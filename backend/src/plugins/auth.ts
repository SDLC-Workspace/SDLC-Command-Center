import type { FastifyRequest } from 'fastify';
import { createRemoteJWKSet, jwtVerify, type JWTPayload, type JWTVerifyGetKey } from 'jose';
import { AppError } from '../lib/errors.js';

export interface VerifiedTokenPayload extends JWTPayload {
  sub: string;
  email?: string;
  email_verified?: boolean;
  email_confirmed_at?: string;
  user_metadata?: {
    email_verified?: boolean;
    full_name?: string;
    name?: string;
    [key: string]: unknown;
  };
}

export interface PersonaSummary {
  id: string;
  code: string | null;
  displayName: string;
  organisationName: string | null;
  jobTitle: string | null;
  platformSide: 'vendor' | 'client';
  defaultRoleLabel: string | null;
}

export interface AllowlistRecord {
  id: string;
  email: string;
  personId: string | null;
  isPlatformAdmin: boolean;
  canSwitchPersona: boolean;
  note: string | null;
  disabledAt: Date | null;
  person: PersonaSummary | null;
}

export interface RealIdentity {
  userId: string;
  email: string;
  displayName: string;
  timeZone?: string;
  isPlatformAdmin: boolean;
  canSwitchPersona: boolean;
  allowlistPerson: PersonaSummary | null;
}

export interface EffectiveIdentity {
  userId: string;
  persona: PersonaSummary | null;
  isPlatformAdmin: boolean;
  actingAs: boolean;
  uiMode: 'team' | 'client';
}

export interface IdentityDbClient {
  accountAllowlist: {
    findFirst: (args: {
      where: { email: string; disabledAt: null };
      include: { person: { select: Record<string, boolean> } };
    }) => Promise<AllowlistRecord | null>;
  };
  user: {
    upsert: (args: {
      where: { id: string };
      update: { email: string; isPlatformAdmin: boolean; lastSeenAt: Date };
      create: { id: string; email: string; displayName: string; isPlatformAdmin: boolean; status: string; lastSeenAt: Date };
      select: { id: true; email: true; displayName: true; timeZone: true; isPlatformAdmin: true; activePersonaId: true };
    }) => Promise<{ id: string; email: string; displayName: string; timeZone?: string; isPlatformAdmin: boolean; activePersonaId: string | null }>;
  };
  person: {
    findUnique: (args: {
      where: { id: string };
      select: {
        id: true;
        code: true;
        displayName: true;
        organisationName: true;
        jobTitle: true;
        platformSide: true;
        defaultRoleLabel: true;
        authUserId?: true;
      };
    }) => Promise<(PersonaSummary & { authUserId?: string | null }) | null>;
    update: (args: { where: { id: string }; data: { authUserId: string } }) => Promise<unknown>;
  };
}

export type JwtVerifierFn = (token: string) => Promise<VerifiedTokenPayload>;

export interface JwtVerifierOptions {
  jwksUrl?: string;
  issuer?: string;
  audience?: string;
  keySet?: JWTVerifyGetKey;
}

export function createJwtVerifier(opts: JwtVerifierOptions): JwtVerifierFn {
  if (!opts.issuer) {
    throw new Error('SUPABASE_JWT_ISSUER (or SUPABASE_URL) is required for JWT verification.');
  }
  const jwks = opts.keySet ?? createRemoteJWKSet(new URL(opts.jwksUrl!));
  const issuer = opts.issuer;
  const audience = opts.audience ?? 'authenticated';

  return async (token: string): Promise<VerifiedTokenPayload> => {
    try {
      const { payload } = await jwtVerify(token, jwks, {
        issuer,
        audience,
        algorithms: ['ES256', 'RS256'],
      });
      if (!payload.sub || typeof payload.sub !== 'string') {
        throw new AppError(401, 'unauthenticated', 'Missing token subject.');
      }
      return payload as VerifiedTokenPayload;
    } catch (err) {
      if (err instanceof AppError) throw err;
      throw new AppError(401, 'unauthenticated', 'Invalid or expired authentication token.');
    }
  };
}

interface CacheEntry {
  value: AllowlistRecord | null;
  expiresAt: number;
}

export interface AllowlistCache {
  get: (email: string) => AllowlistRecord | null | undefined;
  set: (email: string, value: AllowlistRecord | null) => void;
  invalidate: (email: string) => void;
  clear: () => void;
}

export function createAllowlistCache(ttlMs = 30_000): AllowlistCache {
  const cappedTtl = Math.min(Math.max(ttlMs, 0), 30_000);
  const store = new Map<string, CacheEntry>();
  return {
    get(email: string) {
      const key = email.toLowerCase();
      const entry = store.get(key);
      if (!entry) return undefined;
      if (Date.now() > entry.expiresAt) {
        store.delete(key);
        return undefined;
      }
      return entry.value;
    },
    set(email: string, value: AllowlistRecord | null) {
      const key = email.toLowerCase();
      store.set(key, { value, expiresAt: Date.now() + cappedTtl });
    },
    invalidate(email: string) {
      store.delete(email.toLowerCase());
    },
    clear() {
      store.clear();
    },
  };
}

/**
 * Pure effective-identity computation (D-77, D-94).
 * Non-admin: always the allow-list persona.
 * Admin: users.active_persona_id if set (actingAs=true), else Platform Admin with no persona.
 */
export function computeEffectiveIdentity(input: {
  userId: string;
  isPlatformAdmin: boolean;
  allowlistPerson: PersonaSummary | null;
  activePersona: PersonaSummary | null;
}): EffectiveIdentity {
  if (!input.isPlatformAdmin) {
    if (!input.allowlistPerson) {
      throw new AppError(403, 'account_not_allowed', 'This account has not been given access.');
    }
    return {
      userId: input.userId,
      persona: input.allowlistPerson,
      isPlatformAdmin: false,
      actingAs: false,
      uiMode: input.allowlistPerson.platformSide === 'client' ? 'client' : 'team',
    };
  }

  if (input.activePersona) {
    return {
      userId: input.userId,
      persona: input.activePersona,
      isPlatformAdmin: true,
      actingAs: true,
      uiMode: input.activePersona.platformSide === 'client' ? 'client' : 'team',
    };
  }

  return {
    userId: input.userId,
    persona: null,
    isPlatformAdmin: true,
    actingAs: false,
    uiMode: 'team',
  };
}

function isTokenEmailConfirmed(payload: VerifiedTokenPayload): boolean {
  if (payload.email_verified === false) return false;
  if (payload.user_metadata?.email_verified === false) return false;
  return true;
}

export async function resolveIdentity(args: {
  prisma: IdentityDbClient;
  payload: VerifiedTokenPayload;
  cache: AllowlistCache;
  logWarn?: (msg: string) => void;
  onNoAllowlist?: (input: { userId: string; email: string }) => Promise<AllowlistRecord | null>;
}): Promise<{ realIdentity: RealIdentity; effectiveIdentity: EffectiveIdentity }> {
  const { prisma, payload, cache, logWarn, onNoAllowlist } = args;

  const rawEmail = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  if (!rawEmail || !isTokenEmailConfirmed(payload)) {
    throw new AppError(403, 'account_not_allowed', 'This account has not been given access.');
  }

  // Short-lived cache (<= 30s) so disabling an account takes effect quickly
  let allowlist = cache.get(rawEmail);
  if (allowlist === undefined) {
    allowlist = await prisma.accountAllowlist.findFirst({
      where: { email: rawEmail, disabledAt: null },
      include: {
        person: {
          select: {
            id: true,
            code: true,
            displayName: true,
            organisationName: true,
            jobTitle: true,
            platformSide: true,
            defaultRoleLabel: true,
          },
        },
      },
    });
    cache.set(rawEmail, allowlist);
  }

  // Non-allow-listed or disabled account: check pending invitation for auto-accept (Google path), else refuse WITHOUT creating any users row
  if (!allowlist && onNoAllowlist) {
    const autoAccepted = await onNoAllowlist({ userId: payload.sub, email: rawEmail });
    if (autoAccepted) {
      allowlist = autoAccepted;
      cache.set(rawEmail, allowlist);
    }
  }
  if (!allowlist || allowlist.disabledAt !== null) {
    throw new AppError(403, 'account_not_allowed', 'This account has not been given access.');
  }

  if (!allowlist.isPlatformAdmin && !allowlist.person) {
    throw new AppError(403, 'account_not_allowed', 'This account has not been given access.');
  }

  // Guard against silently overwriting another user's linked persona
  if (allowlist.personId) {
    const targetPerson = await prisma.person.findUnique({
      where: { id: allowlist.personId },
      select: {
        id: true,
        code: true,
        displayName: true,
        organisationName: true,
        jobTitle: true,
        platformSide: true,
        defaultRoleLabel: true,
        authUserId: true,
      },
    });
    if (!targetPerson) {
      throw new AppError(403, 'account_not_allowed', 'This account has not been given access.');
    }
    if (targetPerson.authUserId && targetPerson.authUserId !== payload.sub) {
      logWarn?.(`Persona link conflict detected for personId=${targetPerson.id}`);
      throw new AppError(409, 'persona_link_conflict', 'This persona is already linked to a different user account.');
    }
    if (!targetPerson.authUserId) {
      await prisma.person.update({
        where: { id: targetPerson.id },
        data: { authUserId: payload.sub },
      });
    }
  }

  const displayName =
    allowlist.person?.displayName ||
    allowlist.note ||
    (typeof payload.user_metadata?.full_name === 'string' && payload.user_metadata.full_name.trim()) ||
    'Platform Admin';

  const user = await prisma.user.upsert({
    where: { id: payload.sub },
    update: {
      email: rawEmail,
      isPlatformAdmin: allowlist.isPlatformAdmin,
      lastSeenAt: new Date(),
    },
    create: {
      id: payload.sub,
      email: rawEmail,
      displayName,
      isPlatformAdmin: allowlist.isPlatformAdmin,
      status: 'active',
      lastSeenAt: new Date(),
    },
    select: {
      id: true,
      email: true,
      displayName: true,
      timeZone: true,
      isPlatformAdmin: true,
      activePersonaId: true,
    },
  });

  let activePersona: PersonaSummary | null = null;
  if (user.isPlatformAdmin && user.activePersonaId) {
    activePersona = await prisma.person.findUnique({
      where: { id: user.activePersonaId },
      select: {
        id: true,
        code: true,
        displayName: true,
        organisationName: true,
        jobTitle: true,
        platformSide: true,
        defaultRoleLabel: true,
      },
    });
  }

  const realIdentity: RealIdentity = {
    userId: user.id,
    email: user.email,
    displayName: user.displayName,
    timeZone: user.timeZone ?? 'UTC',
    isPlatformAdmin: allowlist.isPlatformAdmin,
    canSwitchPersona: allowlist.canSwitchPersona,
    allowlistPerson: allowlist.person,
  };

  const effectiveIdentity = computeEffectiveIdentity({
    userId: user.id,
    isPlatformAdmin: allowlist.isPlatformAdmin,
    allowlistPerson: allowlist.person,
    activePersona,
  });

  return { realIdentity, effectiveIdentity };
}

export function extractBearerToken(req: FastifyRequest): string {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(401, 'unauthenticated', 'Missing bearer token.');
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    throw new AppError(401, 'unauthenticated', 'Missing bearer token.');
  }
  return token;
}

declare module 'fastify' {
  interface FastifyRequest {
    realIdentity?: RealIdentity;
    effectiveIdentity?: EffectiveIdentity;
  }
}
