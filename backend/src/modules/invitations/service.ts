import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { AllowlistCache, AllowlistRecord, EffectiveIdentity } from '../../plugins/auth.js';
import { can, isClientRole, type ProjectRole } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope } from '../identity-access/scoped.js';
import { maskEmail } from '../notifications-activity/audit-labels.js';
import { notify } from '../notifications-activity/notify.js';
import { getDemoDateInTx, withWriteTx, writeActivityEvent, writeAuditLog, type RequestMeta, type WriteDb } from '../writes/tx.js';
import type { AdminAuthProvider } from './adminAuth.js';
import type { CreateInvitationBody, InvitationItemDto, LookupInvitationResponseDto } from './schemas.js';
import {
  buildInviteUrl,
  computeInviteExpiry,
  deriveNameFromEmail,
  generateInviteToken,
  generateRevokedTokenHash,
  hashInviteToken,
  tokensMatchHash,
} from './token.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ROLE_LABELS: Record<ProjectRole, string> = {
  project_manager: 'Project Manager',
  developer: 'Developer',
  tester: 'Tester/QA',
  designer: 'Designer',
  client_approver: 'Client Approver',
  client_viewer: 'Client Viewer',
};

type InvitationRowWithRelations = {
  id: string;
  projectId: string;
  email: string;
  inviteeName: string | null;
  role: string;
  moduleIds: unknown;
  personId: string | null;
  tokenHash: string;
  expiresAt: Date;
  invitedBy: string | null;
  acceptedAt: Date | null;
  acceptedByUserId: string | null;
  revokedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
  project: { id: string; code: string; name: string };
  inviter: { displayName: string } | null;
};

export function computeInvitationStatus(
  row: { acceptedAt: Date | null; revokedAt: Date | null; expiresAt: Date },
  now: Date = new Date()
): 'pending' | 'expired' | 'accepted' | 'revoked' {
  if (row.revokedAt) return 'revoked';
  if (row.acceptedAt) return 'accepted';
  if (row.expiresAt.getTime() <= now.getTime()) return 'expired';
  return 'pending';
}

function parseModuleIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((v): v is string => typeof v === 'string' && UUID_RE.test(v));
}

function emptyLookup(state: 'invalid' = 'invalid'): LookupInvitationResponseDto {
  return {
    state,
    projectName: null,
    projectCode: null,
    role: null,
    invitedByName: null,
    expiresAt: null,
    maskedEmail: null,
    inviteeName: null,
  };
}

function shapeInvitation(
  row: InvitationRowWithRelations,
  moduleNameById: Map<string, string>,
  now: Date
): InvitationItemDto {
  const moduleIds = parseModuleIds(row.moduleIds);
  return {
    id: row.id,
    projectId: row.projectId,
    email: row.email,
    inviteeName: row.inviteeName,
    role: row.role as ProjectRole,
    status: computeInvitationStatus(row, now),
    moduleIds,
    moduleNames: moduleIds.map((id) => moduleNameById.get(id) ?? 'Unknown module'),
    restricted: moduleIds.length > 0,
    personId: row.personId,
    invitedByName: row.inviter?.displayName ?? null,
    expiresAt: row.expiresAt.toISOString(),
    acceptedAt: row.acceptedAt ? row.acceptedAt.toISOString() : null,
    revokedAt: row.revokedAt ? row.revokedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    version: row.version,
  };
}

async function loadModuleNames(tx: WriteDb, projectId: string): Promise<Map<string, string>> {
  const rows = await tx.module.findMany({
    where: { projectId },
    select: { id: true, name: true },
  });
  return new Map(rows.map((m) => [m.id, m.name]));
}

export interface AcceptTxResult {
  allowlist: AllowlistRecord;
  projectCode: string;
  role: ProjectRole;
  email: string;
}

/**
 * Shared single-transaction acceptance logic used by both password acceptance (S02)
 * and automatic Google sign-in acceptance inside resolveIdentity().
 */
