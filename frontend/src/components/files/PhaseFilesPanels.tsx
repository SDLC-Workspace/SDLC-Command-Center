import { useState } from 'react';
import { ExternalLink, FileText, Frame, Image as ImageIcon, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  usePhaseArtifactsQuery,
  usePhaseEnvironmentsQuery,
} from '../../api/queries';
import { useAuth } from '../../auth/AuthProvider';
import { ApiError, apiFetch } from '../../lib/api';
import { formatShortDate } from '../../lib/format';
import { Banner } from '../shell/Banner';
import { CommentThreadPanel } from '../CommentThreadPanel';
import {
  Button,
  EmptyState,
  ErrorState,
  ModalDialog,
  NeutralChip,
  SkeletonCard,
  SlideOver,
  SurfaceCard,
  TextField,
  TextareaField,
  UnderlineTabs,
  VisibilityChip,
  useToast,
} from '../ui';
import { FileViewer, useSignedFileUrlFetcher } from './FileViewer';
import { ImageCompareModal, TextDiffModal } from './CompareViews';
import { AddFigmaLinkDialog, UploadFileDialog } from './UploadDialog';

function chipLabelForDesign(item: { currentVersionKind?: string | null; mimeType?: string | null }): string {
  if (item.currentVersionKind === 'figma_link') return 'Figma link';
  const m = (item.mimeType ?? '').toLowerCase();
  if (m.startsWith('image/')) return 'image';
  if (m === 'application/pdf') return 'PDF';
  if (m.includes('wordprocessingml')) return 'DOCX';
  if (m.includes('zip')) return 'ZIP';
  return 'file';
}

/**
 * S10 Design gallery tab matching Figma frame 143:10805.
 * Lists `design_file` artifacts (images, Figma share links, PDFs).
 * Keeps honest "no data" empty state when none exist.
 */
