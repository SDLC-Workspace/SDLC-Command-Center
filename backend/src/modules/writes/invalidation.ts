import type { Prisma } from '@prisma/client';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { notify } from '../notifications-activity/notify.js';
import { isoDateToUtcMidnight } from '../writes/tx.js';

function isApprovalCriterion(c: { kind: string; position: number; text: string }): boolean {
  return c.kind === 'approval' || (c.position === 4 && /\b(approv|acknowledg)/i.test(c.text));
}

function phaseDeepLink(projectCode: string, moduleCode: string | null, phase: string, tab: string): string {
  if (!moduleCode) return `/projects/${encodeURIComponent(projectCode)}/workspace`;
  return `/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(moduleCode)}/phases/${encodeURIComponent(phase)}?tab=${encodeURIComponent(tab)}`;
}

/**
 * Shared D-11 approval invalidation helper used by Step 7B Markdown edits,
 * Step 9C file uploads (new version of an approved artifact), and Step 9C version Restore.
 */
export async function invalidateApprovalsForNewVersion(
  tx: Prisma.TransactionClient,
  args: {
    identity: EffectiveIdentity;
    projectId: string;
    projectCode: string;
    moduleId: string | null;
    moduleCode: string | null;
    phaseInstanceId: string | null;
    phaseName: string | null;
    artifactId: string;
    artifactCode: string | null;
    artifactTitle: string;
    artifactVisibility: 'internal' | 'shared';
    prevVersionId: string | null;
    prevVersionNo: number;
    newVersionId: string;
    newVersionNo: number;
    changeNote: string;
    demoDate: string;
  }
): Promise<{
  reason: string;
  invalidatedApprovals: Array<{ id: string; code: string | null; reason: string }>;
  phaseMovedToUnderReview: boolean;
}> {
  const demoUtc = isoDateToUtcMidnight(args.demoDate);
  const reason = `Artifact edited: v${args.prevVersionNo} to v${args.newVersionNo}`;

  const candidates = await tx.approvalRequest.findMany({
    where: {
      projectId: args.projectId,
      status: { in: ['approved', 'acknowledged'] },
      OR: [
        ...(args.prevVersionId ? [{ artifactVersionId: args.prevVersionId }] : []),
        ...(args.phaseInstanceId ? [{ phaseInstanceId: args.phaseInstanceId, artifactVersionId: null }] : []),
      ],
    },
    include: { approvers: true },
  });

  const invalidatedApprovals: Array<{ id: string; code: string | null; reason: string }> = [];
  let phaseMovedToUnderReview = false;

  if (candidates.length === 0) {
    return { reason, invalidatedApprovals, phaseMovedToUnderReview };
  }

  await tx.approvalRequest.updateMany({
    where: { id: { in: candidates.map((c) => c.id) } },
    data: {
      status: 'invalidated',
      invalidatedReason: reason,
      invalidatedByVersionId: args.newVersionId,
      closedAt: new Date(),
    },
  });
  for (const c of candidates) {
    invalidatedApprovals.push({ id: c.id, code: c.code, reason });
  }

  const affectedPhaseIds = [...new Set(candidates.map((c) => c.phaseInstanceId))];
  for (const phaseId of affectedPhaseIds) {
    const ph = await tx.phaseInstance.findUnique({
      where: { id: phaseId },
      include: { exitCriteria: true },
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
        projectId: args.projectId,
        phaseInstanceId: ph.id,
        eventDate: demoUtc,
        status: 'under_review',
        eventType: 'approval_invalidated',
        note: `${reason} — ${args.changeNote.trim()}`,
        actorId: args.identity.persona?.id ?? null,
      },
    });
  }

  const notifyPersonIds = [...new Set(candidates.flatMap((c) => c.approvers.map((a) => a.personId)))];
  if (notifyPersonIds.length > 0) {
    await notify(tx, {
      projectId: args.projectId,
      type: 'approval_invalidated',
      visibility: args.artifactVisibility,
      moduleId: args.moduleId,
      targetKey: `artifact_inv:${args.artifactCode ?? args.artifactId}:v${args.newVersionNo}`,
      demoDate: args.demoDate,
      actorPersonId: args.identity.persona?.id ?? null,
      candidatePersonIds: notifyPersonIds,
      title: `Approval invalidated on ${args.artifactCode ?? args.artifactTitle} (v${args.prevVersionNo} → v${args.newVersionNo})`,
      payload: { artifactId: args.artifactId, versionNo: args.newVersionNo, reason },
      deepLink:
        args.phaseName
          ? phaseDeepLink(args.projectCode, args.moduleCode, args.phaseName, 'approvals')
          : `/projects/${encodeURIComponent(args.projectCode)}/library`,
    });
  }

  return { reason, invalidatedApprovals, phaseMovedToUnderReview };
}
