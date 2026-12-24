import type { Prisma, PrismaClient } from '@prisma/client';
import { getActiveProjectPmIds, getActiveProjectTeamIds, notify } from '../notifications-activity/notify.js';
import { computeAlertFingerprint } from './fingerprint.js';

export interface RuleConfigState {
  enabled: boolean;
  params: Record<string, unknown>;
}

/**
 * Default enablement for rules not stored in alert_rule_configs (keeps seed table at 5 rows for 92/92 reconcile).
 * Per D-110, rules that would emit new alerts on the freshly seeded KB ship with enabled = false.
 */
export const DEFAULT_RULE_ENABLED: Record<string, boolean> = {
  PHASE_BEHIND_PLAN: true,
  REQUIREMENT_WITHOUT_TEST: true,
  SRS_CHANGED_AFTER_DESIGN_APPROVAL: true,
  PR_IDLE: true,
  MAIN_BUILD_FAILING: true,
  R02: true,  // Approved artifact edited after a later phase was approved (distinct from seeded AL-002)
  R06: false, // 3 seeded pending approvals > 3 days old (D-110)
  R07: false, // SUST-P4 is blocked in seed (D-110)
  R09: false, // 2 seeded phase-overlap pairs (D-110)
};

export interface SnapshotPhase {
  id: string;
  code: string | null;
  moduleId: string | null;
  moduleCode: string | null;
  moduleName: string | null;
  phase: string;
  phaseNo: number;
  status: string;
  plannedEnd: string | null;
  blockedOn: string | null;
  criteriaMet: number;
  criteriaTotal: number;
}

export interface SnapshotRequirement {
  id: string;
  key: string;
  code: string | null;
  title: string;
  moduleId: string | null;
  hasLinkedTestCase: boolean;
}

export interface SnapshotApproval {
  id: string;
  code: string | null;
  phaseInstanceId: string;
  phaseCode: string | null;
  moduleId: string | null;
  phaseNo: number;
  status: string;
  requestedDate: string | null;
  decidedDate: string | null;
  invalidatedReason: string | null;
}

export interface SnapshotDocument {
  id: string;
  code: string | null;
  title: string;
  moduleId: string | null;
  moduleCode: string | null;
  phaseInstanceId: string | null;
  phaseNo: number | null;
  versionCount: number;
  latestEffectiveDate: string | null;
}

export interface SnapshotPullRequest {
  code: string;
  phaseCode: string | null;
  moduleId: string | null;
  phaseInstanceId: string | null;
  idleDays: number | null;
}

export interface SnapshotBuildFailure {
  subjectRef: string;
  moduleId: string | null;
  phaseInstanceId: string | null;
  consecutiveFailures: number;
}

export interface EngineSnapshot {
  projectId: string;
  demoDate: string;
  phases: SnapshotPhase[];
  requirements: SnapshotRequirement[];
  approvals: SnapshotApproval[];
  documents: SnapshotDocument[];
  pullRequests: SnapshotPullRequest[];
  buildFailures: SnapshotBuildFailure[];
}

export interface AlertCandidate {
  ruleKey: string;
  fingerprint: string;
  subjectRef: string;
  moduleId: string | null;
  phaseInstanceId: string | null;
  severity: 'low' | 'medium' | 'high';
  title: string;
  recommendedAction: string;
  detail: Record<string, unknown>;
}

function daysBetween(fromIso: string, toIso: string): number {
  const a = new Date(`${fromIso}T00:00:00.000Z`).getTime();
  const b = new Date(`${toIso}T00:00:00.000Z`).getTime();
  return Math.round((b - a) / 86_400_000);
}

/**
 * Pure deterministic rule evaluators over an EngineSnapshot (unit-testable with fixtures).
 * Reuses computeAlertFingerprint from Step 4 so seeded alerts match identically.
 */
