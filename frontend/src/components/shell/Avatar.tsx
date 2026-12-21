/**
 * Exact Figma component: Avatar (node 39:1349)
 */
interface AvatarProps {
  initials: string;
}

export function Avatar({ initials }: AvatarProps) {
  return (
    <span
      className="inline-flex size-[32px] shrink-0 items-center justify-center rounded-chip bg-border"
      aria-hidden="true"
    >
      <span className="font-ui text-[14px] font-medium leading-[20px] whitespace-nowrap text-ink">
        {initials}
      </span>
    </span>
  );
}
