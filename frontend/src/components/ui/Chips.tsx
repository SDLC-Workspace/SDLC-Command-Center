import {
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CirclePause,
  Clock,
  Eye,
  EyeOff,
  Hourglass,
  Info,
  OctagonAlert,
  TriangleAlert,
  UserRound,
} from 'lucide-react';
import { LABELS } from '../../config/labels';
import { getRoleLabel, getStatusLabel, type WorkStatus } from '../../lib/format';

/** Custom Figma icon: half-filled circle (left half ink) for "In progress". */
export function HalfFilledCircle({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 1.75A6.25 6.25 0 0 0 8 14.25V1.75Z" fill="currentColor" />
    </svg>
  );
}

export type ChipStatus = WorkStatus | 'delayed' | 'at_risk' | 'not_applicable';

export function StatusIcon({
  status,
  size = 16,
  className = '',
}: {
  status: ChipStatus;
  size?: number;
  className?: string;
}) {
  switch (status) {
    case 'not_started':
      return <Circle size={size} strokeWidth={1.5} className={`shrink-0 text-secondary ${className}`} aria-hidden="true" />;
    case 'to_do':
      return <CircleDot size={size} strokeWidth={1.5} className={`shrink-0 text-ink ${className}`} aria-hidden="true" />;
    case 'in_progress':
      return <HalfFilledCircle size={size} className={`text-ink ${className}`} />;
    case 'under_review':
      return <Hourglass size={size} strokeWidth={1.5} className={`shrink-0 text-warning-text ${className}`} aria-hidden="true" />;
    case 'blocked':
      return <OctagonAlert size={size} strokeWidth={1.5} className={`shrink-0 text-danger-text ${className}`} aria-hidden="true" />;
    case 'completed':
      return <CircleCheck size={size} strokeWidth={1.5} className={`shrink-0 text-success-text ${className}`} aria-hidden="true" />;
    case 'on_hold':
      return <CirclePause size={size} strokeWidth={1.5} className={`shrink-0 text-secondary ${className}`} aria-hidden="true" />;
    case 'delayed':
      return <Clock size={size} strokeWidth={1.5} className={`shrink-0 text-warning-text ${className}`} aria-hidden="true" />;
    case 'at_risk':
      return <TriangleAlert size={size} strokeWidth={1.5} className={`shrink-0 text-danger-text ${className}`} aria-hidden="true" />;
    case 'not_applicable':
      return <CircleDashed size={size} strokeWidth={1.5} className={`shrink-0 text-secondary ${className}`} aria-hidden="true" />;
  }
}

const STATUS_CHIP_STYLE: Record<ChipStatus, { bg: string; text: string; border?: string; label: string }> = {
  not_started: { bg: 'bg-neutral-tint', text: 'text-secondary', label: LABELS.statusLabels.not_started },
  to_do: { bg: 'bg-neutral-tint', text: 'text-ink', label: LABELS.statusLabels.to_do },
  in_progress: { bg: 'bg-hover', text: 'text-ink', label: LABELS.statusLabels.in_progress },
  under_review: { bg: 'bg-warning-tint', text: 'text-warning-text', label: LABELS.statusLabels.under_review },
  blocked: { bg: 'bg-danger-tint', text: 'text-danger-text', label: LABELS.statusLabels.blocked },
  completed: { bg: 'bg-success-tint', text: 'text-success-text', label: LABELS.statusLabels.completed },
  on_hold: { bg: 'bg-neutral-tint', text: 'text-secondary', label: LABELS.statusLabels.on_hold },
  delayed: { bg: 'bg-warning-tint', text: 'text-warning-text', label: LABELS.flagLabels.delayed },
  at_risk: { bg: 'bg-danger-tint', text: 'text-danger-text', label: LABELS.flagLabels.at_risk },
  not_applicable: {
    bg: 'bg-neutral-tint',
    text: 'text-secondary',
    border: 'border border-dashed border-border-input',
    label: LABELS.flagLabels.not_applicable,
  },
};

/**
 * Exact Figma Status Chip (Components / Chips, 14:24) + D-46/D-95 ("To do", "On hold", "Under review").
 * Never colour alone: icon + label.
 */
export function StatusChip({ status, label }: { status: ChipStatus; label?: string }) {
  const cfg = STATUS_CHIP_STYLE[status] ?? STATUS_CHIP_STYLE.not_started;
  return (
    <span
      className={`inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip px-[var(--space-8)] font-ui-12 ${cfg.bg} ${cfg.text} ${
        cfg.border ?? ''
      }`}
    >
      <StatusIcon status={status} size={14} />
      <span>{label ?? cfg.label}</span>
    </span>
  );
}

