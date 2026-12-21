import {
  FileArchive,
  FileCode2,
  FileImage,
  FileSpreadsheet,
  FileText,
  Globe,
  Link2,
  RotateCw,
  X,
} from 'lucide-react';
import { getInitials } from '../../lib/api';
import { RoleChip } from './Chips';
import { ProgressBar } from './Progress';

export function UserAvatar({
  name,
  initials,
  size = 32,
  former = false,
}: {
  name: string;
  initials?: string;
  size?: 24 | 32 | 40;
  former?: boolean;
}) {
  const dim = size === 40 ? 'size-[40px] text-[14px]' : size === 24 ? 'size-[24px] text-[12px]' : 'size-[32px] text-[12px]';
  const text = initials ?? getInitials(name);
  return (
    <span
      title={former ? `${name} (former member)` : name}
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-border font-ui font-medium text-ink ${dim} ${
        former ? 'border border-dashed border-border-input' : ''
      }`}
    >
      {text}
    </span>
  );
}

export function AvatarGroup({ names, max = 4 }: { names: string[]; max?: number }) {
  const shown = names.slice(0, max);
  const rest = names.length - shown.length;
  return (
    <div className="flex items-center">
      {shown.map((name, idx) => (
        <span key={`${name}-${idx}`} className={idx > 0 ? '-ml-[8px]' : ''}>
          <UserAvatar name={name} size={24} />
        </span>
      ))}
      {rest > 0 && (
        <span className="-ml-[8px] inline-flex size-[24px] items-center justify-center rounded-full border border-solid border-page bg-neutral-tint font-ui-12 text-secondary">
          +{rest}
        </span>
      )}
    </div>
  );
}

export function MemberRow({
  name,
  role,
  detail,
}: {
  name: string;
  role: string;
  detail?: string | null;
}) {
  return (
    <div className="flex w-full items-center gap-[12px] py-[var(--space-8)]">
      <UserAvatar name={name} size={32} />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-ui text-[14px] font-medium leading-[20px] text-ink">{name}</span>
        <div className="flex flex-wrap items-center gap-[6px]">
          <span className="truncate font-ui-12 text-secondary">{detail ?? role}</span>
        </div>
      </div>
      <RoleChip role={role} />
    </div>
  );
}

export type FileKind = 'image' | 'pdf' | 'docx' | 'markdown' | 'zip' | 'figma' | 'environment' | 'sheet';

export function FileThumbnail({ kind, compact = false }: { kind: FileKind; compact?: boolean }) {
  const Icon = {
    image: FileImage,
    pdf: FileText,
    docx: FileText,
    markdown: FileCode2,
    zip: FileArchive,
    figma: Link2,
    environment: Globe,
    sheet: FileSpreadsheet,
  }[kind];

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-control bg-section text-secondary ${
        compact ? 'size-[40px]' : 'h-[72px] w-[96px]'
      }`}
    >
      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

export function UploadRow({
  name,
  sizeLabel,
  progress,
  state,
  onCancel,
  onRetry,
}: {
  name: string;
  sizeLabel: string;
  progress: number;
  state: 'uploading' | 'failed' | 'done';
  onCancel?: () => void;
  onRetry?: () => void;
}) {
  return (
    <div className="flex w-full items-center gap-[12px] rounded-control border border-solid border-border bg-page p-[12px]">
      <FileThumbnail kind="markdown" compact />
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
        <div className="flex items-center justify-between gap-[var(--space-8)]">
          <span className="truncate font-ui-14 text-ink">{name}</span>
          <span className="shrink-0 font-ui-12 text-secondary">{sizeLabel}</span>
        </div>
        {state === 'uploading' && <ProgressBar value={progress} />}
        {state === 'failed' && <span className="font-ui-12 text-danger-text">Upload failed.</span>}
        {state === 'done' && <span className="font-ui-12 text-success-text">Uploaded</span>}
      </div>
      {state === 'failed' && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          aria-label="Retry upload"
          className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover"
        >
          <RotateCw size={16} strokeWidth={1.5} />
        </button>
      )}
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel upload"
          className="inline-flex size-[32px] items-center justify-center rounded-control text-secondary hover:bg-hover"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}

