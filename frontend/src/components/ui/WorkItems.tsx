import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Info, TriangleAlert } from 'lucide-react';
import { formatShortDate, isOverdue } from '../../lib/format';
import { NeutralChip, SeverityChip, StatusChip, VisibilityChip } from './Chips';
import { FileThumbnail, UserAvatar, type FileKind } from './PeopleFiles';

export function AttentionRow({
  kind,
  title,
  subtitle,
  severity,
  to,
}: {
  kind: 'pending_approval' | 'alert' | 'overdue_task' | 'note';
  title: string;
  subtitle?: string | null;
  severity?: 'low' | 'medium' | 'high';
  to?: string;
}) {
  const Icon = kind === 'pending_approval' ? Check : kind === 'overdue_task' ? Clock : kind === 'note' ? Info : TriangleAlert;
  const content = (
    <>
      <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-section text-ink">
        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-ui-14 font-medium text-ink">{title}</span>
        {subtitle && <span className="truncate font-ui-12 text-secondary">{subtitle}</span>}
      </div>
      {kind === 'pending_approval' ? (
        <StatusChip status="under_review" />
      ) : kind === 'overdue_task' ? (
        <NeutralChip label="Overdue" tone="danger" />
      ) : kind === 'note' ? (
        <NeutralChip label="Note" />
      ) : (
        <SeverityChip severity={severity ?? 'medium'} />
      )}
    </>
  );

  const cls = 'flex w-full items-center gap-[12px] py-[12px] transition-colors';
  if (to) {
    return (
      <Link to={to} className={`${cls} rounded-control px-[var(--space-8)] -mx-[var(--space-8)] hover:bg-hover`}>
        {content}
      </Link>
    );
  }
  return <div className={cls}>{content}</div>;
}

export function CompactAlertRow({
  severity,
  title,
  moduleName,
  to,
}: {
  severity: 'low' | 'medium' | 'high';
  title: string;
  moduleName?: string | null;
  to?: string;
}) {
  const body = (
    <div className="flex w-full flex-col gap-[6px] rounded-control border border-solid border-border bg-page p-[12px] transition-colors hover:bg-section">
      <div className="flex items-start gap-[var(--space-8)]">
        <SeverityChip severity={severity} />
        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="font-ui-14 font-medium text-ink">{title}</span>
          {moduleName && <span className="font-ui-12 text-secondary">{moduleName}</span>}
        </div>
      </div>
    </div>
  );
  if (to) {
    return (
      <Link to={to} className="block w-full rounded-control focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
        {body}
      </Link>
    );
  }
  return body;
}

export function DeadlineRow({
  dueDate,
  title,
  moduleName,
  demoDate,
}: {
  dueDate: string | null;
  title: string;
  moduleName?: string | null;
  demoDate?: string | null;
}) {
  const overdue = isOverdue(dueDate, demoDate);
  return (
    <div className="flex w-full items-center gap-[12px] rounded-control border border-solid border-border bg-page px-[12px] py-[10px]">
      <span
        className={`w-[56px] shrink-0 font-ui-12 tabular-nums ${
          overdue ? 'text-danger-text' : 'text-secondary'
        }`}
      >
        {formatShortDate(dueDate)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-ui-14 font-medium text-ink">{title}</span>
        {moduleName && <span className="truncate font-ui-12 text-secondary">{moduleName}</span>}
      </div>
    </div>
  );
}

export function ActivityRow({
  actorName,
  summary,
  eventDate,
}: {
  actorName: string | null;
  summary: string;
  eventDate: string | null;
}) {
  return (
    <div className="flex w-full min-w-0 items-start gap-[12px] rounded-control border border-solid border-border bg-page p-[12px]">
      <UserAvatar name={actorName ?? 'System'} size={32} />
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <p className="break-words font-ui-14 text-ink">{summary}</p>
        <span className="font-ui-12 text-secondary tabular-nums">{formatShortDate(eventDate)}</span>
      </div>
    </div>
  );
}

export function CompactDocumentCard({
  title,
  status,
  visibility,
  kind = 'markdown',
  meta,
}: {
  title: string;
  status?: string | null;
  visibility: 'internal' | 'shared';
  kind?: FileKind;
  meta?: string;
}) {
  return (
    <div className="flex w-full min-w-0 items-start gap-[12px] overflow-hidden rounded-control border border-solid border-border bg-page p-[12px]">
      <FileThumbnail kind={kind} compact />
      <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
        <span className="truncate font-ui-14 font-medium text-ink">{title}</span>
        <div className="flex min-w-0 flex-wrap items-center gap-[6px]">
          {meta && <span className="font-ui-12 text-secondary">{meta}</span>}
          {status && (
            <NeutralChip label={status.replace(/_/g, ' ')} />
          )}
          <VisibilityChip visibility={visibility} />
        </div>
      </div>
    </div>
  );
}

export function MilestoneRow({
  date,
  title,
  status,
  scope,
  action,
}: {
  date: string;
  title: string;
  status: 'open' | 'done' | 'missed';
  scope?: 'phase' | 'project';
  action?: ReactNode;
}) {
  return (
    <div className="flex w-full items-center gap-[12px] rounded-control border border-solid border-border bg-page px-[12px] py-[10px]">
      <span className="w-[56px] shrink-0 rounded-[6px] bg-section px-[6px] py-[4px] text-center font-ui-12 text-ink tabular-nums">
        {formatShortDate(date)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-ui-14 font-medium text-ink">{title}</span>
        {scope && <span className="font-ui-12 text-secondary">{scope === 'project' ? 'Project milestone' : 'Phase milestone'}</span>}
      </div>
      <StatusChip status={status === 'done' ? 'completed' : status === 'missed' ? 'blocked' : 'in_progress'} label={status === 'done' ? 'Done' : status === 'missed' ? 'Missed' : 'Open'} />
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