export async function acceptInvitationInTx(
  tx: WriteDb,
  params: {
    invitation: InvitationRowWithRelations;
    authUserId: string;
    email: string;
    meta: RequestMeta;
    now?: Date;
  }
): Promise<AcceptTxResult> {
  const { invitation, authUserId, meta } = params;
  const email = params.email.trim().toLowerCase();
  const now = params.now ?? new Date();
  const role = invitation.role as ProjectRole;
  const roleLabel = ROLE_LABELS[role];
  const platformSide: 'vendor' | 'client' = isClientRole(role) ? 'client' : 'vendor';
  const moduleIds = parseModuleIds(invitation.moduleIds);

  // Resolve existing person row first so displayName is accurate and FK users(id) exists before linking/claiming
  const resolvedDisplayName = invitation.inviteeName?.trim() || deriveNameFromEmail(email);
  let person = invitation.personId
    ? await tx.person.findFirst({ where: { id: invitation.personId, deletedAt: null } })
    : await tx.person.findFirst({ where: { email: { equals: email, mode: 'insensitive' }, deletedAt: null } });

  if (invitation.personId && !person) {
    throw new AppError(400, 'invalid_person', 'Referenced person no longer exists.');
  }

  if (person && person.authUserId && person.authUserId !== authUserId) {
    throw new AppError(409, 'persona_link_conflict', 'This person is already linked to a different account.');
  }

  // Ensure public.users row exists BEFORE referencing it from people.auth_user_id or invitations.accepted_by_user_id
  const existingUser = await tx.user.findUnique({ where: { id: authUserId }, select: { id: true, isPlatformAdmin: true } });
  const isPlatformAdmin = existingUser?.isPlatformAdmin ?? false;
  await tx.user.upsert({
    where: { id: authUserId },
    update: {
      email,
      lastSeenAt: now,
    },
    create: {
      id: authUserId,
      email,
      displayName: person?.displayName ?? resolvedDisplayName,
      isPlatformAdmin,
      status: 'active',
      lastSeenAt: now,
    },
  });

  // Optimistic single-use claim (if 0 rows, whole transaction including user upsert rolls back atomically)
  const claimed = await tx.invitation.updateMany({
    where: {
      id: invitation.id,
      acceptedAt: null,
      revokedAt: null,
      expiresAt: { gt: now },
    },
    data: {
      acceptedAt: now,
      acceptedByUserId: authUserId,
      version: { increment: 1 },
    },
  });
  if (claimed.count === 0) {
    throw new AppError(409, 'invitation_unavailable', 'This invitation has already been used, revoked, or expired.');
  }

  // Link or create person row (keep KB-coded person untouched when personId is supplied)
  if (person) {
    if (!person.authUserId) {
      person = await tx.person.update({
        where: { id: person.id },
        data: { authUserId },
      });
    }
  } else {
    person = await tx.person.create({
      data: {
        code: null,
        displayName: resolvedDisplayName,
        email,
        platformSide,
        defaultRoleLabel: roleLabel,
        authUserId,
      },
    });
  }

  // Create or update project membership + optional module restriction
  const restricted = moduleIds.length > 0;
  const member = await tx.projectMember.upsert({
    where: {
      projectId_personId: {
        projectId: invitation.projectId,
        personId: person.id,
      },
    },
    update: {
      role,
      moduleRestricted: restricted,
      status: 'active',
      removedAt: null,
      invitedBy: invitation.invitedBy,
    },
    create: {
      projectId: invitation.projectId,
      personId: person.id,
      role,
      moduleRestricted: restricted,
      status: 'active',
      invitedBy: invitation.invitedBy,
    },
  });

  await tx.memberModuleAccess.deleteMany({ where: { projectMemberId: member.id } });
  if (restricted) {
    await tx.memberModuleAccess.createMany({
      data: moduleIds.map((moduleId) => ({ projectMemberId: member.id, moduleId })),
      skipDuplicates: true,
    });
  }

  // Ensure non-admin account_allowlist entry pinned to person (never downgrade an existing Platform Admin)
  const existingAllow = await tx.accountAllowlist.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
  });
  let allowRow;
  if (existingAllow) {
    if (existingAllow.isPlatformAdmin) {
      allowRow = existingAllow;
    } else {
      allowRow = await tx.accountAllowlist.update({
        where: { id: existingAllow.id },
        data: {
          personId: person.id,
          disabledAt: null,
          note: existingAllow.note ?? 'Accepted project invitation',
        },
      });
    }
  } else {
    allowRow = await tx.accountAllowlist.create({
      data: {
        email,
        personId: person.id,
        isPlatformAdmin: false,
        canSwitchPersona: false,
        note: 'Accepted project invitation',
      },
    });
  }

  const demoDate = await getDemoDateInTx(tx);
  await writeActivityEvent(tx, {
    projectId: invitation.projectId,
    moduleId: null,
    demoDate,
    actorId: person.id,
    verb: 'joined_project',
    targetType: 'invitation',
    targetRef: invitation.project.code,
    targetId: invitation.id,
    summary: `${person.displayName} joined ${invitation.project.name} as ${roleLabel}`,
    visibility: 'internal',
  });

  await writeAuditLog(tx, {
    projectId: invitation.projectId,
    actorUserId: authUserId,
    actingPersonId: person.id,
    action: 'invitation.accept',
    entityType: 'invitation',
    entityId: invitation.id,
    before: { status: 'pending' },
    after: {
      status: 'accepted',
      email: maskEmail(email),
      role,
      restricted,
      moduleCount: moduleIds.length,
    },
    meta,
  });

  if (invitation.invitedBy) {
    await notify(tx, {
      projectId: invitation.projectId,
      type: 'invitation_accepted',
      visibility: 'internal',
      targetKey: `invite_acc:${invitation.id}`,
      demoDate,
      actorPersonId: person.id,
      candidatePersonIds: [invitation.invitedBy],
      title: `${person.displayName} accepted your invitation to ${invitation.project.name} (${roleLabel}).`,
      payload: { invitationId: invitation.id, role, projectCode: invitation.project.code },
      deepLink: `/projects/${encodeURIComponent(invitation.project.code)}/members`,
    });
  }

  return {
    allowlist: {
      id: allowRow.id,
      email: allowRow.email,
      personId: allowRow.personId,
      isPlatformAdmin: allowRow.isPlatformAdmin,
      canSwitchPersona: allowRow.canSwitchPersona,
      note: allowRow.note,
      disabledAt: allowRow.disabledAt,
      person: {
        id: person.id,
        code: person.code,
        displayName: person.displayName,
        organisationName: person.organisationName,
        jobTitle: person.jobTitle,
        platformSide: person.platformSide === 'client' ? 'client' : 'vendor',
        defaultRoleLabel: person.defaultRoleLabel,
      },
    },
    projectCode: invitation.project.code,
    role,
    email,
  };
}

