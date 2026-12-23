import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Bell, Search, Sparkles, WifiOff } from 'lucide-react';
import { LABELS } from '../../config/labels';
import { useRealtimeStatus } from '../../lib/realtime';
import { AiLabel } from './AiLabel';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { CountBadge } from './CountBadge';
import { NotificationsPopover } from './NotificationsPopover';
import { SearchDialog } from './SearchDialog';

interface TopBarProps {
  mode: 'home' | 'project';
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  uiModeLabel: string;
  demoDateLabel?: string;
  isClientView?: boolean;
  projectCode?: string;
  alertCount?: number;
}

/**
 * Exact Figma component: TopBar (66:1739).
 * Wires live S23 Search dialog (`/` shortcut) and S22 Notifications popover (unread dot polled 15s).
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
}: TopBarProps) {
  const alertsTo = projectCode ? `/projects/${encodeURIComponent(projectCode)}/alerts` : '/alerts';
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBtnRef = useRef<HTMLButtonElement | null>(null);
  const realtimeStatus = useRealtimeStatus();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
      e.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="flex h-[72px] w-full shrink-0 items-center justify-between gap-[var(--space-24)] border-b border-solid border-border bg-page px-[var(--space-24)] xl:px-[var(--space-48)]">
      <div className="min-w-0 flex-1 overflow-hidden pr-[var(--space-8)]">
        {mode === 'home' ? (
          <span className="block truncate font-ui-16 text-ink">{title}</span>
        ) : (
          <Breadcrumb items={breadcrumbs} />
        )}
      </div>

      <div className="flex shrink-0 items-center gap-[var(--space-8)] xl:gap-[var(--space-16)]">
        {realtimeStatus === 'paused' && (
          <span
            role="status"
            aria-live="polite"
            className="inline-flex h-[28px] shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full border border-solid border-warning bg-warning-tint px-[10px] font-ui-12 text-warning-text"
          >
            <WifiOff size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>Live updates paused</span>
          </span>
        )}
        <span className="hidden whitespace-nowrap font-ui-14 text-secondary md:inline">
          {uiModeLabel} · {demoDateLabel}
        </span>

        <button
          ref={searchBtnRef}
          type="button"
          aria-label="Search workspace"
          onClick={() => setSearchOpen(true)}
          className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Search size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>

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

        <NotificationsPopover />
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} triggerRef={searchBtnRef} />
    </header>
  );
}
