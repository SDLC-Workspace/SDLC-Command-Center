/**
 * Exact Figma component: ai-label (node 14:200)
 */
export function AiLabel({ label = 'AI' }: { label?: string }) {
  return (
    <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] rounded-[6px] border border-solid border-border bg-section px-[var(--space-8)]">
      <span className="font-ui-12 whitespace-nowrap text-ink">{label}</span>
    </span>
  );
}
