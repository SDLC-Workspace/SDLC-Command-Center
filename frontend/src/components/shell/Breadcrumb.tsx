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
 * Exact Figma component: Breadcrumb (node 18:459)
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex h-[24px] shrink-0 items-center gap-[var(--space-8)]">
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
                className="font-ui-16 whitespace-nowrap text-secondary hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`font-ui-16 whitespace-nowrap ${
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
