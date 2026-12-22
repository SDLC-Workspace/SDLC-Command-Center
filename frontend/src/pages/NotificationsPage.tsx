import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  useMarkAllReadMutation,
  useMarkNotificationReadMutation,
  useNotificationsQuery,
} from '../api/queries';
import type { NotificationItemDto } from '../api/types';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  SegmentedControl,
  Skeleton,
  SkeletonCard,
  useToast,
} from '../components/ui';

function dayBucket(eventDate: string, demoDate: string): 'Today' | 'Yesterday' | 'Earlier' {
  if (eventDate >= demoDate) return 'Today';
  const dm = new Date(`${demoDate}T00:00:00.000Z`).getTime();
  const ev = new Date(`${eventDate}T00:00:00.000Z`).getTime();
  const diffDays = Math.round((dm - ev) / 86_400_000);
  if (diffDays === 1) return 'Yesterday';
  return 'Earlier';
}

/**
 * S22 Notifications page (Figma 150:4328).
 * Segmented filter (All / Unread / Mentions), grouped by day relative to demoDate.
 */
export function NotificationsPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<'all' | 'unread' | 'mentions'>('all');
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [extraItems, setExtraItems] = useState<NotificationItemDto[]>([]);

  const query = useNotificationsQuery(filter, 30, cursor, true);
  const markRead = useMarkNotificationReadMutation();
  const markAll = useMarkAllReadMutation();

  const handleFilterChange = (val: string) => {
    setFilter(val as 'all' | 'unread' | 'mentions');
    setCursor(undefined);
    setExtraItems([]);
  };

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="home" title="Notifications">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[240px]" />
          <SkeletonCard rows={5} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    return (
      <WorkspaceLayout mode="home" title="Notifications">
        <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
      </WorkspaceLayout>
    );
  }

  const demoDate = query.data?.demoDate ?? '2026-12-11';
  const unreadCount = query.data?.unreadCount ?? 0;
  const currentItems = query.data?.items ?? [];
  const mergedMap = new Map<string, NotificationItemDto>();
  for (const it of [...extraItems, ...currentItems]) mergedMap.set(it.id, it);
  const items = [...mergedMap.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const groups: Array<{ label: 'Today' | 'Yesterday' | 'Earlier'; rows: NotificationItemDto[] }> = [
    { label: 'Today', rows: [] },
    { label: 'Yesterday', rows: [] },
    { label: 'Earlier', rows: [] },
  ];
  for (const n of items) {
    const b = dayBucket(n.eventDate, demoDate);
    groups.find((g) => g.label === b)!.rows.push(n);
  }
  const nonEmptyGroups = groups.filter((g) => g.rows.length > 0);

  return (
    <WorkspaceLayout mode="home" title="Notifications">
      <div className="flex w-full max-w-[920px] flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <h1 className="font-h1 text-ink">Notifications</h1>
          {query.data?.hasPersona && (
            <Button
              variant="secondary"
              size="s"
              disabled={unreadCount === 0 || markAll.isPending}
              onClick={async () => {
                await markAll.mutateAsync();
                showToast('All notifications marked read.', 'success');
              }}
            >
              Mark all read
            </Button>
          )}
        </div>

        <div className="w-fit">
          <SegmentedControl
            ariaLabel="Filter notifications"
            value={filter}
            onChange={handleFilterChange}
            options={[
              { value: 'all', label: 'All' },
              { value: 'unread', label: 'Unread' },
              { value: 'mentions', label: 'Mentions' },
            ]}
          />
        </div>

        {!query.data?.hasPersona ? (
          <EmptyState
            title="Switch to a persona to view notifications."
            description="Notifications belong to an active persona. Use the account menu in the sidebar to view as a team member or client."
          />
        ) : nonEmptyGroups.length === 0 ? (
          <EmptyState
            title="You're all caught up."
            description={
              filter === 'unread'
                ? 'No unread notifications right now.'
                : filter === 'mentions'
                ? 'No @mentions yet.'
                : 'Notifications from approvals, mentions, tasks, and alerts will appear here.'
            }
          />
        ) : (
          <div className="flex flex-col gap-[var(--space-24)]">
            {nonEmptyGroups.map((group) => (
              <section key={group.label} className="flex flex-col gap-[12px]">
                <h2 className="font-ui-20 text-ink">{group.label}</h2>
                <div className="overflow-hidden rounded-card border border-solid border-border bg-page divide-y divide-border">
                  {group.rows.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        if (n.isUnread) void markRead.mutateAsync(n.id);
                        if (n.deepLink) navigate(n.deepLink);
                      }}
                      className={`flex w-full items-center gap-[12px] px-[var(--space-16)] py-[var(--space-16)] text-left transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink ${
                        n.isUnread ? 'bg-section' : 'bg-page'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-[8px] shrink-0 rounded-full ${
                          n.isUnread ? 'bg-success' : 'bg-transparent'
                        }`}
                      />
                      <span className={`min-w-0 flex-1 font-ui-14 ${n.isUnread ? 'text-ink font-medium' : 'text-secondary'}`}>
                        {n.title}
                      </span>
                      {n.isUnread && <span className="sr-only">Unread</span>}
                    </button>
                  ))}
                </div>
              </section>
            ))}

            {query.data?.nextCursor && (
              <div>
                <Button
                  variant="secondary"
                  size="s"
                  onClick={() => {
                    setExtraItems(items);
                    setCursor(query.data!.nextCursor ?? undefined);
                  }}
                >
                  Load more
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
