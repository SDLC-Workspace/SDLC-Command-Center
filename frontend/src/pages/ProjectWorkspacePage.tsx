import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Users } from 'lucide-react';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  useProjectWorkspaceQuery,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  CompactDocumentCard,
  EmptyState,
  ErrorState,
  MarkdownViewer,
  NeutralChip,
  PermissionDeniedState,
  Skeleton,
  SkeletonCard,
  SlideOver,
  StatusChip,
  SurfaceCard,
  VisibilityChip,
} from '../components/ui';
import { formatPlannedRange, formatShortDate } from '../lib/format';

/**
 * S07 Project workspace / 1440 (+ client view).
 * Figma nodes: 99:3571, 99:3735.
 */
export function ProjectWorkspacePage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const isClientView = me?.uiMode === 'client';

  const query = useProjectWorkspaceQuery(projectId);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedVerNo, setSelectedVerNo] = useState<number | null>(null);

  const detailQuery = useArtifactDetailQuery(selectedDocId ?? undefined, Boolean(selectedDocId));
  const versions = detailQuery.data?.versions ?? [];
  const latestNo = versions[0]?.versionNo;
  const activeVerNo =
    selectedVerNo !== null && versions.some((v) => v.versionNo === selectedVerNo)
      ? selectedVerNo
      : latestNo;
  const verQuery = useArtifactVersionQuery(selectedDocId ?? undefined, activeVerNo, Boolean(selectedDocId && activeVerNo));

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="project-workspace">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[300px]" />
          <SkeletonCard rows={2} />
          <SkeletonCard rows={4} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="project-workspace">
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const data = query.data;
  if (!data) return null;

  const projectCode = data.project.code;
  const projectBase = `/projects/${encodeURIComponent(projectCode)}`;

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectCode}
      activeNav="project-workspace"
      breadcrumbs={[
        { label: data.project.name, to: projectBase },
        { label: 'Project workspace' },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">Project workspace</h1>
            <p className="font-ui-16 text-secondary">Shared across all modules.</p>
          </div>
          {!isClientView && (
            <Link
              to={`${projectBase}/members`}
              className="inline-flex h-[40px] items-center gap-[var(--space-8)] rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[14px] font-medium text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <Users size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Members</span>
            </Link>
          )}
        </div>

        {/* Project planning summary */}
        {data.planningPhase && (
          <SurfaceCard tone="section" padding="md">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
              <div className="flex flex-col gap-[var(--space-8)]">
                <div className="flex flex-wrap items-center gap-[12px]">
                  <h2 className="font-ui-20 text-ink">Project planning</h2>
                  <StatusChip status={data.planningPhase.status} />
                </div>
                <span className="font-ui-14 text-secondary tabular-nums">
                  {formatPlannedRange(data.planningPhase.plannedStart, data.planningPhase.plannedEnd)}
                </span>
                {data.planningPhase.note && (
                  <p className="max-w-[720px] font-ui-14 text-ink">{data.planningPhase.note}</p>
                )}
              </div>
              <Link
                to={`${projectBase}/library`}
                className="inline-flex h-[40px] items-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[14px] font-medium text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              >
                Open document library
              </Link>
            </div>
          </SurfaceCard>
        )}

        {/* Shared documents */}
        <SurfaceCard title={isClientView ? 'Shared documents' : 'Project documents'} padding="md">
          {data.documents.length === 0 ? (
            <EmptyState
              title="No project documents yet."
              description="Project-level specifications, plans, and reports appear here."
            />
          ) : (
            <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
              {data.documents.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => {
                    setSelectedDocId(doc.id);
                    setSelectedVerNo(null);
                  }}
                  className="w-full rounded-control text-left transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <CompactDocumentCard
                    title={doc.title}
                    status={doc.status}
                    visibility={doc.visibility}
                    meta={doc.key}
                  />
                </button>
              ))}
            </div>
          )}
        </SurfaceCard>

        {/* Releases */}
        <SurfaceCard title="Releases" padding="md">
          {data.releases.length === 0 ? (
            <p className="font-ui-14 text-secondary">No releases recorded yet.</p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {data.releases.map((rel) => {
                const targetDate = typeof rel.data.target_date === 'string' ? rel.data.target_date : null;
                const env = typeof rel.data.environment === 'string' ? rel.data.environment : null;
                return (
                  <div key={rel.id} className="flex flex-wrap items-center justify-between gap-[12px] py-[12px]">
                    <div className="flex flex-wrap items-center gap-[12px]">
                      <span className="font-ui-14 font-medium text-ink tabular-nums">{rel.key}</span>
                      <span className="font-ui-14 text-ink">{rel.title}</span>
                      {env && <span className="font-ui-12 text-secondary">{env}</span>}
                    </div>
                    <div className="flex items-center gap-[var(--space-8)]">
                      {targetDate && (
                        <span className="font-ui-12 text-secondary tabular-nums">{formatShortDate(targetDate)}</span>
                      )}
                      {rel.status && <NeutralChip label={rel.status} />}
                      <VisibilityChip visibility={rel.visibility} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SurfaceCard>
      </div>

      <SlideOver
        open={Boolean(selectedDocId)}
        onOpenChange={(open) => {
          if (!open) setSelectedDocId(null);
        }}
        title={detailQuery.data?.key ?? 'Document'}
        footer={
          <Button variant="secondary" onClick={() => setSelectedDocId(null)}>
            Close
          </Button>
        }
      >
        {detailQuery.isLoading ? (
          <SkeletonCard rows={6} />
        ) : detailQuery.isError ? (
          <ErrorState requestId={detailQuery.error.requestId} onRetry={() => void detailQuery.refetch()} />
        ) : (
          <div className="flex flex-col gap-[var(--space-16)]">
            <h3 className="font-title-24 text-ink">{detailQuery.data?.title}</h3>
            {verQuery.isLoading ? (
              <SkeletonCard rows={6} />
            ) : verQuery.data?.contentMarkdown ? (
              <MarkdownViewer markdown={verQuery.data.contentMarkdown} />
            ) : (
              <p className="font-ui-14 text-secondary">No Markdown content stored for this version.</p>
            )}
            {versions.length > 0 && (
              <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
                <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Versions</span>
                {versions.map((v) => (
                  <div key={v.id} className="flex items-center justify-between py-[4px]">
                    <span className="font-ui-14 text-ink tabular-nums">
                      {v.versionLabel ?? `v${v.versionNo}`} · {formatShortDate(v.effectiveDate)}
                    </span>
                    <Button
                      variant={v.versionNo === activeVerNo ? 'secondary' : 'ghost'}
                      size="s"
                      onClick={() => setSelectedVerNo(v.versionNo)}
                    >
                      Open
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </SlideOver>
    </WorkspaceLayout>
  );
}
