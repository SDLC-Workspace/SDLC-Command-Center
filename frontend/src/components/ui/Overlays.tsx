import type { ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Info, OctagonAlert, TriangleAlert, X } from 'lucide-react';
import { LABELS } from '../../config/labels';
import { AiLabel } from '../shell/AiLabel';

export function ModalDialog({
  open,
  onOpenChange,
  title,
  description,
  width = 'md',
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  width?: 'md' | 'lg';
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <DialogPrimitive.Content
          className={`fixed left-1/2 top-1/2 z-50 flex max-h-[90vh] w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-[var(--space-24)] overflow-y-auto rounded-dialog border border-solid border-border bg-page p-[var(--space-32)] ${
            width === 'lg' ? 'max-w-[720px]' : 'max-w-[560px]'
          }`}
        >
          <div className="flex items-start justify-between gap-[var(--space-16)]">
            <div className="flex flex-col gap-[var(--space-4)]">
              <DialogPrimitive.Title className="font-h3 text-ink">{title}</DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description className="font-ui-14 text-secondary">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="inline-flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X size={20} strokeWidth={1.5} />
            </DialogPrimitive.Close>
          </div>
          <div className="flex flex-col gap-[var(--space-16)]">{children}</div>
          {footer && <div className="flex items-center justify-end gap-[var(--space-8)]">{footer}</div>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function SlideOver({
  open,
  onOpenChange,
  title,
  width = 'lg',
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  width?: 'sm' | 'lg';
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <DialogPrimitive.Content
          className={`fixed bottom-0 right-0 top-0 z-50 flex w-full flex-col border-l border-solid border-border bg-page ${
            width === 'sm' ? 'max-w-[440px]' : 'max-w-[560px]'
          }`}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-solid border-border px-[var(--space-24)]">
            <DialogPrimitive.Title className="truncate font-ui-20 text-ink">{title}</DialogPrimitive.Title>
            <DialogPrimitive.Close
              aria-label="Close panel"
              className="inline-flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X size={20} strokeWidth={1.5} />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto p-[var(--space-24)]">{children}</div>
          {footer && (
            <div className="flex shrink-0 items-center justify-end gap-[var(--space-8)] border-t border-solid border-border p-[var(--space-16)]">
              {footer}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function PopoverMenu({
  trigger,
  align = 'end',
  children,
}: {
  trigger: ReactNode;
  align?: 'start' | 'center' | 'end';
  children: ReactNode;
}) {
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align={align}
          sideOffset={6}
          className="z-50 min-w-[240px] rounded-card border border-solid border-border bg-page p-[var(--space-8)]"
        >
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export function InlineBanner({
  tone = 'info',
  message,
  action,
}: {
  tone?: 'info' | 'warning' | 'danger' | 'preview';
  message: string;
  action?: ReactNode;
}) {
  const styles = {
    info: { bg: 'bg-section', text: 'text-ink', Icon: Info },
    warning: { bg: 'bg-warning-tint', text: 'text-warning-text', Icon: TriangleAlert },
    danger: { bg: 'bg-danger-tint', text: 'text-danger-text', Icon: OctagonAlert },
    preview: { bg: 'bg-section', text: 'text-ink', Icon: Info },
  }[tone];
  const { Icon } = styles;

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={`flex w-full items-center gap-[var(--space-16)] rounded-card border border-solid border-border p-[var(--space-16)] ${styles.bg}`}
    >
      {tone === 'preview' ? (
        <AiLabel label={LABELS.aiBadge} />
      ) : (
        <Icon size={20} strokeWidth={1.5} className={`shrink-0 ${styles.text}`} aria-hidden="true" />
      )}
      <p className={`min-w-0 flex-1 font-ui-14 ${styles.text}`}>{message}</p>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

