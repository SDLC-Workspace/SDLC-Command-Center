import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { LayoutDashboard } from 'lucide-react';
import { LABELS } from '../../config/labels';
import { formatPct, getPhaseLabel, getStatusLabel, type PhaseName, type WorkStatus } from '../../lib/format';
import { StatusIcon } from './Chips';

export interface StepperPhaseItem {
  phaseId: string;
  phaseCode: string | null;
  phase: PhaseName;
  status: WorkStatus;
  progress: number | null;
  health?: 'Healthy' | 'Attention' | 'Critical' | null;
  delayed?: boolean;
  to: string;
}

/**
 * Exact Figma Phase stepper row (S09 Module overview 88:2086 & S10 shell):
 * 8 chips: Overview + 7 SDLC phases, height 72, radius 12, selected = 2px success border.
 */
export function PhaseStepper({
  overviewTo,
  phases,
  activePhase,
}: {
  overviewTo: string;
  phases: StepperPhaseItem[];
  activePhase: 'overview' | PhaseName;
}) {
  return (
    <nav aria-label="Module phases" className="w-full overflow-x-auto pb-[var(--space-4)]">
      <div className="flex min-w-[880px] items-stretch gap-[var(--space-8)]">
        <Link
          to={overviewTo}
          aria-current={activePhase === 'overview' ? 'page' : undefined}
          className={`flex h-[72px] flex-1 flex-col justify-between rounded-card border bg-page p-[12px] transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
            activePhase === 'overview' ? 'border-2 border-solid border-success' : 'border-solid border-border'
          }`}
        >
          <LayoutDashboard size={18} strokeWidth={1.5} className="text-ink" aria-hidden="true" />
          <span className="font-ui text-[14px] font-medium leading-[20px] text-ink">{LABELS.overview}</span>
          <span className="h-[16px]" aria-hidden="true" />
        </Link>

        {phases.map((p) => {
          const isActive = activePhase === p.phase;
          const iconStatus = p.delayed && p.status !== 'blocked' && p.status !== 'completed' ? 'delayed' : p.status;
          const meta =
            p.phase === 'maintenance'
              ? p.health ?? (p.status === 'not_started' ? 'Not live' : 'Live')
              : p.status === 'not_started' || p.progress === null
              ? '–'
              : formatPct(p.progress);

          return (
            <Link
              key={p.phaseId}
              to={p.to}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-[72px] flex-1 flex-col justify-between rounded-card border bg-page p-[12px] transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive ? 'border-2 border-solid border-success' : 'border-solid border-border'
              }`}
            >
              <div className="flex items-center gap-[6px]">
                <StatusIcon status={iconStatus} size={14} />
                <span className="truncate font-ui-12 text-secondary">
                  {p.delayed && p.status !== 'blocked' && p.status !== 'completed'
                    ? LABELS.flagLabels.delayed
                    : getStatusLabel(p.status)}
                </span>
              </div>
              <span className="truncate font-ui text-[14px] font-medium leading-[20px] text-ink">
                {getPhaseLabel(p.phase)}
              </span>
              <span className="truncate font-ui-12 text-secondary tabular-nums">{meta}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export interface TabDefinition {
  value: string;
  label: string;
  count?: number;
  content: ReactNode;
}

/** Underline tabs built on Radix Tabs primitive (48px tall, 2px ink underline). */
export function UnderlineTabs({
  value,
  onValueChange,
  tabs,
  ariaLabel,
}: {
  value: string;
  onValueChange: (val: string) => void;
  tabs: TabDefinition[];
  ariaLabel: string;
}) {
  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange} className="w-full">
      <TabsPrimitive.List
        aria-label={ariaLabel}
        className="flex w-full items-center gap-[var(--space-24)] overflow-x-auto border-b border-solid border-border"
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            key={tab.value}
            value={tab.value}
            className="relative flex h-[48px] shrink-0 items-center gap-[6px] whitespace-nowrap font-ui text-[14px] font-medium leading-[20px] text-secondary transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink data-[state=active]:text-ink data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[2px] data-[state=active]:after:bg-ink"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className="rounded-chip bg-neutral-tint px-[6px] py-[1px] font-ui-12 text-secondary tabular-nums">
                {tab.count}
              </span>
            )}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {tabs.map((tab) => (
        <TabsPrimitive.Content key={tab.value} value={tab.value} className="pt-[var(--space-24)] focus:outline-none">
          {tab.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}

