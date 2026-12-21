import { Link } from 'react-router-dom';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Bell, Inbox, Search, Sparkles } from 'lucide-react';
import { LABELS } from '../../config/labels';
import { WithTooltip } from '../ui/Button';
import { AiLabel } from './AiLabel';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { CountBadge } from './CountBadge';

interface TopBarProps {
  mode: 'home' | 'project';
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  uiModeLabel: string;
  demoDateLabel?: string;
  isClientView?: boolean;
  projectCode?: string;
  alertCount?: number;
  hasUnreadNotifications?: boolean;
}

/**
 * Exact Figma component: TopBar (66:1739).
 * Client view hides Alerts bell and unread notifications dot (matching S00/S06/S09 client view).
 * Copilot renders as Preview popover with zero API calls (Step 6 §0.6).
 */
export function TopBar({
  mode,
  title = LABELS.homeTitle,
  breadcrumbs = [],
  uiModeLabel,
  demoDateLabel = 'Demo date: Dec 11, 2026',
  isClientView = false,
  projectCode,
  alertCount = 0,
  hasUnreadNotifications = false,
}: TopBarProps) {
  const alertsTo = projectCode ? `/projects/${encodeURIComponent(projectCode)}/alerts` : '/alerts';

  return (
    <header className="flex h-[72px] w-full shrink-0 items-center justify-between gap-[var(--space-16)] border-b border-solid border-border bg-page px-[var(--space-24)] xl:px-[var(--space-48)]">
      <div className="min-w-0 flex-1 overflow-hidden">
        {mode === 'home' ? (
          <span className="truncate font-ui-16 text-ink">{title}</span>
        ) : (
          <Breadcrumb items={breadcrumbs} />
        )}
      </div>

      <div className="flex shrink-0 items-center gap-[var(--space-8)] xl:gap-[var(--space-16)]">
        <span className="hidden whitespace-nowrap font-ui-14 text-secondary md:inline">
          {uiModeLabel} · {demoDateLabel}
        </span>

        <WithTooltip content={LABELS.writeDisabledTooltip}>
          <button
            type="button"
            aria-label="Search"
            aria-disabled="true"
            onClick={(e) => e.preventDefault()}
            className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </WithTooltip>

        {!isClientView && (
          <Link
            to={alertsTo}
            className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Bell size={20} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Alerts</span>
            {alertCount > 0 && (
              <span className="pointer-events-none absolute left-[22px] top-0">
                <CountBadge count={alertCount} />
                <span className="sr-only"> open</span>
              </span>
            )}
          </Link>
        )}

        <PopoverPrimitive.Root>
          <PopoverPrimitive.Trigger asChild>
            <button
              type="button"
              className="flex h-[40px] shrink-0 items-center justify-center gap-[var(--space-8)] rounded-control bg-button-secondary px-[var(--space-16)] transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink xl:w-[160px]"
            >
              <Sparkles size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
              <span className="hidden whitespace-nowrap font-ui-16 text-ink sm:inline">{LABELS.copilotLabel}</span>
              <AiLabel label={LABELS.aiBadge} />
            </button>
          </PopoverPrimitive.Trigger>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="end"
              sideOffset={8}
              className="z-50 flex w-[320px] flex-col gap-[var(--space-8)] rounded-card border border-solid border-border bg-page p-[var(--space-16)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui-14 font-medium text-ink">Copilot Preview</span>
                <AiLabel label={LABELS.aiBadge} />
              </div>
              <p className="font-ui-14 text-secondary">{LABELS.copilotPreviewText}</p>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>

        <WithTooltip content={LABELS.writeDisabledTooltip}>
          <button
            type="button"
            aria-label={!isClientView && hasUnreadNotifications ? 'Notifications (unread)' : 'Notifications'}
            aria-disabled="true"
            onClick={(e) => e.preventDefault()}
            className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Inbox size={20} strokeWidth={1.5} aria-hidden="true" />
            {!isClientView && hasUnreadNotifications && (
              <span className="pointer-events-none absolute right-[8px] top-[8px] size-[8px] rounded-full bg-success" />
            )}
          </button>
        </WithTooltip>
      </div>
    </header>
  );
}
