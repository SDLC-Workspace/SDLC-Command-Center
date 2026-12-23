import { useState } from 'react';
import { Lock, Pencil, Plus } from 'lucide-react';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  useModuleCoverageQuery,
  usePhaseArtifactsQuery,
  usePhaseEnvironmentsQuery,
  usePhaseMilestonesQuery,
  usePhaseMonitoringQuery,
  useProjectBudgetQuery,
  useProjectMeetingsQuery,
  useProjectMembersQuery,
} from '../../api/queries';
import type { MilestoneItem } from '../../api/types';
import { CommentThreadPanel } from '../../components/CommentThreadPanel';
import {
  MilestoneDialog,
  RequirementDialog,
  RequirementEditForm,
} from '../../components/structure/PhaseCrudDialogs';
import {
  AvatarGroup,
  Button,
  ConflictDialog,
  CoverageChip,
  EmptyState,
  ErrorState,
  InlineBanner,
  MarkdownViewer,
  MemberRow,
  MilestoneRow,
  NeutralChip,
  SearchField,
  SelectField,
  SkeletonCard,
  SlideOver,
  StatCard,
  SurfaceCard,
  SwitchField,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  UnderlineTabs,
  VisibilityChip,
} from '../../components/ui';
import { LABELS } from '../../config/labels';
import { formatShortDate } from '../../lib/format';

/**
 * Reusable artifact register table + detail SlideOver (S10 Requirements register / Requirement detail,
 * Design elements, PRs, Test cases, Defects, Releases, Incidents, Change requests).
 */
