import { Fragment, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Clock, Lock, Plus, TriangleAlert } from 'lucide-react';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  usePhaseApprovalsQuery,
  usePhaseCommentsQuery,
  usePhaseCriteriaQuery,
  usePhaseDocumentsQuery,
  usePhaseHistoryQuery,
  usePhaseTasksQuery,
} from '../../api/queries';
import type { ModuleOverviewResponse, PhaseDetailResponse } from '../../api/types';
import {
  Button,
  CommentItem,
  CompactDocumentCard,
  CriteriaCounter,
  CriterionTypeChip,
  EmptyState,
  ErrorState,
  InlineBanner,
  MarkdownViewer,
  NeutralChip,
  SearchField,
  SegmentedControl,
  SelectField,
  SkeletonCard,
  StatCard,
  StatusChip,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  UserAvatar,
  VisibilityChip,
} from '../../components/ui';
import { LABELS } from '../../config/labels';
import { formatPct, formatShortDate, isOverdue, type WorkStatus } from '../../lib/format';

export function PhaseOverviewTab({
  phaseDetail,
  moduleData,
  demoDate,
  isClientView,
  onSelectTab,
}: {
  phaseDetail: PhaseDetailResponse;
  moduleData: ModuleOverviewResponse;
  demoDate: string;
  isClientView: boolean;
  onSelectTab: (tab: string) => void;
}) {
  const phaseSummary = moduleData.module.phases.find((p) => p.id === phaseDetail.id);
  const docsQuery = usePhaseDocumentsQuery(phaseDetail.id);
  const tasksQuery = usePhaseTasksQuery(phaseDetail.id);
  const phaseAlerts = moduleData.alerts.filter((a) => a.phase === phaseDetail.phase);

  const progressVal =
    phaseDetail.phase === 'maintenance'
      ? phaseSummary?.health ?? 'Not live'
      : formatPct(phaseSummary?.progress ?? null);

  return (
    <div className="flex flex-col gap-[var(--space-24)]">
      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={phaseDetail.phase === 'maintenance' ? 'Health' : 'Progress'} value={progressVal} />
        <StatCard label="Criteria met" value={`${phaseDetail.criteriaMet} of ${phaseDetail.criteriaTotal}`} />
        <StatCard
          label={`${LABELS.tasksTab} done`}
          value={
            isClientView
              ? '–'
              : `${phaseSummary?.tasksDone ?? 0} of ${phaseSummary?.tasksTotal ?? (tasksQuery.data?.items.length ?? 0)}`
          }
          caption={isClientView ? 'Internal only' : undefined}
        />
        <StatCard label="Planned end" value={formatShortDate(phaseDetail.plannedEnd)} />
      </div>

      <SurfaceCard title="Phase summary" padding="md">
        {phaseDetail.note ? (
          <p className="font-ui-14 leading-[22px] text-ink">{phaseDetail.note}</p>
        ) : (
          <p className="font-ui-14 text-secondary">No phase summary notes recorded yet.</p>
        )}
      </SurfaceCard>

      {!isClientView && (
        <SurfaceCard title="Needs attention" padding="md">
          {phaseAlerts.length === 0 && !phaseDetail.approvalBanner ? (
            <p className="font-ui-14 text-secondary">No open alerts or pending blockers for this phase.</p>
          ) : (
            <div className="flex flex-col gap-[var(--space-8)]">
              {phaseDetail.approvalBanner?.status === 'invalidated' && (
                <InlineBanner
                  tone="warning"
                  message="Approval invalidated. Review the latest edits and request approval again."
                />
              )}
              {phaseAlerts.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start gap-[12px] rounded-control border border-solid border-border bg-page p-[12px]"
                >
                  <TriangleAlert size={18} strokeWidth={1.5} className="mt-[2px] shrink-0 text-warning-text" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-ui-14 text-ink">{a.title}</p>
                    <span className="font-ui-12 text-secondary tabular-nums">Raised {formatShortDate(a.raisedDate)}</span>
                  </div>
                  <NeutralChip label={a.severity} tone={a.severity === 'high' ? 'danger' : 'warning'} />
                </div>
              ))}
            </div>
          )}
        </SurfaceCard>
      )}

      <SurfaceCard
        title="Key deliverables"
        padding="md"
        action={
          docsQuery.data?.items.length ? (
            <Button variant="ghost" size="s" onClick={() => onSelectTab(phaseDetail.availableTabs.includes('srs') ? 'srs' : phaseDetail.availableTabs.includes('deliverables') ? 'deliverables' : phaseDetail.availableTabs[0])}>
              View documents
            </Button>
          ) : undefined
        }
      >
        {docsQuery.isLoading ? (
          <SkeletonCard rows={2} />
        ) : !docsQuery.data || docsQuery.data.items.length === 0 ? (
          <p className="font-ui-14 text-secondary">
            {docsQuery.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : 'No phase documents linked yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
            {docsQuery.data.items.slice(0, 4).map((doc) => (
              <CompactDocumentCard
                key={doc.id}
                title={doc.title}
                status={doc.status}
                visibility={doc.visibility}
                meta={doc.key}
              />
            ))}
          </div>
        )}
      </SurfaceCard>

      {isClientView && isOverdue(phaseDetail.plannedEnd, demoDate) && phaseDetail.status !== 'completed' && (
        <InlineBanner
          tone="warning"
          message={`Planned end date (${formatShortDate(phaseDetail.plannedEnd)}) has passed.`}
        />
      )}
    </div>
  );
}

