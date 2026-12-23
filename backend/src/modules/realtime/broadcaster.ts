import type { PrismaClient } from '@prisma/client';
import { isClientRole, type ProjectRole } from '../identity-access/policy.js';

/**
 * Signal-only payload published to private per-user Broadcast channels `user:{authUserId}`.
 * NEVER include titles, descriptions, diffs, emails, or any other entity content.
 */
export interface RealtimeSignalPayload {
  type: string;
  projectId: string | null;
  targetType: string;
  targetId: string | null;
}

export interface RealtimeEmitInput extends RealtimeSignalPayload {
  moduleId?: string | null;
  /** Defaults to 'internal' (fail-closed: never send to client personas unless explicitly 'shared'). */
  visibility?: 'internal' | 'shared';
  /** When set, only users whose effective person is in this list receive the signal (e.g. direct notifications). */
  personIds?: string[];
  /** When true, treat as internal team-only even when projectId is null (e.g. system templates). */
  teamOnly?: boolean;
  /** When true, only active Platform Admins (no active persona) receive the signal (e.g. clients CRUD). */
  adminOnly?: boolean;
}

export interface RealtimeBroadcaster {
  isAvailable(): boolean;
  resolveRecipients(input: RealtimeEmitInput): Promise<string[]>;
  publish(input: RealtimeEmitInput): Promise<{ sent: number; recipients: string[] }>;
  /**
   * Fire-and-forget post-commit helper. Never throws and never blocks the HTTP response.
   * Pass `skip: true` when running inside an injected test transaction so rolled-back writes never broadcast.
   */
  publishAfterCommit(input: RealtimeEmitInput, opts?: { skip?: boolean; logWarn?: (msg: string) => void }): void;
}

/**
 * Pure recipient filter exported for unit testing.
 * Determines whether a single active account may receive a signal given its effective identity
 * (respecting persona switcher: activePersona overrides linkedPerson & Platform Admin role).
 */
export function canUserReceiveSignal(
  user: {
    id: string;
    isPlatformAdmin: boolean;
    activePersonaId: string | null;
    linkedPersonId: string | null;
    memberships: Array<{
      projectId: string;
      personId: string;
      role: string;
      status: string;
      removedAt: Date | null;
      moduleRestricted: boolean;
      allowedModuleIds: string[];
    }>;
  },
  input: RealtimeEmitInput
): boolean {
  const isAdminNoPersona = user.isPlatformAdmin && !user.activePersonaId;

  if (input.adminOnly) {
    return isAdminNoPersona;
  }

  const effectivePersonId = user.activePersonaId ?? user.linkedPersonId;

  if (input.personIds && input.personIds.length > 0) {
    if (!effectivePersonId) return false;
    return input.personIds.includes(effectivePersonId);
  }

  // Platform Admin (not viewing as a persona) can receive all non-person-targeted signals.
  if (isAdminNoPersona) {
    return true;
  }

  if (!effectivePersonId) {
    return false;
  }

  const activeMemberships = user.memberships.filter(
    (m) => m.personId === effectivePersonId && m.status === 'active' && !m.removedAt
  );

  if (activeMemberships.length === 0) {
    return false;
  }

  const visibility = input.visibility ?? 'internal';

  if (!input.projectId) {
    // Project-less broadcasts (e.g. system templates): only non-client members when teamOnly/internal.
    if (input.teamOnly || visibility === 'internal') {
      return activeMemberships.some((m) => !isClientRole(m.role as ProjectRole));
    }
    return true;
  }

  const membership = activeMemberships.find((m) => m.projectId === input.projectId);
  if (!membership) {
    return false;
  }

  const role = membership.role as ProjectRole;
  if ((visibility === 'internal' || input.teamOnly) && isClientRole(role)) {
    return false;
  }

  if (input.moduleId && membership.moduleRestricted && !membership.allowedModuleIds.includes(input.moduleId)) {
    return false;
  }

  return true;
}

/**
 * Isolated Supabase Realtime Broadcast REST adapter (Step 9E, D-131).
 * One of the only runtime modules permitted to read SUPABASE_SERVICE_ROLE_KEY
 * (alongside invitations/adminAuth.ts and files/storage.ts).
 * Never logs the key or any user token.
 */
export class SupabaseRealtimeBroadcaster implements RealtimeBroadcaster {
  private readonly url: string | undefined;
  private readonly serviceRoleKey: string | undefined;
  private readonly fetchImpl: typeof fetch;