export function SeverityChip({ severity }: { severity: 'low' | 'medium' | 'high' }) {
  const cfg = {
    low: { bg: 'bg-neutral-tint', text: 'text-secondary', label: 'Low', Icon: Info },
    medium: { bg: 'bg-warning-tint', text: 'text-warning-text', label: 'Medium', Icon: TriangleAlert },
    high: { bg: 'bg-danger-tint', text: 'text-danger-text', label: 'High', Icon: OctagonAlert },
  }[severity];
  const { Icon } = cfg;
  return (
    <span
      className={`inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip px-[var(--space-8)] font-ui-12 ${cfg.bg} ${cfg.text}`}
    >
      <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}

export function VisibilityChip({ visibility }: { visibility: 'internal' | 'shared' }) {
  const isShared = visibility === 'shared';
  return (
    <span
      className={`inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip px-[var(--space-8)] font-ui-12 ${
        isShared ? 'bg-success-tint text-success-text' : 'bg-neutral-tint text-secondary'
      }`}
    >
      {isShared ? (
        <Eye size={14} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <EyeOff size={14} strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{isShared ? 'Shared' : 'Internal'}</span>
    </span>
  );
}

export function RoleChip({ role }: { role: string | null | undefined }) {
  return (
    <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip bg-neutral-tint px-[var(--space-8)] font-ui-12 text-secondary">
      <UserRound size={14} strokeWidth={1.5} aria-hidden="true" />
      <span>{getRoleLabel(role)}</span>
    </span>
  );
}

export function CoverageChip({ status }: { status: 'Covered' | 'Gap' | 'Not due yet' | 'N/A' }) {
  const cfg = {
    Covered: { bg: 'bg-success-tint', text: 'text-success-text', Icon: CircleCheck },
    Gap: { bg: 'bg-danger-tint', text: 'text-danger-text', Icon: OctagonAlert },
    'Not due yet': { bg: 'bg-neutral-tint', text: 'text-secondary', Icon: Clock },
    'N/A': { bg: 'bg-neutral-tint', text: 'text-secondary', Icon: CircleDashed },
  }[status];
  const { Icon } = cfg;
  return (
    <span
      className={`inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip px-[var(--space-8)] font-ui-12 ${cfg.bg} ${cfg.text}`}
    >
      <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function CriterionTypeChip({ type }: { type: 'manual' | 'approval' | 'derived' }) {
  const label = type === 'manual' ? 'Manual' : type === 'approval' ? 'Approval' : 'Derived';
  return (
    <span className="inline-flex h-[24px] shrink-0 items-center whitespace-nowrap rounded-chip border border-solid border-border-input bg-page px-[var(--space-8)] font-ui-12 text-secondary">
      {label}
    </span>
  );
}

export function NeutralChip({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'danger' | 'warning' }) {
  const colors =
    tone === 'danger'
      ? 'bg-danger-tint text-danger-text'
      : tone === 'warning'
      ? 'bg-warning-tint text-warning-text'
      : 'bg-neutral-tint text-secondary';
  return (
    <span className={`inline-flex min-h-[24px] max-w-full shrink items-center break-words rounded-chip px-[var(--space-8)] py-[2px] font-ui-12 ${colors}`}>
      {label}
    </span>
  );
}

export function MetaPill({ label }: { label: string }) {
  return (
    <span className="inline-flex h-[28px] shrink-0 items-center whitespace-nowrap rounded-chip border border-solid border-border bg-section px-[var(--space-8)] font-ui-14 text-ink">
      {label}
    </span>
  );
}

/**
 * Sidebar 8px status dot (D-95):
 * - not_started: hollow 1px border-input
 * - to_do: hollow 1px ink border
 * - in_progress: filled ink
 * - under_review: filled warning
 * - blocked: filled danger
 * - completed: filled success
 * - on_hold: hollow dashed border-input
 */
export function StatusDot({ status }: { status: WorkStatus }) {
  const styleMap: Record<WorkStatus, string> = {
    not_started: 'bg-page border border-solid border-border-input',
    to_do: 'bg-page border border-solid border-ink',
    in_progress: 'bg-ink',
    under_review: 'bg-warning',
    blocked: 'bg-danger',
    completed: 'bg-success',
    on_hold: 'bg-page border border-dashed border-border-input',
  };
  return (
    <span
      aria-label={getStatusLabel(status)}
      title={getStatusLabel(status)}
      className={`inline-block size-[8px] shrink-0 rounded-full ${styleMap[status] ?? styleMap.not_started}`}
    />
  );
}