export function evaluateRulesPure(
  snapshot: EngineSnapshot,
  configs: Map<string, RuleConfigState>
): { candidates: AlertCandidate[]; evaluatedRuleKeys: Set<string>; externalSignalRules: Set<string> } {
  const isEnabled = (key: string) => configs.get(key)?.enabled ?? DEFAULT_RULE_ENABLED[key] ?? false;
  const candidates: AlertCandidate[] = [];
  const evaluatedRuleKeys = new Set<string>();
  const externalSignalRules = new Set<string>();

  const phasesById = new Map(snapshot.phases.map((p) => [p.id, p]));
  const phaseByModAndNo = new Map<string, SnapshotPhase>();
  for (const p of snapshot.phases) {
    if (p.moduleId) phaseByModAndNo.set(`${p.moduleId}:${p.phaseNo}`, p);
  }

  // 1. PHASE_BEHIND_PLAN (matches AL-004 SUST-P4, AL-006 CONT-P2, AL-007 SRCH-P3)
  if (isEnabled('PHASE_BEHIND_PLAN')) {
    evaluatedRuleKeys.add('PHASE_BEHIND_PLAN');
    for (const p of snapshot.phases) {
      if (!p.moduleId || p.phaseNo > 6 || p.status === 'completed' || !p.plannedEnd) continue;
      if (p.plannedEnd < snapshot.demoDate) {
        const lateDays = daysBetween(p.plannedEnd, snapshot.demoDate);
        const ref = p.code ?? `${p.moduleCode ?? 'MOD'}-P${p.phaseNo}`;
        candidates.push({
          ruleKey: 'PHASE_BEHIND_PLAN',
          fingerprint: computeAlertFingerprint('PHASE_BEHIND_PLAN', [ref]),
          subjectRef: ref,
          moduleId: p.moduleId,
          phaseInstanceId: p.id,
          severity: lateDays >= 14 || p.status === 'blocked' ? 'high' : 'medium',
          title: `${p.moduleName ?? p.moduleCode} ${p.phase} was planned to finish on ${p.plannedEnd}; it is ${lateDays} days past plan (${p.criteriaMet} of ${p.criteriaTotal} criteria met).`,
          recommendedAction: 'Review remaining exit criteria and update the delivery plan or unblock tasks.',
          detail: { plannedEnd: p.plannedEnd, daysLate: lateDays, status: p.status },
        });
      }
    }
  }

  // 2. REQUIREMENT_WITHOUT_TEST (matches AL-005 FR-NEWS-05)
  if (isEnabled('REQUIREMENT_WITHOUT_TEST')) {
    evaluatedRuleKeys.add('REQUIREMENT_WITHOUT_TEST');
    for (const req of snapshot.requirements) {
      if (!req.moduleId || req.hasLinkedTestCase) continue;
      const testPhase = phaseByModAndNo.get(`${req.moduleId}:5`);
      if (!testPhase || !['in_progress', 'under_review', 'blocked', 'completed'].includes(testPhase.status)) continue;
      candidates.push({
        ruleKey: 'REQUIREMENT_WITHOUT_TEST',
        fingerprint: computeAlertFingerprint('REQUIREMENT_WITHOUT_TEST', [req.key]),
        subjectRef: req.key,
        moduleId: req.moduleId,
        phaseInstanceId: testPhase.id,
        severity: 'medium',
        title: `${req.key} has no linked test case while Testing is active.`,
        recommendedAction: 'Add or link a test case covering this requirement before UAT.',
        detail: { requirementKey: req.key, requirementCode: req.code },
      });
    }
  }

  // 3. SRS_CHANGED_AFTER_DESIGN_APPROVAL (matches AL-002 CONT-P2)
  const srsCoveredModules = new Set<string>();
  if (isEnabled('SRS_CHANGED_AFTER_DESIGN_APPROVAL')) {
    evaluatedRuleKeys.add('SRS_CHANGED_AFTER_DESIGN_APPROVAL');
    for (const doc of snapshot.documents) {
      if (!doc.moduleId || doc.phaseNo !== 2 || doc.versionCount <= 1 || !doc.latestEffectiveDate) continue;
      const designApproved = snapshot.approvals.find(
        (a) =>
          a.moduleId === doc.moduleId &&
          a.phaseNo === 3 &&
          (a.status === 'approved' || a.status === 'acknowledged') &&
          a.decidedDate !== null &&
          doc.latestEffectiveDate! > a.decidedDate
      );
      if (!designApproved) continue;
      const analysisPhase = phaseByModAndNo.get(`${doc.moduleId}:2`);
      const ref = analysisPhase?.code ?? doc.code ?? doc.id;
      srsCoveredModules.add(doc.moduleId);
      candidates.push({
        ruleKey: 'SRS_CHANGED_AFTER_DESIGN_APPROVAL',
        fingerprint: computeAlertFingerprint('SRS_CHANGED_AFTER_DESIGN_APPROVAL', [ref]),
        subjectRef: ref,
        moduleId: doc.moduleId,
        phaseInstanceId: analysisPhase?.id ?? doc.phaseInstanceId,
        severity: 'high',
        title: `SRS (${doc.code ?? doc.title}) changed on ${doc.latestEffectiveDate} after Design was approved on ${designApproved.decidedDate}.`,
        recommendedAction: 'Review the latest SRS edits and re-request Design approval.',
        detail: { docCode: doc.code, editedDate: doc.latestEffectiveDate, designApprovedDate: designApproved.decidedDate },
      });
    }
  }

  // 4. R02 — Approved artifact edited after a later phase was approved
  if (isEnabled('R02')) {
    evaluatedRuleKeys.add('R02');
    for (const doc of snapshot.documents) {
      if (!doc.moduleId || doc.phaseNo === null || !doc.latestEffectiveDate) continue;
      // Avoid duplicating AL-002 when SRS_CHANGED_AFTER_DESIGN_APPROVAL already emitted for this module's analysis SRS
      if (doc.phaseNo === 2 && srsCoveredModules.has(doc.moduleId)) continue;
      const editedDocHasInvalidated = snapshot.approvals.some(
        (a) => a.phaseInstanceId === doc.phaseInstanceId && a.status === 'invalidated'
      );
      if (!editedDocHasInvalidated) continue;
      const laterApproved = snapshot.approvals.find(
        (a) =>
          a.moduleId === doc.moduleId &&
          a.phaseNo > doc.phaseNo! &&
          (a.status === 'approved' || a.status === 'acknowledged') &&
          a.decidedDate !== null &&
          doc.latestEffectiveDate! >= a.decidedDate
      );
      if (!laterApproved) continue;
      const docRef = doc.code ?? doc.id;
      const laterRef = laterApproved.phaseCode ?? `P${laterApproved.phaseNo}`;
      candidates.push({
        ruleKey: 'R02',
        fingerprint: computeAlertFingerprint('R02', [docRef, laterRef]),
        subjectRef: `${docRef}:${laterRef}`,
        moduleId: doc.moduleId,
        phaseInstanceId: doc.phaseInstanceId,
        severity: 'high',
        title: `Approved document ${docRef} was edited on ${doc.latestEffectiveDate} after later phase ${laterRef} was approved (${laterApproved.decidedDate}).`,
        recommendedAction: `Review downstream impact on ${laterRef} and re-verify approvals.`,
        detail: { docCode: docRef, laterPhase: laterRef, editedDate: doc.latestEffectiveDate },
      });
    }
  }

  // 5. PR_IDLE (mock integration signal; only auto-resolves if real idleDays data exists)
  if (isEnabled('PR_IDLE')) {
    const idleThreshold = Number(configs.get('PR_IDLE')?.params?.idle_days ?? 5);
    const hasRealIdleData = snapshot.pullRequests.some((pr) => pr.idleDays !== null);
    if (hasRealIdleData) {
      evaluatedRuleKeys.add('PR_IDLE');
      for (const pr of snapshot.pullRequests) {
        if (pr.idleDays !== null && pr.idleDays > idleThreshold && pr.phaseCode) {
          candidates.push({
            ruleKey: 'PR_IDLE',
            fingerprint: computeAlertFingerprint('PR_IDLE', [pr.phaseCode]),
            subjectRef: pr.phaseCode,
            moduleId: pr.moduleId,
            phaseInstanceId: pr.phaseInstanceId,
            severity: 'medium',
            title: `Pull request ${pr.code} has had no review activity for ${pr.idleDays} days.`,
            recommendedAction: 'Assign a reviewer or unblock the pull request.',
            detail: { prCode: pr.code, idleDays: pr.idleDays, threshold: idleThreshold },
          });
        }
      }
    } else {
      externalSignalRules.add('PR_IDLE');
    }
  }

  // 6. MAIN_BUILD_FAILING (mock CI signal; only auto-resolves if real CI failure feed exists)
  if (isEnabled('MAIN_BUILD_FAILING')) {
    const failThreshold = Number(configs.get('MAIN_BUILD_FAILING')?.params?.consecutive_failures ?? 3);
    if (snapshot.buildFailures.length > 0) {
      evaluatedRuleKeys.add('MAIN_BUILD_FAILING');
      for (const bf of snapshot.buildFailures) {
        if (bf.consecutiveFailures >= failThreshold) {
          candidates.push({
            ruleKey: 'MAIN_BUILD_FAILING',
            fingerprint: computeAlertFingerprint('MAIN_BUILD_FAILING', [bf.subjectRef]),
            subjectRef: bf.subjectRef,
            moduleId: bf.moduleId,
            phaseInstanceId: bf.phaseInstanceId,
            severity: 'high',
            title: `Main branch build failed ${bf.consecutiveFailures} runs in a row (${bf.subjectRef}).`,
            recommendedAction: 'Investigate CI failure logs before advancing release.',
            detail: { consecutiveFailures: bf.consecutiveFailures, threshold: failThreshold },
          });
        }
      }
    } else {
      externalSignalRules.add('MAIN_BUILD_FAILING');
    }
  }

  // 7. R06 — Approval pending > 3 days (default disabled per D-110)
  if (isEnabled('R06')) {
    evaluatedRuleKeys.add('R06');
    const maxDays = Number(configs.get('R06')?.params?.pending_days ?? 3);
    for (const a of snapshot.approvals) {
      if (a.status !== 'pending' || !a.requestedDate) continue;
      const age = daysBetween(a.requestedDate, snapshot.demoDate);
      if (age > maxDays) {
        const ref = a.code ?? a.id;
        const ph = phasesById.get(a.phaseInstanceId);
        candidates.push({
          ruleKey: 'R06',
          fingerprint: computeAlertFingerprint('R06', [ref]),
          subjectRef: ref,
          moduleId: a.moduleId,
          phaseInstanceId: a.phaseInstanceId,
          severity: age > 7 ? 'high' : 'medium',
          title: `Approval ${ref} (${ph?.code ?? 'phase'}) has been pending for ${age} days.`,
          recommendedAction: 'Follow up with the designated approver.',
          detail: { approvalCode: ref, ageDays: age, threshold: maxDays },
        });
      }
    }
  }

  // 8. R07 — Phase blocked longer than 3 days (default disabled per D-110)
  if (isEnabled('R07')) {
    evaluatedRuleKeys.add('R07');
    const maxDays = Number(configs.get('R07')?.params?.blocked_days ?? 3);
    for (const p of snapshot.phases) {
      if (p.status !== 'blocked' || !p.blockedOn) continue;
      const age = daysBetween(p.blockedOn, snapshot.demoDate);
      if (age > maxDays) {
        const ref = p.code ?? p.id;
        candidates.push({
          ruleKey: 'R07',
          fingerprint: computeAlertFingerprint('R07', [ref]),
          subjectRef: ref,
          moduleId: p.moduleId,
          phaseInstanceId: p.id,
          severity: 'high',
          title: `${p.moduleName ?? p.moduleCode} ${p.phase} has been blocked for ${age} days.`,
          recommendedAction: 'Escalate blocker resolution with the delivery lead.',
          detail: { phaseCode: ref, blockedDays: age, threshold: maxDays },
        });
      }
    }
  }

  // 9. R09 — Phase started while previous phase is unfinished (default disabled per D-110)
  if (isEnabled('R09')) {
    evaluatedRuleKeys.add('R09');
    for (const p of snapshot.phases) {
      if (!p.moduleId || p.phaseNo <= 1) continue;
      if (!['in_progress', 'under_review', 'blocked', 'completed'].includes(p.status)) continue;
      const prev = phaseByModAndNo.get(`${p.moduleId}:${p.phaseNo - 1}`);
      if (prev && prev.status !== 'completed') {
        const ref = p.code ?? p.id;
        candidates.push({
          ruleKey: 'R09',
          fingerprint: computeAlertFingerprint('R09', [ref]),
          subjectRef: ref,
          moduleId: p.moduleId,
          phaseInstanceId: p.id,
          severity: 'low',
          title: `${p.moduleName ?? p.moduleCode} ${p.phase} is ${p.status} while previous phase (${prev.phase}) is ${prev.status}.`,
          recommendedAction: 'Confirm soft-gating overlap is intentional and documented.',
          detail: { phaseCode: ref, previousPhaseCode: prev.code, previousStatus: prev.status },
        });
      }
    }
  }

  return { candidates, evaluatedRuleKeys, externalSignalRules };
}

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