export function ArtifactRegisterTab({
  projectId,
  phaseId,
  artifactType,
  label,
  singularLabel,
  canEdit,
  canShare = false,
  emptyTitle,
  emptyDescription,
}: {
  projectId?: string;
  phaseId: string;
  artifactType: string;
  label: string;
  singularLabel: string;
  canEdit: boolean;
  canShare?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const query = usePhaseArtifactsQuery(phaseId, artifactType);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [drawerTab, setDrawerTab] = useState<'details' | 'comments'>('details');
  const [createReqOpen, setCreateReqOpen] = useState(false);
  const [reqSaving, setReqSaving] = useState(false);
  const [conflictOpen, setConflictOpen] = useState(false);

  const isReqRegister = artifactType === 'requirement' && Boolean(projectId);
  const reqFormId = 'requirement-slideover-edit-form';

  const detailQuery = useArtifactDetailQuery(selectedId ?? undefined, Boolean(selectedId));
  const firstVerNo = detailQuery.data?.versions[0]?.versionNo;
  const verQuery = useArtifactVersionQuery(selectedId ?? undefined, firstVerNo, Boolean(selectedId && firstVerNo));

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <>
        <EmptyState
          title={emptyTitle ?? `No ${label.toLowerCase()} recorded.`}
          description={
            query.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : emptyDescription ?? `No ${label.toLowerCase()} have been recorded for this phase yet.`
          }
          actionLabel={canEdit && isReqRegister && projectId ? `Add ${singularLabel}` : undefined}
          onAction={canEdit && isReqRegister && projectId ? () => setCreateReqOpen(true) : undefined}
        />
        {canEdit && isReqRegister && projectId && (
          <RequirementDialog
            open={createReqOpen}
            onOpenChange={setCreateReqOpen}
            projectId={projectId}
            phaseId={phaseId}
            canShare={canShare}
          />
        )}
      </>
    );
  }

  const statuses = [...new Set(items.map((i) => i.status).filter((s): s is string => Boolean(s)))];
  const priorities = [...new Set(items.map((i) => i.priority ?? i.severity).filter((s): s is string => Boolean(s)))];

  const filtered = items.filter((item) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || item.key.toLowerCase().includes(q) || item.title.toLowerCase().includes(q);
    const matchS = statusFilter === 'all' || item.status === statusFilter;
    const matchP = priorityFilter === 'all' || item.priority === priorityFilter || item.severity === priorityFilter;
    return matchQ && matchS && matchP;
  });

  const detail = detailQuery.data;

  return (
    <>
      <SurfaceCard padding="md">
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="min-w-[220px] flex-1">
            <SearchField
              ariaLabel={`Search ${label.toLowerCase()}`}
              placeholder={`Search ${label.toLowerCase()}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {priorities.length > 0 && (
            <div className="w-[160px]">
              <SelectField
                ariaLabel="Filter by priority or severity"
                value={priorityFilter}
                onValueChange={setPriorityFilter}
                options={[
                  { value: 'all', label: 'All priorities' },
                  ...priorities.map((p) => ({ value: p, label: p })),
                ]}
              />
            </div>
          )}
          {statuses.length > 0 && (
            <div className="w-[160px]">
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
          )}
          <span className="font-ui-14 text-secondary tabular-nums">
            {filtered.length} {label.toLowerCase()}
          </span>
          {canEdit && (
            isReqRegister && projectId ? (
              <Button
                variant="primary"
                leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setCreateReqOpen(true)}
              >
                Add {singularLabel}
              </Button>
            ) : (
              <Button
                variant="primary"
                leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                tooltip={LABELS.writeDisabledTooltip}
                aria-disabled="true"
              >
                Add {singularLabel}
              </Button>
            )
          )}
        </div>

        <TableShell caption={label}>
          <thead>
            <TableHeadRow>
              <TableHeaderCell>Key</TableHeaderCell>
              <TableHeaderCell>Title</TableHeaderCell>
              <TableHeaderCell>Priority / Severity</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Visibility</TableHeaderCell>
            </TableHeadRow>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <TableBodyRow key={item.id} selected={selectedId === item.id}>
                <TableCell className="whitespace-nowrap font-ui-12 text-secondary tabular-nums">
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="font-medium text-ink hover:underline"
                  >
                    {item.key}
                  </button>
                </TableCell>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="text-left font-medium text-ink hover:underline"
                  >
                    {item.title}
                  </button>
                </TableCell>
                <TableCell>
                  {item.severity ? (
                    <NeutralChip
                      label={item.severity}
                      tone={item.severity.toLowerCase() === 'high' || item.severity.toLowerCase() === 'critical' ? 'danger' : 'warning'}
                    />
                  ) : item.priority ? (
                    <NeutralChip
                      label={item.priority}
                      tone={item.priority.toLowerCase() === 'high' ? 'warning' : 'neutral'}
                    />
                  ) : (
                    <span className="text-secondary">–</span>
                  )}
                </TableCell>
                <TableCell>
                  {item.status ? <NeutralChip label={item.status.replace(/_/g, ' ')} /> : <span className="text-secondary">–</span>}
                </TableCell>
                <TableCell>
                  <VisibilityChip visibility={item.visibility} />
                </TableCell>
              </TableBodyRow>
            ))}
          </tbody>
        </TableShell>
      </SurfaceCard>

      <SlideOver
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
            setDrawerTab('details');
          }
        }}
        title={detail ? detail.key : `${singularLabel} detail`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedId(null)}>
              Close
            </Button>
            {canEdit && drawerTab === 'details' && (
              isReqRegister && detail?.type === 'requirement' ? (
                <Button variant="primary" type="submit" form={reqFormId} disabled={reqSaving}>
                  {reqSaving ? 'Saving...' : 'Save'}
                </Button>
              ) : (
                <Button variant="primary" disabled tooltip={LABELS.writeDisabledTooltip}>
                  Save
                </Button>
              )
            )}
          </>
        }
      >
        {detailQuery.isLoading ? (
          <SkeletonCard rows={6} />
        ) : detailQuery.isError ? (
          <ErrorState requestId={detailQuery.error.requestId} onRetry={() => void detailQuery.refetch()} />
        ) : detail ? (
          <div className="flex flex-col gap-[var(--space-16)]">
            <div className="flex flex-col gap-[var(--space-8)]">
              <h3 className="font-ui-20 text-ink">{detail.title}</h3>
              <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                {detail.status && <NeutralChip label={detail.status} />}
                {detail.priority && <NeutralChip label={`Priority: ${detail.priority}`} tone="warning" />}
                {detail.severity && <NeutralChip label={`Severity: ${detail.severity}`} tone="danger" />}
                <VisibilityChip visibility={detail.visibility} />
              </div>
              {detail.ownerName && <p className="font-ui-12 text-secondary">Owner: {detail.ownerName}</p>}
            </div>

            <UnderlineTabs
              ariaLabel={`${detail.key} detail tabs`}
              value={drawerTab}
              onValueChange={(v) => setDrawerTab(v as 'details' | 'comments')}
              tabs={[
                {
                  value: 'details',
                  label: 'Details',
                  content: (
                    <div className="flex flex-col gap-[var(--space-24)]">
                      {canEdit && isReqRegister && projectId && detail.type === 'requirement' ? (
                        <RequirementEditForm
                          key={`${detail.id}:${detail.version}`}
                          formId={reqFormId}
                          projectId={projectId}
                          detail={detail}
                          canShare={canShare}
                          onPendingChange={setReqSaving}
                          onConflict={() => {
                            setSelectedId(null);
                            setConflictOpen(true);
                          }}
                        />
                      ) : Object.keys(detail.data).length > 0 ? (
                        <div className="flex flex-col gap-[var(--space-8)]">
                          <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Details</span>
                          <dl className="flex flex-col divide-y divide-border rounded-control border border-solid border-border bg-section px-[12px]">
                            {Object.entries(detail.data)
                              .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== '')
                              .slice(0, 12)
                              .map(([k, v]) => (
                                <div key={k} className="flex flex-col gap-[2px] py-[8px] font-ui-14">
                                  <dt className="font-ui-12 text-secondary">{k.replace(/_/g, ' ')}</dt>
                                  <dd className="break-words text-ink">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</dd>
                                </div>
                              ))}
                          </dl>
                        </div>
                      ) : null}

                      {verQuery.data?.contentMarkdown && (
                        <div className="flex flex-col gap-[var(--space-8)]">
                          <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Version content</span>
                          <div className="rounded-control border border-solid border-border bg-page p-[12px]">
                            <MarkdownViewer markdown={verQuery.data.contentMarkdown} />
                          </div>
                        </div>
                      )}

                      {(detail.linksIn.length > 0 || detail.linksOut.length > 0) && (
                        <div className="flex flex-col gap-[var(--space-8)]">
                          <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Traceability links</span>
                          <div className="flex flex-col gap-[6px]">
                            {detail.linksOut.map((l, idx) => (
                              <button
                                key={`out-${idx}`}
                                type="button"
                                onClick={() => setSelectedId(l.artifact.id)}
                                className="flex items-center justify-between gap-[var(--space-8)] rounded-control border border-solid border-border bg-page p-[var(--space-8)] text-left hover:bg-hover"
                              >
                                <span className="truncate font-ui-14 text-ink">
                                  {l.artifact.key} · {l.artifact.title}
                                </span>
                                <NeutralChip label={l.linkType.replace(/_/g, ' ')} />
                              </button>
                            ))}
                            {detail.linksIn.map((l, idx) => (
                              <button
                                key={`in-${idx}`}
                                type="button"
                                onClick={() => setSelectedId(l.artifact.id)}
                                className="flex items-center justify-between gap-[var(--space-8)] rounded-control border border-solid border-border bg-page p-[var(--space-8)] text-left hover:bg-hover"
                              >
                                <span className="truncate font-ui-14 text-ink">
                                  {l.artifact.key} · {l.artifact.title}
                                </span>
                                <NeutralChip label={`← ${l.linkType.replace(/_/g, ' ')}`} />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <p className="font-ui-12 text-secondary tabular-nums">
                        {detail.versions.length} version(s) · {detail.commentCount} comment(s)
                      </p>
                    </div>
                  ),
                },
                {
                  value: 'comments',
                  label: `Comments (${detail.commentCount})`,
                  content: (
                    <CommentThreadPanel
                      targetType="artifact"
                      targetId={detail.id}
                      isClientView={!detail.permissions.canViewInternal}
                      canComment={detail.permissions.canComment}
                      canCommentInternal={detail.permissions.canCommentInternal}
                    />
                  ),
                },
              ]}
            />
          </div>
        ) : null}
      </SlideOver>

      {canEdit && isReqRegister && projectId && (
        <RequirementDialog
          open={createReqOpen}
          onOpenChange={setCreateReqOpen}
          projectId={projectId}
          phaseId={phaseId}
          canShare={canShare}
        />
      )}

      <ConflictDialog
        open={conflictOpen}
        onOpenChange={setConflictOpen}
        onReload={() => {
          setConflictOpen(false);
          void query.refetch();
          if (selectedId) void detailQuery.refetch();
        }}
      />
    </>
  );
}

/**
 * Analysis "Stakeholder inputs" tab (Step 6B Part C):
 * Uses project-level meetings under a clear heading "Project-level meetings" (never attributed to a module).
 */
export function StakeholderInputsTab({
  projectId,
  isClientView,
}: {
  projectId: string;
  isClientView: boolean;
}) {
  const query = useProjectMeetingsQuery(projectId);
  const [search, setSearch] = useState('');

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const filtered = items.filter((m) => {
    const q = search.trim().toLowerCase();
    return !q || m.title.toLowerCase().includes(q) || (m.summary ?? '').toLowerCase().includes(q);
  });

  return (
    <div className="flex flex-col gap-[var(--space-16)]">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <h3 className="font-ui-20 text-ink">Project-level meetings</h3>
          <p className="font-ui-14 text-secondary">
            Shared project meetings from the knowledge base (not mapped to individual modules).
          </p>
        </div>
        <span className="font-ui-14 text-secondary tabular-nums">
          {filtered.length} {isClientView ? 'shared ' : ''}meetings
        </span>
      </div>

      <SearchField
        ariaLabel="Search project-level meetings"
        placeholder="Search meetings..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No meetings match."
          description={
            query.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : 'No project-level meetings recorded.'
          }
        />
      ) : (
        <div className="flex flex-col gap-[var(--space-16)]">
          {filtered.map((m) => (
            <SurfaceCard key={m.id} padding="md">
              <div className="flex flex-wrap items-start justify-between gap-[12px]">
                <div className="flex flex-col gap-[4px]">
                  <h4 className="font-ui-16 font-medium text-ink">{m.title}</h4>
                  <div className="flex flex-wrap items-center gap-[var(--space-8)] font-ui-12 text-secondary">
                    <span className="tabular-nums">{formatShortDate(m.meetingDate)}</span>
                    {m.kind && <span>· {m.kind}</span>}
                    {m.participants.length > 0 && (
                      <AvatarGroup names={m.participants.map((p) => p.name)} max={4} />
                    )}
                  </div>
                </div>
                <VisibilityChip visibility={m.visibility} />
              </div>
              {m.summary && <p className="font-ui-14 text-ink">{m.summary}</p>}
              {m.actions && (
                <p className="rounded-control bg-section p-[12px] font-ui-12 text-secondary">
                  <strong className="text-ink">Actions:</strong> {m.actions}
                </p>
              )}
            </SurfaceCard>
          ))}
        </div>
      )}
    </div>
  );
}

export function CoverageMatrixTab({
  moduleId,
  isClientView,
}: {
  moduleId: string;
  isClientView: boolean;
}) {
  const query = useModuleCoverageQuery(moduleId);
  const [gapsOnly, setGapsOnly] = useState(false);
  const [search, setSearch] = useState('');

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title="No coverage data yet."
        description="Requirements linked to test cases appear in this coverage matrix."
      />
    );
  }

  const filtered = items.filter((row) => {
    if (gapsOnly && row.coverageStatus !== 'Gap') return false;
    const q = search.trim().toLowerCase();
    return !q || row.key.toLowerCase().includes(q) || row.title.toLowerCase().includes(q);
  });

  return (
    <SurfaceCard padding="md">
      <div className="flex flex-wrap items-center gap-[12px]">
        <div className="min-w-[220px] flex-1">
          <SearchField
            ariaLabel="Search coverage requirements"
            placeholder="Search requirements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {!isClientView && (
          <SwitchField id="gaps-only" label="Gaps only" checked={gapsOnly} onCheckedChange={setGapsOnly} />
        )}
        <span className="font-ui-14 text-secondary tabular-nums">{filtered.length} requirements</span>
      </div>

      <TableShell caption="Requirement to test coverage matrix">
        <thead>
          <TableHeadRow>
            <TableHeaderCell>Requirement</TableHeaderCell>
            <TableHeaderCell>Title</TableHeaderCell>
            {!isClientView && <TableHeaderCell>Test cases</TableHeaderCell>}
            {!isClientView && <TableHeaderCell>Linked defects</TableHeaderCell>}
            <TableHeaderCell>Coverage</TableHeaderCell>
          </TableHeadRow>
        </thead>
        <tbody>
          {filtered.map((row) => (
            <TableBodyRow key={row.requirementId}>
              <TableCell className="whitespace-nowrap font-ui-12 text-secondary tabular-nums">{row.key}</TableCell>
              <TableCell className="font-medium text-ink">{row.title}</TableCell>
              {!isClientView && (
                <TableCell className="tabular-nums">{row.testCaseCount ?? '–'}</TableCell>
              )}
              {!isClientView && (
                <TableCell className="tabular-nums">{row.linkedDefectCount ?? '–'}</TableCell>
              )}
              <TableCell>
                <CoverageChip status={row.coverageStatus} />
              </TableCell>
            </TableBodyRow>
          ))}
        </tbody>
      </TableShell>
    </SurfaceCard>
  );
}

export function TimelineTab({
  projectId,
  phaseId,
  canEdit = false,
  canShare = false,
}: {
  projectId?: string;
  phaseId: string;
  canEdit?: boolean;
  canShare?: boolean;
}) {
  const query = usePhaseMilestonesQuery(phaseId);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<MilestoneItem | null>(null);
  const [conflictOpen, setConflictOpen] = useState(false);

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const timeline = query.data?.timeline ?? [];
  const canAdd = canEdit && Boolean(projectId);

  if (items.length === 0 && timeline.length === 0) {
    return (
      <>
        <EmptyState
          title="No timeline events recorded."
          description="Milestones, planned dates, and releases will appear here."
          actionLabel={canAdd && projectId ? 'Add milestone' : undefined}
          onAction={canAdd && projectId ? () => setCreateOpen(true) : undefined}
        />
        {canAdd && projectId && (
          <MilestoneDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            projectId={projectId}
            defaultPhaseId={phaseId}
            canManageProjectScope={canShare}
            canShare={canShare}
          />
        )}
      </>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-[var(--space-24)]">
        <SurfaceCard
          title="Milestones"
          padding="md"
          action={
            canAdd ? (
              <Button
                variant="secondary"
                size="s"
                leadingIcon={<Plus size={14} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setCreateOpen(true)}
              >
                Add milestone
              </Button>
            ) : undefined
          }
        >
          {items.length === 0 ? (
            <p className="font-ui-14 text-secondary">No milestones recorded yet.</p>
          ) : (
            <div className="flex flex-col gap-[var(--space-8)]">
              {items.map((m) => {
                const canEditMs = canAdd && (m.scope === 'phase' || canShare);
                return (
                  <MilestoneRow
                    key={m.id}
                    date={m.dueDate}
                    title={m.title}
                    status={m.status}
                    scope={m.scope}
                    action={
                      canEditMs ? (
                        <button
                          type="button"
                          aria-label={`Edit milestone: ${m.title}`}
                          onClick={() => setEditTarget(m)}
                          className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                        >
                          <Pencil size={15} strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      ) : undefined
                    }
                  />
                );
              })}
            </div>
          )}
        </SurfaceCard>

        {timeline.length > 0 && (
          <SurfaceCard title="Combined timeline" padding="md">
            <TableShell caption="Timeline union">
              <thead>
                <TableHeadRow>
                  <TableHeaderCell>Date</TableHeaderCell>
                  <TableHeaderCell>Item</TableHeaderCell>
                  <TableHeaderCell>Kind</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                </TableHeadRow>
              </thead>
              <tbody>
                {timeline.map((t, idx) => (
                  <TableBodyRow key={`${t.kind}-${t.code ?? idx}-${t.date}`}>
                    <TableCell className="whitespace-nowrap text-secondary tabular-nums">
                      {formatShortDate(t.date)}
                    </TableCell>
                    <TableCell className="font-medium text-ink">{t.title}</TableCell>
                    <TableCell>
                      <NeutralChip label={t.kind.replace(/_/g, ' ')} />
                    </TableCell>
                    <TableCell>
                      <NeutralChip label={t.status.replace(/_/g, ' ')} />
                    </TableCell>
                  </TableBodyRow>
                ))}
              </tbody>
            </TableShell>
          </SurfaceCard>
        )}
      </div>

      {canAdd && projectId && (
        <>
          <MilestoneDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            projectId={projectId}
            defaultPhaseId={phaseId}
            canManageProjectScope={canShare}
            canShare={canShare}
            onConflict={() => setConflictOpen(true)}
          />
          <MilestoneDialog
            open={Boolean(editTarget)}
            onOpenChange={(open) => {
              if (!open) setEditTarget(null);
            }}
            projectId={projectId}
            defaultPhaseId={phaseId}
            canManageProjectScope={canShare}
            canShare={canShare}
            target={editTarget}
            onConflict={() => setConflictOpen(true)}
          />
        </>
      )}

      <ConflictDialog
        open={conflictOpen}
        onOpenChange={setConflictOpen}
        onReload={() => {
          setConflictOpen(false);
          void query.refetch();
        }}
      />
    </>
  );
}

export function BudgetTab({ projectId }: { projectId: string }) {
  const query = useProjectBudgetQuery(projectId);

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const total = query.data?.totalBudgetUsd ?? null;
  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  return (
    <div className="flex flex-col gap-[var(--space-16)]">
      <InlineBanner tone="info" message="Internal only. Hidden from client users." />
      {total !== null && (
        <div className="max-w-[280px]">
          <StatCard label="Total project budget" value={fmt(total)} />
        </div>
      )}
      <SurfaceCard title="Budget lines" padding="md">
        <TableShell caption="Project budget lines">
          <thead>
            <TableHeadRow>
              <TableHeaderCell>Area</TableHeaderCell>
              <TableHeaderCell>Planned</TableHeaderCell>
              <TableHeaderCell>Spent</TableHeaderCell>
              <TableHeaderCell>Committed</TableHeaderCell>
              <TableHeaderCell>Notes</TableHeaderCell>
            </TableHeadRow>
          </thead>
          <tbody>
            {items.map((b) => (
              <TableBodyRow key={b.id}>
                <TableCell className="font-medium text-ink">{b.area}</TableCell>
                <TableCell className="tabular-nums">{fmt(b.plannedUsd)}</TableCell>
                <TableCell className="tabular-nums">{fmt(b.spentUsd)}</TableCell>
                <TableCell className="tabular-nums">{fmt(b.committedUsd)}</TableCell>
                <TableCell className="text-secondary">{b.notes ?? '–'}</TableCell>
              </TableBodyRow>
            ))}
          </tbody>
        </TableShell>
      </SurfaceCard>
    </div>
  );
}

export function ResourcesTab({
  projectId,
  isClientView,
}: {
  projectId: string;
  isClientView: boolean;
}) {
  const query = useProjectMembersQuery(projectId, !isClientView);

  if (isClientView) {
    return (
      <EmptyState
        title="Team directory is internal only."
        description={LABELS.noSharedItemsReason}
      />
    );
  }
  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  return (
    <SurfaceCard title="Project resources" padding="md">
      <div className="flex flex-col divide-y divide-border">
        {items.map((m) => (
          <MemberRow
            key={m.id}
            name={m.name}
            role={m.role}
            detail={`${m.jobTitle ?? m.side}${m.moduleRestricted ? ' · Restricted modules' : ''}`}
          />
        ))}
      </div>
    </SurfaceCard>
  );
}

export function MonitoringTab({ phaseId }: { phaseId: string }) {
  const query = usePhaseMonitoringQuery(phaseId);

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title="No SLO measures recorded."
        description="Operational metrics and targets will appear here once configured."
      />
    );
  }

  return (
    <div className="flex flex-col gap-[var(--space-16)]">
      <InlineBanner tone="info" message="Internal only. Hidden from client users." />
      <SurfaceCard title="Monitoring and SLO health" padding="md">
        <TableShell caption="SLO measures">
          <thead>
            <TableHeadRow>
              <TableHeaderCell>Metric</TableHeaderCell>
              <TableHeaderCell>Target</TableHeaderCell>
              <TableHeaderCell>Actual</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Notes</TableHeaderCell>
            </TableHeadRow>
          </thead>
          <tbody>
            {items.map((m) => (
              <TableBodyRow key={m.id}>
                <TableCell className="font-medium text-ink">{m.metricName}</TableCell>
                <TableCell className="tabular-nums">{m.targetValue}</TableCell>
                <TableCell className="tabular-nums">{m.actualValue ?? '–'}</TableCell>
                <TableCell>
                  <NeutralChip
                    label={m.status ?? 'Unknown'}
                    tone={m.status?.toLowerCase().includes('breach') ? 'danger' : 'neutral'}
                  />
                </TableCell>
                <TableCell className="text-secondary">{m.notes ?? '–'}</TableCell>
              </TableBodyRow>
            ))}
          </tbody>
        </TableShell>
      </SurfaceCard>
    </div>
  );
}

export function EnvironmentsGapTab({ phaseId }: { phaseId: string }) {
  const query = usePhaseEnvironmentsQuery(phaseId);
  if (query.isLoading && !query.data) return <SkeletonCard rows={3} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;
  return (
    <EmptyState
      title="No environment URLs recorded."
      description={
        query.data?.reason === 'no_data'
          ? 'No live Dev, Staging, or Production URLs are present in the knowledge base (reason: no_data).'
          : LABELS.noDataReason
      }
    />
  );
}

export function EmptyGapTab({
  title,
  phaseId,
  artifactType,
  label,
}: {
  title: string;
  phaseId: string;
  artifactType: string;
  label: string;
}) {
  const query = usePhaseArtifactsQuery(phaseId, artifactType);
  if (query.isLoading && !query.data) return <SkeletonCard rows={3} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const reason = query.data?.reason ?? 'no_data';
  return (
    <div className="flex flex-col gap-[var(--space-16)]">
      <div className="flex items-center gap-[var(--space-8)] font-ui-12 text-secondary">
        <Lock size={14} strokeWidth={1.5} aria-hidden="true" />
        <span>{reason === 'no_shared_items' ? LABELS.noSharedItemsReason : `API reason: ${reason}`}</span>
      </div>
      <EmptyState
        title={title}
        description={
          reason === 'no_shared_items'
            ? LABELS.noSharedItemsReason
            : `No structured ${label} records are present in the knowledge base (${reason}).`
        }
      />
    </div>
  );
}
