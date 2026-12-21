/**
 * Exact Figma component: CountBadge (node 14:192, tone=Alert | Neutral)
 */
interface CountBadgeProps {
  count: number;
  tone?: 'alert' | 'neutral';
}

export function CountBadge({ count, tone = 'alert' }: CountBadgeProps) {
  const bg = tone === 'neutral' ? 'bg-neutral-tint' : 'bg-danger-tint';
  const text = tone === 'neutral' ? 'text-secondary' : 'text-danger-text';
  return (
    <span className={`inline-flex h-[20px] min-w-[20px] shrink-0 items-center justify-center rounded-chip px-[4px] ${bg}`}>
      <span className={`font-ui-12 tabular-nums whitespace-nowrap ${text}`}>{count}</span>
    </span>
  );
}
