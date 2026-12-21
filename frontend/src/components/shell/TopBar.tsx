import { AiLabel } from './AiLabel';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import { CountBadge } from './CountBadge';

interface TopBarProps {
  mode: 'home' | 'project';
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  uiModeLabel: string;
  demoDateLabel?: string;
  alertCount?: number;
  hasUnreadNotifications?: boolean;
  onSearchClick?: () => void;
  onAlertsClick?: () => void;
  onCopilotClick?: () => void;
  onNotificationsClick?: () => void;
}

/**
 * Exact Figma component: TopBar (nodes 66:1603 Project view & 66:1703 Home view)
 * Shows live mode label ("Team view" / "Client view" from /me) alongside frozen demo date (D-50, D-72).
 */
export function TopBar({
  mode,
  title = 'Home',
  breadcrumbs = [],
  uiModeLabel,
  demoDateLabel = 'Demo date: Dec 11, 2026',
  alertCount = 0,
  hasUnreadNotifications = false,
  onSearchClick,
  onAlertsClick,
  onCopilotClick,
  onNotificationsClick,
}: TopBarProps) {
  return (
    <header className="flex h-[72px] w-full shrink-0 items-center justify-between border-b border-solid border-border bg-page px-[var(--space-48)]">
      {mode === 'home' ? (
        <span className="font-ui-16 whitespace-nowrap text-ink">{title}</span>
      ) : (
        <Breadcrumb items={breadcrumbs} />
      )}

      <div className="flex shrink-0 items-center gap-[var(--space-16)]">
        <span className="font-ui-14 whitespace-nowrap text-secondary">
          {uiModeLabel} · {demoDateLabel}
        </span>

        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Search"
          className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <img src="/assets/icons/lucide-search.svg" alt="" width={20} height={20} />
        </button>

        <button
          type="button"
          onClick={onAlertsClick}
          aria-label={alertCount > 0 ? `Alerts (${alertCount} open)` : 'Alerts'}
          className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <img src="/assets/icons/lucide-bell.svg" alt="" width={20} height={20} />
          {alertCount > 0 && (
            <span className="pointer-events-none absolute left-[22px] top-0">
              <CountBadge count={alertCount} />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onCopilotClick}
          className="flex h-[40px] w-[160px] shrink-0 items-center justify-center gap-[var(--space-8)] rounded-control bg-button-secondary px-[var(--space-16)] transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <img src="/assets/icons/lucide-sparkles.svg" alt="" width={20} height={20} />
          <span className="font-ui-16 whitespace-nowrap text-ink">Copilot</span>
          <AiLabel />
        </button>

        <button
          type="button"
          onClick={onNotificationsClick}
          aria-label={hasUnreadNotifications ? 'Notifications (unread)' : 'Notifications'}
          className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <img src="/assets/icons/lucide-inbox.svg" alt="" width={20} height={20} />
          {hasUnreadNotifications && (
            <img
              src="/assets/icons/unread-notification.svg"
              alt=""
              width={8}
              height={8}
              className="pointer-events-none absolute left-[28px] top-[6px]"
            />
          )}
        </button>
      </div>
    </header>
  );
}
