import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { formatPct, type WorkStatus } from '../../lib/format';
import { WithTooltip } from './Button';
import { RoleChip, StatusChip } from './Chips';
import { ProgressBar } from './Progress';

export function SurfaceCard({
  title,
  action,
  tone = 'page',
  padding = 'md',
  className = '',
  children,
}: {
  title?: string;
  action?: ReactNode;
  tone?: 'page' | 'section';
  padding?: 'sm' | 'md' | 'none';
  className?: string;
  children: ReactNode;
}) {
  const bg = tone === 'section' ? 'bg-section' : 'bg-page';
  const pad = padding === 'none' ? '' : padding === 'sm' ? 'p-[var(--space-16)]' : 'p-[var(--space-24)]';
  return (
    <section
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-card border border-solid border-border ${bg} ${pad} ${className}`}
    >
      {(title || action) && (
        <div className="flex w-full items-center justify-between gap-[var(--space-16)]">
          {title && <h2 className="font-ui-20 text-ink">{title}</h2>}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  caption,
  progress,
  icon,
}: {
  label: string;
  value: string | number;
  caption?: string;
  progress?: number | null;
  icon?: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-between gap-[var(--space-8)] rounded-card border border-solid border-border bg-page p-[var(--space-24)]">
      <div className="flex items-start justify-between gap-[var(--space-8)]">
        <span className="font-ui-14 text-secondary">{label}</span>
        {icon && <span className="shrink-0 text-secondary">{icon}</span>}
      </div>
      <span className="font-ui-24 text-ink tabular-nums">{value}</span>
      {progress !== undefined && <ProgressBar value={progress} label={label} />}
      {caption && <span className="font-ui-12 text-secondary">{caption}</span>}
    </div>
  );
}

export function ProjectCard({
  to,
  name,
  clientName,
  progress,
  moduleCount,
  isStub = false,
  role,
  delayed = false,
  atRisk = false,
  showRole = true,
}: {
  to: string;
  name: string;
  clientName: string;
  progress: number | null;
  moduleCount: number;
  isStub?: boolean;
  role?: string | null;
  delayed?: boolean;
  atRisk?: boolean;
  showRole?: boolean;
}) {
  return (
    <Link
      to={to}
      className="group flex w-full flex-col justify-between gap-[12px] rounded-card border border-solid border-border bg-section p-[var(--space-24)] transition-colors hover:border-2 hover:border-success hover:bg-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <div className="flex flex-col gap-[2px]">
        <div className="flex items-start justify-between gap-[var(--space-8)]">
          <h3 className="font-title-24 text-ink">{name}</h3>
          {isStub && (
            <span className="rounded-chip bg-neutral-tint px-[var(--space-8)] py-[2px] font-ui-12 text-secondary">
              Summary only
            </span>
          )}
        </div>
        <span className="font-ui-12 text-secondary">{clientName}</span>
      </div>

      <ProgressBar value={progress} showLabel label={`${name} progress`} />

      <div className="flex items-end justify-between gap-[var(--space-8)]">
        <div className="flex flex-wrap items-center gap-[var(--space-8)]">
          <div className="flex flex-col">
            <span className="font-ui-24 text-ink tabular-nums">{moduleCount}</span>
            <span className="font-ui-12 text-secondary">{moduleCount === 1 ? 'module' : 'modules'}</span>
          </div>
          {showRole && role && <RoleChip role={role} />}
          {atRisk && <StatusChip status="at_risk" />}
          {!atRisk && delayed && <StatusChip status="delayed" />}
        </div>
        <ArrowRight
          size={20}
          strokeWidth={1.5}
          className="shrink-0 text-ink transition-transform group-hover:translate-x-[2px]"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function ModuleCard({
  to,
  name,
  description,
  status,
  progress,
  phasesDoneLabel,
}: {
  to: string;
  name: string;
  description?: string | null;
  status: WorkStatus;
  progress: number;
  phasesDoneLabel: string;
}) {
  return (
    <Link
      to={to}
      className="group flex w-full flex-col justify-between gap-[var(--space-16)] rounded-card border border-solid border-border bg-section p-[var(--space-24)] transition-colors hover:border-2 hover:border-success hover:bg-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <div className="flex flex-col gap-[var(--space-8)]">
        <div className="flex items-start justify-between gap-[var(--space-8)]">
          <h3 className="font-title-24 text-ink">{name}</h3>
          <StatusChip status={status} />
        </div>
        {description && <p className="line-clamp-2 font-ui-14 text-secondary">{description}</p>}
      </div>
      <div className="flex items-end justify-between gap-[var(--space-8)]">
        <div className="flex items-center gap-[var(--space-24)]">
          <div className="flex flex-col">
            <span className="font-ui-24 text-ink tabular-nums">{formatPct(progress)}</span>
            <span className="font-ui-12 text-secondary">Progress</span>
          </div>
          <div className="flex flex-col">
            <span className="font-ui-16 font-medium text-ink tabular-nums">{phasesDoneLabel}</span>
            <span className="font-ui-12 text-secondary">Phases done</span>
          </div>
        </div>
        <ArrowRight
          size={20}
          strokeWidth={1.5}
          className="shrink-0 text-ink transition-transform group-hover:translate-x-[2px]"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function AddTile({
  label,
  subtitle,
  tooltip,
  disabled = false,
  onClick,
}: {
  label: string;
  subtitle?: string;
  tooltip?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const el = (
    <button
      type="button"
      aria-disabled={disabled ? 'true' : undefined}
      onClick={disabled ? (e) => e.preventDefault() : onClick}
      className="flex min-h-[88px] w-full flex-col items-center justify-center gap-[var(--space-4)] rounded-card border border-dashed border-border-input bg-page p-[var(--space-16)] text-center transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <Plus size={20} strokeWidth={1.5} className="text-ink" aria-hidden="true" />
      <span className="font-ui text-[16px] font-medium leading-[24px] text-ink">{label}</span>
      {subtitle && <span className="font-ui-14 text-secondary">{subtitle}</span>}
    </button>
  );
  return <WithTooltip content={tooltip}>{el}</WithTooltip>;
}

