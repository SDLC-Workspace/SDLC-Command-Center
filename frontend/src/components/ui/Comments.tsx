import { FileText } from 'lucide-react';
import { formatShortDate } from '../../lib/format';
import { RoleChip, VisibilityChip } from './Chips';
import { UserAvatar } from './PeopleFiles';

export function CommentItem({
  authorName,
  authorRole,
  postedDate,
  body,
  visibility,
  isReply = false,
}: {
  authorName: string | null;
  authorRole?: string | null;
  postedDate: string | null;
  body: string;
  visibility: 'internal' | 'shared';
  isReply?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-[var(--space-8)] ${isReply ? 'ml-[40px] border-l border-solid border-border pl-[var(--space-16)]' : ''}`}>
      <div className="flex items-start gap-[12px]">
        <UserAvatar name={authorName ?? 'Member'} size={32} />
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
          <div className="flex flex-wrap items-center gap-[var(--space-8)]">
            <span className="font-ui-14 font-medium text-ink">{authorName ?? 'Member'}</span>
            {authorRole && <RoleChip role={authorRole} />}
            <span className="font-ui-12 text-secondary tabular-nums">{formatShortDate(postedDate)}</span>
            <VisibilityChip visibility={visibility} />
          </div>
          <p className="font-ui-16 text-ink whitespace-pre-wrap">{body}</p>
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

