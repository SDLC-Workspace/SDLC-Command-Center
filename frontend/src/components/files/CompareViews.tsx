import { useEffect, useMemo, useState } from 'react';
import { diffLines } from 'diff';
import { ArrowLeftRight, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../auth/AuthProvider';
import { Button, ModalDialog, NeutralChip, SkeletonCard } from '../ui';
import type { SignedUrlInfo } from './FileViewer';

/**
 * S18 Image Compare modal matching Figma frame 147:1948.
 * Supports mouse/touch drag AND accessible keyboard range slider (0..100%).
 */
export function ImageCompareModal({
  open,
  onOpenChange,
  title,
  older,
  newer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  older: { id: string; label: string; fileName?: string | null };
  newer: { id: string; label: string; fileName?: string | null };
}) {
  if (!open) return null;
  return (
    <ImageCompareInner
      key={`${older.id}:${newer.id}`}
      onOpenChange={onOpenChange}
      title={title}
      older={older}
      newer={newer}
    />
  );
}

function ImageCompareInner({
  onOpenChange,
  title,
  older,
  newer,
}: {
  onOpenChange: (open: boolean) => void;
  title: string;
  older: { id: string; label: string; fileName?: string | null };
  newer: { id: string; label: string; fileName?: string | null };
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const [slider, setSlider] = useState(50);
  const [urls, setUrls] = useState<{ oldUrl: string; newUrl: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    Promise.all([
      apiFetch<SignedUrlInfo>(`/files/${encodeURIComponent(older.id)}/url`, { token }),
      apiFetch<SignedUrlInfo>(`/files/${encodeURIComponent(newer.id)}/url`, { token }),
    ])
      .then(([a, b]) => {
        if (!cancelled) setUrls({ oldUrl: a.url, newUrl: b.url });
      })
      .catch(() => {
        if (!cancelled) setError('Could not load signed image URLs for comparison.');
      });
    return () => {
      cancelled = true;
    };
  }, [token, older.id, newer.id]);

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={title}
      description="Image comparison"
      width="lg"
      footer={
        <>
          {urls && (
            <Button
              variant="secondary"
              leadingIcon={<Download size={14} strokeWidth={1.5} aria-hidden="true" />}
              onClick={() => window.open(urls.newUrl, '_blank', 'noopener,noreferrer')}
            >
              Download {newer.label}
            </Button>
          )}
          <Button variant="primary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-[8px]">
        <NeutralChip label={older.label} />
        <span className="inline-flex h-[24px] items-center rounded-chip bg-success-tint px-[10px] font-ui-12 font-medium text-success-text">
          {newer.label}
        </span>
      </div>

      {error ? (
        <p className="font-ui-14 text-danger-text">{error}</p>
      ) : !urls ? (
        <SkeletonCard rows={5} />
      ) : (
        <div className="flex flex-col gap-[12px]">
          <div className="relative h-[420px] w-full select-none overflow-hidden rounded-card border border-solid border-border bg-section">
            {/* Older (left base) */}
            <img
              src={urls.oldUrl}
              alt={`${title} ${older.label}`}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />
            {/* Newer (right clipped) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 0 0 ${slider}%)` }}
            >
              <img
                src={urls.newUrl}
                alt={`${title} ${newer.label}`}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Divider line & handle */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-[2px] bg-ink"
              style={{ left: `${slider}%` }}
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-1/2 flex size-[36px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-solid border-border bg-page text-ink">
                <ArrowLeftRight size={16} strokeWidth={1.5} />
              </span>
            </div>

            {/* Accessible full-area range slider (mouse drag + keyboard Left/Right) */}
            <input
              type="range"
              min={0}
              max={100}
              value={slider}
              aria-label={`Compare ${older.label} and ${newer.label}`}
              onChange={(e) => setSlider(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            />

            <span className="pointer-events-none absolute bottom-[12px] left-[12px] rounded-chip bg-ink px-[10px] py-[2px] font-ui-12 text-page">
              {older.label}
            </span>
            <span className="pointer-events-none absolute bottom-[12px] right-[12px] rounded-chip bg-ink px-[10px] py-[2px] font-ui-12 text-page">
              {newer.label}
            </span>
          </div>
          <p className="font-ui-12 text-secondary tabular-nums">
            Split position: {slider}% (use Left/Right arrow keys or drag slider)
          </p>
        </div>
      )}
    </ModalDialog>
  );
}

interface DiffRow {
  kind: 'same' | 'removed' | 'added';
  leftText: string;
  rightText: string;
  isChangeStart: boolean;
}

/**
 * S18 Text Diff modal matching Figma frame 147:2105.
 * Uses jsdiff (diffLines); removed/added lines carry both "−" / "+" symbols AND accessible tint colors.
 */
export function TextDiffModal({
  open,
  onOpenChange,
  title,
  olderLabel,
  newerLabel,
  olderMarkdown,
  newerMarkdown,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  olderLabel: string;
  newerLabel: string;
  olderMarkdown: string;
  newerMarkdown: string;
}) {
  const [changeIdx, setChangeIdx] = useState(0);

  const { rows, changeIndices } = useMemo(() => {
    const parts = diffLines(olderMarkdown, newerMarkdown);
    const out: DiffRow[] = [];
    const indices: number[] = [];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const next = parts[i + 1];
      const lines = part.value.replace(/\n$/, '').split('\n');

      if (part.removed && next?.added) {
        const rightLines = next.value.replace(/\n$/, '').split('\n');
        const maxLen = Math.max(lines.length, rightLines.length);
        indices.push(out.length);
        for (let r = 0; r < maxLen; r++) {
          const l = lines[r];
          const rt = rightLines[r];
          out.push({
            kind: l !== undefined && rt !== undefined ? 'added' : l !== undefined ? 'removed' : 'added',
            leftText: l ?? '',
            rightText: rt ?? '',
            isChangeStart: r === 0,
          });
        }
        i += 1;
        continue;
      }

      if (part.removed) {
        indices.push(out.length);
        for (let r = 0; r < lines.length; r++) {
          out.push({ kind: 'removed', leftText: lines[r], rightText: '', isChangeStart: r === 0 });
        }
      } else if (part.added) {
        indices.push(out.length);
        for (let r = 0; r < lines.length; r++) {
          out.push({ kind: 'added', leftText: '', rightText: lines[r], isChangeStart: r === 0 });
        }
      } else {
        for (const line of lines) {
          out.push({ kind: 'same', leftText: line, rightText: line, isChangeStart: false });
        }
      }
    }
    return { rows: out, changeIndices: indices };
  }, [olderMarkdown, newerMarkdown]);

  const jumpTo = (nextPos: number) => {
    if (changeIndices.length === 0) return;
    const wrapped = (nextPos + changeIndices.length) % changeIndices.length;
    setChangeIdx(wrapped);
    const el = document.getElementById(`diff-change-${changeIndices[wrapped]}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  if (!open) return null;

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={title}
      description="Text comparison"
      width="lg"
      footer={
        <>
          <Button
            variant="secondary"
            size="s"
            disabled={changeIndices.length === 0}
            leadingIcon={<ChevronLeft size={14} strokeWidth={1.5} aria-hidden="true" />}
            onClick={() => jumpTo(changeIdx - 1)}
          >
            Previous change
          </Button>
          <Button
            variant="secondary"
            size="s"
            disabled={changeIndices.length === 0}
            onClick={() => jumpTo(changeIdx + 1)}
          >
            Next change
            <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </>
      }
    >
      <div className="max-h-[500px] overflow-auto rounded-card border border-solid border-border bg-page">
        <div className="grid grid-cols-2 border-b border-solid border-border bg-section font-ui-12 text-secondary">
          <div className="flex items-center gap-[8px] border-r border-solid border-border px-[12px] py-[8px]">
            <NeutralChip label={olderLabel} />
            <span>Previous version</span>
          </div>
          <div className="flex items-center gap-[8px] px-[12px] py-[8px]">
            <span className="inline-flex h-[24px] items-center rounded-chip bg-success-tint px-[10px] font-ui-12 font-medium text-success-text">
              {newerLabel}
            </span>
            <span>Updated version</span>
          </div>
        </div>
        <div className="divide-y divide-border font-ui-12 leading-[20px]">
          {rows.map((row, idx) => {
            const hasLeftRemoved = row.leftText !== '' && row.kind !== 'same';
            const hasRightAdded = row.rightText !== '' && row.kind !== 'same';
            return (
              <div
                key={idx}
                id={row.isChangeStart ? `diff-change-${idx}` : undefined}
                className="grid grid-cols-2"
              >
                <div
                  className={`flex gap-[8px] whitespace-pre-wrap break-words border-r border-solid border-border px-[12px] py-[6px] ${
                    hasLeftRemoved ? 'bg-danger-tint text-danger-text' : row.kind !== 'same' ? 'bg-section text-secondary' : 'text-ink'
                  }`}
                >
                  <span aria-hidden="true" className="w-[12px] shrink-0 select-none font-medium">
                    {hasLeftRemoved ? '−' : ''}
                  </span>
                  <span>{row.leftText}</span>
                </div>
                <div
                  className={`flex gap-[8px] whitespace-pre-wrap break-words px-[12px] py-[6px] ${
                    hasRightAdded ? 'bg-success-tint text-success-text' : row.kind !== 'same' ? 'bg-section text-secondary' : 'text-ink'
                  }`}
                >
                  <span aria-hidden="true" className="w-[12px] shrink-0 select-none font-medium">
                    {hasRightAdded ? '+' : ''}
                  </span>
                  <span>{row.rightText}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-[8px]">
        <span className="rounded-chip bg-danger-tint px-[10px] py-[2px] font-ui-12 text-danger-text">
          − Removed
        </span>
        <span className="rounded-chip bg-success-tint px-[10px] py-[2px] font-ui-12 text-success-text">
          + Added
        </span>
        <span className="font-ui-12 text-secondary tabular-nums">
          {changeIndices.length} change block(s)
        </span>
      </div>
    </ModalDialog>
  );
}
