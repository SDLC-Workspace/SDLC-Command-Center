import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { evaluateProjectAlerts, safeEvaluateProjectInBackground } from '../alerts/engine.js';
import { can, getResourcePermissions, isClientRole, type PhaseName, type ProjectRole } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope } from '../identity-access/scoped.js';
import { getActiveProjectPmIds, notify } from '../notifications-activity/notify.js';
import { ReadsRepository } from '../reads/repository.js';
import { chunkMarkdownByHeading } from '../seed/chunk.js';
import type { WorkStatus } from '../seed/normalize.js';
import {
  approvalKindForPhase,
  isApprovalCriterion,
  validateAlertAction,
  validatePhaseTransition,
  type AlertAction,
  type AlertStatus,
} from './rules7b.js';
import type {
  CreateArtifactVersionBody,
  DecideApprovalBody,
  PhaseTransitionBody,
  RequestApprovalBody,
  WithdrawApprovalBody,
} from './schemas7b.js';
import {
  getDemoDateInTx,
  isoDateToUtcMidnight,
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeActivityEvent,
  writeAuditLog,
  type RequestMeta,
} from './tx.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function phaseDeepLink(projectCode: string, moduleCode: string | null, phase: string, tab?: string): string {
  if (!moduleCode) return `/projects/${encodeURIComponent(projectCode)}/workspace`;
  const base = `/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(moduleCode)}/phases/${encodeURIComponent(phase)}`;
  return tab ? `${base}?tab=${encodeURIComponent(tab)}` : base;
}