export class InvitationsService {
  private readonly primaryOrigin: string;

  constructor(
    private readonly prisma: PrismaClient,
    private readonly adminAuth: AdminAuthProvider,
    private readonly allowlistCache: AllowlistCache,
    frontendOrigins: string[]
  ) {
    this.primaryOrigin = (frontendOrigins[0] ?? 'http://localhost:5173').replace(/\/+$/, '');
  }

  private assertAdminAuthAvailable(): void {
    if (!this.adminAuth.isAvailable()) {
      throw new AppError(
        503,
        'invitations_unavailable',
        'Invitation service is not configured on this server.'
      );
    }
  }

  private async findProject(tx: WriteDb, idOrCode: string) {
    return tx.project.findFirst({
      where: UUID_RE.test(idOrCode)
        ? { id: idOrCode, archivedAt: null }
        : { code: idOrCode, archivedAt: null },
      select: { id: true, code: true, name: true },
    });
  }

  async createInvitation(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: CreateInvitationBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    this.assertAdminAuthAvailable();
    const email = body.email.trim().toLowerCase();
    const uniqueModuleIds = [...new Set(body.moduleIds ?? [])];

    // Authorize and validate inside DB before touching Supabase Admin Auth
    const preCheck = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const project = assertFoundOrNotFound(await this.findProject(tx, projectIdOrCode), 'Project not found.');
      scope.assertProject(project.id);
      const role = scope.roleFor(project.id);
      if (!can(identity, 'invitations.manage', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or a Project Manager can invite members.');
      }

      if (uniqueModuleIds.length > 0) {
        const validMods = await tx.module.findMany({
          where: { projectId: project.id, archivedAt: null, id: { in: uniqueModuleIds } },
          select: { id: true },
        });
        if (validMods.length !== uniqueModuleIds.length) {
          throw new AppError(400, 'invalid_modules', 'One or more selected modules do not belong to this project.');
        }
      }

      if (body.personId) {
        const person = await tx.person.findFirst({
          where: { id: body.personId, deletedAt: null },
          select: { id: true },
        });
        if (!person) {
          throw new AppError(400, 'invalid_person', 'Referenced person was not found.');
        }
      }

      // Check existing active project member for same email
      const existingMember = await tx.projectMember.findFirst({
        where: {
          projectId: project.id,
          status: 'active',
          person: { email: { equals: email, mode: 'insensitive' }, deletedAt: null },
        },
        select: { id: true },
      });
      if (existingMember) {
        throw new AppError(409, 'already_member', 'This email already belongs to an active member of this project.');
      }

      // Check existing active pending invitation for same email & project
      const now = new Date();
      const existingPending = await tx.invitation.findFirst({
        where: {
          projectId: project.id,
          email: { equals: email, mode: 'insensitive' },
          acceptedAt: null,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        select: { id: true },
      });
      if (existingPending) {
        throw new AppError(
          409,
          'pending_invitation_exists',
          'A pending invitation already exists for this email. Use Resend to issue a new link.'
        );
      }

      const moduleNameById = await loadModuleNames(tx, project.id);
      return { project, moduleNameById };
    });

    // Provision Supabase Auth user immediately so closed sign-up still allows Google / password accept
    await this.adminAuth.ensureAuthUser(email);

    const { rawToken, tokenHash } = generateInviteToken();
    const now = new Date();
    const expiresAt = computeInviteExpiry(now);

    const created = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const row = await tx.invitation.create({
        data: {
          projectId: preCheck.project.id,
          email,
          inviteeName: body.inviteeName?.trim() || null,
          role: body.role,
          moduleIds: uniqueModuleIds as Prisma.InputJsonValue,
          personId: body.personId ?? null,
          tokenHash,
          expiresAt,
          invitedBy: identity.persona?.id ?? null,
        },
        include: {
          project: { select: { id: true, code: true, name: true } },
          inviter: { select: { displayName: true } },
        },
      });

      await writeAuditLog(tx, {
        projectId: preCheck.project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'invitation.create',
        entityType: 'invitation',
        entityId: row.id,
        before: null,
        after: {
          email: maskEmail(email),
          inviteeName: row.inviteeName,
          role: row.role,
          restricted: uniqueModuleIds.length > 0,
          moduleCount: uniqueModuleIds.length,
          expiresAt: expiresAt.toISOString(),
        },
        meta,
      });

      return row;
    });
    this.allowlistCache.invalidate(email);

    return {
      invitation: shapeInvitation(created, preCheck.moduleNameById, now),
      inviteUrl: buildInviteUrl(this.primaryOrigin, rawToken),
    };
  }

  async listInvitations(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const project = assertFoundOrNotFound(await this.findProject(this.prisma, projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const role = scope.roleFor(project.id);
    if (!can(identity, 'invitations.manage', { projectRole: role })) {
      throw new AppError(403, 'forbidden', 'Only Platform Admin or a Project Manager can view invitations.');
    }

    const [rows, moduleNameById] = await Promise.all([
      this.prisma.invitation.findMany({
        where: { projectId: project.id },
        include: {
          project: { select: { id: true, code: true, name: true } },
          inviter: { select: { displayName: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      loadModuleNames(this.prisma, project.id),
    ]);

    const now = new Date();
    return { items: rows.map((r) => shapeInvitation(r, moduleNameById, now)) };
  }

  async resendInvitation(
    identity: EffectiveIdentity,
    invitationId: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    this.assertAdminAuthAvailable();
    if (!UUID_RE.test(invitationId)) {
      throw new AppError(404, 'not_found', 'Invitation not found.');
    }

    const { rawToken, tokenHash } = generateInviteToken();
    const now = new Date();
    const expiresAt = computeInviteExpiry(now);

    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const existing = assertFoundOrNotFound(
        await tx.invitation.findUnique({
          where: { id: invitationId },
          include: {
            project: { select: { id: true, code: true, name: true } },
            inviter: { select: { displayName: true } },
          },
        }),
        'Invitation not found.'
      );
      scope.assertProject(existing.projectId);
      const role = scope.roleFor(existing.projectId);
      if (!can(identity, 'invitations.manage', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or a Project Manager can resend invitations.');
      }
      if (existing.acceptedAt || existing.revokedAt) {
        throw new AppError(409, 'invitation_not_pending', 'Only pending or expired invitations can be resent.');
      }

      const updated = await tx.invitation.update({
        where: { id: existing.id },
        data: { tokenHash, expiresAt, version: { increment: 1 } },
        include: {
          project: { select: { id: true, code: true, name: true } },
          inviter: { select: { displayName: true } },
        },
      });

      await writeAuditLog(tx, {
        projectId: existing.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'invitation.resend',
        entityType: 'invitation',
        entityId: existing.id,
        before: { expiresAt: existing.expiresAt.toISOString(), version: existing.version },
        after: { email: maskEmail(existing.email), expiresAt: expiresAt.toISOString(), version: updated.version },
        meta,
      });

      const moduleNameById = await loadModuleNames(tx, existing.projectId);
      return { updated, moduleNameById };
    });

    return {
      invitation: shapeInvitation(out.updated, out.moduleNameById, now),
      inviteUrl: buildInviteUrl(this.primaryOrigin, rawToken),
    };
  }

  async revokeInvitation(
    identity: EffectiveIdentity,
    invitationId: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    if (!UUID_RE.test(invitationId)) {
      throw new AppError(404, 'not_found', 'Invitation not found.');
    }

    const now = new Date();
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const existing = assertFoundOrNotFound(
        await tx.invitation.findUnique({
          where: { id: invitationId },
          include: {
            project: { select: { id: true, code: true, name: true } },
            inviter: { select: { displayName: true } },
          },
        }),
        'Invitation not found.'
      );
      scope.assertProject(existing.projectId);
      const role = scope.roleFor(existing.projectId);
      if (!can(identity, 'invitations.manage', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or a Project Manager can revoke invitations.');
      }
      if (existing.acceptedAt || existing.revokedAt) {
        throw new AppError(409, 'invitation_not_pending', 'Only pending or expired invitations can be revoked.');
      }

      const updated = await tx.invitation.update({
        where: { id: existing.id },
        data: {
          revokedAt: now,
          tokenHash: generateRevokedTokenHash(),
          version: { increment: 1 },
        },
        include: {
          project: { select: { id: true, code: true, name: true } },
          inviter: { select: { displayName: true } },
        },
      });

      // Disable matching non-admin allow-list entry if present (never disable a Platform Admin)
      const allowEntry = await tx.accountAllowlist.findFirst({
        where: { email: { equals: existing.email, mode: 'insensitive' }, isPlatformAdmin: false, disabledAt: null },
        select: { id: true },
      });
      if (allowEntry) {
        await tx.accountAllowlist.update({
          where: { id: allowEntry.id },
          data: { disabledAt: now },
        });
      }

      await writeAuditLog(tx, {
        projectId: existing.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'invitation.revoke',
        entityType: 'invitation',
        entityId: existing.id,
        before: { status: computeInvitationStatus(existing, now), version: existing.version },
        after: { status: 'revoked', email: maskEmail(existing.email), allowlistDisabled: Boolean(allowEntry), version: updated.version },
        meta,
      });

      const moduleNameById = await loadModuleNames(tx, existing.projectId);
      return { updated, moduleNameById, email: existing.email, disabledAllowlist: Boolean(allowEntry) };
    });

    if (out.disabledAllowlist) {
      this.allowlistCache.invalidate(out.email);
    }

    return {
      invitation: shapeInvitation(out.updated, out.moduleNameById, now),
    };
  }

  async lookupInvitation(rawToken: string): Promise<LookupInvitationResponseDto> {
    const tokenHash = hashInviteToken(rawToken);
    const row = await this.prisma.invitation.findUnique({
      where: { tokenHash },
      include: {
        project: { select: { code: true, name: true } },
        inviter: { select: { displayName: true } },
      },
    });
    if (!row || !tokensMatchHash(rawToken, row.tokenHash)) {
      return emptyLookup('invalid');
    }

    const status = computeInvitationStatus(row, new Date());
    const state: LookupInvitationResponseDto['state'] =
      status === 'pending' ? 'valid' : status === 'accepted' ? 'used' : status;

    return {
      state,
      projectName: row.project.name,
      projectCode: row.project.code,
      role: row.role as ProjectRole,
      invitedByName: row.inviter?.displayName ?? null,
      expiresAt: row.expiresAt.toISOString(),
      maskedEmail: maskEmail(row.email),
      inviteeName: row.inviteeName,
    };
  }

  async acceptWithPassword(
    rawToken: string,
    password: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    this.assertAdminAuthAvailable();
    const tokenHash = hashInviteToken(rawToken);
    const row = await (injectedTx ?? this.prisma).invitation.findUnique({
      where: { tokenHash },
      include: {
        project: { select: { id: true, code: true, name: true } },
        inviter: { select: { displayName: true } },
      },
    });
    if (!row || !tokensMatchHash(rawToken, row.tokenHash)) {
      throw new AppError(400, 'invitation_invalid', 'This invitation link is invalid.');
    }

    const status = computeInvitationStatus(row, new Date());
    if (status === 'revoked') {
      throw new AppError(409, 'invitation_revoked', 'This invitation has been revoked.');
    }
    if (status === 'accepted') {
      throw new AppError(409, 'invitation_already_used', 'This invitation has already been accepted.');
    }
    if (status === 'expired') {
      throw new AppError(410, 'invitation_expired', 'This invitation has expired.');
    }

    const { userId } = await this.adminAuth.ensureAuthUser(row.email);
    await this.adminAuth.setUserPassword(userId, password);

    const accepted = await withWriteTx(this.prisma, injectedTx, (tx) =>
      acceptInvitationInTx(tx, {
        invitation: row,
        authUserId: userId,
        email: row.email,
        meta,
      })
    );
    this.allowlistCache.invalidate(accepted.email);

    return {
      accepted: true as const,
      email: accepted.email,
      projectCode: accepted.projectCode,
      role: accepted.role,
      message: 'Invitation accepted. You can now sign in with your email and password.',
    };
  }

  /**
   * Called by resolveIdentity() when a verified Google (or Auth) email has no active allow-list entry yet.
   * Accepts the newest pending valid invitation automatically inside one DB transaction.
   */
  async tryAutoAcceptForVerifiedUser(args: {
    userId: string;
    email: string;
    requestId: string;
    ip?: string | null;
    userAgent?: string | null;
  }): Promise<AllowlistRecord | null> {
    if (typeof (this.prisma as { invitation?: { findFirst?: unknown } }).invitation?.findFirst !== 'function') {
      return null;
    }
    const email = args.email.trim().toLowerCase();
    const now = new Date();
    const pending = await this.prisma.invitation.findFirst({
      where: {
        email: { equals: email, mode: 'insensitive' },
        acceptedAt: null,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      include: {
        project: { select: { id: true, code: true, name: true } },
        inviter: { select: { displayName: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!pending) return null;

    const accepted = await withWriteTx(this.prisma, undefined, (tx) =>
      acceptInvitationInTx(tx, {
        invitation: pending,
        authUserId: args.userId,
        email,
        meta: {
          requestId: args.requestId,
          ip: args.ip ?? null,
          userAgent: args.userAgent ?? null,
          reason: 'Auto-accepted on first verified sign-in',
        },
        now,
      })
    );
    this.allowlistCache.invalidate(email);
    return accepted.allowlist;
  }
}
