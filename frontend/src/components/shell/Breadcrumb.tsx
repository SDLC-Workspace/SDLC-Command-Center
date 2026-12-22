import { Fragment } from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Exact Figma component: Breadcrumb (node 18:459) with safe ellipsis truncation (Step 10 Part A #3).
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex h-[24px] min-w-0 max-w-full items-center gap-[var(--space-8)] overflow-hidden">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <span className="relative inline-flex size-[16px] shrink-0 items-center justify-center">
                <img
                  src="/assets/icons/lucide-chevron-right.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </span>
            )}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                title={item.label}
                className={`font-ui-16 min-w-0 truncate whitespace-nowrap text-secondary hover:text-ink transition-colors ${
                  idx === 0 ? 'max-w-[200px] shrink' : 'max-w-[160px] shrink'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                title={item.label}
                className={`font-ui-16 min-w-0 truncate whitespace-nowrap ${
                  isLast ? 'text-ink' : 'text-secondary'
                }`}
                aria-current={isLast ? 'page' : undefined}
              >
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
