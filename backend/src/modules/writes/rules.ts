import type { WorkStatus } from '../seed/normalize.js';

/**
 * Exact D-46 / KB_TO_DB_AND_LIVE_DEMO_PLAN.md §9.4 task status transition table.
 * Self-transitions are explicitly disallowed.
 */
export const ALLOWED_TASK_TRANSITIONS: Record<WorkStatus, readonly WorkStatus[]> = {
  not_started: ['to_do', 'in_progress', 'on_hold'],
  to_do: ['in_progress', 'on_hold', 'not_started'],
  in_progress: ['under_review', 'blocked', 'on_hold', 'completed'],
  under_review: ['completed', 'in_progress', 'blocked'],
  blocked: ['in_progress', 'on_hold'],
  on_hold: ['to_do', 'in_progress'],
  completed: ['in_progress'],
};

export interface DependencyRef {
  id: string;
  code: string | null;
  title: string;
  status: string;
}

export interface TaskTransitionInput {
  fromStatus: WorkStatus;
  toStatus: WorkStatus;
  note?: string;
  blocker?: string;
  holdReason?: string;
  reason?: string;
  confirmOverlap?: boolean;
  incompleteDependencies: DependencyRef[];
}

export type TaskTransitionCheck =
  | {
      ok: true;
      isReopen: boolean;
      overlapConfirmed: boolean;
    }
  | {
      ok: false;
      rule: string;
      message: string;
      details?: Record<string, unknown>;
    };

export function validateTaskTransition(input: TaskTransitionInput): TaskTransitionCheck {
  const { fromStatus, toStatus, note, blocker, holdReason, reason, confirmOverlap, incompleteDependencies } = input;

  if (fromStatus === toStatus) {
    return {
      ok: false,
      rule: 'invalid_transition',
      message: `Task is already in status "${toStatus}".`,
      details: { fromStatus, toStatus },
    };
  }

  const allowed = ALLOWED_TASK_TRANSITIONS[fromStatus] ?? [];
  if (!allowed.includes(toStatus)) {
    return {
      ok: false,
      rule: 'invalid_transition',
      message: `Cannot move task from "${fromStatus}" to "${toStatus}".`,
      details: { fromStatus, toStatus, allowed },
    };
  }

  const isReopen = fromStatus === 'completed' && toStatus === 'in_progress';
  if (isReopen && !reason?.trim()) {
    return {
      ok: false,
      rule: 'reopen_reason_required',
      message: 'A reason is required to reopen a completed task.',
    };
  }

  if (toStatus === 'completed' && !note?.trim()) {
    return {
      ok: false,
      rule: 'completion_note_required',
      message: 'A completion note is required to mark a task as Completed.',
    };
  }

  if (toStatus === 'blocked' && !blocker?.trim()) {
    return {
      ok: false,
      rule: 'blocker_required',
      message: 'A blocker description is required to mark a task as Blocked.',
    };
  }

  if (toStatus === 'on_hold' && !holdReason?.trim()) {
    return {
      ok: false,
      rule: 'hold_reason_required',
      message: 'A hold reason is required to put a task On Hold.',
    };
  }

  const isStarting = toStatus === 'in_progress';
  const overlapConfirmed = isStarting && incompleteDependencies.length > 0 && Boolean(confirmOverlap);
  if (isStarting && incompleteDependencies.length > 0 && !confirmOverlap) {
    const depLabels = incompleteDependencies.map((d) => d.code ?? d.title).join(', ');
    return {
      ok: false,
      rule: 'dependency_incomplete',
      message: `Upstream dependency not completed yet (${depLabels}). Confirm overlap to start anyway.`,
      details: {
        dependencies: incompleteDependencies.map((d) => ({
          id: d.id,
          code: d.code,
          title: d.title,
          status: d.status,
        })),
      },
    };
  }

  return { ok: true, isReopen, overlapConfirmed };
}

export interface ParsedMention {
  name: string;
  personCode: string;
}

const MENTION_TOKEN_RE = /@\[([^\]\r\n]+)\]\(([A-Za-z0-9_-]+)\)/g;

/**
 * Extracts unique `@[Name](personCode)` mention tokens from plain-text comment body.
 */
export function extractMentions(body: string): ParsedMention[] {
  const seen = new Set<string>();
  const out: ParsedMention[] = [];
  for (const match of body.matchAll(MENTION_TOKEN_RE)) {
    const name = match[1]?.trim();
    const personCode = match[2]?.trim();
    if (!name || !personCode || seen.has(personCode)) continue;
    seen.add(personCode);
    out.push({ name, personCode });
  }
  return out;
}
