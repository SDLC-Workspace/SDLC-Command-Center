import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Button } from './Button';

export function TableShell({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export function TableHeadRow({ children }: { children: ReactNode }) {
  return <tr className="h-[40px] border-b border-solid border-border bg-section">{children}</tr>;
}

export function TableHeaderCell({
  children,
  className = '',
  sortState,
  onSort,
}: {
  children: ReactNode;
  className?: string;
  sortState?: 'none' | 'asc' | 'desc';
  onSort?: () => void;
}) {
  return (
    <th
      scope="col"
      className={`whitespace-nowrap px-[var(--space-16)] font-ui-12 uppercase tracking-[0.04em] text-secondary ${className}`}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className="inline-flex items-center gap-[4px] uppercase tracking-[0.04em] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <span>{children}</span>
          {sortState === 'asc' ? (
            <ArrowUp size={12} strokeWidth={1.5} />
          ) : sortState === 'desc' ? (
            <ArrowDown size={12} strokeWidth={1.5} />
          ) : (
            <ArrowUpDown size={12} strokeWidth={1.5} />
          )}
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function TableBodyRow({
  selected = false,
  className = '',
  children,
}: {
  selected?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <tr
      className={`h-[48px] border-b border-solid border-border transition-colors last:border-b-0 ${
        selected ? 'border-l-2 border-l-success bg-hover' : 'hover:bg-hover'
      } ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`px-[var(--space-16)] font-ui-14 text-ink ${className}`}>{children}</td>;
}

export function TableFooter({
  countLabel,
  hasMore,
  loadingMore,
  onLoadMore,
}: {
  countLabel: string;
  hasMore?: boolean;
  loadingMore?: boolean;
  onLoadMore?: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between border-t border-solid border-border pt-[var(--space-16)]">
      <span className="font-ui-14 text-secondary tabular-nums">{countLabel}</span>
      {hasMore && onLoadMore && (
        <Button variant="secondary" size="s" loading={loadingMore} onClick={onLoadMore}>
          Load more
        </Button>
      )}
      <span className="w-[80px]" aria-hidden="true" />
    </div>
  );
}