export interface EvaluateProjectResult {
  projectId: string;
  demoDate: string;
  created: number;
  reopened: number;
  autoResolved: number;
  evaluatedRuleKeys: string[];
  candidatesFound: number;
  skipped: boolean;
  message?: string;
}

export const ALERT_EVAL_LOCK_KEY = 720_702;

// Step 9F Part 2: In-process Reset hold blocks new alert evaluations while Reset runs and for 10s afterwards.
let resetHoldActive = false;
let resetHoldUntilMs = 0;

export function beginResetEvaluationHold(): void {
  resetHoldActive = true;
}

export function endResetEvaluationHold(cooldownMs = 10_000): void {
  resetHoldActive = false;
  resetHoldUntilMs = Date.now() + cooldownMs;
}

/** Test-only helper to clear cooldown between isolated test cases. */
export function resetEvaluationHoldStateForTest(): void {
  resetHoldActive = false;
  resetHoldUntilMs = 0;
}

export function isEvaluationHeld(): boolean {
  return resetHoldActive || Date.now() < resetHoldUntilMs;
}

/**
 * Evaluates enabled alert rules for a project against live DB state.
 * Guarded by both the in-process Reset hold and a Postgres session advisory lock
 * pinned inside a single transaction (safe with Supabase PgBouncer Session pooler)
 * so background calls, manual calls, and Reset never race.
 * Preserves existing acknowledged/snoozed states, never duplicates fingerprints,
 * reopens expired snoozes, and auto-resolves only after 2 consecutive clear evaluations.
 */
