import type { ReactNode } from 'react';
import { FileText } from 'lucide-react';
import { formatShortDate } from '../../lib/format';
import { NeutralChip, RoleChip, VisibilityChip } from './Chips';
import { UserAvatar } from './PeopleFiles';

const MENTION_SPLIT_RE = /(@\[[^\]\r\n]+\]\([A-Za-z0-9_-]+\))/g;
const MENTION_PART_RE = /^@\[([^\]\r\n]+)\]\(([A-Za-z0-9_-]+)\)$/;

/**
 * Escaped plain-text renderer for comment bodies with `@[Name](personCode)` mention highlights.
 * Never uses dangerouslySetInnerHTML.
 */
function renderCommentBody(body: string): ReactNode[] {
  return body.split(MENTION_SPLIT_RE).map((part, idx) => {
    const m = MENTION_PART_RE.exec(part);
    if (m) {
      return (
        <span
          key={idx}
          className="inline rounded-[4px] bg-section px-[4px] font-medium text-ink"
          title={`@${m[2]}`}
        >
          @{m[1]}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function CommentItem({
  authorName,
  authorRole,
  postedDate,
  body,
  visibility,
  isReply = false,
  isDeleted = false,
  editedAt = null,
  resolvedAt = null,
  actions,
  children,
}: {
  authorName: string | null;
  authorRole?: string | null;
  postedDate: string | null;
  body: string;
  visibility: 'internal' | 'shared';
  isReply?: boolean;
  isDeleted?: boolean;
  editedAt?: string | null;
  resolvedAt?: string | null;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-[var(--space-8)] ${isReply ? 'ml-[40px] border-l border-solid border-border pl-[var(--space-16)]' : ''}`}>
      <div className="flex items-start gap-[12px]">
        <UserAvatar name={authorName ?? 'Member'} size={32} />
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-8)]">
            <div className="flex flex-wrap items-center gap-[var(--space-8)]">
              <span className="font-ui-14 font-medium text-ink">{authorName ?? 'Member'}</span>
              {authorRole && <RoleChip role={authorRole} />}
              <span className="font-ui-12 text-secondary tabular-nums">{formatShortDate(postedDate)}</span>
              {editedAt && !isDeleted && <span className="font-ui-12 text-secondary">(edited)</span>}
              {resolvedAt && !isDeleted && <NeutralChip label="Resolved" tone="neutral" />}
            </div>
            <VisibilityChip visibility={visibility} />
          </div>
          {isDeleted ? (
            <p className="font-ui-14 italic text-secondary">This comment was deleted.</p>
          ) : (
            <p className="whitespace-pre-wrap break-words font-ui-16 text-ink">{renderCommentBody(body)}</p>
          )}
          {actions && <div className="flex flex-wrap items-center gap-[var(--space-8)] pt-[var(--space-4)]">{actions}</div>}
          {children}
        </div>
      </div>
    </div>
  );
}

export function CitationChip({ title, onClick }: { title: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex max-w-[200px] items-center gap-[6px] rounded-control border border-solid border-border bg-page px-[var(--space-8)] py-[var(--space-4)] font-ui-12 text-ink transition-colors hover:bg-hover"
    >
      <FileText size={14} strokeWidth={1.5} className="shrink-0 text-secondary" aria-hidden="true" />
      <span className="truncate">{title}</span>
    </button>
  );
}