export function DesignGalleryTab({
  phaseId,
  canEdit,
  canShare,
}: {
  phaseId: string;
  canEdit: boolean;
  canShare: boolean;
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const qc = useQueryClient();
  const { showToast } = useToast();
  const fetchSignedUrl = useSignedFileUrlFetcher();

  const query = usePhaseArtifactsQuery(phaseId, 'design_file');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [figmaOpen, setFigmaOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedVerNo, setSelectedVerNo] = useState<number | null>(null);
  const [drawerTab, setDrawerTab] = useState<'preview' | 'comments'>('preview');
  const [newVerUploadOpen, setNewVerUploadOpen] = useState(false);
  const [compareState, setCompareState] = useState<{
    kind: 'image' | 'text';
    olderNo: number;
    newerNo: number;
    olderId: string;
    newerId: string;
    olderLabel: string;
    newerLabel: string;
  } | null>(null);

  const detailQuery = useArtifactDetailQuery(selectedId ?? undefined, Boolean(selectedId));
  const versions = detailQuery.data?.versions ?? [];
  const latestNo = versions[0]?.versionNo;
  const activeVerNo =
    selectedVerNo !== null && versions.some((v) => v.versionNo === selectedVerNo)
      ? selectedVerNo
      : latestNo;
  const verQuery = useArtifactVersionQuery(selectedId ?? undefined, activeVerNo, Boolean(selectedId && activeVerNo));
  const olderVerQuery = useArtifactVersionQuery(
    selectedId ?? undefined,
    compareState?.kind === 'text' ? compareState.olderNo : undefined,
    Boolean(selectedId && compareState?.kind === 'text')
  );
  const newerVerQuery = useArtifactVersionQuery(
    selectedId ?? undefined,
    compareState?.kind === 'text' ? compareState.newerNo : undefined,
    Boolean(selectedId && compareState?.kind === 'text')
  );

  const handleDownload = async (versionId: string) => {
    try {
      const info = await fetchSignedUrl(versionId, true);
      window.open(info.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not download file.', 'error');
    }
  };

  const handleRestore = async (targetVerNo: number) => {
    const det = detailQuery.data;
    if (!det || !token) return;
    try {
      await apiFetch(`/artifacts/${encodeURIComponent(det.id)}/versions/${targetVerNo}/restore`, {
        method: 'POST',
        token,
        body: { version: det.version, changeNote: `Restored from v${targetVerNo}` },
      });
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['artifact-detail'] }),
        qc.invalidateQueries({ queryKey: ['artifact-version'] }),
        qc.invalidateQueries({ queryKey: ['phase-artifacts'] }),
        qc.invalidateQueries({ queryKey: ['phase-approvals'] }),
      ]);
      setSelectedVerNo(null);
      showToast(`Restored v${targetVerNo} as a new version.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not restore version.', 'error');
    }
  };

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];

  return (
    <>
      <div className="flex flex-col gap-[var(--space-16)]">
        {canEdit && (
          <div className="flex flex-wrap items-center justify-end gap-[8px]">
            <Button
              variant="secondary"
              size="s"
              leadingIcon={<Frame size={14} strokeWidth={1.5} aria-hidden="true" />}
              onClick={() => setFigmaOpen(true)}
            >
              Add Figma link
            </Button>
            <Button
              variant="primary"
              size="s"
              leadingIcon={<Upload size={14} strokeWidth={1.5} aria-hidden="true" />}
              onClick={() => setUploadOpen(true)}
            >
              Upload file
            </Button>
          </div>
        )}

        {items.length === 0 ? (
          <EmptyState
            title="No design files uploaded yet."
            description={
              query.data?.reason === 'no_shared_items'
                ? 'No shared design files are available in this phase.'
                : 'No design files or Figma share links have been added to this phase yet (reason: no_data).'
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const kindLabel = chipLabelForDesign(item);
              const isFigma = item.currentVersionKind === 'figma_link';
              const isImage = (item.mimeType ?? '').toLowerCase().startsWith('image/');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setSelectedVerNo(null);
                    setDrawerTab('preview');
                  }}
                  className="flex flex-col overflow-hidden rounded-card border border-solid border-border bg-page text-left transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <div className="flex h-[160px] w-full items-center justify-center bg-section text-secondary">
                    {isFigma ? (
                      <Frame size={28} strokeWidth={1.5} aria-hidden="true" />
                    ) : isImage ? (
                      <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <FileText size={28} strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col gap-[8px] p-[16px]">
                    <span className="truncate font-ui-16 font-medium text-ink">{item.title}</span>
                    <div className="flex flex-wrap items-center gap-[8px]">
                      <NeutralChip label={kindLabel} />
                      <span className="font-ui-12 text-secondary tabular-nums">
                        v{item.currentVersionNo ?? 1}
                      </span>
                      <VisibilityChip visibility={item.visibility} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <SlideOver
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        title={detailQuery.data?.title ?? 'Design file'}
        footer={
          <>
            {canEdit && detailQuery.data && (
              <Button variant="secondary" onClick={() => setNewVerUploadOpen(true)}>
                Upload new version
              </Button>
            )}
            <Button variant="primary" onClick={() => setSelectedId(null)}>
              Close
            </Button>
          </>
        }
      >
        {detailQuery.isLoading ? (
          <SkeletonCard rows={5} />
        ) : detailQuery.isError ? (
          <ErrorState requestId={detailQuery.error.requestId} onRetry={() => void detailQuery.refetch()} />
        ) : detailQuery.data ? (
          <UnderlineTabs
            ariaLabel="Design file tabs"
            value={drawerTab}
            onValueChange={(v) => setDrawerTab(v as 'preview' | 'comments')}
            tabs={[
              {
                value: 'preview',
                label: 'Preview & versions',
                content: (
                  <div className="flex flex-col gap-[var(--space-24)]">
                    {verQuery.data ? (
                      <FileViewer
                        version={{
                          id: verQuery.data.id,
                          kind: verQuery.data.kind,
                          contentMarkdown: verQuery.data.contentMarkdown,
                          hasFile: verQuery.data.hasFile,
                          fileName: verQuery.data.fileName,
                          mimeType: verQuery.data.mimeType,
                          sizeBytes: verQuery.data.sizeBytes,
                          url: verQuery.data.url,
                          title: detailQuery.data.title,
                        }}
                      />
                    ) : (
                      <SkeletonCard rows={4} />
                    )}

                    <div className="flex flex-col gap-[8px] border-t border-solid border-border pt-[16px]">
                      <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Versions</span>
                      <div className="flex flex-col divide-y divide-border">
                        {versions.map((v, idx) => {
                          const prev = versions[idx + 1];
                          const canCompareImg =
                            prev &&
                            v.hasFile &&
                            prev.hasFile &&
                            (v.mimeType ?? '').startsWith('image/') &&
                            (prev.mimeType ?? '').startsWith('image/');
                          return (
                            <div key={v.id} className="flex flex-wrap items-center justify-between gap-[8px] py-[8px]">
                              <div className="flex min-w-0 flex-1 flex-col">
                                <span className="font-ui-14 font-medium text-ink tabular-nums">
                                  {v.versionLabel ?? `v${v.versionNo}`} · {formatShortDate(v.effectiveDate)}
                                </span>
                                {v.changeNote && <span className="font-ui-12 text-secondary">{v.changeNote}</span>}
                              </div>
                              <div className="flex flex-wrap items-center gap-[4px]">
                                <Button
                                  variant={v.versionNo === activeVerNo ? 'secondary' : 'ghost'}
                                  size="s"
                                  onClick={() => setSelectedVerNo(v.versionNo)}
                                >
                                  Open
                                </Button>
                                {v.hasFile && (
                                  <Button variant="ghost" size="s" onClick={() => void handleDownload(v.id)}>
                                    Download
                                  </Button>
                                )}
                                {canCompareImg && (
                                  <Button
                                    variant="ghost"
                                    size="s"
                                    onClick={() =>
                                      setCompareState({
                                        kind: 'image',
                                        olderNo: prev.versionNo,
                                        newerNo: v.versionNo,
                                        olderId: prev.id,
                                        newerId: v.id,
                                        olderLabel: prev.versionLabel ?? `v${prev.versionNo}`,
                                        newerLabel: v.versionLabel ?? `v${v.versionNo}`,
                                      })
                                    }
                                  >
                                    Compare
                                  </Button>
                                )}
                                {canEdit && idx > 0 && (
                                  <Button variant="ghost" size="s" onClick={() => void handleRestore(v.versionNo)}>
                                    Restore
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                value: 'comments',
                label: `Comments (${detailQuery.data.commentCount})`,
                content: (
                  <CommentThreadPanel
                    targetType="artifact"
                    targetId={detailQuery.data.id}
                    isClientView={!detailQuery.data.permissions.canViewInternal}
                    canComment={detailQuery.data.permissions.canComment}
                    canCommentInternal={detailQuery.data.permissions.canCommentInternal}
                  />
                ),
              },
            ]}
          />
        ) : null}
      </SlideOver>

      {canEdit && (
        <>
          <UploadFileDialog
            open={uploadOpen}
            onOpenChange={setUploadOpen}
            phaseId={phaseId}
            artifactType="design_file"
            canShare={canShare}
          />
          <AddFigmaLinkDialog
            open={figmaOpen}
            onOpenChange={setFigmaOpen}
            phaseId={phaseId}
            canShare={canShare}
          />
          {detailQuery.data && (
            <UploadFileDialog
              open={newVerUploadOpen}
              onOpenChange={setNewVerUploadOpen}
              artifactId={detailQuery.data.id}
              artifactVersion={detailQuery.data.version}
              artifactTitle={detailQuery.data.title}
              canShare={canShare}
            />
          )}
        </>
      )}

      {compareState?.kind === 'image' && detailQuery.data && (
        <ImageCompareModal
          open
          onOpenChange={(open) => {
            if (!open) setCompareState(null);
          }}
          title={detailQuery.data.title}
          older={{ id: compareState.olderId, label: compareState.olderLabel }}
          newer={{ id: compareState.newerId, label: compareState.newerLabel }}
        />
      )}

      {compareState?.kind === 'text' && detailQuery.data && (
        <TextDiffModal
          open
          onOpenChange={(open) => {
            if (!open) setCompareState(null);
          }}
          title={detailQuery.data.title}
          olderLabel={compareState.olderLabel}
          newerLabel={compareState.newerLabel}
          olderMarkdown={olderVerQuery.data?.contentMarkdown ?? ''}
          newerMarkdown={newerVerQuery.data?.contentMarkdown ?? ''}
        />
      )}
    </>
  );
}

const ENV_META: ReadonlyArray<{ kind: 'dev' | 'staging' | 'prod'; label: string }> = [
  { kind: 'dev', label: 'Development' },
  { kind: 'staging', label: 'Staging' },
  { kind: 'prod', label: 'Production' },
];

/**
 * S10 Environments tab matching Figma frame 143:16244 (https link cards + "Open in new tab", NO iframe).
 * Editable for Platform Admin, PM, and Developer.
 */
export function EnvironmentsTab({
  phaseId,
  canEditEnvs,
}: {
  phaseId: string;
  canEditEnvs: boolean;
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const qc = useQueryClient();
  const { showToast } = useToast();

  const query = usePhaseEnvironmentsQuery(phaseId);
  const [editKind, setEditKind] = useState<'dev' | 'staging' | 'prod' | null>(null);
  const [urlVal, setUrlVal] = useState('');
  const [notesVal, setNotesVal] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (query.isLoading && !query.data) return <SkeletonCard rows={3} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const byKind = new Map(items.map((e) => [e.kind, e]));

  const openEditor = (kind: 'dev' | 'staging' | 'prod') => {
    const existing = byKind.get(kind);
    setEditKind(kind);
    setUrlVal(existing?.url ?? '');
    setNotesVal(existing?.notes ?? '');
    setError(null);
  };

  const handleSave = async () => {
    if (!editKind || !token) return;
    setError(null);
    if (!/^https:\/\//i.test(urlVal.trim())) {
      setError('Environment URL must start with https://');
      return;
    }
    setSaving(true);
    try {
      await apiFetch(`/phases/${encodeURIComponent(phaseId)}/environments`, {
        method: 'PUT',
        token,
        body: {
          kind: editKind,
          url: urlVal.trim(),
          notes: notesVal.trim() || null,
        },
      });
      await qc.invalidateQueries({ queryKey: ['phase-environments'] });
      showToast(`Saved ${editKind.toUpperCase()} environment URL.`, 'success');
      setEditKind(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save environment URL.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, kindLabel: string) => {
    if (!token) return;
    try {
      await apiFetch(`/environments/${encodeURIComponent(id)}`, { method: 'DELETE', token });
      await qc.invalidateQueries({ queryKey: ['phase-environments'] });
      showToast(`Removed ${kindLabel} URL.`, 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not remove environment URL.', 'error');
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-3">
        {ENV_META.map(({ kind, label }) => {
          const row = byKind.get(kind);
          const safeHref = row && /^https:\/\//i.test(row.url) ? row.url : null;
          return (
            <SurfaceCard key={kind} padding="md">
              <div className="flex items-start justify-between gap-[12px]">
                <div className="flex items-center gap-[12px]">
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-control border border-solid border-border bg-section text-ink">
                    <ExternalLink size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="font-ui-16 font-medium text-ink">{label}</h3>
                </div>
                {canEditEnvs && (
                  <div className="flex items-center gap-[4px]">
                    <button
                      type="button"
                      aria-label={row ? `Edit ${label} URL` : `Add ${label} URL`}
                      onClick={() => openEditor(kind)}
                      className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      {row ? <Pencil size={15} strokeWidth={1.5} aria-hidden="true" /> : <Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                    </button>
                    {row && (
                      <button
                        type="button"
                        aria-label={`Remove ${label} URL`}
                        onClick={() => void handleDelete(row.id, label)}
                        className="inline-flex size-[32px] items-center justify-center rounded-control text-danger-text hover:bg-danger-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {safeHref ? (
                <div className="flex flex-col gap-[6px]">
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[6px] break-all font-ui-14 font-medium text-success-text hover:underline"
                  >
                    <span>Open in new tab</span>
                    <ExternalLink size={14} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                  </a>
                  <span className="break-all font-ui-12 text-secondary">{safeHref}</span>
                  {row?.notes && <p className="font-ui-12 text-secondary">{row.notes}</p>}
                </div>
              ) : (
                <p className="font-ui-14 text-secondary">
                  No URL recorded yet. {canEditEnvs ? 'Use + to add an https:// link.' : ''}
                </p>
              )}
            </SurfaceCard>
          );
        })}
      </div>

      <ModalDialog
        open={Boolean(editKind)}
        onOpenChange={(open) => {
          if (!open) setEditKind(null);
        }}
        title={`${editKind ? ENV_META.find((e) => e.kind === editKind)?.label : ''} URL`}
        description="HTTPS links only. Environments open in a new tab (no embedded iframes)."
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditKind(null)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={saving} onClick={() => void handleSave()}>
              {saving ? 'Saving...' : 'Save URL'}
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-[var(--space-16)]">
          {error && <Banner tone="danger" message={error} focusOnMount />}
          <TextField
            id="env-url"
            label="HTTPS URL"
            required
            type="url"
            placeholder="https://staging.example.com"
            value={urlVal}
            onChange={(e) => setUrlVal(e.target.value)}
          />
          <TextareaField
            id="env-notes"
            label="Notes"
            rows={2}
            placeholder="Optional deployment or access note..."
            value={notesVal}
            onChange={(e) => setNotesVal(e.target.value)}
          />
        </div>
      </ModalDialog>
    </>
  );
}
