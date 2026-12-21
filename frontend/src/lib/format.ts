import { LABELS } from '../config/labels';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export type WorkStatus =
  | 'not_started'
  | 'to_do'
  | 'in_progress'
  | 'under_review'
  | 'blocked'
  | 'completed'
  | 'on_hold';

export type PhaseName =
  | 'planning'
  | 'analysis'
  | 'design'
  | 'development'
  | 'testing'
  | 'deployment'
  | 'maintenance';

export type RoleName =
  | 'platform_admin'
  | 'project_manager'
  | 'developer'
  | 'tester'
  | 'designer'
  | 'client_approver'
  | 'client_viewer';

export const PHASE_ORDER: readonly PhaseName[] = [
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
];

function parseIsoDateParts(iso: string): { y: number; m: number; d: number } | null {
  const datePart = iso.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return { y, m, d };
}

/** Format ISO date string as Figma short date: "Dec 11". Never uses relative time. */
export function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return '–';
  const p = parseIsoDateParts(iso);
  if (!p) return iso;
  return `${MONTHS[p.m - 1]} ${p.d}`;
}

/** Format ISO date string as "Dec 11, 2026". */
export function formatLongDate(iso: string | null | undefined): string {
  if (!iso) return '–';
  const p = parseIsoDateParts(iso);
  if (!p) return iso;
  return `${MONTHS[p.m - 1]} ${p.d}, ${p.y}`;
}

/** Format frozen demo date for the TopBar (D-50, D-72). */
export function formatDemoDateLabel(isoDate: string | null | undefined): string {
  if (!isoDate) return 'Demo date: Dec 11, 2026';
  return `Demo date: ${formatLongDate(isoDate)}`;
}

/** Format planned start/end range like Figma: "Planned Oct 10 – Oct 30". */
export function formatPlannedRange(start: string | null | undefined, end: string | null | undefined): string {
  if (!start && !end) return 'No planned dates';
  if (start && end) return `Planned ${formatShortDate(start)} – ${formatShortDate(end)}`;
  if (end) return `Planned end ${formatShortDate(end)}`;
  return `Planned start ${formatShortDate(start)}`;
}

/** Compare ISO date strings against the frozen demo date (never wall-clock Date.now()). */
export function isOverdue(dueDate: string | null | undefined, demoDate: string | null | undefined): boolean {
  if (!dueDate || !demoDate) return false;
  return dueDate.slice(0, 10) < demoDate.slice(0, 10);
}

/** Format percentage to 1 decimal when fractional (73.8%), integer when whole (60%, 100%). */
export function formatPct(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '–';
  return Number.isInteger(value) ? `${value}%` : `${value.toFixed(1)}%`;
}

export function getStatusLabel(status: WorkStatus): string {
  return LABELS.statusLabels[status] ?? status;
}

export function getPhaseLabel(phase: PhaseName): string {
  return LABELS.phaseLabels[phase] ?? phase;
}

export function getPhaseShortLabel(phase: PhaseName): string {
  return LABELS.phaseShortLabels[phase] ?? phase;
}

export function getRoleLabel(role: string | null | undefined): string {
  if (!role) return 'Member';
  const key = role as RoleName;
  return LABELS.roleLabels[key] ?? role.replace(/_/g, ' ');
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : plural ?? `${singular}s`}`;
}

export function formatAttentionVerb(verb: string): string {
  return verb.replace(/_/g, ' ');
}

