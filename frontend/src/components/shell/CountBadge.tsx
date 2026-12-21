/**
 * Exact Figma component: CountBadge (node 14:192, tone=Alert)
 */
interface CountBadgeProps {
  count: number;
}

export function CountBadge({ count }: CountBadgeProps) {
  return (
    <span className="inline-flex size-[20px] shrink-0 items-center justify-center rounded-chip bg-danger-tint">
      <span className="font-ui-12 tabular-nums whitespace-nowrap text-danger-text">
        {count}
      </span>
    </span>
  );
}
