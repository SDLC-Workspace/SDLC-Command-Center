/**
 * Single canonical normalisation helpers for KB parsing, seeding, and API code.
 * Fails loudly on unmapped values — zero silent fallbacks.
 */

export const VALID_STATUSES = [
  'not_started',
  'to_do',
  'in_progress',
  'under_review',
  'blocked',
  'completed',
  'on_hold',
] as const;

export type WorkStatus = (typeof VALID_STATUSES)[number];

export const PHASE_NAMES = [
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
] as const;

export type PhaseKey = (typeof PHASE_NAMES)[number];

export const STATUS_MAP: Readonly<Record<string, WorkStatus>> = {
  'not started': 'not_started',
  not_started: 'not_started',
  'to do': 'to_do',
  to_do: 'to_do',
  'in progress': 'in_progress',
  in_progress: 'in_progress',
  'under review': 'under_review',
  'in review': 'under_review',
  under_review: 'under_review',
  blocked: 'blocked',
  completed: 'completed',
  'on hold': 'on_hold',
  on_hold: 'on_hold',
};

export function normalizeStatus(raw: string): WorkStatus {
  const key = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const mapped = STATUS_MAP[key];
  if (!mapped) {
    throw new Error(`Unmapped KB status value: "${raw}"`);
  }
  return mapped;
}

export function normalizePhaseFromZeroIndexed(zeroBased: number): { phaseNo: number; phase: PhaseKey } {
  if (!Number.isInteger(zeroBased) || zeroBased < 0 || zeroBased > 6) {
    throw new Error(`Invalid 0-indexed phase value: ${zeroBased} (expected 0..6)`);
  }
  const phaseNo = zeroBased + 1;
  return { phaseNo, phase: PHASE_NAMES[zeroBased] };
}

export function normalizePhaseFromOneIndexed(oneBased: number): { phaseNo: number; phase: PhaseKey } {
  if (!Number.isInteger(oneBased) || oneBased < 1 || oneBased > 7) {
    throw new Error(`Invalid 1-indexed phase value: ${oneBased} (expected 1..7)`);
  }
  return { phaseNo: oneBased, phase: PHASE_NAMES[oneBased - 1] };
}

export function normalizePhaseName(raw: string): { phaseNo: number; phase: PhaseKey } {
  const clean = raw.trim().toLowerCase();
  const idx = PHASE_NAMES.findIndex((p) => clean === p || clean.startsWith(`${p} `));
  if (idx === -1) {
    throw new Error(`Unmapped KB phase name: "${raw}"`);
  }
  return { phaseNo: idx + 1, phase: PHASE_NAMES[idx] };
}

/**
 * Normalises short task ids (e.g. "T070") and already-prefixed ids ("PCW-T070")
 * into canonical "PCW-T070".
 */
export function normalizeTaskCode(raw: string): string {
  const trimmed = raw.trim().toUpperCase();
  if (/^PCW-T\d+$/.test(trimmed)) return trimmed;
  if (/^T\d+$/.test(trimmed)) return `PCW-${trimmed}`;
  throw new Error(`Invalid task code format: "${raw}"`);
}

export function normalizeVisibility(raw: string | null | undefined, defaultVis: 'internal' | 'shared' = 'internal'): 'internal' | 'shared' {
  if (!raw || !raw.trim()) return defaultVis;
  const k = raw.trim().toLowerCase();
  if (k === 'client-visible' || k === 'shared' || k === 'client visible') return 'shared';
  if (k === 'internal' || k === 'internal only' || k === 'internal-only') return 'internal';
  throw new Error(`Unmapped visibility value: "${raw}"`);
}

export function normalizeAlertState(raw: string): 'open' | 'acknowledged' | 'snoozed' | 'resolved' {
  const k = raw.trim().toLowerCase();
  if (k === 'open' || k === 'assigned') return 'open';
  if (k === 'acknowledged') return 'acknowledged';
  if (k === 'snoozed') return 'snoozed';
  if (k === 'resolved') return 'resolved';
  throw new Error(`Unmapped alert state: "${raw}"`);
}

export function normalizeApprovalAction(raw: string): 'pending' | 'approved' | 'acknowledged' | 'rejected' | 'invalidated' | 'withdrawn' {
  const k = raw.trim().toLowerCase();
  if (k === 'pending') return 'pending';
  if (k === 'approved') return 'approved';
  if (k === 'acknowledged') return 'acknowledged';
  if (k === 'rejected') return 'rejected';
  if (k === 'invalidated') return 'invalidated';
  if (k === 'withdrawn') return 'withdrawn';
  throw new Error(`Unmapped approval action: "${raw}"`);
}

export function normalizeApprovalKind(rawType: string): 'approval' | 'acknowledgment' | 'internal_review' {
  const k = rawType.trim().toLowerCase();
  if (k.includes('acknowledg')) return 'acknowledgment';
  if (k.includes('internal')) return 'internal_review';
  return 'approval';
}

/**
 * Deterministic date-only -> UTC midnight ISO timestamp.
 */
export function dateToUtcStartIso(dateStr: string): string {
  const trimmed = dateStr.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    throw new Error(`Invalid ISO date string: "${dateStr}"`);
  }
  return `${trimmed}T00:00:00.000Z`;
}

export function slugify(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
