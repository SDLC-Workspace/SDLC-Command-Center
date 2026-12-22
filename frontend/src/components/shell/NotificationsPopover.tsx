import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Inbox } from 'lucide-react';
import {
  useMarkAllReadMutation,
  useMarkNotificationReadMutation,
  useNotificationsQuery,
  useUnreadCountQuery,
} from '../../api/queries';
import { Skeleton } from '../ui';

/**
 * S22 Notifications popover (Figma 150:3917).
 * 400px popover anchored to Inbox button in TopBar; polls unread count every 15s while tab visible.
 */
export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const unreadQ = useUnreadCountQuery(true);
  const listQ = useNotificationsQuery('all', 6, undefined, open);
  const markRead = useMarkNotificationReadMutation();
  const markAll = useMarkAllReadMutation();

  const hasUnread = Boolean(unreadQ.data?.hasUnread);
  const unreadCount = unreadQ.data?.unreadCount ?? 0;

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label={hasUnread ? `Notifications (${unreadCount} unread)` : 'Notifications'}
          className="relative flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Inbox size={20} strokeWidth={1.5} aria-hidden="true" />
          {hasUnread && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[8px] top-[8px] size-[8px] rounded-full bg-success"
            />
          )}
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="end"
          sideOffset={8}
          className="z-50 flex w-[400px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-card border border-solid border-border bg-page"
        >
          <div className="flex items-center justify-between border-b border-solid border-border px-[var(--space-16)] py-[12px]">
            <span className="font-ui-16 font-medium text-ink">Notifications</span>
            <button
              type="button"
              disabled={!hasUnread || markAll.isPending}
              onClick={() => void markAll.mutateAsync()}
              className="font-ui-14 text-ink underline-offset-2 hover:underline disabled:text-disabled disabled:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-[400px] overflow-y-auto">
            {listQ.isLoading && !listQ.data ? (
              <div className="flex flex-col gap-[8px] p-[var(--space-16)]">
                <Skeleton className="h-[36px] w-full" />
                <Skeleton className="h-[36px] w-full" />
                <Skeleton className="h-[36px] w-full" />
              </div>
            ) : listQ.isError ? (
              <p className="p-[var(--space-16)] font-ui-14 text-danger-text">Could not load notifications.</p>
            ) : !listQ.data?.hasPersona ? (
              <p className="p-[var(--space-16)] font-ui-14 text-secondary">
                Switch to a persona to view persona notifications.
              </p>
            ) : listQ.data.items.length === 0 ? (
              <p className="p-[var(--space-24)] text-center font-ui-14 text-secondary">No notifications yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {listQ.data.items.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (n.isUnread) void markRead.mutateAsync(n.id);
                        setOpen(false);
                        if (n.deepLink) navigate(n.deepLink);
                      }}
                      className={`flex w-full items-start gap-[10px] px-[var(--space-16)] py-[12px] text-left transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink ${
                        n.isUnread ? 'bg-section' : 'bg-page'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[7px] size-[6px] shrink-0 rounded-full ${
                          n.isUnread ? 'bg-success' : 'bg-transparent'
                        }`}
                      />
                      <span className={`min-w-0 flex-1 font-ui-14 leading-[20px] ${n.isUnread ? 'text-ink' : 'text-secondary'}`}>
                        {n.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex justify-center border-t border-solid border-border py-[12px]">
            <Link
              to="/notifications"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                navigate('/notifications');
              }}
              className="font-ui-14 font-medium text-ink underline hover:text-success-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              View all
            </Link>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
