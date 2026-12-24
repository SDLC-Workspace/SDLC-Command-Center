import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, type ProjectRole } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope } from '../identity-access/scoped.js';
import {
  getDemoDateInTx,
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeActivityEvent,
  writeAuditLog,
  type RequestMeta,
  type WriteDb,
} from '../writes/tx.js';
import type { ReactivateMemberBody, UpdateMemberBody } from './schemas.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function shapeMember(
  m: {
    id: string;
    projectId: string;
    personId: string;
    role: string;
    status: string;
    removedAt: Date | null;
    moduleRestricted: boolean;
    version: number;
    project: { code: string };
    person: { code: string | null; displayName: string; email: string };
    moduleAccess: Array<{ moduleId: string }>;
  }
) {
  return {
    id: m.id,
    projectId: m.projectId,
    projectCode: m.project.code,
    personId: m.personId,
    personCode: m.person.code,
    name: m.person.displayName,
    email: m.person.email,
    role: m.role as ProjectRole,
    status: m.status as 'active' | 'removed',
    removedAt: m.removedAt ? m.removedAt.toISOString() : null,
    moduleRestricted: m.moduleRestricted,
    allowedModuleIds: m.moduleAccess.map((ma) => ma.moduleId),
    isFormerMember: m.status === 'removed',
    version: m.version,
  };
}

/**
 * Step 9F Part 1: Member role change, module access restriction, soft removal, and reactivation.
 * - Platform Admin (no persona) or the project's active PM only.
 * - Nobody can change their own role or remove themselves.
 * - Last active Project Manager cannot be demoted or removed (422 last_project_manager).
 * - Account allow-list is NEVER touched on removal (project membership grants access).
 * - phaseRights is preserved untouched on role/module updates.
 */
export class MembersService {
  constructor(private readonly prisma: PrismaClient) {}

  private async resolveProjectAndAssertManage(
    tx: WriteDb,
    identity: EffectiveIdentity,
    projectIdOrCode: string
  ) {
    const project = assertFoundOrNotFound(
      await tx.project.findFirst({
        where: UUID_RE.test(projectIdOrCode) ? { id: projectIdOrCode } : { code: projectIdOrCode },
        select: { id: true, code: true, name: true },
      }),
      'Project not found.'
    );
    const scope = await resolveAccessScope(tx, identity);
    scope.assertProject(project.id);
    const role = scope.roleFor(project.id);
    if (!can(identity, 'invitations.manage', { projectRole: role })) {
      throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can manage project members.');
    }
    return project;
  }

  private async findMemberOrThrow(tx: WriteDb, projectId: string, memberId: string) {
    if (!UUID_RE.test(memberId)) {
      throw new AppError(404, 'not_found', 'Project member not found.');
    }
    return assertFoundOrNotFound(
      await tx.projectMember.findFirst({
        where: { id: memberId, projectId },
        include: {
          project: { select: { code: true } },
          person: { select: { code: true, displayName: true, email: true, authUserId: true } },
          moduleAccess: { select: { moduleId: true } },
        },
      }),
      'Project member not found.'
    );
  }

  private assertNotSelf(
    identity: EffectiveIdentity,
    target: { personId: string; person: { authUserId: string | null } }
  ): void {
    if (identity.persona?.id === target.personId) {
      throw workflowRuleViolation('self_modification_forbidden', 'You cannot change your own role or remove yourself from this project.');
    }
    if (target.person.authUserId && target.person.authUserId === identity.userId) {
      throw workflowRuleViolation('self_modification_forbidden', 'You cannot change your own role or remove yourself from this project.');
    }
  }

  private async assertNotLastPm(tx: WriteDb, projectId: string, targetId: string): Promise<void> {
    const otherActivePms = await tx.projectMember.count({
      where: {
        projectId,
        id: { not: targetId },
        role: 'project_manager',
        status: 'active',
        removedAt: null,
      },
    });
    if (otherActivePms === 0) {
      throw workflowRuleViolation(
        'last_project_manager',
        'A project must keep at least one active Project Manager.'
      );
    }
  }

  private async notifyPersonDirectly(
    tx: WriteDb,
    args: {
      projectId: string;
      projectCode: string;
      personId: string;
      type: string;
      title: string;
      payload: Record<string, unknown>;
    }
  ): Promise<void> {
    await tx.notification.create({
      data: {
        personId: args.personId,
        projectId: args.projectId,
        type: args.type,
        title: args.title,
        payload: args.payload as Prisma.InputJsonValue,
        deepLink: `/projects/${encodeURIComponent(args.projectCode)}`,
      },
    });
  }

