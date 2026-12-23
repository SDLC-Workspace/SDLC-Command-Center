import { ClipboardCheck, Lock, OctagonAlert, WifiOff } from 'lucide-react';
import { LABELS } from '../../config/labels';
import { Button } from './Button';
import { ModalDialog } from './Overlays';

export function Skeleton({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`rounded-[6px] bg-hover ${className}`} />;
}

export function SkeletonCard({ rows = 4 }: { rows?: number }) {
  return (
    <div className="flex w-full flex-col gap-[12px] rounded-card border border-solid border-border bg-page p-[var(--space-24)]">
      <Skeleton className="h-[24px] w-[40%]" />
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-[16px] w-full" />
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  actionTooltip,
  actionDisabled,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionTooltip?: string;
  actionDisabled?: boolean;
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-[12px] rounded-card border border-solid border-border bg-page px-[var(--space-24)] py-[var(--space-48)] text-center">
      <span className="flex size-[48px] items-center justify-center rounded-full bg-section text-secondary">
        <ClipboardCheck size={24} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="font-ui-20 text-ink">{title}</h3>
      <p className="max-w-[420px] font-ui-14 text-secondary">{description}</p>
      {actionLabel && (
        <div className="pt-[var(--space-4)]">
          <Button
            variant="secondary"
            size="m"
            disabled={actionDisabled}
            tooltip={actionTooltip}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong.',
  requestId,
  onRetry,
}: {
  title?: string;
  requestId?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex w-full flex-col items-center justify-center gap-[12px] rounded-card border border-solid border-border bg-page px-[var(--space-24)] py-[var(--space-48)] text-center"
    >
      <span className="flex size-[48px] items-center justify-center rounded-full bg-danger-tint text-danger-text">
        <OctagonAlert size={24} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="font-ui-20 text-ink">{title}</h3>
      {onRetry && (
        <Button variant="secondary" size="m" onClick={onRetry}>
          Try again
        </Button>
      )}
      <p className="font-ui-12 text-secondary tabular-nums">Request ID: {requestId ?? 'Unavailable'}</p>
    </div>
  );
}

export function PermissionDeniedState({ onBack }: { onBack?: () => void }) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-[12px] rounded-card border border-solid border-border bg-page px-[var(--space-24)] py-[var(--space-48)] text-center">
      <span className="flex size-[48px] items-center justify-center rounded-full bg-section text-secondary">
        <Lock size={24} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="font-ui-20 text-ink">You don&apos;t have access to this.</h3>
      <p className="font-ui-14 text-secondary">Ask a project manager if you need it.</p>
      {onBack && (
        <Button variant="ghost" size="m" onClick={onBack}>
          Go back
        </Button>
      )}
    </div>
  );
}

export function ArchivedBanner({
  canRestore = false,
  onRestore,
  restorePending = false,
  message = LABELS.archivedBanner,
}: {
  canRestore?: boolean;
  onRestore?: () => void;
  restorePending?: boolean;
  message?: string;
}) {
  return (
    <div className="flex w-full items-center gap-[12px] rounded-card border border-solid border-border bg-section px-[var(--space-16)] py-[12px]">
      <Lock size={18} strokeWidth={1.5} className="shrink-0 text-secondary" aria-hidden="true" />
      <span className="min-w-0 flex-1 font-ui-14 text-ink">{message}</span>
      {canRestore && onRestore && (
        <Button variant="ghost" size="s" disabled={restorePending} onClick={onRestore}>
          {restorePending ? 'Restoring...' : 'Restore'}
        </Button>
      )}
    </div>
  );
}

export function OfflineBanner({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex w-full items-center gap-[12px] rounded-card border border-solid border-border bg-warning-tint px-[var(--space-16)] py-[12px]">
      <WifiOff size={18} strokeWidth={1.5} className="shrink-0 text-warning-text" aria-hidden="true" />
      <span className="min-w-0 flex-1 font-ui-14 text-warning-text">{LABELS.offlineBanner}</span>
      {onRetry && (
        <Button variant="ghost" size="s" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function ConflictDialog({
  open,
  onOpenChange,
  onReload,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReload: () => void;
}) {
  return (
    <ModalDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Someone else changed this."
      description="Reload to see their changes or review the differences."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Review differences
          </Button>
          <Button variant="primary" onClick={onReload}>
            Reload
          </Button>
        </>
      }
    >
      <p className="font-ui-14 text-secondary">Your unsaved edits have not been applied.</p>
    </ModalDialog>
  );
}