export async function evaluateProjectAlerts(
  prisma: PrismaClient,
  projectId: string
): Promise<EvaluateProjectResult> {
  if (isEvaluationHeld()) {
    return {
      projectId,
      demoDate: '',
      created: 0,
      reopened: 0,
      autoResolved: 0,
      evaluatedRuleKeys: [],
      candidatesFound: 0,
      skipped: true,
      message: 'Evaluation paused during demo data reset.',
    };
  }

  return prisma.$transaction(
    async (tx) => {
      const lockRows = await tx.$queryRaw<Array<{ locked: boolean }>>`
        SELECT pg_try_advisory_lock(${ALERT_EVAL_LOCK_KEY}) AS locked
      `;
      if (!lockRows[0]?.locked) {
        return {
          projectId,
          demoDate: '',
          created: 0,
          reopened: 0,
          autoResolved: 0,
          evaluatedRuleKeys: [],
          candidatesFound: 0,
          skipped: true,
          message: 'Evaluation already running.',
        };
      }

      await tx.$executeRaw`SAVEPOINT alert_eval_sp`;
      try {
        const activeProject = await tx.project.findFirst({
          where: { id: projectId, archivedAt: null, client: { archivedAt: null } },
          select: { id: true },
        });
        if (!activeProject) {
          return {
            projectId,
            demoDate: '',
            created: 0,
            reopened: 0,
            autoResolved: 0,
            evaluatedRuleKeys: [],
            candidatesFound: 0,
            skipped: true,
            message: 'Project or client is archived.',
          };
        }

        const [{ demo_date: demoDate }] = await tx.$queryRaw<Array<{ demo_date: string }>>`
          SELECT public.app_demo_date()::text AS demo_date
        `;
        const demoUtc = new Date(`${demoDate}T00:00:00.000Z`);

        const [ruleRows, phases, requirements, reqLinks, approvals, docs, prs, existingAlerts] = await Promise.all([
          tx.alertRuleConfig.findMany({ where: { projectId } }),
          tx.phaseInstance.findMany({
            where: { projectId, OR: [{ moduleId: null }, { module: { archivedAt: null } }] },
            include: {
              module: { select: { code: true, name: true } },
              exitCriteria: { select: { isMet: true } },
            },
          }),
          tx.artifact.findMany({
            where: { projectId, type: 'requirement', archivedAt: null, OR: [{ moduleId: null }, { module: { archivedAt: null } }] },
            select: { id: true, key: true, code: true, title: true, moduleId: true },
          }),
          tx.artifactLink.findMany({
            where: { projectId, fromArtifact: { type: 'test_case' } },
            select: { toArtifactId: true },
          }),
          tx.approvalRequest.findMany({
            where: { projectId, phaseInstance: { OR: [{ moduleId: null }, { module: { archivedAt: null } }] } },
            include: { phaseInstance: { select: { code: true, moduleId: true, phaseNo: true } } },
          }),
          tx.artifact.findMany({
            where: { projectId, type: 'document', archivedAt: null, OR: [{ moduleId: null }, { module: { archivedAt: null } }] },
            include: {
              phaseInstance: { select: { phaseNo: true } },
              versions: { orderBy: { versionNo: 'desc' }, select: { effectiveDate: true } },
            },
          }),
          tx.artifact.findMany({
            where: { projectId, type: 'pull_request', archivedAt: null, OR: [{ moduleId: null }, { module: { archivedAt: null } }] },
            include: { phaseInstance: { select: { code: true } } },
          }),
          tx.alert.findMany({ where: { projectId } }),
        ]);

        const testedReqIds = new Set(reqLinks.map((l) => l.toArtifactId));
        const configs = new Map<string, RuleConfigState>(
          ruleRows.map((r) => [r.ruleKey, { enabled: r.enabled, params: (r.params ?? {}) as Record<string, unknown> }])
        );

        const snapshot: EngineSnapshot = {
          projectId,
          demoDate,
          phases: phases.map((p) => ({
            id: p.id,
            code: p.code,
            moduleId: p.moduleId,
            moduleCode: p.module?.code ?? null,
            moduleName: p.module?.name ?? null,
            phase: p.phase,
            phaseNo: p.phaseNo,
            status: p.status,
            plannedEnd: toIsoDate(p.plannedEnd),
            blockedOn: toIsoDate(p.blockedOn),
            criteriaMet: p.exitCriteria.filter((c) => c.isMet).length,
            criteriaTotal: p.exitCriteria.length,
          })),
          requirements: requirements.map((r) => ({
            id: r.id,
            key: r.key,
            code: r.code,
            title: r.title,
            moduleId: r.moduleId,
            hasLinkedTestCase: testedReqIds.has(r.id),
          })),
          approvals: approvals.map((a) => ({
            id: a.id,
            code: a.code,
            phaseInstanceId: a.phaseInstanceId,
            phaseCode: a.phaseInstance.code,
            moduleId: a.phaseInstance.moduleId,
            phaseNo: a.phaseInstance.phaseNo,
            status: a.status,
            requestedDate: toIsoDate(a.requestedDate),
            decidedDate: toIsoDate(a.decidedDate),
            invalidatedReason: a.invalidatedReason,
          })),
          documents: docs.map((d) => ({
            id: d.id,
            code: d.code,
            title: d.title,
            moduleId: d.moduleId,
            moduleCode: null,
            phaseInstanceId: d.phaseInstanceId,
            phaseNo: d.phaseInstance?.phaseNo ?? null,
            versionCount: d.versions.length,
            latestEffectiveDate: toIsoDate(d.versions[0]?.effectiveDate),
          })),
          pullRequests: prs.map((pr) => {
            const data = (pr.data ?? {}) as Record<string, unknown>;
            return {
              code: pr.code ?? pr.key,
              phaseCode: pr.phaseInstance?.code ?? null,
              moduleId: pr.moduleId,
              phaseInstanceId: pr.phaseInstanceId,
              idleDays: typeof data.idle_days === 'number' ? data.idle_days : null,
            };
          }),
          buildFailures: [],
        };

        const { candidates, evaluatedRuleKeys, externalSignalRules } = evaluateRulesPure(snapshot, configs);
        const candidateByFp = new Map(candidates.map((c) => [c.fingerprint, c]));
        const existingByFp = new Map(existingAlerts.map((a) => [a.fingerprint, a]));

        const now = new Date();
        let created = 0;
        let reopened = 0;
        let autoResolved = 0;

        const [teamMemberIds, projectPmIds, projectMeta] = await Promise.all([
          getActiveProjectTeamIds(tx, projectId),
          getActiveProjectPmIds(tx, projectId),
          tx.project.findUnique({ where: { id: projectId }, select: { code: true } }),
        ]);
        const alertsDeepLink = projectMeta ? `/projects/${encodeURIComponent(projectMeta.code)}/alerts` : '/alerts';

        // Next AL-NNN code
        let maxCodeNum = existingAlerts.reduce((mx, a) => {
          const m = /^AL-(\d+)$/.exec(a.code ?? '');
          return m ? Math.max(mx, Number(m[1])) : mx;
        }, 0);

        for (const cand of candidates) {
          const existing = existingByFp.get(cand.fingerprint);
          if (!existing) {
            maxCodeNum += 1;
            const code = `AL-${String(maxCodeNum).padStart(3, '0')}`;
            const newAlert = await tx.alert.create({
              data: {
                projectId,
                moduleId: cand.moduleId,
                phaseInstanceId: cand.phaseInstanceId,
                code,
                ruleKey: cand.ruleKey,
                fingerprint: cand.fingerprint,
                subjectRef: cand.subjectRef,
                severity: cand.severity,
                status: 'open',
                title: cand.title,
                detail: cand.detail as Prisma.InputJsonValue,
                recommendedAction: cand.recommendedAction,
                sharedWithClient: false,
                raisedDate: demoUtc,
                firstDetectedAt: now,
                lastEvaluatedAt: now,
                clearStreak: 0,
              },
            });
            await tx.alertEvent.create({
              data: {
                projectId,
                alertId: newAlert.id,
                eventDate: demoUtc,
                eventType: 'detected',
                actorLabel: 'Rules engine',
                note: `Rule ${cand.ruleKey} triggered for ${cand.subjectRef}.`,
              },
            });
            await notify(tx, {
              projectId,
              type: 'alert_created',
              visibility: 'internal',
              moduleId: cand.moduleId,
              targetKey: `alert:${code}`,
              demoDate,
              candidatePersonIds: teamMemberIds,
              title: `Alert (${cand.severity}): ${cand.title}`,
              payload: { alertId: newAlert.id, code, ruleKey: cand.ruleKey, severity: cand.severity },
              deepLink: alertsDeepLink,
            });
            created += 1;
            continue;
          }

          // Condition still active: preserve open/acknowledged/resolved; reopen snoozed ONLY if snoozedUntil <= demoDate
          const snoozeExpired =
            existing.status === 'snoozed' && existing.snoozedUntil !== null && existing.snoozedUntil <= demoUtc;
          if (snoozeExpired) {
            await tx.alert.update({
              where: { id: existing.id },
              data: { status: 'open', snoozedUntil: null, clearStreak: 0, lastEvaluatedAt: now },
            });
            await tx.alertEvent.create({
              data: {
                projectId,
                alertId: existing.id,
                eventDate: demoUtc,
                eventType: 'reopened',
                actorLabel: 'Rules engine',
                note: 'Snooze expired while condition still holds.',
              },
            });
            await notify(tx, {
              projectId,
              type: 'alert_escalated',
              visibility: 'internal',
              moduleId: cand.moduleId,
              targetKey: `alert_esc:${existing.code ?? existing.id}`,
              demoDate,
              candidatePersonIds: teamMemberIds,
              title: `Alert reopened (${cand.severity}): ${cand.title}`,
              payload: { alertId: existing.id, code: existing.code, ruleKey: cand.ruleKey },
              deepLink: alertsDeepLink,
            });
            reopened += 1;
          } else {
            await tx.alert.update({
              where: { id: existing.id },
              data: { clearStreak: 0, lastEvaluatedAt: now },
            });
          }
        }

        // Step 7C Part 1.2: "Due soon" task notifications (within 24h of demo date; writes notifications only, never alerts)
        const nextDayUtc = new Date(demoUtc.getTime() + 86_400_000);
        const dueSoonTasks = await tx.task.findMany({
          where: {
            projectId,
            archivedAt: null,
            status: { notIn: ['completed', 'on_hold'] },
            dueDate: { gte: demoUtc, lte: nextDayUtc },
          },
          select: {
            id: true,
            code: true,
            title: true,
            moduleId: true,
            assigneeId: true,
            dueDate: true,
            module: { select: { code: true } },
            phaseInstance: { select: { phase: true } },
          },
        });
        for (const t of dueSoonTasks) {
          const dueIso = t.dueDate ? t.dueDate.toISOString().slice(0, 10) : demoDate;
          const recipients = t.assigneeId ? [t.assigneeId] : projectPmIds;
          const deepLink =
            projectMeta && t.module?.code && t.phaseInstance?.phase
              ? `/projects/${encodeURIComponent(projectMeta.code)}/modules/${encodeURIComponent(t.module.code)}/phases/${encodeURIComponent(t.phaseInstance.phase)}?tab=tasks`
              : alertsDeepLink;
          await notify(tx, {
            projectId,
            type: 'task_due_soon',
            visibility: 'internal',
            moduleId: t.moduleId,
            targetKey: `task_due:${t.code ?? t.id}`,
            demoDate,
            candidatePersonIds: recipients,
            title: `Task due soon (${dueIso}): ${t.code ? `${t.code} ` : ''}${t.title}`,
            payload: { taskId: t.id, code: t.code, dueDate: dueIso },
            deepLink,
          });
        }

        // Update absent alerts for actively evaluated rules only (skip external mock-signal rules)
        for (const existing of existingAlerts) {
          if (candidateByFp.has(existing.fingerprint)) continue;
          if (externalSignalRules.has(existing.ruleKey) || !evaluatedRuleKeys.has(existing.ruleKey)) continue;
          if (existing.status === 'resolved') {
            await tx.alert.update({ where: { id: existing.id }, data: { lastEvaluatedAt: now } });
            continue;
          }
          const nextStreak = existing.clearStreak + 1;
          if (nextStreak >= 2) {
            await tx.alert.update({
              where: { id: existing.id },
              data: {
                status: 'resolved',
                clearStreak: nextStreak,
                resolvedAt: now,
                resolvedReason: 'auto',
                lastEvaluatedAt: now,
              },
            });
            await tx.alertEvent.create({
              data: {
                projectId,
                alertId: existing.id,
                eventDate: demoUtc,
                eventType: 'auto_resolved',
                actorLabel: 'Rules engine',
                note: 'Cleared on 2 consecutive evaluations.',
              },
            });
            autoResolved += 1;
          } else {
            await tx.alert.update({
              where: { id: existing.id },
              data: { clearStreak: nextStreak, lastEvaluatedAt: now },
            });
          }
        }

        await tx.$executeRaw`RELEASE SAVEPOINT alert_eval_sp`;
        return {
          projectId,
          demoDate,
          created,
          reopened,
          autoResolved,
          evaluatedRuleKeys: [...evaluatedRuleKeys].sort(),
          candidatesFound: candidates.length,
          skipped: false,
        };
      } catch (err) {
        // Restore transaction from aborted state so pg_advisory_unlock succeeds before outer rollback
        await tx.$executeRaw`ROLLBACK TO SAVEPOINT alert_eval_sp`.catch(() => {});
        throw err;
      } finally {
        await tx.$queryRaw`SELECT pg_advisory_unlock(${ALERT_EVAL_LOCK_KEY})`.catch(() => {
          // ignore unlock error on closed connection
        });
      }
    },
    { maxWait: 10_000, timeout: 60_000 }
  );
}

/**
 * Post-commit helper that never breaks a user write request.
 */
export function safeEvaluateProjectInBackground(
  prisma: PrismaClient,
  projectId: string,
  logError?: (msg: string, err: unknown) => void
): void {
  void evaluateProjectAlerts(prisma, projectId).catch((err) => {
    if (logError) logError('Post-commit alert engine evaluation failed', err);
    else console.error('Post-commit alert engine evaluation failed:', err);
  });
}

/**
 * Scheduled 15-minute runner. Each project evaluation acquires the advisory lock itself.
 */
export async function runScheduledAlertEvaluation(
  prisma: PrismaClient,
  logError?: (msg: string, err: unknown) => void
): Promise<boolean> {
  try {
    const projects = await prisma.project.findMany({
      where: { isStub: false, archivedAt: null, client: { archivedAt: null } },
      select: { id: true },
    });
    let ranAny = false;
    for (const p of projects) {
      const res = await evaluateProjectAlerts(prisma, p.id);
      if (!res.skipped) ranAny = true;
    }
    return ranAny;
  } catch (err) {
    if (logError) logError('Scheduled alert evaluation failed', err);
    return false;
  }
}
