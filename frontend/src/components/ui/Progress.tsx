import { Link } from 'react-router-dom';
import { formatPct, getPhaseLabel, getStatusLabel, type PhaseName, type WorkStatus } from '../../lib/format';
import { StatusIcon } from './Chips';

/**
 * Progress bar (Components / Progress, 18:202):
 * 8px high, pill radius, track border colour, fill ink turning success at 100%.
 */
export function ProgressBar({
  value,
  showLabel = false,
  label,
  className = '',
}: {
  value: number | null;
  showLabel?: boolean;
  label?: string;
  className?: string;
}) {
  const safe = value === null || Number.isNaN(value) ? 0 : Math.max(0, Math.min(100, value));
  const fillColor = safe >= 100 ? 'bg-success' : 'bg-ink';

  return (
    <div className={`flex w-full items-center gap-[var(--space-8)] ${className}`}>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value === null ? 0 : Math.round(safe)}
        aria-label={label ?? 'Progress'}
        className="h-[8px] flex-1 overflow-hidden rounded-chip bg-border"
      >
        {safe > 0 && <div className={`h-full rounded-chip transition-all ${fillColor}`} style={{ width: `${safe}%` }} />}
      </div>
      {showLabel && (
        <span className="shrink-0 font-ui-14 text-ink tabular-nums">
          {value === null ? '–' : formatPct(value)}
        </span>
      )}
    </div>
  );
}

/**
 * Progress ring (Components / Progress): sizes 56 (stroke 6) and 96 (stroke 8).
 */
export function ProgressRing({
  value,
  size = 56,
  label,
}: {
  value: number;
  size?: 56 | 96;
  label?: string;
}) {
  const stroke = size === 96 ? 8 : 6;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circ - (clamped / 100) * circ;
  const strokeClass = clamped >= 100 ? 'text-success' : 'text-ink';
  const textClass = size === 96 ? 'font-ui-20' : 'font-ui text-[12px] font-medium leading-[14px] tracking-[-0.02em] tabular-nums';

  return (
    <div
      role="img"
      aria-label={label ?? `Progress ${formatPct(clamped)}`}
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-border" />
        {clamped > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={strokeClass}
          />
        )}
      </svg>
      <span className={`absolute text-ink ${textClass}`}>{formatPct(clamped)}</span>
    </div>
  );
}

export function CriteriaCounter({ met, total }: { met: number; total: number }) {
  const pct = total > 0 ? Math.round((met / total) * 100) : 0;
  return (
    <div className="flex w-full items-center gap-[var(--space-16)]">
      <div className="w-[140px] shrink-0">
        <ProgressBar value={pct} label={`${met} of ${total} criteria met`} />
      </div>
      <span className="whitespace-nowrap font-ui-14 text-secondary">
        {met} of {total} criteria met
      </span>
    </div>
  );
}

/**
 * Module-by-phase grid cell (S06 Project dashboard, 68×40 / 64×44).
 * Never colour alone: icon + % (or "Live" / "Not live" / "–").
 */
export function PhaseGridCell({
  to,
  moduleName,
  phase,
  status,
  progress,
  health,
  delayed = false,
  selected = false,
}: {
  to: string;
  moduleName: string;
  phase: PhaseName;
  status: WorkStatus;
  progress: number | null;
  health?: 'Healthy' | 'Attention' | 'Critical' | null;
  delayed?: boolean;
  selected?: boolean;
}) {
  const iconStatus = delayed && status !== 'blocked' && status !== 'completed' ? 'delayed' : status;
  let valueText = '–';
  if (phase === 'maintenance') {
    valueText = health ? 'Live' : status === 'not_started' ? '–' : getStatusLabel(status);
  } else if (status !== 'not_started' && progress !== null) {
    valueText = formatPct(progress);
  }

  return (
    <Link
      to={to}
      aria-label={`${moduleName} ${getPhaseLabel(phase)}: ${getStatusLabel(status)}${delayed ? ', Delayed' : ''}, ${valueText}`}
      title={`${moduleName} · ${getPhaseLabel(phase)} — ${getStatusLabel(status)}${delayed ? ' (Delayed)' : ''}${
        health ? ` · ${health}` : ''
      }`}
      className={`flex h-[44px] w-full min-w-[64px] flex-col items-center justify-center gap-[2px] rounded-control border border-solid bg-page transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        selected ? 'border-2 border-success' : 'border-border'
      }`}
    >
      <StatusIcon status={iconStatus} size={15} />
      <span className="font-ui text-[12px] font-medium leading-[14px] text-secondary tabular-nums">{valueText}</span>
    </Link>
  );
}

const MINI_SEGMENT_COLORS: Record<WorkStatus, string> = {
  not_started: 'bg-border',
  to_do: 'bg-disabled',
  in_progress: 'bg-ink',
  under_review: 'bg-warning',
  blocked: 'bg-danger',
  completed: 'bg-success',
  on_hold: 'bg-border-input',
};

/** 7-segment mini phase bar (8px tall, gap 2) for S08 Category dashboard table. */
export function MiniPhaseBar({ phases }: { phases: { phase: PhaseName; status: WorkStatus }[] }) {
  return (
    <div
      role="img"
      aria-label={phases.map((p) => `${getPhaseLabel(p.phase)}: ${getStatusLabel(p.status)}`).join(', ')}
      className="inline-flex h-[8px] w-[120px] items-center gap-[2px]"
    >
      {phases.map((p) => (
        <span
          key={p.phase}
          title={`${getPhaseLabel(p.phase)}: ${getStatusLabel(p.status)}`}
          className={`h-[8px] flex-1 rounded-[2px] ${MINI_SEGMENT_COLORS[p.status] ?? 'bg-border'}`}
        />
      ))}
    </div>
  );
}
