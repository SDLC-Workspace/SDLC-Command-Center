import type { PhaseName } from '../identity-access/policy.js';
import type { WorkStatus } from '../seed/normalize.js';

/**
 * Phases requiring formal approval or acknowledgment (D-10).
 * These move to `under_review` / `completed` strictly through the approvals workflow.
 */
export const APPROVAL_REQUEST_PHASES = new Set<PhaseName>(['analysis', 'design', 'testing']);
export const ACKNOWLEDGMENT_PHASES = new Set<PhaseName>(['planning', 'deployment']);
export const GATED_APPROVAL_PHASES = new Set<PhaseName>([
  'planning',
  'analysis',
  'design',
  'testing',
  'deployment',
]);
export const INTERNAL_ONLY_PHASES = new Set<PhaseName>(['development', 'maintenance']);

export type AlertStatus = 'open' | 'acknowledged' | 'snoozed' | 'resolved';
export type AlertAction = 'acknowledge' | 'snooze' | 'assign' | 'resolve' | 'reopen' | 'share' | 'unshare';

/**
 * Exact phase transition table (D-46, Step 7B Part 1).
 * Note: approval phases cannot transition directly to `under_review` or `completed` here.
 */
export const ALLOWED_PHASE_TRANSITIONS: Record<WorkStatus, readonly WorkStatus[]> = {
  not_started: ['in_progress'],
  to_do: ['in_progress'],
  in_progress: ['blocked', 'on_hold', 'completed'],
  under_review: ['on_hold'],
  blocked: ['in_progress'],
  on_hold: ['in_progress', 'under_review'],
  completed: ['in_progress'],
};

/**
 * Identifies the approval/acknowledgment exit criterion on a phase.
 * Fallback supports the 280 seeded criteria whose `kind` is `'manual'` (Step 7B Q2).
 */
export function isApprovalCriterion(c: { kind: string; position: number; text: string }): boolean {
  if (c.kind === 'approval') return true;
  return c.position === 4 && /\b(approv|acknowledg)/i.test(c.text);
}

export function approvalKindForPhase(phase: PhaseName): 'approval' | 'acknowledgment' | 'internal_review' {
  if (APPROVAL_REQUEST_PHASES.has(phase)) return 'approval';
  if (ACKNOWLEDGMENT_PHASES.has(phase)) return 'acknowledgment';
  return 'internal_review';
}

export interface PhaseTransitionInput {
  phase: PhaseName;
  fromStatus: WorkStatus;
  toStatus: WorkStatus;
  previousPhaseStatus: WorkStatus | null;
  unmetRequiredCriteria: Array<{ id: string; code: string | null; text: string }>;
  reason?: string;
  confirmOverlap?: boolean;
  override?: boolean;
  canOverride: boolean;
}

export type PhaseTransitionCheck =
  | {
      ok: true;
      isReopen: boolean;
      overlapConfirmed: boolean;
      overrideApplied: boolean;
    }
  | {
      ok: false;
      statusCode: 403 | 422;
      rule: string;
      message: string;
      details?: Record<string, unknown>;
    };