  constructor(
    private readonly prisma: PrismaClient,
    opts?: { supabaseUrl?: string; serviceRoleKey?: string; fetchImpl?: typeof fetch }
  ) {
    this.url = opts?.supabaseUrl ?? process.env.SUPABASE_URL;
    this.serviceRoleKey = opts?.serviceRoleKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
    this.fetchImpl = opts?.fetchImpl ?? globalThis.fetch;
  }

  isAvailable(): boolean {
    return Boolean(this.url && this.url.trim() && this.serviceRoleKey && this.serviceRoleKey.trim());
  }

  async resolveRecipients(input: RealtimeEmitInput): Promise<string[]> {
    const users = await this.prisma.user.findMany({
      where: { status: 'active', deletedAt: null },
      select: {
        id: true,
        isPlatformAdmin: true,
        activePersonaId: true,
        linkedPerson: {
          select: {
            id: true,
            memberships: {
              where: { status: 'active', removedAt: null },
              select: {
                projectId: true,
                personId: true,
                role: true,
                status: true,
                removedAt: true,
                moduleRestricted: true,
                moduleAccess: { select: { moduleId: true } },
              },
            },
          },
        },
        activePersona: {
          select: {
            id: true,
            memberships: {
              where: { status: 'active', removedAt: null },
              select: {
                projectId: true,
                personId: true,
                role: true,
                status: true,
                removedAt: true,
                moduleRestricted: true,
                moduleAccess: { select: { moduleId: true } },
              },
            },
          },
        },
      },
    });

    const recipients: string[] = [];
    for (const u of users) {
      const effectivePerson = u.activePersona ?? u.linkedPerson;
      const candidate = {
        id: u.id,
        isPlatformAdmin: u.isPlatformAdmin,
        activePersonaId: u.activePersonaId,
        linkedPersonId: u.linkedPerson?.id ?? null,
        memberships: (effectivePerson?.memberships ?? []).map((m) => ({
          projectId: m.projectId,
          personId: m.personId,
          role: m.role,
          status: m.status,
          removedAt: m.removedAt,
          moduleRestricted: m.moduleRestricted,
          allowedModuleIds: m.moduleAccess.map((ma) => ma.moduleId),
        })),
      };
      if (canUserReceiveSignal(candidate, input)) {
        recipients.push(u.id);
      }
    }
    return [...new Set(recipients)];
  }

  async publish(input: RealtimeEmitInput): Promise<{ sent: number; recipients: string[] }> {
    const recipients = await this.resolveRecipients(input);
    if (recipients.length === 0 || !this.isAvailable()) {
      return { sent: 0, recipients };
    }

    const baseUrl = this.url!.replace(/\/+$/, '');
    const key = this.serviceRoleKey!;
    const payload: RealtimeSignalPayload = {
      type: input.type,
      projectId: input.projectId,
      targetType: input.targetType,
      targetId: input.targetId,
    };

    const messages = recipients.map((uid) => ({
      topic: `user:${uid}`,
      event: 'signal',
      payload,
      private: true,
    }));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    try {
      const res = await this.fetchImpl(`${baseUrl}/realtime/v1/api/broadcast`, {
        method: 'POST',
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages }),
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`Realtime broadcast HTTP ${res.status}`);
      }
      return { sent: recipients.length, recipients };
    } finally {
      clearTimeout(timer);
    }
  }

  publishAfterCommit(
    input: RealtimeEmitInput,
    opts?: { skip?: boolean; logWarn?: (msg: string) => void }
  ): void {
    if (opts?.skip || !this.isAvailable()) return;
    void this.publish(input).catch((err) => {
      const msg = err instanceof Error ? err.message : 'Realtime broadcast error';
      opts?.logWarn?.(`Realtime signal skipped (${input.type}): ${msg}`);
    });
  }
}

export const noopBroadcaster: RealtimeBroadcaster = {
  isAvailable: () => false,
  resolveRecipients: async () => [],
  publish: async () => ({ sent: 0, recipients: [] }),
  publishAfterCommit: () => {},
};

export function createRealtimeBroadcaster(
  prisma: PrismaClient,
  opts?: { supabaseUrl?: string; serviceRoleKey?: string; fetchImpl?: typeof fetch }
): RealtimeBroadcaster {
  return new SupabaseRealtimeBroadcaster(prisma, opts);
}
