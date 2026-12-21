import { useEffect, useRef, type ReactNode } from 'react';
import { LABELS } from '../../config/labels';

interface BannerProps {
  tone: 'danger' | 'info' | 'neutral';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  focusOnMount?: boolean;
  role?: 'alert' | 'status';
  className?: string;
  children?: ReactNode;
}

/**
 * Based on Figma Banner component (S01 Login / error node 36:2182).
 * Info tone uses neutral editorial tokens (no unapproved hue) for persona-switch banner (deviation documented).
 */
export function Banner({
  tone,
  message,
  actionLabel,
  onAction,
  focusOnMount = false,
  role,
  className = '',
}: BannerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusOnMount) ref.current?.focus();
  }, [focusOnMount, message]);

  const bgClass = tone === 'danger' ? 'bg-danger-tint' : 'bg-section';
  const textClass = tone === 'danger' ? 'text-danger-text' : 'text-ink';
  const computedRole = role ?? (tone === 'danger' ? 'alert' : 'status');

  return (
    <div
      ref={ref}
      tabIndex={focusOnMount ? -1 : undefined}
      role={computedRole}
      aria-live={tone === 'danger' ? 'assertive' : 'polite'}
      className={`flex w-full items-center gap-[var(--space-16)] rounded-card border border-solid border-border p-[var(--space-16)] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${bgClass} ${className}`}
    >
      {tone === 'danger' ? (
        <img
          src="/assets/icons/lucide-octagon-alert.svg"
          alt=""
          width={20}
          height={20}
          className="shrink-0"
        />
      ) : (
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-ink"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      )}
      <p className={`min-w-0 flex-1 font-ui-16 ${textClass}`}>{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="flex h-[40px] shrink-0 items-center justify-center rounded-control border border-solid border-border bg-page px-[var(--space-16)] font-ui text-[14px] font-medium leading-[20px] text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {actionLabel || LABELS.returnToAccount}
        </button>
      )}
    </div>
  );
}