export function TasksTab({
  phaseId,
  demoDate,
  canEdit,
}: {
  phaseId: string;
  demoDate: string;
  canEdit: boolean;
}) {
  const query = usePhaseTasksQuery(phaseId);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title={`No ${LABELS.tasksTab.toLowerCase()} visible.`}
        description={
          query.data?.reason === 'no_shared_items'
            ? LABELS.noSharedItemsReason
            : `No ${LABELS.tasksTab.toLowerCase()} have been recorded for this phase yet.`
        }
      />
    );
  }

  const filtered = items.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery = !q || t.title.toLowerCase().includes(q) || (t.code ?? '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <SurfaceCard padding="md">
      <div className="flex flex-wrap items-center gap-[12px]">
        <div className="min-w-[220px] flex-1">
          <SearchField
            ariaLabel={`Search ${LABELS.tasksTab.toLowerCase()}`}
            placeholder={`Search ${LABELS.tasksTab.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-[180px]">
          <SelectField
            ariaLabel="Filter by status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All statuses' },
              { value: 'to_do', label: LABELS.statusLabels.to_do },
              { value: 'in_progress', label: LABELS.statusLabels.in_progress },
              { value: 'under_review', label: LABELS.statusLabels.under_review },
              { value: 'blocked', label: LABELS.statusLabels.blocked },
              { value: 'completed', label: LABELS.statusLabels.completed },
              { value: 'on_hold', label: LABELS.statusLabels.on_hold },
              { value: 'not_started', label: LABELS.statusLabels.not_started },
            ]}
          />
        </div>
        {canEdit && (
          <Button
            variant="primary"
            leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
            tooltip={LABELS.writeDisabledTooltip}
            aria-disabled="true"
          >
            Add task
          </Button>
        )}
      </div>

      <TableShell caption={LABELS.tasksTab}>
        <thead>
          <TableHeadRow>
            <TableHeaderCell>Key</TableHeaderCell>
            <TableHeaderCell>Task</TableHeaderCell>
            <TableHeaderCell>Assignee</TableHeaderCell>
            <TableHeaderCell>Due date</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Hours</TableHeaderCell>
          </TableHeadRow>
        </thead>
        <tbody>
          {filtered.map((t) => {
            const overdue = isOverdue(t.dueDate, demoDate) && t.status !== 'completed';
            const open = expandedId === t.id;
            return (
              <Fragment key={t.id}>
                <TableBodyRow selected={open}>
                  <TableCell className="whitespace-nowrap font-ui-12 text-secondary tabular-nums">
                    <button
                      type="button"
                      onClick={() => setExpandedId(open ? null : t.id)}
                      className="inline-flex items-center gap-[4px] hover:text-ink"
                    >
                      {open ? <ChevronDown size={14} strokeWidth={1.5} /> : <ChevronRight size={14} strokeWidth={1.5} />}
                      <span>{t.code ?? '–'}</span>
                    </button>
                  </TableCell>
                  <TableCell className="font-medium text-ink">{t.title}</TableCell>
                  <TableCell>
                    {t.assigneeName ? (
                      <span className="inline-flex items-center gap-[var(--space-8)] whitespace-nowrap">
                        <UserAvatar name={t.assigneeName} size={24} />
                        <span>{t.assigneeName}</span>
                      </span>
                    ) : (
                      <span className="text-secondary">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">
                    <span className={`inline-flex items-center gap-[4px] ${overdue ? 'text-danger-text' : 'text-ink'}`}>
                      {overdue && <Clock size={14} strokeWidth={1.5} aria-hidden="true" />}
                      <span>{formatShortDate(t.dueDate)}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusChip status={t.status as WorkStatus} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-secondary tabular-nums">
                    {t.actHours ?? 0} / {t.estHours ?? '–'}h
                  </TableCell>
                </TableBodyRow>
                {open && (
                  <tr key={`${t.id}-detail`} className="border-b border-solid border-border bg-section">
                    <td colSpan={6} className="px-[var(--space-24)] py-[12px]">
                      <div className="flex flex-wrap items-center gap-[var(--space-24)] font-ui-12 text-secondary">
                        <span>Priority: <strong className="text-ink">{t.priority ?? '–'}</strong></span>
                        <span>Reviewer: <strong className="text-ink">{t.reviewerName ?? '–'}</strong></span>
                        <span>Start: <strong className="text-ink">{formatShortDate(t.startDate)}</strong></span>
                        <span>Completed: <strong className="text-ink">{formatShortDate(t.completedAt)}</strong></span>
                        <VisibilityChip visibility={t.visibility} />
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </TableShell>
      <p className="font-ui-14 text-secondary tabular-nums">
        Showing {filtered.length} of {items.length} {LABELS.tasksTab.toLowerCase()}
      </p>
    </SurfaceCard>
  );
}

export function ExitCriteriaTab({
  phaseId,
  canEdit,
}: {
  phaseId: string;
  canEdit: boolean;
}) {
  const query = usePhaseCriteriaQuery(phaseId);

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title="No exit criteria recorded."
        description="Exit criteria define the conditions required before phase approval."
      />
    );
  }

  const met = items.filter((c) => c.isMet).length;

  return (
    <SurfaceCard padding="md">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)] border-b border-solid border-border pb-[var(--space-16)] md:flex-nowrap">
        <div className="min-w-0 flex-1">
          <CriteriaCounter met={met} total={items.length} />
        </div>
        <div className="flex shrink-0 items-center gap-[12px]">
          {!canEdit && <span className="font-ui-12 text-secondary">Only project managers and phase owners can edit.</span>}
          {canEdit && (
            <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
              Add criterion
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col divide-y divide-border">
        {items.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center gap-[12px] py-[12px]">
            <span
              aria-hidden="true"
              className={`inline-flex size-[20px] shrink-0 items-center justify-center rounded-[4px] border border-solid ${
                c.isMet ? 'border-ink bg-ink text-page' : 'border-border-input bg-page text-transparent'
              }`}
            >
              {c.metSource === 'approval' && !c.isMet ? (
                <Lock size={12} strokeWidth={1.5} className="text-secondary" />
              ) : (
                <Check size={14} strokeWidth={2} />
              )}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="font-ui-14 font-medium text-ink">{c.text}</span>
              {c.evidenceNote && <span className="font-ui-12 text-secondary">{c.evidenceNote}</span>}
            </div>
            {c.metSource && <CriterionTypeChip type={c.metSource} />}
            {c.required && <NeutralChip label="Required" />}
            <span className="w-[104px] text-right font-ui-12 text-secondary tabular-nums">
              {c.isMet ? `Met ${formatShortDate(c.metAt)}` : 'Not met'}
            </span>
            {canEdit && (
              <Button variant="ghost" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                {c.isMet ? 'Update' : 'Override'}
              </Button>
            )}
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function DiscussionTab({
  phaseId,
  isClientView,
}: {
  phaseId: string;
  isClientView: boolean;
}) {
  const query = usePhaseCommentsQuery(phaseId);
  const [filter, setFilter] = useState<'all' | 'internal' | 'shared'>(isClientView ? 'shared' : 'all');

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const filtered = items.filter((c) => {
    if (isClientView) return c.visibility === 'shared';
    if (filter === 'all') return true;
    return c.visibility === filter;
  });

  const roots = filtered.filter((c) => !c.parentCommentId);
  const repliesByParent = new Map<string, typeof filtered>();
  for (const c of filtered) {
    if (c.parentCommentId) {
      const arr = repliesByParent.get(c.parentCommentId) ?? [];
      arr.push(c);
      repliesByParent.set(c.parentCommentId, arr);
    }
  }
  const orphanReplies = filtered.filter(
    (c) => c.parentCommentId && !roots.some((r) => r.id === c.parentCommentId)
  );
  const topLevel = [...roots, ...orphanReplies];

  return (
    <div className="flex flex-col gap-[var(--space-24)]">
      {!isClientView && (
        <div className="flex items-center justify-between">
          <SegmentedControl
            ariaLabel="Filter discussion visibility"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'internal', label: 'Internal' },
              { value: 'shared', label: 'Shared' },
            ]}
          />
          <span className="font-ui-14 text-secondary tabular-nums">{filtered.length} comments</span>
        </div>
      )}

      {topLevel.length === 0 ? (
        <EmptyState
          title="No comments yet."
          description={
            query.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : 'No discussion threads have been posted on this phase yet.'
          }
        />
      ) : (
        <div className="flex flex-col gap-[var(--space-16)]">
          {topLevel.map((comment) => {
            const replies = repliesByParent.get(comment.id) ?? [];
            return (
              <SurfaceCard key={comment.id} padding="md">
                <CommentItem
                  authorName={comment.authorName}
                  authorRole={comment.authorRole}
                  postedDate={comment.postedDate}
                  body={comment.body}
                  visibility={comment.visibility}
                />
                {replies.map((reply) => (
                  <CommentItem
                    key={reply.id}
                    authorName={reply.authorName}
                    authorRole={reply.authorRole}
                    postedDate={reply.postedDate}
                    body={reply.body}
                    visibility={reply.visibility}
                    isReply
                  />
                ))}
              </SurfaceCard>
            );
          })}
        </div>
      )}

      <SurfaceCard tone="section" padding="sm">
        <div className="flex flex-col gap-[12px]">
          <textarea
            aria-label="Write a comment"
            placeholder="Write a comment..."
            disabled
            className="min-h-[80px] w-full resize-none rounded-control border border-solid border-border bg-page p-[12px] font-ui-14 text-disabled"
          />
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-8)]">
            <span className="font-ui-12 text-secondary">Commenting is enabled in Step 7.</span>
            <Button variant="primary" size="s" disabled tooltip={LABELS.writeDisabledTooltip}>
              Post
            </Button>
          </div>
        </div>
      </SurfaceCard>
    </div>
  );
}

export function ApprovalsTab({
  phaseId,
  canApprove,
}: {
  phaseId: string;
  canApprove: boolean;
}) {
  const query = usePhaseApprovalsQuery(phaseId);

  if (query.isLoading && !query.data) return <SkeletonCard rows={3} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title="No approval requests yet."
        description={
          query.data?.reason === 'no_shared_items'
            ? LABELS.noSharedItemsReason
            : 'Approvals requested for this phase will appear here.'
        }
      />
    );
  }

  const statusToChip = (st: string): WorkStatus => {
    if (st === 'approved' || st === 'acknowledged') return 'completed';
    if (st === 'rejected' || st === 'invalidated') return 'blocked';
    if (st === 'withdrawn') return 'on_hold';
    return 'under_review';
  };

  return (
    <div className="flex flex-col gap-[var(--space-16)]">
      {items.map((ap) => (
        <SurfaceCard key={ap.id} padding="md">
          {ap.status === 'invalidated' && (
            <InlineBanner
              tone="warning"
              message="Approval invalidated: the deliverable was edited after approval."
            />
          )}
          <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
            <div className="flex flex-col gap-[4px]">
              <h3 className="font-ui-20 text-ink">
                {ap.approvalTypeLabel ?? ap.kind.replace(/_/g, ' ')} {ap.code ? `· ${ap.code}` : ''}
              </h3>
              <span className="font-ui-12 text-secondary tabular-nums">
                Requested {formatShortDate(ap.requestedDate)}
                {ap.decidedDate ? ` · Decided ${formatShortDate(ap.decidedDate)}` : ''}
              </span>
            </div>
            <div className="flex items-center gap-[var(--space-8)]">
              <VisibilityChip visibility={ap.visibility} />
              <StatusChip status={statusToChip(ap.status)} label={ap.status.replace(/_/g, ' ')} />
            </div>
          </div>

          {ap.note && <p className="font-ui-14 text-ink">{ap.note}</p>}

          {ap.approvers.length > 0 && (
            <div className="flex flex-col gap-[var(--space-8)]">
              <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Approvers</span>
              <div className="flex flex-col gap-[6px]">
                {ap.approvers.map((person, idx) => (
                  <div
                    key={`${ap.id}-ap-${idx}`}
                    className="flex items-center justify-between rounded-control border border-solid border-border bg-section px-[12px] py-[8px]"
                  >
                    <span className="inline-flex items-center gap-[var(--space-8)] font-ui-14 text-ink">
                      <UserAvatar name={person.name} size={24} />
                      <span>{person.name}</span>
                    </span>
                    <NeutralChip label={person.code ?? 'Approver'} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {ap.decisions.length > 0 && (
            <div className="flex flex-col gap-[var(--space-8)]">
              <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Decision history</span>
              <div className="flex flex-col divide-y divide-border">
                {ap.decisions.map((d, idx) => (
                  <div key={`${ap.id}-dec-${idx}`} className="flex flex-wrap items-start justify-between gap-[var(--space-8)] py-[8px]">
                    <div className="flex flex-col gap-[2px]">
                      <span className="font-ui-14 font-medium text-ink">
                        {d.approverName} · {d.decision}
                      </span>
                      {d.comment && <span className="font-ui-14 text-secondary">{d.comment}</span>}
                    </div>
                    <span className="font-ui-12 text-secondary tabular-nums">{formatShortDate(d.decidedDate)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {ap.status === 'pending' && canApprove && (
            <div className="flex items-center justify-end gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
              <Button variant="secondary" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                Reject
              </Button>
              <Button variant="primary" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                Approve
              </Button>
            </div>
          )}
        </SurfaceCard>
      ))}
    </div>
  );
}

export function HistoryTab({ phaseId }: { phaseId: string }) {
  const query = usePhaseHistoryQuery(phaseId);

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        title="No history events visible."
        description={
          query.data?.reason === 'no_shared_items'
            ? LABELS.noSharedItemsReason
            : 'Status changes and phase events will appear here.'
        }
      />
    );
  }

  return (
    <SurfaceCard title="History" padding="md">
      <div className="flex flex-col divide-y divide-border">
        {items.map((ev) => (
          <div key={ev.id} className="flex flex-wrap items-start gap-[12px] py-[12px]">
            <span className="w-[64px] shrink-0 font-ui-12 text-secondary tabular-nums">
              {formatShortDate(ev.eventDate)}
            </span>
            <UserAvatar name={ev.actorName ?? 'System'} size={24} />
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="font-ui-14 text-ink">
                <strong>{ev.actorName ?? 'System'}</strong> · {ev.eventType.replace(/_/g, ' ')}
                {ev.status ? ` (${ev.status.replace(/_/g, ' ')})` : ''}
              </span>
              {ev.note && <span className="font-ui-14 text-secondary">{ev.note}</span>}
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function DocumentsTab({
  phaseId,
  title = 'Documents',
  canEdit,
}: {
  phaseId: string;
  title?: string;
  canEdit: boolean;
}) {
  const docsQuery = usePhaseDocumentsQuery(phaseId);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedVersionNo, setSelectedVersionNo] = useState<number | null>(null);

  const docs = docsQuery.data?.items ?? [];
  const activeDocId = selectedDocId ?? docs[0]?.id ?? null;
  const detailQuery = useArtifactDetailQuery(activeDocId ?? undefined, Boolean(activeDocId));
  const versions = detailQuery.data?.versions ?? [];
  const latestNo = versions[0]?.versionNo;
  const activeVersionNo =
    selectedVersionNo !== null && versions.some((v) => v.versionNo === selectedVersionNo)
      ? selectedVersionNo
      : latestNo;
  const verQuery = useArtifactVersionQuery(activeDocId ?? undefined, activeVersionNo, Boolean(activeDocId && activeVersionNo));

  if (docsQuery.isLoading && !docsQuery.data) return <SkeletonCard rows={4} />;
  if (docsQuery.isError) return <ErrorState requestId={docsQuery.error.requestId} onRetry={() => void docsQuery.refetch()} />;

  if (docs.length === 0) {
    return (
      <EmptyState
        title={`No ${title.toLowerCase()} yet.`}
        description={
          docsQuery.data?.reason === 'no_shared_items'
            ? LABELS.noSharedItemsReason
            : 'Documents linked to this phase will appear here.'
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-[var(--space-24)] lg:grid-cols-12">
      <div className="flex flex-col gap-[var(--space-8)] lg:col-span-4">
        <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">{title}</span>
        {docs.map((doc) => {
          const selected = doc.id === activeDocId;
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => {
                setSelectedDocId(doc.id);
                setSelectedVersionNo(null);
              }}
              className={`w-full rounded-card border bg-page p-[12px] text-left transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                selected ? 'border-2 border-solid border-success' : 'border-solid border-border'
              }`}
            >
              <div className="flex flex-col gap-[6px]">
                <span className="font-ui-14 font-medium text-ink">{doc.title}</span>
                <div className="flex flex-wrap items-center gap-[6px]">
                  <span className="font-ui-12 text-secondary tabular-nums">{doc.key}</span>
                  <VisibilityChip visibility={doc.visibility} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <SurfaceCard padding="md">
          <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)] border-b border-solid border-border pb-[var(--space-16)]">
            <div className="flex flex-col gap-[4px]">
              <h3 className="font-title-24 text-ink">
                {detailQuery.data?.title ?? docs.find((d) => d.id === activeDocId)?.title}
              </h3>
              <span className="font-ui-12 text-secondary tabular-nums">
                {detailQuery.data?.key}
                {verQuery.data?.effectiveDate ? ` · Effective ${formatShortDate(verQuery.data.effectiveDate)}` : ''}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--space-8)]">
              {canEdit && (
                <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Upload new version
                </Button>
              )}
              {verQuery.data && (
                <NeutralChip label={verQuery.data.versionLabel ?? `v${verQuery.data.versionNo}`} />
              )}
            </div>
          </div>

          {verQuery.isLoading ? (
            <SkeletonCard rows={6} />
          ) : verQuery.isError ? (
            <ErrorState requestId={verQuery.error.requestId} onRetry={() => void verQuery.refetch()} />
          ) : verQuery.data?.contentMarkdown ? (
            <div className="rounded-control border border-solid border-border bg-page p-[var(--space-24)]">
              <MarkdownViewer markdown={verQuery.data.contentMarkdown} />
            </div>
          ) : (
            <p className="font-ui-14 text-secondary">No Markdown content stored for this version.</p>
          )}

          {versions.length > 0 && (
            <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
              <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Versions</span>
              <div className="flex flex-col divide-y divide-border">
                {versions.map((v) => (
                  <div key={v.id} className="flex items-center justify-between gap-[var(--space-8)] py-[8px]">
                    <div className="flex flex-col">
                      <span className="font-ui-14 font-medium text-ink tabular-nums">
                        {v.versionLabel ?? `v${v.versionNo}`} · {formatShortDate(v.effectiveDate)}
                      </span>
                      {v.changeNote && <span className="font-ui-12 text-secondary">{v.changeNote}</span>}
                    </div>
                    <Button
                      variant={v.versionNo === activeVersionNo ? 'secondary' : 'ghost'}
                      size="s"
                      onClick={() => setSelectedVersionNo(v.versionNo)}
                    >
                      Open
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SurfaceCard>
      </div>
    </div>
  );
}