async function nextSequentialCode(
  tx: Prisma.TransactionClient,
  model: 'approvalRequest',
  projectId: string,
  prefix: string
): Promise<string> {
  const existing = await tx[model].findMany({
    where: { projectId, code: { startsWith: prefix } },
    select: { code: true },
  });
  let max = 0;
  for (const r of existing) {
    const m = /(\d+)$/.exec(r.code ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${prefix}${String(max + 1).padStart(2, '0')}`;
}

export class Writes7bService {
  private readonly reads: ReadsRepository;

  constructor(private readonly prisma: PrismaClient) {
    this.reads = new ReadsRepository(prisma);
  }

  /**
   * POST /api/v1/phases/:id/transition
   */
  async transitionPhase(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: PhaseTransitionBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const result = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const ph = assertFoundOrNotFound(
        await tx.phaseInstance.findFirst({
          where: UUID_RE.test(phaseIdOrCode) ? { id: phaseIdOrCode } : { code: phaseIdOrCode },
          include: {
            project: { select: { id: true, code: true } },
            module: { select: { id: true, code: true } },
            exitCriteria: { orderBy: { position: 'asc' } },
          },
        }),
        'Phase not found.'
      );
      scope.assertProject(ph.projectId);
      const modAllowed = ph.moduleId ? scope.canViewModule(ph.projectId, ph.moduleId) : !scope.allowedModulesFor(ph.projectId);
      if (!modAllowed) throw new AppError(404, 'not_found', 'Phase not found.');

      const info = scope.memberships.get(ph.projectId);
      const role = scope.roleFor(ph.projectId);
      const canEdit = can(identity, 'task.update', {
        projectRole: role,
        phase: ph.phase as PhaseName,
        moduleRestricted: info?.moduleRestricted ?? false,
        moduleAllowed: modAllowed,
        extraOwnPhases: scope.extraOwnPhasesFor(ph.projectId),
      });
      if (!canEdit) {
        throw new AppError(403, 'forbidden', 'You do not have permission to transition this phase.');
      }

      const prevPhase =
        ph.moduleId && ph.phaseNo > 1
          ? await tx.phaseInstance.findFirst({
              where: { moduleId: ph.moduleId, phaseNo: ph.phaseNo - 1, iteration: ph.iteration },
              select: { status: true },
            })
          : null;

      const unmetRequired = ph.exitCriteria
        .filter((c) => c.required && !c.isMet)
        .map((c) => ({ id: c.id, code: c.code, text: c.text }));

      const canOverride = scope.isAdminNoPersona || role === 'project_manager';
      const check = validatePhaseTransition({
        phase: ph.phase as PhaseName,
        fromStatus: ph.status as WorkStatus,
        toStatus: body.to,
        previousPhaseStatus: (prevPhase?.status as WorkStatus) ?? null,
        unmetRequiredCriteria: unmetRequired,
        reason: body.reason,
        confirmOverlap: body.confirmOverlap,
        override: body.override,
        canOverride,
      });
      if (!check.ok) {
        if (check.statusCode === 403) throw new AppError(403, 'forbidden', check.message, { rule: check.rule });
        throw workflowRuleViolation(check.rule, check.message, check.details);
      }

      if (ph.version !== body.version) {
        throw versionConflict(ph.version);
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      const updateData: Prisma.PhaseInstanceUpdateManyMutationInput = {
        status: body.to,
      };
      if ((ph.status === 'not_started' || ph.status === 'to_do') && body.to === 'in_progress' && !ph.actualStart) {
        updateData.actualStart = demoUtc;
      }
      if (body.to === 'blocked') {
        updateData.blockedOn = demoUtc;
        updateData.blockedReason = body.reason?.trim() ?? null;
      }
      if (body.to === 'completed') {
        updateData.actualEnd = demoUtc;
      }
      if (check.isReopen) {
        updateData.reopenedCount = { increment: 1 };
        updateData.actualEnd = null;
      }

      const updatedCount = await tx.phaseInstance.updateMany({
        where: { id: ph.id, version: body.version },
        data: updateData,
      });
      if (updatedCount.count === 0) {
        const latest = await tx.phaseInstance.findUnique({ where: { id: ph.id }, select: { version: true } });
        throw versionConflict(latest?.version ?? ph.version);
      }

      // Override: mark unmet required criteria as met with recorded overrideReason
      if (check.overrideApplied && unmetRequired.length > 0) {
        await tx.exitCriterion.updateMany({
          where: { id: { in: unmetRequired.map((u) => u.id) } },
          data: {
            isMet: true,
            metBy: identity.persona?.id ?? null,
            metAt: demoUtc,
            metSource: 'manual',
            overrideReason: body.reason?.trim() ?? 'PM override',
          },
        });
      }

      // Reopen: flag later phases upstream_reopened = true (no automatic reset)
      if (check.isReopen && ph.moduleId) {
        await tx.phaseInstance.updateMany({
          where: { moduleId: ph.moduleId, phaseNo: { gt: ph.phaseNo }, iteration: ph.iteration },
          data: { upstreamReopened: true },
        });
      }

      const noteParts = [`${ph.status} -> ${body.to}`];
      if (body.reason?.trim()) noteParts.push(body.reason.trim());
      if (check.overlapConfirmed) noteParts.push('(gating overlap confirmed)');
      if (check.overrideApplied) noteParts.push(`(PM override on ${unmetRequired.length} criteria)`);

      await tx.phaseEvent.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          eventDate: demoUtc,
          status: body.to,
          eventType: check.isReopen ? 'reopen' : check.overrideApplied ? 'override_complete' : 'status_change',
          note: noteParts.join(' · '),
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: check.isReopen ? 'reopened' : 'updated_phase',
        targetType: 'phase_instance',
        targetRef: ph.code,
        targetId: ph.id,
        summary: `Phase ${ph.code ?? ph.phase}: ${ph.status} → ${body.to}${check.overlapConfirmed ? ' (overlap confirmed)' : ''}`,
        visibility: 'shared',
      });

      const pmIds = await getActiveProjectPmIds(tx, ph.projectId);
      const statusRecipients = [...new Set([...(ph.ownerId ? [ph.ownerId] : []), ...pmIds])];
      const safeStatusTitle = `Phase ${ph.code ?? ph.phase} moved from ${ph.status.replace(/_/g, ' ')} to ${body.to.replace(/_/g, ' ')}`;
      await notify(tx, {
        projectId: ph.projectId,
        type: 'phase_status_changed',
        visibility: 'shared',
        moduleId: ph.moduleId,
        targetKey: `phase:${ph.code ?? ph.id}:${body.to}`,
        demoDate,
        actorPersonId: identity.persona?.id ?? null,
        candidatePersonIds: statusRecipients,
        title: safeStatusTitle,
        clientTitle: safeStatusTitle,
        payload: { phaseId: ph.id, phaseCode: ph.code, from: ph.status, to: body.to },
        deepLink: phaseDeepLink(ph.project.code, ph.module?.code ?? null, ph.phase),
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: check.isReopen ? 'phase.reopen' : check.overrideApplied ? 'phase.override_complete' : 'phase.transition',
        entityType: 'phase_instance',
        entityId: ph.id,
        before: { status: ph.status, reopenedCount: ph.reopenedCount, version: ph.version },
        after: {
          status: body.to,
          overlapConfirmed: check.overlapConfirmed,
          overrideApplied: check.overrideApplied,
          overriddenCriteria: check.overrideApplied ? unmetRequired.map((u) => u.code ?? u.id) : [],
          version: ph.version + 1,
        },
        reason: body.reason?.trim() || meta.reason || null,
        meta,
      });

      return { projectId: ph.projectId, phaseId: ph.id };
    });

    if (!injectedTx) safeEvaluateProjectInBackground(this.prisma, result.projectId);
    return this.reads.getPhaseDetail(identity, result.phaseId);
  }

  /**
   * POST /api/v1/phases/:id/approvals (request approval / acknowledgment)
   */
  async requestApproval(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: RequestApprovalBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const ph = assertFoundOrNotFound(
        await tx.phaseInstance.findFirst({
          where: UUID_RE.test(phaseIdOrCode) ? { id: phaseIdOrCode } : { code: phaseIdOrCode },
          include: {
            project: { select: { id: true, code: true } },
            module: { select: { id: true, code: true } },
            exitCriteria: { orderBy: { position: 'asc' } },
          },
        }),
        'Phase not found.'
      );
      scope.assertProject(ph.projectId);
      const modAllowed = ph.moduleId ? scope.canViewModule(ph.projectId, ph.moduleId) : !scope.allowedModulesFor(ph.projectId);
      if (!modAllowed) throw new AppError(404, 'not_found', 'Phase not found.');

      const allowed = can(identity, 'approval.request', {
        projectRole: scope.roleFor(ph.projectId),
        phase: ph.phase as PhaseName,
      });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'Only a Project Manager or Platform Admin can request approval.');
      }

      const unmetNonApproval = ph.exitCriteria.filter((c) => c.required && !isApprovalCriterion(c) && !c.isMet);
      if (unmetNonApproval.length > 0) {
        throw workflowRuleViolation(
          'criteria_unmet',
          'All required non-approval exit criteria must be met before requesting approval.',
          { unmetCriteria: unmetNonApproval.map((c) => ({ id: c.id, code: c.code, text: c.text })) }
        );
      }

      const kind = approvalKindForPhase(ph.phase as PhaseName);
      if (kind === 'internal_review') {
        throw workflowRuleViolation(
          'no_approval_needed',
          `${ph.phase} is an internal phase and does not require formal approval.`
        );
      }

      // Pin current version of the phase's main document (if present)
      const mainDoc = await tx.artifact.findFirst({
        where: { projectId: ph.projectId, phaseInstanceId: ph.id, type: 'document', archivedAt: null },
        orderBy: { code: 'asc' },
        select: { id: true, code: true, currentVersionId: true },
      });

      // Designate approvers by role (D-10)
      const members = await tx.projectMember.findMany({
        where: {
          projectId: ph.projectId,
          status: 'active',
          role: kind === 'approval' ? 'client_approver' : { in: ['project_manager', 'client_approver'] },
        },
        include: { person: { select: { id: true, code: true, displayName: true } } },
        orderBy: { person: { code: 'asc' } },
      });
      const approvers =
        kind === 'approval'
          ? members.slice(0, 1) // Primary Client Approver (or configured rule)
          : [
              ...members.filter((m) => m.role === 'project_manager').slice(0, 1),
              ...members.filter((m) => m.role === 'client_approver').slice(0, 1),
            ];
      if (approvers.length === 0) {
        throw workflowRuleViolation('no_approvers', 'No active approver found for this project.');
      }

      const requiredRule = body.requiredRule ?? (kind === 'acknowledgment' ? 'all' : 'any_one');
      const requiredCount =
        requiredRule === 'all' ? approvers.length : Math.min(body.requiredCount ?? 1, approvers.length);

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);
      const prefix = `APR-${ph.module?.code ?? 'PROJ'}-`;
      const code = await nextSequentialCode(tx, 'approvalRequest', ph.projectId, prefix);

      const created = await tx.approvalRequest.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          artifactVersionId: mainDoc?.currentVersionId ?? null,
          code,
          kind,
          approvalTypeLabel: kind === 'approval' ? 'Client approval' : 'PM & client acknowledgment',
          status: 'pending',
          requiredRule,
          requiredCount,
          visibility: 'shared',
          requestedBy: identity.persona?.id ?? null,
          requestedAt: new Date(),
          requestedDate: demoUtc,
          note: body.note?.trim() ?? `Awaiting ${kind}.`,
        },
      });

      await tx.approvalApprover.createMany({
        data: approvers.map((m) => ({ approvalRequestId: created.id, personId: m.person.id })),
        skipDuplicates: true,
      });

      // Move phase to under_review
      await tx.phaseInstance.update({
        where: { id: ph.id },
        data: { status: 'under_review', reviewOn: demoUtc },
      });

      await tx.phaseEvent.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          eventDate: demoUtc,
          status: 'under_review',
          eventType: 'approval_requested',
          note: `Requested ${code} (${kind})`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await notify(tx, {
        projectId: ph.projectId,
        type: 'approval_requested',
        visibility: 'shared',
        moduleId: ph.moduleId,
        targetKey: `approval_req:${code}`,
        demoDate,
        actorPersonId: identity.persona?.id ?? null,
        candidatePersonIds: approvers.map((m) => m.person.id),
        title: `Approval requested: ${ph.code ?? ph.phase} (${code})`,
        payload: { approvalId: created.id, code, phaseId: ph.id, kind },
        deepLink: phaseDeepLink(ph.project.code, ph.module?.code ?? null, ph.phase, 'approvals'),
      });

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'requested_approval',
        targetType: 'approval_request',
        targetRef: code,
        targetId: created.id,
        summary: `Requested ${kind} ${code} for ${ph.code ?? ph.phase}${mainDoc?.code ? ` (${mainDoc.code})` : ''}`,
        visibility: 'shared',
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'approval.request',
        entityType: 'approval_request',
        entityId: created.id,
        before: { phaseStatus: ph.status },
        after: {
          code,
          kind,
          status: 'pending',
          phaseStatus: 'under_review',
          artifactVersionId: mainDoc?.currentVersionId ?? null,
          approvers: approvers.map((a) => a.person.code),
          requiredRule,
          requiredCount,
        },
        reason: body.note?.trim() || meta.reason || null,
        meta,
      });

      return {
        projectId: ph.projectId,
        dto: {
          id: created.id,
          code: created.code,
          phaseInstanceId: ph.id,
          phaseStatus: 'under_review' as WorkStatus,
          kind: created.kind as 'approval' | 'acknowledgment' | 'internal_review',
          approvalTypeLabel: created.approvalTypeLabel,
          status: 'pending' as const,
          requiredRule: created.requiredRule as 'any_one' | 'all' | 'n_of_m',
          requiredCount: created.requiredCount,
          artifactVersionId: created.artifactVersionId,
          invalidatedReason: null,
          version: created.version,
          approvers: approvers.map((m) => ({ code: m.person.code, name: m.person.displayName })),
          decisions: [],
        },
      };
    });

    if (!injectedTx) safeEvaluateProjectInBackground(this.prisma, out.projectId);
    return out.dto;
  }

  /**
   * POST /api/v1/approvals/:id/decision
   * Strictly refuses Platform Admin without an active persona (D-99).
   */
  async decideApproval(
    identity: EffectiveIdentity,
    approvalIdOrCode: string,
    body: DecideApprovalBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const req = assertFoundOrNotFound(
        await tx.approvalRequest.findFirst({
          where: UUID_RE.test(approvalIdOrCode) ? { id: approvalIdOrCode } : { code: approvalIdOrCode },
          include: {
            project: { select: { id: true, code: true } },
            phaseInstance: {
              include: {
                module: { select: { id: true, code: true } },
                exitCriteria: { orderBy: { position: 'asc' } },
              },
            },
            approvers: { include: { person: { select: { id: true, code: true, displayName: true } } } },
            decisions: { include: { approver: { select: { displayName: true } } }, orderBy: { decidedAt: 'asc' } },
          },
        }),
        'Approval request not found.'
      );
      scope.assertProject(req.projectId);
      const modAllowed = req.phaseInstance.moduleId
        ? scope.canViewModule(req.projectId, req.phaseInstance.moduleId)
        : !scope.allowedModulesFor(req.projectId);
      if (!modAllowed) throw new AppError(404, 'not_found', 'Approval request not found.');

      // Strict D-99: Platform Admin without persona cannot approve/decide
      if (scope.isAdminNoPersona || !identity.persona) {
        throw new AppError(
          403,
          'forbidden',
          'Platform Admin cannot decide approvals directly. Switch to a PM or Client Approver persona.'
        );
      }

      const role = scope.roleFor(req.projectId);
      const canApprovePhase = can(identity, 'approval.decide', {
        projectRole: role,
        phase: req.phaseInstance.phase as PhaseName,
      });
      if (!canApprovePhase) {
        throw new AppError(403, 'forbidden', 'Your role cannot decide approvals for this phase.');
      }

      // Check role match vs kind + designated approver membership
      if (req.kind === 'approval' && role !== 'client_approver') {
        throw new AppError(403, 'forbidden', 'Only a designated Client Approver can decide this approval.');
      }
      const isDesignated = req.approvers.some((a) => a.personId === identity.persona!.id);
      if (!isDesignated) {
        throw new AppError(403, 'forbidden', 'You are not a designated approver for this request.');
      }

      if (req.status !== 'pending') {
        throw new AppError(
          409,
          'approval_not_pending',
          `Approval request is already "${req.status}" and cannot accept decisions.`,
          { currentStatus: req.status }
        );
      }
      if (req.version !== body.version) {
        throw versionConflict(req.version);
      }
      if (body.decision === 'reject' && !body.comment?.trim()) {
        throw workflowRuleViolation('reject_comment_required', 'A comment is required to reject an approval request.');
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);
      const decisionWord =
        body.decision === 'reject' ? 'reject' : req.kind === 'acknowledgment' ? 'acknowledge' : 'approve';

      await tx.approvalDecision.create({
        data: {
          approvalRequestId: req.id,
          approverId: identity.persona.id,
          decision: decisionWord,
          comment: body.comment?.trim() ?? null,
          decidedAt: new Date(),
          decidedDate: demoUtc,
        },
      });

      const allDecisions = await tx.approvalDecision.findMany({
        where: { approvalRequestId: req.id },
        include: { approver: { select: { displayName: true } } },
        orderBy: { decidedAt: 'asc' },
      });

      let nextStatus: 'pending' | 'approved' | 'acknowledged' | 'rejected' = 'pending';
      let nextPhaseStatus: WorkStatus = req.phaseInstance.status as WorkStatus;

      if (body.decision === 'reject') {
        nextStatus = 'rejected';
        nextPhaseStatus = 'in_progress';
      } else {
        const positiveCount = new Set(
          allDecisions.filter((d) => d.decision === 'approve' || d.decision === 'acknowledge').map((d) => d.approverId)
        ).size;
        const threshold =
          req.requiredRule === 'all'
            ? req.approvers.length
            : req.requiredRule === 'n_of_m'
            ? req.requiredCount
            : 1;
        if (positiveCount >= threshold) {
          nextStatus = req.kind === 'acknowledgment' ? 'acknowledged' : 'approved';
        }
      }

      const reqUpdateData: Prisma.ApprovalRequestUpdateManyMutationInput = {};
      if (nextStatus !== 'pending') {
        reqUpdateData.status = nextStatus;
        reqUpdateData.decidedAt = new Date();
        reqUpdateData.decidedDate = demoUtc;
        reqUpdateData.closedAt = new Date();
      } else {
        // Bump updatedAt/version even for partial multi-approver decision
        reqUpdateData.updatedAt = new Date();
      }

      const updCount = await tx.approvalRequest.updateMany({
        where: { id: req.id, version: body.version, status: 'pending' },
        data: reqUpdateData,
      });
      if (updCount.count === 0) {
        const latest = await tx.approvalRequest.findUnique({ where: { id: req.id }, select: { version: true, status: true } });
        if (latest && latest.status !== 'pending') {
          throw new AppError(409, 'approval_not_pending', `Approval request is already "${latest.status}".`);
        }
        throw versionConflict(latest?.version ?? req.version);
      }

      if (nextStatus === 'approved' || nextStatus === 'acknowledged') {
        // Mark approval-type exit criterion met
        const approvalCrit = req.phaseInstance.exitCriteria.find((c) => isApprovalCriterion(c));
        if (approvalCrit && !approvalCrit.isMet) {
          await tx.exitCriterion.update({
            where: { id: approvalCrit.id },
            data: {
              isMet: true,
              metBy: identity.persona.id,
              metAt: demoUtc,
              metSource: 'approval',
              evidenceNote: `${nextStatus} via ${req.code ?? 'approval'}`,
            },
          });
        }
        // Check whether all required criteria are now met -> complete phase
        const refreshedCriteria = await tx.exitCriterion.findMany({
          where: { phaseInstanceId: req.phaseInstanceId },
          select: { required: true, isMet: true },
        });
        if (refreshedCriteria.every((c) => !c.required || c.isMet)) {
          nextPhaseStatus = 'completed';
          await tx.phaseInstance.update({
            where: { id: req.phaseInstanceId },
            data: { status: 'completed', actualEnd: demoUtc },
          });
        }
      } else if (nextStatus === 'rejected') {
        await tx.phaseInstance.update({
          where: { id: req.phaseInstanceId },
          data: { status: 'in_progress' },
        });
      }

      if (nextStatus !== 'pending') {
        await tx.phaseEvent.create({
          data: {
            projectId: req.projectId,
            phaseInstanceId: req.phaseInstanceId,
            eventDate: demoUtc,
            status: nextPhaseStatus,
            eventType: `approval_${nextStatus}`,
            note: `${req.code ?? 'Approval'} ${nextStatus}${body.comment?.trim() ? `: ${body.comment.trim()}` : ''}`,
            actorId: identity.persona.id,
          },
        });

        const pmIds = await getActiveProjectPmIds(tx, req.projectId);
        const decisionRecipients = [
          ...new Set([
            ...(req.requestedBy ? [req.requestedBy] : []),
            ...pmIds,
            ...req.approvers.map((a) => a.personId),
          ]),
        ];
        const notifType =
          nextStatus === 'acknowledged'
            ? 'approval_acknowledged'
            : nextStatus === 'rejected'
            ? 'approval_rejected'
            : 'approval_approved';
        const projForLink = await tx.project.findUnique({ where: { id: req.projectId }, select: { code: true } });
        const modForLink = req.phaseInstance.moduleId
          ? await tx.module.findUnique({ where: { id: req.phaseInstance.moduleId }, select: { code: true } })
          : null;
        await notify(tx, {
          projectId: req.projectId,
          type: notifType,
          visibility: 'shared',
          moduleId: req.phaseInstance.moduleId,
          targetKey: `approval_dec:${req.code ?? req.id}:${nextStatus}`,
          demoDate,
          actorPersonId: identity.persona.id,
          candidatePersonIds: decisionRecipients,
          title: `${req.code ?? 'Approval'} ${nextStatus} by ${identity.persona.displayName} (${req.phaseInstance.code ?? req.phaseInstance.phase})`,
          clientTitle: `${req.code ?? 'Approval'} was ${nextStatus} (${req.phaseInstance.code ?? req.phaseInstance.phase})`,
          payload: { approvalId: req.id, code: req.code, status: nextStatus },
          deepLink: projForLink
            ? phaseDeepLink(projForLink.code, modForLink?.code ?? null, req.phaseInstance.phase, 'approvals')
            : null,
        });
      }

      await writeActivityEvent(tx, {
        projectId: req.projectId,
        moduleId: req.phaseInstance.moduleId,
        demoDate,
        actorId: identity.persona.id,
        verb: nextStatus === 'pending' ? 'voted_approval' : nextStatus,
        targetType: 'approval_request',
        targetRef: req.code,
        targetId: req.id,
        summary: `${identity.persona.displayName} ${decisionWord}d ${req.code ?? 'approval'} (${nextStatus})`,
        visibility: 'shared',
      });

      await writeAuditLog(tx, {
        projectId: req.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona.id,
        action: `approval.${decisionWord}`,
        entityType: 'approval_request',
        entityId: req.id,
        before: { status: req.status, phaseStatus: req.phaseInstance.status, version: req.version },
        after: { status: nextStatus, phaseStatus: nextPhaseStatus, decision: decisionWord, version: req.version + 1 },
        reason: body.comment?.trim() || meta.reason || null,
        meta,
      });

      return {
        projectId: req.projectId,
        dto: {
          id: req.id,
          code: req.code,
          phaseInstanceId: req.phaseInstanceId,
          phaseStatus: nextPhaseStatus,
          kind: req.kind as 'approval' | 'acknowledgment' | 'internal_review',
          approvalTypeLabel: req.approvalTypeLabel,
          status: nextStatus,
          requiredRule: req.requiredRule as 'any_one' | 'all' | 'n_of_m',
          requiredCount: req.requiredCount,
          artifactVersionId: req.artifactVersionId,
          invalidatedReason: req.invalidatedReason,
          version: req.version + 1,
          approvers: req.approvers.map((a) => ({ code: a.person.code, name: a.person.displayName })),
          decisions: allDecisions.map((d) => ({
            decision: d.decision,
            comment: d.comment,
            decidedDate: toIsoDate(d.decidedDate),
            approverName: d.approver.displayName,
          })),
        },
      };
    });

    if (!injectedTx) safeEvaluateProjectInBackground(this.prisma, out.projectId);
    return out.dto;
  }

  /**
   * POST /api/v1/approvals/:id/withdraw (requester or PM/Admin)
   */
  async withdrawApproval(
    identity: EffectiveIdentity,
    approvalIdOrCode: string,
    body: WithdrawApprovalBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const req = assertFoundOrNotFound(
        await tx.approvalRequest.findFirst({
          where: UUID_RE.test(approvalIdOrCode) ? { id: approvalIdOrCode } : { code: approvalIdOrCode },
          include: {
            phaseInstance: { select: { id: true, code: true, moduleId: true, phase: true, status: true } },
            approvers: { include: { person: { select: { code: true, displayName: true } } } },
            decisions: { include: { approver: { select: { displayName: true } } }, orderBy: { decidedAt: 'asc' } },
          },
        }),
        'Approval request not found.'
      );
      scope.assertProject(req.projectId);
      const role = scope.roleFor(req.projectId);
      const isRequester = req.requestedBy !== null && identity.persona?.id === req.requestedBy;
      const isPmOrAdmin = scope.isAdminNoPersona || role === 'project_manager';
      if (!isRequester && !isPmOrAdmin) {
        throw new AppError(403, 'forbidden', 'Only the requester or a Project Manager can withdraw this approval request.');
      }
      if (req.status !== 'pending') {
        throw new AppError(409, 'approval_not_pending', `Cannot withdraw an approval in status "${req.status}".`);
      }
      if (body.version !== undefined && req.version !== body.version) {
        throw versionConflict(req.version);
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      await tx.approvalRequest.update({
        where: { id: req.id },
        data: { status: 'withdrawn', closedAt: new Date(), note: body.reason?.trim() || req.note },
      });

      const otherPending = await tx.approvalRequest.count({
        where: { phaseInstanceId: req.phaseInstanceId, status: 'pending', id: { not: req.id } },
      });
      let nextPhaseStatus: WorkStatus = req.phaseInstance.status as WorkStatus;
      if (otherPending === 0 && req.phaseInstance.status === 'under_review') {
        nextPhaseStatus = 'in_progress';
        await tx.phaseInstance.update({
          where: { id: req.phaseInstanceId },
          data: { status: 'in_progress' },
        });
      }

      await tx.phaseEvent.create({
        data: {
          projectId: req.projectId,
          phaseInstanceId: req.phaseInstanceId,
          eventDate: demoUtc,
          status: nextPhaseStatus,
          eventType: 'approval_withdrawn',
          note: `Withdrew ${req.code ?? 'approval'}${body.reason?.trim() ? `: ${body.reason.trim()}` : ''}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeAuditLog(tx, {
        projectId: req.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'approval.withdraw',
        entityType: 'approval_request',
        entityId: req.id,
        before: { status: 'pending', phaseStatus: req.phaseInstance.status, version: req.version },
        after: { status: 'withdrawn', phaseStatus: nextPhaseStatus, version: req.version + 1 },
        reason: body.reason?.trim() || meta.reason || null,
        meta,
      });

      return {
        projectId: req.projectId,
        dto: {
          id: req.id,
          code: req.code,
          phaseInstanceId: req.phaseInstanceId,
          phaseStatus: nextPhaseStatus,
          kind: req.kind as 'approval' | 'acknowledgment' | 'internal_review',
          approvalTypeLabel: req.approvalTypeLabel,
          status: 'withdrawn' as const,
          requiredRule: req.requiredRule as 'any_one' | 'all' | 'n_of_m',
          requiredCount: req.requiredCount,
          artifactVersionId: req.artifactVersionId,
          invalidatedReason: req.invalidatedReason,
          version: req.version + 1,
          approvers: req.approvers.map((a) => ({ code: a.person.code, name: a.person.displayName })),
          decisions: req.decisions.map((d) => ({
            decision: d.decision,
            comment: d.comment,
            decidedDate: toIsoDate(d.decidedDate),
            approverName: d.approver.displayName,
          })),
        },
      };
    });

    if (!injectedTx) safeEvaluateProjectInBackground(this.prisma, out.projectId);
    return out.dto;
  }

  /**
   * POST /api/v1/artifacts/:id/versions (minimal Markdown version + D-11 invalidation transaction)
   */
  async createArtifactVersion(
    identity: EffectiveIdentity,
    artifactIdOrCode: string,
    body: CreateArtifactVersionBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const art = assertFoundOrNotFound(
        await tx.artifact.findFirst({
          where: UUID_RE.test(artifactIdOrCode) ? { id: artifactIdOrCode, archivedAt: null } : { code: artifactIdOrCode, archivedAt: null },
          include: {
            project: { select: { id: true, code: true } },
            module: { select: { id: true, code: true } },
            phaseInstance: { include: { exitCriteria: { orderBy: { position: 'asc' } } } },
            versions: { orderBy: { versionNo: 'desc' }, take: 1 },
          },
        }),
        'Artifact not found.'
      );
      scope.assertProject(art.projectId);
      const isClient = scope.isClientFor(art.projectId);
      if (isClient && art.visibility !== 'shared') {
        throw new AppError(404, 'not_found', 'Artifact not found.');
      }
      const modAllowed = art.moduleId ? scope.canViewModule(art.projectId, art.moduleId) : !scope.allowedModulesFor(art.projectId);
      if (!modAllowed) throw new AppError(404, 'not_found', 'Artifact not found.');

      const info = scope.memberships.get(art.projectId);
      const allowed = can(identity, 'task.update', {
        projectRole: scope.roleFor(art.projectId),
        phase: art.phaseInstance?.phase as PhaseName | undefined,
        moduleRestricted: info?.moduleRestricted ?? false,
        moduleAllowed: modAllowed,
        extraOwnPhases: scope.extraOwnPhasesFor(art.projectId),
      });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to upload a new version for this document.');
      }

      if (art.version !== body.version) {
        throw versionConflict(art.version);
      }

      const prevVer = art.versions[0];
      const nextVersionNo = (prevVer?.versionNo ?? 0) + 1;
      const nextLabel = `v${nextVersionNo}`;
      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      // 1. Insert immutable new artifact_versions row
      const newVer = await tx.artifactVersion.create({
        data: {
          artifactId: art.id,
          projectId: art.projectId,
          versionNo: nextVersionNo,
          versionLabel: nextLabel,
          kind: 'editor_doc',
          contentMarkdown: body.contentMarkdown,
          changeNote: body.changeNote.trim(),
          effectiveDate: demoUtc,
          createdBy: identity.persona?.id ?? null,
        },
      });

      // 2. Update artifact current_version_id (and bump version trigger)
      const updArt = await tx.artifact.updateMany({
        where: { id: art.id, version: body.version },
        data: { currentVersionId: newVer.id },
      });
      if (updArt.count === 0) {
        const latest = await tx.artifact.findUnique({ where: { id: art.id }, select: { version: true } });
        throw versionConflict(latest?.version ?? art.version);
      }

      // 3. Rebuild document_chunks for the new version using Step 4 chunker
      const chunks = chunkMarkdownByHeading(body.contentMarkdown, art.title);
      if (chunks.length > 0) {
        await tx.documentChunk.createMany({
          data: chunks.map((ch, idx) => ({
            artifactVersionId: newVer.id,
            projectId: art.projectId,
            moduleId: art.moduleId,
            headingPath: ch.headingPath,
            chunkIndex: idx,
            text: ch.text,
            visibility: art.visibility,
          })),
          skipDuplicates: true,
        });
      }

      // 4. D-11 Invalidation: any approved/acknowledged approval pinned to an older version,
      //    OR (for seeded rows with artifact_version_id = NULL) on the same phase_instance_id.
      // Step 10 Part A #2: always format invalidation reason from version numbers (never seeded "1.0")
      const prevNo = prevVer?.versionNo ?? Math.max(1, nextVersionNo - 1);
      const reason = `Artifact edited: v${prevNo} to v${nextVersionNo}`;
      const candidates = await tx.approvalRequest.findMany({
        where: {
          projectId: art.projectId,
          status: { in: ['approved', 'acknowledged'] },
          OR: [
            ...(prevVer ? [{ artifactVersionId: prevVer.id }] : []),
            ...(art.phaseInstanceId ? [{ phaseInstanceId: art.phaseInstanceId, artifactVersionId: null }] : []),
          ],
        },
        include: { approvers: true },
      });

      const invalidatedApprovals: Array<{ id: string; code: string | null; reason: string }> = [];
      let phaseMovedToUnderReview = false;

      if (candidates.length > 0) {
        await tx.approvalRequest.updateMany({
          where: { id: { in: candidates.map((c) => c.id) } },
          data: {
            status: 'invalidated',
            invalidatedReason: reason,
            invalidatedByVersionId: newVer.id,
            closedAt: new Date(),
          },
        });
        for (const c of candidates) {
          invalidatedApprovals.push({ id: c.id, code: c.code, reason });
        }

        // Un-meet approval criterion on the affected phase(s), move to under_review, flag later phases
        const affectedPhaseIds = [...new Set(candidates.map((c) => c.phaseInstanceId))];
        for (const phaseId of affectedPhaseIds) {
          const ph = await tx.phaseInstance.findUnique({
            where: { id: phaseId },
            include: { exitCriteria: true, module: { select: { code: true } } },
          });
          if (!ph) continue;
          const appCrit = ph.exitCriteria.find((c) => isApprovalCriterion(c));
          if (appCrit && appCrit.isMet) {
            await tx.exitCriterion.update({
              where: { id: appCrit.id },
              data: { isMet: false, metBy: null, metAt: null, metSource: null, evidenceNote: reason },
            });
          }
          await tx.phaseInstance.update({
            where: { id: ph.id },
            data: { status: 'under_review', reviewOn: demoUtc },
          });
          phaseMovedToUnderReview = true;
          if (ph.moduleId) {
            await tx.phaseInstance.updateMany({
              where: { moduleId: ph.moduleId, phaseNo: { gt: ph.phaseNo }, iteration: ph.iteration },
              data: { upstreamReopened: true },
            });
          }
          await tx.phaseEvent.create({
            data: {
              projectId: art.projectId,
              phaseInstanceId: ph.id,
              eventDate: demoUtc,
              status: 'under_review',
              eventType: 'approval_invalidated',
              note: `${reason} — ${body.changeNote.trim()}`,
              actorId: identity.persona?.id ?? null,
            },
          });
        }

        // Notify designated approvers via central notify() helper
        const notifyPersonIds = [...new Set(candidates.flatMap((c) => c.approvers.map((a) => a.personId)))];
        if (notifyPersonIds.length > 0) {
          await notify(tx, {
            projectId: art.projectId,
            type: 'approval_invalidated',
            visibility: art.visibility as 'internal' | 'shared',
            moduleId: art.moduleId,
            targetKey: `artifact_inv:${art.code ?? art.id}:v${nextVersionNo}`,
            demoDate,
            actorPersonId: identity.persona?.id ?? null,
            candidatePersonIds: notifyPersonIds,
            title: `Approval invalidated on ${art.code ?? art.title} (v${prevNo} → v${nextVersionNo})`,
            payload: { artifactId: art.id, versionNo: nextVersionNo, reason },
            deepLink: art.phaseInstance
              ? phaseDeepLink(art.project.code, art.module?.code ?? null, art.phaseInstance.phase, 'approvals')
              : `/projects/${encodeURIComponent(art.project.code)}/library`,
          });
        }
      }

      await writeActivityEvent(tx, {
        projectId: art.projectId,
        moduleId: art.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'uploaded_version',
        targetType: 'artifact',
        targetRef: art.code ?? art.key,
        targetId: art.id,
        summary: `Uploaded ${art.code ?? art.title} ${nextLabel}: ${body.changeNote.trim()}${invalidatedApprovals.length > 0 ? ` (${invalidatedApprovals.length} approval invalidated)` : ''}`,
        visibility: art.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: art.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'artifact.new_version',
        entityType: 'artifact',
        entityId: art.id,
        before: { currentVersionId: art.currentVersionId, version: art.version },
        after: {
          versionId: newVer.id,
          versionNo: nextVersionNo,
          chunksCreated: chunks.length,
          invalidatedApprovals: invalidatedApprovals.map((a) => a.code ?? a.id),
          phaseMovedToUnderReview,
          version: art.version + 1,
        },
        reason: body.changeNote.trim(),
        meta,
      });

      return {
        projectId: art.projectId,
        dto: {
          artifactId: art.id,
          artifactCode: art.code,
          artifactVersion: art.version + 1,
          versionId: newVer.id,
          versionNo: nextVersionNo,
          versionLabel: nextLabel,
          chunksCreated: chunks.length,
          invalidatedApprovals,
          phaseMovedToUnderReview,
        },
      };
    });

    if (!injectedTx) safeEvaluateProjectInBackground(this.prisma, out.projectId);
    return out.dto;
  }

  /**
   * POST /api/v1/alerts/:id/{acknowledge|snooze|assign|resolve|reopen|share|unshare}
   */
  async performAlertAction(
    identity: EffectiveIdentity,
    alertIdOrCode: string,
    action: AlertAction,
    body: { version: number; note?: string; snoozedUntil?: string; assigneeId?: string; clientText?: string },
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const out = await withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      const alert = assertFoundOrNotFound(
        await tx.alert.findFirst({
          where: UUID_RE.test(alertIdOrCode) ? { id: alertIdOrCode } : { code: alertIdOrCode },
          include: {
            module: { select: { id: true, code: true, name: true } },
            phaseInstance: { select: { code: true, phase: true } },
            assignee: { select: { displayName: true } },
          },
        }),
        'Alert not found.'
      );
      scope.assertProject(alert.projectId);
      const isClient = scope.isClientFor(alert.projectId);
      if (isClient && !alert.sharedWithClient) {
        throw new AppError(404, 'not_found', 'Alert not found.');
      }

      const role = scope.roleFor(alert.projectId);
      const permAction = action === 'share' || action === 'unshare' ? 'alert.share' : 'alert.lifecycle';
      if (!can(identity, permAction, { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'You do not have permission to perform this alert action.');
      }

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);
      const check = validateAlertAction(alert.status as AlertStatus, action, body, demoDate);
      if (!check.ok) {
        throw workflowRuleViolation(check.rule, check.message);
      }

      if (alert.version !== body.version) {
        throw versionConflict(alert.version);
      }

      const updateData: Prisma.AlertUncheckedUpdateManyInput = {};
      if (action === 'acknowledge') {
        updateData.status = 'acknowledged';
      } else if (action === 'snooze') {
        updateData.status = 'snoozed';
        updateData.snoozedUntil = isoDateToUtcMidnight(body.snoozedUntil!.slice(0, 10));
      } else if (action === 'resolve') {
        updateData.status = 'resolved';
        updateData.resolvedAt = new Date();
        updateData.resolvedReason = 'user';
      } else if (action === 'reopen') {
        updateData.status = 'open';
        updateData.snoozedUntil = null;
        updateData.resolvedAt = null;
        updateData.resolvedReason = null;
      } else if (action === 'assign') {
        const assigneeMember = await tx.projectMember.findFirst({
          where: { projectId: alert.projectId, personId: body.assigneeId!, status: 'active' },
          select: { role: true },
        });
        if (!assigneeMember || isClientRole(assigneeMember.role as ProjectRole)) {
          throw workflowRuleViolation('invalid_assignee', 'Alerts can only be assigned to active delivery team members.');
        }
        updateData.assignedTo = body.assigneeId!;
      } else if (action === 'share') {
        updateData.sharedWithClient = true;
        updateData.clientText = body.clientText!.trim();
      } else if (action === 'unshare') {
        updateData.sharedWithClient = false;
        updateData.clientText = null;
      }

      const updCount = await tx.alert.updateMany({
        where: { id: alert.id, version: body.version },
        data: updateData,
      });
      if (updCount.count === 0) {
        const latest = await tx.alert.findUnique({ where: { id: alert.id }, select: { version: true } });
        throw versionConflict(latest?.version ?? alert.version);
      }

      const ALERT_EVENT_TYPES: Record<AlertAction, string> = {
        acknowledge: 'acknowledged',
        snooze: 'snoozed',
        assign: 'assigned',
        resolve: 'resolved',
        reopen: 'reopened',
        share: 'shared',
        unshare: 'unshared',
      };

      await tx.alertEvent.create({
        data: {
          projectId: alert.projectId,
          alertId: alert.id,
          eventDate: demoUtc,
          eventType: ALERT_EVENT_TYPES[action],
          actorLabel: identity.persona?.displayName ?? 'Platform Admin',
          actorId: identity.persona?.id ?? null,
          note: body.note?.trim() || body.clientText?.trim() || (body.snoozedUntil ? `Snoozed until ${body.snoozedUntil.slice(0, 10)}` : null),
        },
      });

      await writeAuditLog(tx, {
        projectId: alert.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: `alert.${action}`,
        entityType: 'alert',
        entityId: alert.id,
        before: {
          status: alert.status,
          assignedTo: alert.assignedTo,
          snoozedUntil: toIsoDate(alert.snoozedUntil),
          sharedWithClient: alert.sharedWithClient,
          version: alert.version,
        },
        after: {
          action,
          version: alert.version + 1,
          sharedWithClient: action === 'share' ? true : action === 'unshare' ? false : alert.sharedWithClient,
        },
        reason: body.note?.trim() || meta.reason || null,
        meta,
      });

      const after = await tx.alert.findUniqueOrThrow({
        where: { id: alert.id },
        include: {
          module: { select: { code: true, name: true } },
          phaseInstance: { select: { code: true, phase: true } },
          assignee: { select: { displayName: true } },
          events: { orderBy: [{ eventDate: 'desc' }, { createdAt: 'desc' }] },
        },
      });

      return {
        id: after.id,
        code: after.code,
        severity: after.severity as 'low' | 'medium' | 'high',
        status: after.status as AlertStatus,
        ruleKey: after.ruleKey,
        title: after.title,
        subjectRef: after.subjectRef,
        recommendedAction: after.recommendedAction,
        sharedWithClient: after.sharedWithClient,
        clientText: after.clientText,
        aiText: after.aiText,
        raisedDate: toIsoDate(after.raisedDate),
        snoozedUntil: toIsoDate(after.snoozedUntil),
        version: after.version,
        detail: (after.detail ?? null) as Record<string, unknown> | null,
        moduleCode: after.module?.code ?? null,
        moduleName: after.module?.name ?? null,
        phaseCode: after.phaseInstance?.code ?? null,
        phase: (after.phaseInstance?.phase as PhaseName) ?? null,
        assigneeName: after.assignee?.displayName ?? null,
        events: after.events.map((e) => ({
          id: e.id,
          eventDate: toIsoDate(e.eventDate),
          eventType: e.eventType,
          actorLabel: e.actorLabel,
          note: e.note,
        })),
        permissions: getResourcePermissions(identity, { projectRole: role }),
      };
    });

    return out;
  }

  /**
   * POST /api/v1/projects/:id/alerts/evaluate (Admin and PM only)
   */
  async evaluateProjectNow(identity: EffectiveIdentity, projectIdOrCode: string, meta: RequestMeta) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const project = assertFoundOrNotFound(
      await this.prisma.project.findFirst({
        where: UUID_RE.test(projectIdOrCode) ? { id: projectIdOrCode, archivedAt: null } : { code: projectIdOrCode, archivedAt: null },
        select: { id: true, code: true },
      }),
      'Project not found.'
    );
    scope.assertProject(project.id);
    const role = scope.roleFor(project.id);
    if (!scope.isAdminNoPersona && role !== 'project_manager') {
      throw new AppError(403, 'forbidden', 'Only Platform Admin or a Project Manager can run alert evaluation.');
    }
    const result = await evaluateProjectAlerts(this.prisma, project.id);
    await writeAuditLog(this.prisma, {
      projectId: project.id,
      actorUserId: identity.userId,
      actingPersonId: identity.persona?.id ?? null,
      action: 'alerts.evaluate',
      entityType: 'project',
      entityId: project.id,
      before: null,
      after: result as unknown as Record<string, unknown>,
      meta,
    });
    return result;
  }
}