  // PATCH /api/v1/projects/:id/members/:memberId
  async updateMember(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    memberId: string,
    body: UpdateMemberBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.resolveProjectAndAssertManage(tx, identity, projectIdOrCode);
      const existing = await this.findMemberOrThrow(tx, project.id, memberId);

      if (existing.version !== body.version) {
        throw versionConflict(existing.version, shapeMember(existing));
      }
      if (existing.status !== 'active') {
        throw workflowRuleViolation('member_removed', 'Reactivate this former member before changing their role or module access.');
      }

      this.assertNotSelf(identity, existing);

      const nextRole = body.role ?? (existing.role as ProjectRole);
      if (existing.role === 'project_manager' && nextRole !== 'project_manager') {
        await this.assertNotLastPm(tx, project.id, existing.id);
      }

      const nextRestricted = body.moduleRestricted ?? existing.moduleRestricted;
      let nextModuleIds: string[] = existing.moduleAccess.map((ma) => ma.moduleId);
      if (body.moduleRestricted === false) {
        nextModuleIds = [];
      } else if (body.moduleIds !== undefined) {
        const uniqueIds = [...new Set(body.moduleIds)];
        if (uniqueIds.length > 0) {
          const validCount = await tx.module.count({
            where: { id: { in: uniqueIds }, projectId: project.id, archivedAt: null },
          });
          if (validCount !== uniqueIds.length) {
            throw workflowRuleViolation('invalid_module', 'One or more selected modules do not belong to this project.');
          }
        }
        nextModuleIds = uniqueIds;
      }

      if (nextRestricted && nextModuleIds.length === 0) {
        throw workflowRuleViolation('modules_required', 'Select at least one module when restricting access.');
      }

      // Replace member_module_access cleanly; NEVER touch phaseRights.
      await tx.memberModuleAccess.deleteMany({ where: { projectMemberId: existing.id } });
      if (nextRestricted && nextModuleIds.length > 0) {
        await tx.memberModuleAccess.createMany({
          data: nextModuleIds.map((moduleId) => ({
            projectMemberId: existing.id,
            moduleId,
          })),
        });
      }

      const updated = await tx.projectMember.update({
        where: { id: existing.id },
        data: {
          role: nextRole,
          moduleRestricted: nextRestricted,
        },
        include: {
          project: { select: { code: true } },
          person: { select: { code: true, displayName: true, email: true } },
          moduleAccess: { select: { moduleId: true } },
        },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'member.update',
        entityType: 'project_member',
        entityId: updated.id,
        before: {
          personId: existing.personId,
          role: existing.role,
          moduleRestricted: existing.moduleRestricted,
          allowedModuleIds: existing.moduleAccess.map((m) => m.moduleId),
        },
        after: {
          personId: updated.personId,
          role: updated.role,
          moduleRestricted: updated.moduleRestricted,
          allowedModuleIds: nextModuleIds,
        },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'updated',
        targetType: 'project_member',
        targetRef: updated.person.code,
        targetId: updated.id,
        summary: `Updated membership for ${updated.person.displayName} (${updated.role.replace(/_/g, ' ')})`,
        visibility: 'internal',
      });

      if (updated.personId !== identity.persona?.id) {
        await this.notifyPersonDirectly(tx, {
          projectId: project.id,
          projectCode: project.code,
          personId: updated.personId,
          type: 'membership_updated',
          title: `Your access in ${project.name} was updated (${updated.role.replace(/_/g, ' ')})`,
          payload: { role: updated.role, moduleRestricted: updated.moduleRestricted, demoDate },
        });
      }

      return shapeMember(updated);
    });
  }

  // DELETE /api/v1/projects/:id/members/:memberId?version=N
  async removeMember(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    memberId: string,
    version: number,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.resolveProjectAndAssertManage(tx, identity, projectIdOrCode);
      const existing = await this.findMemberOrThrow(tx, project.id, memberId);

      if (existing.version !== version) {
        throw versionConflict(existing.version, shapeMember(existing));
      }
      if (existing.status === 'removed') {
        throw workflowRuleViolation('already_removed', 'This member has already been removed.');
      }

      this.assertNotSelf(identity, existing);

      if (existing.role === 'project_manager') {
        await this.assertNotLastPm(tx, project.id, existing.id);
      }

      // List effects WITHOUT silently changing tasks or approvals (ARCHITECTURE 20.2)
      const [openTasks, pendingApprovalRows] = await Promise.all([
        tx.task.findMany({
          where: {
            projectId: project.id,
            assigneeId: existing.personId,
            archivedAt: null,
            status: { notIn: ['completed'] },
          },
          select: {
            id: true,
            code: true,
            title: true,
            status: true,
            module: { select: { code: true } },
            phaseInstance: { select: { phase: true } },
          },
          orderBy: { code: 'asc' },
        }),
        tx.approvalApprover.findMany({
          where: {
            personId: existing.personId,
            approvalRequest: {
              projectId: project.id,
              status: 'pending',
            },
          },
          select: {
            approvalRequest: {
              select: {
                id: true,
                code: true,
                approvalTypeLabel: true,
                phaseInstance: {
                  select: {
                    code: true,
                    module: { select: { code: true } },
                  },
                },
              },
            },
          },
        }),
      ]);

      // Soft remove only: allow-list entry and historical records remain intact.
      const updated = await tx.projectMember.update({
        where: { id: existing.id },
        data: {
          status: 'removed',
          removedAt: new Date(),
        },
        include: {
          project: { select: { code: true } },
          person: { select: { code: true, displayName: true, email: true } },
          moduleAccess: { select: { moduleId: true } },
        },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'member.remove',
        entityType: 'project_member',
        entityId: updated.id,
        before: { personId: existing.personId, role: existing.role, status: 'active' },
        after: {
          personId: updated.personId,
          role: updated.role,
          status: 'removed',
          openTaskCount: openTasks.length,
          pendingApprovalCount: pendingApprovalRows.length,
        },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'removed',
        targetType: 'project_member',
        targetRef: updated.person.code,
        targetId: updated.id,
        summary: `Removed ${updated.person.displayName} from project (Former member)`,
        visibility: 'internal',
      });

      await this.notifyPersonDirectly(tx, {
        projectId: project.id,
        projectCode: project.code,
        personId: updated.personId,
        type: 'membership_removed',
        title: `You were removed from ${project.name}`,
        payload: { projectCode: project.code, demoDate },
      });

      return {
        member: shapeMember(updated),
        openTasks: openTasks.map((t) => ({
          id: t.id,
          code: t.code,
          title: t.title,
          status: t.status,
          moduleCode: t.module?.code ?? null,
          phase: t.phaseInstance?.phase ?? null,
        })),
        pendingApprovals: pendingApprovalRows.map((a) => ({
          id: a.approvalRequest.id,
          code: a.approvalRequest.code,
          phaseCode: a.approvalRequest.phaseInstance.code,
          moduleCode: a.approvalRequest.phaseInstance.module?.code ?? null,
          approvalTypeLabel: a.approvalRequest.approvalTypeLabel,
        })),
      };
    });
  }

  // POST /api/v1/projects/:id/members/:memberId/reactivate
  async reactivateMember(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    memberId: string,
    body: ReactivateMemberBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.resolveProjectAndAssertManage(tx, identity, projectIdOrCode);
      const existing = await this.findMemberOrThrow(tx, project.id, memberId);

      if (existing.version !== body.version) {
        throw versionConflict(existing.version, shapeMember(existing));
      }
      if (existing.status === 'active') {
        throw workflowRuleViolation('already_active', 'This member is already active.');
      }

      const nextRole = body.role ?? (existing.role as ProjectRole);
      const updated = await tx.projectMember.update({
        where: { id: existing.id },
        data: {
          status: 'active',
          removedAt: null,
          role: nextRole,
        },
        include: {
          project: { select: { code: true } },
          person: { select: { code: true, displayName: true, email: true } },
          moduleAccess: { select: { moduleId: true } },
        },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'member.reactivate',
        entityType: 'project_member',
        entityId: updated.id,
        before: { personId: existing.personId, role: existing.role, status: 'removed' },
        after: { personId: updated.personId, role: updated.role, status: 'active' },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'restored',
        targetType: 'project_member',
        targetRef: updated.person.code,
        targetId: updated.id,
        summary: `Reactivated ${updated.person.displayName} (${updated.role.replace(/_/g, ' ')})`,
        visibility: 'internal',
      });

      await this.notifyPersonDirectly(tx, {
        projectId: project.id,
        projectCode: project.code,
        personId: updated.personId,
        type: 'membership_reactivated',
        title: `Your access to ${project.name} was restored`,
        payload: { role: updated.role, demoDate },
      });

      return shapeMember(updated);
    });
  }
}
