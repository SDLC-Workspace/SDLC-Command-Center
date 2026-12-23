import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FileText, Upload } from 'lucide-react';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  useHomeQuery,
  useProjectLibraryQuery,
  useProjectStructureQuery,
  useProjectWorkspaceQuery,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { FileViewer, useSignedFileUrlFetcher } from '../components/files/FileViewer';
import { ImageCompareModal, TextDiffModal } from '../components/files/CompareViews';
import { UploadFileDialog } from '../components/files/UploadDialog';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  SearchField,
  SelectField,
  Skeleton,
  SkeletonCard,
  SlideOver,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableFooter,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  VisibilityChip,
  useToast,
} from '../components/ui';
import { apiFetch } from '../lib/api';
import { useQueryClient } from '@tanstack/react-query';
import { LABELS } from '../config/labels';
import { formatShortDate, getPhaseLabel, PHASE_ORDER, pluralize } from '../lib/format';

/**
 * S20 Document Library / 1440 (+ client view + Markdown viewer slide-over).
 * Figma nodes: 144:4423, 144:5152.
 */
export function DocumentLibraryPage() {
  const { projectId: routeProjectId } = useParams<{ projectId?: string }>();
  const navigate = useNavigate();
  const { me, session } = useAuth();
  const isClientView = me?.uiMode === 'client';
  const qc = useQueryClient();
  const { showToast } = useToast();
  const fetchSignedUrl = useSignedFileUrlFetcher();

  const homeQuery = useHomeQuery();
  const detailedProjects = (homeQuery.data?.projects ?? []).filter((p) => !p.isStub);
  const [chosenProject, setChosenProject] = useState<string | null>(null);
  const projectId = routeProjectId ?? chosenProject ?? detailedProjects[0]?.code ?? undefined;

  const structQuery = useProjectStructureQuery(projectId);
  const workspaceQuery = useProjectWorkspaceQuery(projectId);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [originFilter, setOriginFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(25);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedVerNo, setSelectedVerNo] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadVerOpen, setUploadVerOpen] = useState(false);
  const [compareState, setCompareState] = useState<{
    kind: 'image' | 'text';
    olderNo: number;
    newerNo: number;
    olderId: string;
    newerId: string;
    olderLabel: string;
    newerLabel: string;
  } | null>(null);

  const libQuery = useProjectLibraryQuery(projectId, {
    type: typeFilter !== 'all' ? typeFilter : undefined,
    phase: phaseFilter !== 'all' ? phaseFilter : undefined,
    module: moduleFilter !== 'all' ? moduleFilter : undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    visibility: !isClientView && visibilityFilter !== 'all' ? visibilityFilter : undefined,
    origin: originFilter !== 'all' ? originFilter : undefined,
    limit: 200,
  });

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

  const canUpload = Boolean(!isClientView && workspaceQuery.data?.permissions.canEdit && workspaceQuery.data.planningPhase?.id);
  const canShare = Boolean(!isClientView && workspaceQuery.data?.permissions.canShare);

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
    if (!det || !session?.access_token) return;
    try {
      await apiFetch(`/artifacts/${encodeURIComponent(det.id)}/versions/${targetVerNo}/restore`, {
        method: 'POST',
        token: session.access_token,
        body: { version: det.version, changeNote: `Restored from v${targetVerNo}` },
      });
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['artifact-detail'] }),
        qc.invalidateQueries({ queryKey: ['artifact-version'] }),
        qc.invalidateQueries({ queryKey: ['project-library'] }),
        qc.invalidateQueries({ queryKey: ['phase-approvals'] }),
      ]);
      setSelectedVerNo(null);
      showToast(`Restored v${targetVerNo} as a new version.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not restore version.', 'error');
    }
  };

  if ((homeQuery.isLoading && !projectId) || (libQuery.isLoading && !libQuery.data)) {
    return (
      <WorkspaceLayout mode={projectId ? 'project' : 'home'} projectId={projectId} activeNav="library" title={LABELS.documentLibrary}>
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[320px]" />
          <SkeletonCard rows={6} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (libQuery.isError) {
    const isDenied = libQuery.error.status === 403 || libQuery.error.status === 404;
    return (
      <WorkspaceLayout mode={projectId ? 'project' : 'home'} projectId={projectId} activeNav="library" title={LABELS.documentLibrary}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={libQuery.error.requestId} onRetry={() => void libQuery.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const rawItems = libQuery.data?.items ?? [];
  const filtered = rawItems.filter((item) => {
    const q = search.trim().toLowerCase();
    return !q || item.title.toLowerCase().includes(q) || item.key.toLowerCase().includes(q);
  });

  const moduleOptions = (structQuery.data?.categories ?? []).flatMap((c) =>
    c.modules.map((m) => ({ value: m.code ?? m.id, label: m.name }))
  );
  const statuses = [...new Set(rawItems.map((i) => i.status).filter((s): s is string => Boolean(s)))];
  const types = ['document', 'file', 'link', 'design_file'];

  return (
    <WorkspaceLayout
      mode={projectId ? 'project' : 'home'}
      projectId={projectId}
      activeNav="library"
      title={LABELS.documentLibrary}
      breadcrumbs={[
        ...(structQuery.data ? [{ label: structQuery.data.project.name, to: `/projects/${encodeURIComponent(structQuery.data.project.code)}` }] : []),
        { label: LABELS.documentLibrary },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{LABELS.documentLibrary}</h1>
            <p className="font-ui-16 text-secondary">Documents, uploaded files, links, and design files in this project.</p>
          </div>
          {!routeProjectId && detailedProjects.length > 1 && (
            <div className="w-[240px]">
              <SelectField
                ariaLabel="Select project"
                value={projectId ?? ''}
                onValueChange={(v) => setChosenProject(v)}
                options={detailedProjects.map((p) => ({ value: p.code, label: p.name }))}
              />
            </div>
          )}
        </div>

        <SurfaceCard padding="md">
          <div className="flex flex-wrap items-center gap-[12px]">
            <div className="min-w-[200px] flex-1">
              <SearchField
                ariaLabel="Search documents"
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="w-[150px]">
              <SelectField
                ariaLabel="Filter by type"
                value={typeFilter}
                onValueChange={setTypeFilter}
                options={[
                  { value: 'all', label: 'All types' },
                  ...types.map((t) => ({ value: t, label: t.replace(/_/g, ' ') })),
                ]}
              />
            </div>
            <div className="w-[140px]">
              <SelectField
                ariaLabel="Filter by phase"
                value={phaseFilter}
                onValueChange={setPhaseFilter}
                options={[
                  { value: 'all', label: 'All phases' },
                  ...PHASE_ORDER.map((p) => ({ value: p, label: getPhaseLabel(p) })),
                ]}
              />
            </div>
            <div className="w-[170px]">
              <SelectField
                ariaLabel="Filter by module"
                value={moduleFilter}
                onValueChange={setModuleFilter}
                options={[{ value: 'all', label: 'All modules' }, ...moduleOptions]}
              />
            </div>
            <div className="w-[140px]">
              <SelectField
                ariaLabel="Filter by status"
                value={statusFilter}
                onValueChange={setStatusFilter}
                options={[
                  { value: 'all', label: 'All statuses' },
                  ...statuses.map((s) => ({ value: s, label: s })),
                ]}
              />
            </div>
            {!isClientView && (
              <div className="w-[140px]">
                <SelectField
                  ariaLabel="Filter by visibility"
                  value={visibilityFilter}
                  onValueChange={setVisibilityFilter}
                  options={[
                    { value: 'all', label: 'All visibility' },
                    { value: 'shared', label: 'Shared' },
                    { value: 'internal', label: 'Internal' },
                  ]}
                />
              </div>
            )}
            <div className="w-[140px]">
              <SelectField
                ariaLabel="Filter by origin"
                value={originFilter}
                onValueChange={setOriginFilter}
                options={[
                  { value: 'all', label: 'All origins' },
                  { value: 'manual', label: 'Manual' },
                  { value: 'uploaded', label: 'Uploaded' },
                  { value: 'generated', label: 'Generated' },
                  { value: 'integration', label: 'Integration' },
                ]}
              />
            </div>
            {!isClientView && canUpload && (
              <Button
                variant="primary"
                leadingIcon={<Upload size={16} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setUploadOpen(true)}
              >
                Upload
              </Button>
            )}
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No documents match."
              description="Adjust your filters to see matching project artifacts."
            />
          ) : (
            <>
              <TableShell caption={LABELS.documentLibrary}>
                <thead>
                  <TableHeadRow>
                    <TableHeaderCell>Name</TableHeaderCell>
                    <TableHeaderCell>Type</TableHeaderCell>
                    <TableHeaderCell>Module</TableHeaderCell>
                    <TableHeaderCell>Phase</TableHeaderCell>
                    <TableHeaderCell>Origin</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <TableHeaderCell>Visibility</TableHeaderCell>
                  </TableHeadRow>
                </thead>
                <tbody>
                  {filtered.slice(0, visibleCount).map((item) => (
                    <TableBodyRow key={item.id} selected={selectedId === item.id}>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(item.id);
                            setSelectedVerNo(null);
                          }}
                          className="inline-flex items-center gap-[var(--space-8)] text-left font-medium text-ink hover:underline"
                        >
                          <FileText size={16} strokeWidth={1.5} className="shrink-0 text-secondary" aria-hidden="true" />
                          <span>{item.title}</span>
                        </button>
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-secondary">{item.type.replace(/_/g, ' ')}</TableCell>
                      <TableCell className="whitespace-nowrap text-secondary">{item.moduleName ?? 'Project'}</TableCell>
                      <TableCell className="whitespace-nowrap text-secondary">
                        {item.phase ? getPhaseLabel(item.phase) : '–'}
                      </TableCell>
                      <TableCell>
                        <NeutralChip label={item.origin} />
                      </TableCell>
                      <TableCell>
                        {item.status ? <NeutralChip label={item.status} /> : <span className="text-secondary">–</span>}
                      </TableCell>
                      <TableCell>
                        <VisibilityChip visibility={item.visibility} />
                      </TableCell>
                    </TableBodyRow>
                  ))}
                </tbody>
              </TableShell>
              <TableFooter
                countLabel={`Showing ${Math.min(visibleCount, filtered.length)} of ${pluralize(filtered.length, 'item')}`}
                hasMore={visibleCount < filtered.length}
                onLoadMore={() => setVisibleCount((c) => c + 25)}
              />
            </>
          )}
        </SurfaceCard>
      </div>

      <SlideOver
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        title={detailQuery.data?.key ?? 'Document viewer'}
        footer={
          <>
            {!isClientView && detailQuery.data?.permissions.canEdit && (
              <Button variant="secondary" onClick={() => setUploadVerOpen(true)}>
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
          <SkeletonCard rows={6} />
        ) : detailQuery.isError ? (
          <ErrorState requestId={detailQuery.error.requestId} onRetry={() => void detailQuery.refetch()} />
        ) : detailQuery.data ? (
          <div className="flex flex-col gap-[var(--space-16)]">
            <div className="flex flex-col gap-[var(--space-8)]">
              <h3 className="font-title-24 text-ink">{detailQuery.data.title}</h3>
              <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                <NeutralChip label={detailQuery.data.type.replace(/_/g, ' ')} />
                <NeutralChip label={detailQuery.data.origin} />
                {detailQuery.data.status && <NeutralChip label={detailQuery.data.status} />}
                <VisibilityChip visibility={detailQuery.data.visibility} />
              </div>
            </div>

            {verQuery.isLoading ? (
              <SkeletonCard rows={5} />
            ) : verQuery.data ? (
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
              <p className="font-ui-14 text-secondary">No preview available for this version.</p>
            )}

            {versions.length > 0 && (
              <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
                <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Versions</span>
                {versions.map((v, idx) => {
                  const prev = versions[idx + 1];
                  const isImgPair =
                    prev &&
                    v.hasFile &&
                    prev.hasFile &&
                    (v.mimeType ?? '').startsWith('image/') &&
                    (prev.mimeType ?? '').startsWith('image/');
                  const isTextPair =
                    prev &&
                    !isImgPair &&
                    (v.kind === 'editor_doc' || v.kind === 'markdown_doc' || (v.mimeType ?? '') === 'text/markdown') &&
                    (prev.kind === 'editor_doc' || prev.kind === 'markdown_doc' || (prev.mimeType ?? '') === 'text/markdown');
                  return (
                    <div key={v.id} className="flex flex-wrap items-center justify-between gap-[8px] py-[4px]">
                      <span className="font-ui-14 text-ink tabular-nums">
                        {v.versionLabel ?? `v${v.versionNo}`} · {formatShortDate(v.effectiveDate)}
                        {v.fileName ? ` · ${v.fileName}` : ''}
                      </span>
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
                        {(isImgPair || isTextPair) && prev && (
                          <Button
                            variant="ghost"
                            size="s"
                            onClick={() =>
                              setCompareState({
                                kind: isImgPair ? 'image' : 'text',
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
                        {!isClientView && detailQuery.data?.permissions.canEdit && idx > 0 && (
                          <Button variant="ghost" size="s" onClick={() => void handleRestore(v.versionNo)}>
                            Restore
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}
      </SlideOver>

      {canUpload && workspaceQuery.data?.planningPhase?.id && (
        <UploadFileDialog
          open={uploadOpen}
          onOpenChange={setUploadOpen}
          phaseId={workspaceQuery.data.planningPhase.id}
          canShare={canShare}
        />
      )}
      {!isClientView && detailQuery.data && detailQuery.data.permissions.canEdit && (
        <UploadFileDialog
          open={uploadVerOpen}
          onOpenChange={setUploadVerOpen}
          artifactId={detailQuery.data.id}
          artifactVersion={detailQuery.data.version}
          artifactTitle={detailQuery.data.title}
          canShare={canShare}
          onUploaded={(res) => setSelectedVerNo(res.versionNo)}
        />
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
    </WorkspaceLayout>
  );
}