export function validatePhaseTransition(input: PhaseTransitionInput): PhaseTransitionCheck {
  const {
    phase,
    fromStatus,
    toStatus,
    previousPhaseStatus,
    unmetRequiredCriteria,
    reason,
    confirmOverlap,
    override,
    canOverride,
  } = input;

  if (fromStatus === toStatus) {
    return {
      ok: false,
      statusCode: 422,
      rule: 'invalid_transition',
      message: `Phase is already in status "${toStatus}".`,
    };
  }

  if (toStatus === 'under_review' && GATED_APPROVAL_PHASES.has(phase) && fromStatus !== 'on_hold') {
    return {
      ok: false,
      statusCode: 422,
      rule: 'approval_required',
      message: `${phase} moves to Under review only through an approval request.`,
    };
  }

  const allowed = ALLOWED_PHASE_TRANSITIONS[fromStatus] ?? [];
  if (!allowed.includes(toStatus)) {
    return {
      ok: false,
      statusCode: 422,
      rule: 'invalid_transition',
      message: `Cannot move phase from "${fromStatus}" to "${toStatus}".`,
      details: { fromStatus, toStatus, allowed },
    };
  }

  if (fromStatus === 'completed' && toStatus === 'in_progress') {
    if (!reason?.trim()) {
      return {
        ok: false,
        statusCode: 422,
        rule: 'reopen_reason_required',
        message: 'A reason is required to reopen a completed phase.',
      };
    }
    return { ok: true, isReopen: true, overlapConfirmed: false, overrideApplied: false };
  }

  if (toStatus === 'blocked' && !reason?.trim()) {
    return {
      ok: false,
      statusCode: 422,
      rule: 'block_reason_required',
      message: 'A reason is required to mark a phase as Blocked.',
    };
  }

  if ((fromStatus === 'not_started' || fromStatus === 'to_do') && toStatus === 'in_progress') {
    const prevIncomplete = previousPhaseStatus !== null && previousPhaseStatus !== 'completed';
    if (prevIncomplete) {
      if (!confirmOverlap || !reason?.trim()) {
        return {
          ok: false,
          statusCode: 422,
          rule: 'gating_overlap',
          message: 'Previous phase is not Completed. Confirm overlap and provide a reason to proceed.',
          details: { previousPhaseStatus },
        };
      }
      return { ok: true, isReopen: false, overlapConfirmed: true, overrideApplied: false };
    }
  }

  if (toStatus === 'completed') {
    if (GATED_APPROVAL_PHASES.has(phase)) {
      return {
        ok: false,
        statusCode: 422,
        rule: 'approval_required',
        message: `${phase} can only be completed through the approvals workflow.`,
      };
    }
    if (unmetRequiredCriteria.length > 0) {
      if (override) {
        if (!canOverride) {
          return {
            ok: false,
            statusCode: 403,
            rule: 'override_forbidden',
            message: 'Only a Project Manager or Platform Admin can override exit criteria.',
          };
        }
        if (!reason?.trim()) {
          return {
            ok: false,
            statusCode: 422,
            rule: 'override_reason_required',
            message: 'A reason is required to override unmet exit criteria.',
          };
        }
        return { ok: true, isReopen: false, overlapConfirmed: false, overrideApplied: true };
      }
      return {
        ok: false,
        statusCode: 422,
        rule: 'criteria_unmet',
        message: `${unmetRequiredCriteria.length} required exit criterion/criteria remain unmet.`,
        details: { unmetCriteria: unmetRequiredCriteria },
      };
    }
  }

  return { ok: true, isReopen: false, overlapConfirmed: false, overrideApplied: false };
}

/**
 * Alert lifecycle state machine (ARCHITECTURE.md §17.3).
 */
export const ALLOWED_ALERT_TRANSITIONS: Record<AlertStatus, readonly AlertAction[]> = {
  open: ['acknowledge', 'snooze', 'resolve', 'assign', 'share', 'unshare'],
  acknowledged: ['snooze', 'resolve', 'assign', 'share', 'unshare'],
  snoozed: ['resolve', 'reopen', 'assign', 'share', 'unshare'],
  resolved: ['reopen', 'assign', 'share', 'unshare'],
};

export function validateAlertAction(
  fromStatus: AlertStatus,
  action: AlertAction,
  input: { snoozedUntil?: string; assigneeId?: string; clientText?: string },
  demoDate: string
): { ok: true } | { ok: false; rule: string; message: string } {
  const allowed = ALLOWED_ALERT_TRANSITIONS[fromStatus] ?? [];
  if (!allowed.includes(action)) {
    return {
      ok: false,
      rule: 'invalid_alert_transition',
      message: `Cannot "${action}" an alert in status "${fromStatus}".`,
    };
  }
  if (action === 'snooze') {
    if (!input.snoozedUntil) {
      return { ok: false, rule: 'snooze_date_required', message: 'A future snooze date is required.' };
    }
    const snoozeDay = input.snoozedUntil.slice(0, 10);
    if (snoozeDay <= demoDate) {
      return {
        ok: false,
        rule: 'snooze_date_past',
        message: `Snooze date must be after the demo date (${demoDate}).`,
      };
    }
  }
  if (action === 'assign' && !input.assigneeId?.trim()) {
    return { ok: false, rule: 'assignee_required', message: 'Select an active team member to assign.' };
  }
  if (action === 'share' && !input.clientText?.trim()) {
    return {
      ok: false,
      rule: 'client_text_required',
      message: 'Provide safe client-facing summary text before sharing this alert.',
    };
  }
  return { ok: true };
}
