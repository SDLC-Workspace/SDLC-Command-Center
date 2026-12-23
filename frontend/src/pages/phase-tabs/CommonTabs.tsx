import { Fragment, useState } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, Clock, Lock, Pencil, Plus, Trash2, TriangleAlert } from 'lucide-react';
import {
  useArtifactDetailQuery,
  useArtifactVersionQuery,
  useCreateArtifactVersionMutation,
  useDecideApprovalMutation,
  useDeleteCriterionMutation,
  usePhaseApprovalsQuery,
  usePhaseCriteriaQuery,
  usePhaseDocumentsQuery,
  usePhaseHistoryQuery,
  usePhaseTasksQuery,
  useReorderCriteriaMutation,
  useRequestApprovalMutation,
  useToggleCriterionMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useWithdrawApprovalMutation,
} from '../../api/queries';
import type { ApprovalItemDto, CriterionItem, ModuleOverviewResponse, PhaseDetailResponse, TaskItem } from '../../api/types';
import { CommentThreadPanel } from '../../components/CommentThreadPanel';
import { CriterionDialog, TaskDialog } from '../../components/structure/PhaseCrudDialogs';
import { ArchiveConfirmDialog } from '../../components/structure/StructureDialogs';
import { FileViewer, useSignedFileUrlFetcher } from '../../components/files/FileViewer';
import { ImageCompareModal, TextDiffModal } from '../../components/files/CompareViews';
import { RichMarkdownEditor } from '../../components/files/RichMarkdownEditor';
import { UploadFileDialog } from '../../components/files/UploadDialog';
import { useAuth } from '../../auth/AuthProvider';
import { apiFetch } from '../../lib/api';
import { useQueryClient } from '@tanstack/react-query';
import {
  Button,
  CompactDocumentCard,
  ConflictDialog,
  CriteriaCounter,
  CriterionTypeChip,
  EmptyState,
  ErrorState,
  InlineBanner,
  ModalDialog,
  NeutralChip,
  SearchField,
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
  TextareaField,
  UserAvatar,
  VisibilityChip,
  useToast,
} from '../../components/ui';
import { ApiError } from '../../lib/api';
import { LABELS } from '../../config/labels';
import { formatPct, formatShortDate, isOverdue, type WorkStatus } from '../../lib/format';

const NEXT_TASK_STATUSES: Record<WorkStatus, WorkStatus[]> = {
  not_started: ['to_do', 'in_progress', 'on_hold'],
  to_do: ['in_progress', 'on_hold', 'not_started'],
  in_progress: ['under_review', 'blocked', 'on_hold', 'completed'],
  under_review: ['completed', 'in_progress', 'blocked'],
  blocked: ['in_progress', 'on_hold'],
  on_hold: ['to_do', 'in_progress'],
  completed: ['in_progress'],
};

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
  projectId,
  phaseId,
  demoDate,
  canEdit,
  canShare = false,
}: {
  projectId: string;
  phaseId: string;
  demoDate: string;
  canEdit: boolean;
  canShare?: boolean;
}) {
  const query = usePhaseTasksQuery(phaseId);
  const updateTask = useUpdateTaskStatusMutation(phaseId);
  const updateTaskDetails = useUpdateTaskMutation();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<TaskItem | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<TaskItem | null>(null);
  const [archiveErr, setArchiveErr] = useState<string | null>(null);
  const [pendingDialog, setPendingDialog] = useState<{
    task: TaskItem;
    toStatus: WorkStatus;
    field: 'note' | 'blocker' | 'holdReason' | 'reason';
    title: string;
    label: string;
    placeholder: string;
  } | null>(null);
  const [dialogText, setDialogText] = useState('');
  const [overlapDialog, setOverlapDialog] = useState<{
    task: TaskItem;
    toStatus: WorkStatus;
    dependencies: Array<{ id: string; code: string | null; title: string; status: string }>;
    extra: { note?: string; blocker?: string; holdReason?: string; reason?: string };
  } | null>(null);
  const [conflictOpen, setConflictOpen] = useState(false);

  const submitStatus = async (
    task: TaskItem,
    toStatus: WorkStatus,
    extra: { note?: string; blocker?: string; holdReason?: string; reason?: string; confirmOverlap?: boolean } = {}
  ) => {
    try {
      await updateTask.mutateAsync({
        taskId: task.id,
        body: {
          status: toStatus,
          version: task.version,
          ...extra,
        },
      });
      setPendingDialog(null);
      setDialogText('');
      setOverlapDialog(null);
      showToast(`${task.code ?? task.title} moved to ${LABELS.statusLabels[toStatus]}.`, 'success');
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setPendingDialog(null);
        setOverlapDialog(null);
        setConflictOpen(true);
        return;
      }
      if (
        err instanceof ApiError &&
        err.status === 422 &&
        typeof err.details === 'object' &&
        err.details !== null &&
        (err.details as Record<string, unknown>).rule === 'dependency_incomplete'
      ) {
        const deps = Array.isArray((err.details as Record<string, unknown>).dependencies)
          ? ((err.details as Record<string, unknown>).dependencies as Array<{
              id: string;
              code: string | null;
              title: string;
              status: string;
            }>)
          : [];
        setPendingDialog(null);
        setOverlapDialog({ task, toStatus, dependencies: deps, extra });
        return;
      }
      showToast(err instanceof Error ? err.message : 'Could not update task status.', 'error');
    }
  };

  const handleStatusSelect = (task: TaskItem, next: WorkStatus) => {
    if (next === task.status) return;
    if (next === 'completed') {
      setDialogText('');
      setPendingDialog({
        task,
        toStatus: next,
        field: 'note',
        title: `Complete ${task.code ?? 'task'}?`,
        label: 'Completion note (required)',
        placeholder: 'Summarize what was completed or verified...',
      });
      return;
    }
    if (next === 'blocked') {
      setDialogText('');
      setPendingDialog({
        task,
        toStatus: next,
        field: 'blocker',
        title: `Mark ${task.code ?? 'task'} as Blocked`,
        label: 'Blocker (required)',
        placeholder: 'Describe what is blocking this task...',
      });
      return;
    }
    if (next === 'on_hold') {
      setDialogText('');
      setPendingDialog({
        task,
        toStatus: next,
        field: 'holdReason',
        title: `Put ${task.code ?? 'task'} On Hold`,
        label: 'Hold reason (required)',
        placeholder: 'Explain why this task is paused...',
      });
      return;
    }
    if (task.status === 'completed' && next === 'in_progress') {
      setDialogText('');
      setPendingDialog({
        task,
        toStatus: next,
        field: 'reason',
        title: `Reopen ${task.code ?? 'task'}?`,
        label: 'Reopen reason (required)',
        placeholder: 'Explain why this completed task is being reopened...',
      });
      return;
    }
    void submitStatus(task, next);
  };

  const handleConfirmArchiveTask = () => {
    if (!archiveTarget) return;
    setArchiveErr(null);
    updateTaskDetails.mutate(
      { taskId: archiveTarget.id, body: { archived: true, version: archiveTarget.version } },
      {
        onSuccess: () => {
          showToast(`Archived ${archiveTarget.code ?? archiveTarget.title}.`, 'success');
          setArchiveTarget(null);
        },
        onError: (err) => {
          if (err.status === 409) {
            setArchiveTarget(null);
            setConflictOpen(true);
            return;
          }
          setArchiveErr(err.message);
        },
      }
    );
  };

  if (query.isLoading && !query.data) return <SkeletonCard rows={5} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <>
        <EmptyState
          title={`No ${LABELS.tasksTab.toLowerCase()} visible.`}
          description={
            query.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : `No ${LABELS.tasksTab.toLowerCase()} have been recorded for this phase yet.`
          }
          actionLabel={canEdit ? 'Add task' : undefined}
          onAction={canEdit ? () => setCreateOpen(true) : undefined}
        />
        {canEdit && (
          <TaskDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            projectId={projectId}
            phaseId={phaseId}
            canShare={canShare}
          />
        )}
      </>
    );
  }

  const filtered = items.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery = !q || t.title.toLowerCase().includes(q) || (t.code ?? '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <>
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
              onClick={() => setCreateOpen(true)}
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
              const nextOpts = NEXT_TASK_STATUSES[t.status as WorkStatus] ?? [];
              return (
                <Fragment key={t.id}>
                  <TableBodyRow selected={open}>
                    <TableCell className="whitespace-nowrap font-ui-12 text-secondary tabular-nums">
                      <button
                        type="button"
                        onClick={() => setExpandedId(open ? null : t.id)}
                        className="inline-flex items-center gap-[4px] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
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
                      {canEdit && nextOpts.length > 0 ? (
                        <div className="min-w-[152px]">
                          <SelectField
                            ariaLabel={`Change status for ${t.code ?? t.title}`}
                            value={t.status}
                            disabled={updateTask.isPending}
                            onValueChange={(val) => handleStatusSelect(t, val as WorkStatus)}
                            options={[
                              { value: t.status, label: LABELS.statusLabels[t.status as WorkStatus] },
                              ...nextOpts.map((st) => ({ value: st, label: LABELS.statusLabels[st] })),
                            ]}
                          />
                        </div>
                      ) : (
                        <StatusChip status={t.status as WorkStatus} />
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-secondary tabular-nums">
                      {t.actHours ?? 0} / {t.estHours ?? '–'}h
                    </TableCell>
                  </TableBodyRow>
                  {open && (
                    <tr key={`${t.id}-detail`} className="border-b border-solid border-border bg-section">
                      <td colSpan={6} className="px-[var(--space-24)] py-[12px]">
                        <div className="flex flex-col gap-[8px] font-ui-12 text-secondary">
                          <div className="flex flex-wrap items-center gap-[var(--space-24)]">
                            <span>Priority: <strong className="text-ink">{t.priority ?? '–'}</strong></span>
                            <span>Reviewer: <strong className="text-ink">{t.reviewerName ?? '–'}</strong></span>
                            <span>Start: <strong className="text-ink">{formatShortDate(t.startDate)}</strong></span>
                            <span>Completed: <strong className="text-ink">{formatShortDate(t.completedAt)}</strong></span>
                            {t.reviewOn && <span>Review on: <strong className="text-ink">{formatShortDate(t.reviewOn)}</strong></span>}
                            {t.blockedOn && <span>Blocked on: <strong className="text-ink">{formatShortDate(t.blockedOn)}</strong></span>}
                            <VisibilityChip visibility={t.visibility} />
                          </div>
                          {t.description && <p className="text-ink">{t.description}</p>}
                          {t.note && <p className="text-ink"><strong>Note:</strong> {t.note}</p>}
                          {t.blocker && <p className="text-danger-text"><strong>Blocker:</strong> {t.blocker}</p>}
                          {t.holdReason && <p className="text-warning-text"><strong>Hold reason:</strong> {t.holdReason}</p>}
                          {t.dependencies.length > 0 && (
                            <div className="flex flex-wrap items-center gap-[6px]">
                              <span>Depends on:</span>
                              {t.dependencies.map((d) => (
                                <NeutralChip
                                  key={d.id}
                                  label={`${d.code ?? d.title} (${LABELS.statusLabels[d.status as WorkStatus]})`}
                                  tone={d.status === 'completed' ? 'neutral' : 'warning'}
                                />
                              ))}
                            </div>
                          )}
                          {canEdit && (
                            <div className="flex flex-wrap items-center gap-[8px] pt-[4px]">
                              <Button
                                variant="secondary"
                                size="s"
                                leadingIcon={<Pencil size={14} strokeWidth={1.5} aria-hidden="true" />}
                                onClick={() => setEditTarget(t)}
                              >
                                Edit task
                              </Button>
                              <Button
                                variant="ghost"
                                size="s"
                                leadingIcon={<Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />}
                                onClick={() => {
                                  setArchiveErr(null);
                                  setArchiveTarget(t);
                                }}
                              >
                                Archive task
                              </Button>
                            </div>
                          )}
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

      {/* Required note / blocker / holdReason / reopen reason modal */}
      <ModalDialog
        open={Boolean(pendingDialog)}
        onOpenChange={(open) => {
          if (!open) setPendingDialog(null);
        }}
        title={pendingDialog?.title ?? 'Update task status'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingDialog(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!dialogText.trim() || updateTask.isPending}
              onClick={() => {
                if (!pendingDialog || !dialogText.trim()) return;
                void submitStatus(pendingDialog.task, pendingDialog.toStatus, {
                  [pendingDialog.field]: dialogText.trim(),
                });
              }}
            >
              {updateTask.isPending ? 'Saving...' : 'Confirm'}
            </Button>
          </>
        }
      >
        {pendingDialog && (
          <TextareaField
            id="task-status-reason"
            label={pendingDialog.label}
            required
            placeholder={pendingDialog.placeholder}
            value={dialogText}
            onChange={(e) => setDialogText(e.target.value)}
          />
        )}
      </ModalDialog>

      {/* Soft dependency overlap confirm modal */}
      <ModalDialog
        open={Boolean(overlapDialog)}
        onOpenChange={(open) => {
          if (!open) setOverlapDialog(null);
        }}
        title="Start task with incomplete dependencies?"
        description="The following upstream tasks are not marked Completed yet. Starting now records an overlap event."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOverlapDialog(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={updateTask.isPending}
              onClick={() => {
                if (!overlapDialog) return;
                void submitStatus(overlapDialog.task, overlapDialog.toStatus, {
                  ...overlapDialog.extra,
                  confirmOverlap: true,
                });
              }}
            >
              {updateTask.isPending ? 'Starting...' : 'Start anyway'}
            </Button>
          </>
        }
      >
        <ul className="flex flex-col gap-[8px]">
          {overlapDialog?.dependencies.map((d) => (
            <li
              key={d.id}
              className="flex items-center justify-between gap-[8px] rounded-control border border-solid border-border bg-section px-[12px] py-[8px] font-ui-14 text-ink"
            >
              <span>{d.code ? `${d.code} · ${d.title}` : d.title}</span>
              <StatusChip status={d.status as WorkStatus} />
            </li>
          ))}
        </ul>
      </ModalDialog>

      {canEdit && (
        <>
          <TaskDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            projectId={projectId}
            phaseId={phaseId}
            canShare={canShare}
            onConflict={() => setConflictOpen(true)}
          />
          <TaskDialog
            open={Boolean(editTarget)}
            onOpenChange={(open) => {
              if (!open) setEditTarget(null);
            }}
            projectId={projectId}
            phaseId={phaseId}
            canShare={canShare}
            target={editTarget}
            onConflict={() => setConflictOpen(true)}
          />
          <ArchiveConfirmDialog
            open={Boolean(archiveTarget)}
            onOpenChange={(open) => {
              if (!open) {
                setArchiveTarget(null);
                setArchiveErr(null);
              }
            }}
            title={`Archive "${archiveTarget?.title ?? 'task'}"?`}
            description="Archived tasks leave default task lists, roll-ups, and overdue counts."
            pending={updateTaskDetails.isPending}
            error={archiveErr}
            onConfirm={handleConfirmArchiveTask}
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

export function ExitCriteriaTab({
  phaseId,
  phaseStatus,
  canEdit,
  canCustomize = false,
}: {
  phaseId: string;
  phaseStatus: WorkStatus;
  canEdit: boolean;
  canCustomize?: boolean;
}) {
  const query = usePhaseCriteriaQuery(phaseId);
  const toggleMut = useToggleCriterionMutation(phaseId);
  const reorderMut = useReorderCriteriaMutation();
  const deleteMut = useDeleteCriterionMutation();
  const { showToast } = useToast();
  const [conflictOpen, setConflictOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<CriterionItem | null>(null);
  const [removeTarget, setRemoveTarget] = useState<CriterionItem | null>(null);
  const [removeErr, setRemoveErr] = useState<string | null>(null);

  const handleToggle = async (c: CriterionItem, nextMet: boolean) => {
    try {
      await toggleMut.mutateAsync({
        criterionId: c.id,
        body: { isMet: nextMet, version: c.version },
      });
      showToast(nextMet ? 'Exit criterion marked met.' : 'Exit criterion unmarked.', 'success');
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setConflictOpen(true);
        return;
      }
      showToast(err instanceof Error ? err.message : 'Could not update exit criterion.', 'error');
    }
  };

  const handleMove = (itemsList: CriterionItem[], idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= itemsList.length) return;
    const ids = itemsList.map((c) => c.id);
    const [moved] = ids.splice(idx, 1);
    ids.splice(nextIdx, 0, moved);
    reorderMut.mutate(
      { phaseId, body: { criterionIds: ids } },
      {
        onSuccess: () => showToast('Exit criteria order updated.', 'success'),
        onError: (err) => showToast(err.message, 'error'),
      }
    );
  };

  const handleConfirmRemove = () => {
    if (!removeTarget) return;
    setRemoveErr(null);
    deleteMut.mutate(
      { criterionId: removeTarget.id },
      {
        onSuccess: () => {
          showToast('Exit criterion removed.', 'success');
          setRemoveTarget(null);
        },
        onError: (err) => setRemoveErr(err.message),
      }
    );
  };

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  if (items.length === 0) {
    return (
      <>
        <EmptyState
          title="No exit criteria recorded."
          description="Exit criteria define the conditions required before phase approval."
          actionLabel={canCustomize ? 'Add criterion' : undefined}
          onAction={canCustomize ? () => setCreateOpen(true) : undefined}
        />
        {canCustomize && (
          <CriterionDialog open={createOpen} onOpenChange={setCreateOpen} phaseId={phaseId} />
        )}
      </>
    );
  }

  const met = items.filter((c) => c.isMet).length;

  return (
    <>
      <SurfaceCard padding="md">
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)] border-b border-solid border-border pb-[var(--space-16)] md:flex-nowrap">
          <div className="min-w-0 flex-1">
            <CriteriaCounter met={met} total={items.length} />
          </div>
          <div className="flex shrink-0 items-center gap-[12px]">
            {!canEdit && <span className="font-ui-12 text-secondary">Only project managers and phase owners can edit.</span>}
            {canCustomize && (
              <Button variant="secondary" size="s" onClick={() => setCreateOpen(true)}>
                Add criterion
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-col divide-y divide-border">
          {items.map((c, idx) => {
            const isManual = c.kind === 'manual';
            const lockedByPhase = phaseStatus === 'completed' && c.isMet;
            const disabled = !canEdit || !isManual || lockedByPhase || toggleMut.isPending;

            return (
              <div key={c.id} className="flex flex-wrap items-center gap-[12px] py-[12px]">
                {!isManual ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-[20px] shrink-0 items-center justify-center rounded-[4px] text-secondary"
                    title={c.kind === 'approval' ? 'Met automatically when approved' : 'Derived automatically'}
                  >
                    <Lock size={16} strokeWidth={1.5} />
                  </span>
                ) : (
                  <CheckboxPrimitive.Root
                    id={`criterion-${c.id}`}
                    checked={c.isMet}
                    disabled={disabled}
                    aria-label={c.text}
                    onCheckedChange={(checked) => {
                      void handleToggle(c, checked === true);
                    }}
                    className="flex size-[20px] shrink-0 items-center justify-center rounded-[4px] border border-solid border-border-input bg-page text-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink data-[state=checked]:border-ink data-[state=checked]:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <CheckboxPrimitive.Indicator>
                      <Check size={14} strokeWidth={2} />
                    </CheckboxPrimitive.Indicator>
                  </CheckboxPrimitive.Root>
                )}

                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <label
                    htmlFor={isManual ? `criterion-${c.id}` : undefined}
                    className={`font-ui-14 font-medium text-ink ${!disabled && isManual ? 'cursor-pointer' : ''}`}
                  >
                    {c.text}
                  </label>
                  {!isManual && (
                    <span className="font-ui-12 text-secondary">
                      {c.kind === 'approval' ? 'Met automatically when approved' : 'Derived automatically from linked records'}
                    </span>
                  )}
                  {lockedByPhase && isManual && (
                    <span className="font-ui-12 text-secondary">Reopen this phase (Step 7B) before unticking.</span>
                  )}
                  {c.evidenceNote && <span className="font-ui-12 text-secondary">{c.evidenceNote}</span>}
                </div>

                <CriterionTypeChip type={c.kind} />
                {c.required && <NeutralChip label="Required" />}
                <span className="min-w-[120px] text-right font-ui-12 text-secondary tabular-nums">
                  {c.isMet
                    ? c.metByName
                      ? `${c.metByName} · ${formatShortDate(c.metAt)}`
                      : `Met ${formatShortDate(c.metAt)}`
                    : 'Not met'}
                </span>
                {canCustomize && (
                  <div className="flex shrink-0 items-center gap-[4px]">
                    <button
                      type="button"
                      aria-label={`Move up: ${c.text}`}
                      disabled={idx === 0 || reorderMut.isPending}
                      onClick={() => handleMove(items, idx, -1)}
                      className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move down: ${c.text}`}
                      disabled={idx === items.length - 1 || reorderMut.isPending}
                      onClick={() => handleMove(items, idx, 1)}
                      className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Edit criterion: ${c.text}`}
                      onClick={() => setEditTarget(c)}
                      className="inline-flex size-[32px] items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <Pencil size={15} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove criterion: ${c.text}`}
                      onClick={() => {
                        setRemoveErr(null);
                        setRemoveTarget(c);
                      }}
                      className="inline-flex size-[32px] items-center justify-center rounded-control text-danger-text hover:bg-danger-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SurfaceCard>

      {canCustomize && (
        <>
          <CriterionDialog
            open={createOpen}
            onOpenChange={setCreateOpen}
            phaseId={phaseId}
            onConflict={() => setConflictOpen(true)}
          />
          <CriterionDialog
            open={Boolean(editTarget)}
            onOpenChange={(open) => {
              if (!open) setEditTarget(null);
            }}
            phaseId={phaseId}
            target={editTarget}
            onConflict={() => setConflictOpen(true)}
          />
          <ArchiveConfirmDialog
            open={Boolean(removeTarget)}
            onOpenChange={(open) => {
              if (!open) {
                setRemoveTarget(null);
                setRemoveErr(null);
              }
            }}
            title="Remove exit criterion?"
            description={`Remove "${removeTarget?.text ?? ''}" from this phase. Project-level default templates remain untouched.`}
            confirmLabel="Remove"
            note={null}
            pending={deleteMut.isPending}
            error={removeErr}
            onConfirm={handleConfirmRemove}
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

export function DiscussionTab({
  phaseId,
  isClientView,
  canComment = true,
  canCommentInternal = true,
}: {
  phaseId: string;
  isClientView: boolean;
  canComment?: boolean;
  canCommentInternal?: boolean;
}) {
  return (
    <CommentThreadPanel
      targetType="phase_instance"
      targetId={phaseId}
      isClientView={isClientView}
      canComment={canComment}
      canCommentInternal={canCommentInternal}
    />
  );
}

export function ApprovalsTab({
  phaseId,
  phaseDetail,
  canRequestApproval = false,
}: {
  phaseId: string;
  phaseDetail?: PhaseDetailResponse;
  canRequestApproval?: boolean;
}) {
  const query = usePhaseApprovalsQuery(phaseId);
  const requestMut = useRequestApprovalMutation(phaseId);
  const decideMut = useDecideApprovalMutation();
  const withdrawMut = useWithdrawApprovalMutation();
  const { showToast } = useToast();

  const [rejectTarget, setRejectTarget] = useState<ApprovalItemDto | null>(null);
  const [rejectComment, setRejectComment] = useState('');
  const [conflictOpen, setConflictOpen] = useState(false);

  const handleErr = (err: unknown, fallback: string) => {
    if (err instanceof ApiError && err.status === 409) {
      setRejectTarget(null);
      setConflictOpen(true);
      return;
    }
    showToast(err instanceof Error ? err.message : fallback, 'error');
  };

  const handleApprove = async (ap: ApprovalItemDto) => {
    try {
      const res = await decideMut.mutateAsync({
        approvalId: ap.id,
        body: { decision: 'approve', version: ap.version },
      });
      showToast(
        res.status === 'pending'
          ? `Decision recorded on ${ap.code ?? 'request'}.`
          : `${ap.code ?? 'Approval'} marked ${res.status}.`,
        'success'
      );
    } catch (err) {
      handleErr(err, 'Could not submit approval.');
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget || !rejectComment.trim()) return;
    try {
      await decideMut.mutateAsync({
        approvalId: rejectTarget.id,
        body: { decision: 'reject', comment: rejectComment.trim(), version: rejectTarget.version },
      });
      setRejectTarget(null);
      setRejectComment('');
      showToast('Approval request rejected. Phase returned to In progress.', 'info');
    } catch (err) {
      handleErr(err, 'Could not reject approval.');
    }
  };

  const handleWithdraw = async (ap: ApprovalItemDto) => {
    try {
      await withdrawMut.mutateAsync({ approvalId: ap.id, version: ap.version });
      showToast(`${ap.code ?? 'Approval'} withdrawn.`, 'info');
    } catch (err) {
      handleErr(err, 'Could not withdraw request.');
    }
  };

  const handleRequestNew = async () => {
    try {
      const res = await requestMut.mutateAsync({});
      showToast(`Requested ${res.code ?? 'approval'}.`, 'success');
    } catch (err) {
      handleErr(err, 'Could not request approval.');
    }
  };

  if (query.isLoading && !query.data) return <SkeletonCard rows={3} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const unmetBeforeRequest = phaseDetail?.criteriaRequiredNonApprovalUnmet ?? 0;
  const isApprovalPhase = phaseDetail
    ? ['planning', 'analysis', 'design', 'testing', 'deployment'].includes(phaseDetail.phase)
    : false;
  const hasPending = items.some((a) => a.status === 'pending');

  const statusToChip = (st: string): WorkStatus => {
    if (st === 'approved' || st === 'acknowledged') return 'completed';
    if (st === 'rejected' || st === 'invalidated') return 'blocked';
    if (st === 'withdrawn') return 'on_hold';
    return 'under_review';
  };

  // Step 10 Part A #1: show ALL pending approvals under "Current approval"
  const pendingItems = items.filter((a) => a.status === 'pending');
  const currentList =
    pendingItems.length > 0
      ? pendingItems
      : items.filter((a) => a.status === 'invalidated').length > 0
      ? items.filter((a) => a.status === 'invalidated')
      : items.slice(0, 1);
  const currentIds = new Set(currentList.map((a) => a.id));
  const historyItems = items.filter((a) => !currentIds.has(a.id));

  return (
    <>
      <div className="flex flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-center justify-between gap-[12px]">
          <h3 className="font-ui-20 text-ink">
            {currentList.length > 1 ? `Current approvals (${currentList.length})` : 'Current approval'}
          </h3>
          {canRequestApproval && isApprovalPhase && !hasPending && (
            <Button
              variant="primary"
              disabled={unmetBeforeRequest > 0 || requestMut.isPending}
              tooltip={
                unmetBeforeRequest > 0
                  ? `Complete ${unmetBeforeRequest} remaining required exit criteria first`
                  : undefined
              }
              onClick={() => void handleRequestNew()}
            >
              {requestMut.isPending ? 'Requesting...' : 'Request approval'}
            </Button>
          )}
        </div>

        {currentList.length === 0 ? (
          <EmptyState
            title="No approval requests yet."
            description={
              query.data?.reason === 'no_shared_items'
                ? LABELS.noSharedItemsReason
                : 'Approvals requested for this phase will appear here.'
            }
          />
        ) : (
          <div className="flex flex-col gap-[var(--space-16)]">
            {currentList.map((current) => (
              <SurfaceCard key={current.id} padding="md">
                {current.status === 'invalidated' && (
                  <InlineBanner
                    tone="warning"
                    message={
                      current.invalidatedReason
                        ? `Approval invalidated: ${current.invalidatedReason}`
                        : 'Approval invalidated: the document was edited'
                    }
                  />
                )}
                <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
                  <div className="flex flex-col gap-[4px]">
                    <h4 className="font-title-24 text-ink">
                      {current.approvalTypeLabel ?? current.kind.replace(/_/g, ' ')} {current.code ? `· ${current.code}` : ''}
                    </h4>
                    <span className="font-ui-12 text-secondary tabular-nums">
                      {current.requestedByName ? `Requested by ${current.requestedByName} · ` : 'Requested '}
                      {formatShortDate(current.requestedDate)}
                      {current.decidedDate ? ` · Decided ${formatShortDate(current.decidedDate)}` : ''}
                      {current.requiredRule !== 'any_one' ? ` · Rule: ${current.requiredRule} (${current.requiredCount})` : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-[var(--space-8)]">
                    <VisibilityChip visibility={current.visibility} />
                    <StatusChip status={statusToChip(current.status)} label={current.status.replace(/_/g, ' ')} />
                  </div>
                </div>

                {current.note && <p className="font-ui-14 text-ink">{current.note}</p>}

                {current.approvers.length > 0 && (
                  <div className="flex flex-col gap-[var(--space-8)]">
                    <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Approvers</span>
                    <div className="flex flex-col gap-[6px]">
                      {current.approvers.map((person, idx) => (
                        <div
                          key={`${current.id}-ap-${idx}`}
                          className="flex items-center justify-between rounded-control border border-solid border-border bg-section px-[12px] py-[8px]"
                        >
                          <span className="inline-flex items-center gap-[var(--space-8)] font-ui-14 text-ink">
                            <UserAvatar name={person.name} size={24} />
                            <span>
                              {person.name}
                              {person.isCurrentUser ? ' (You)' : ''}
                            </span>
                          </span>
                          <StatusChip status={statusToChip(current.status)} label={current.status.replace(/_/g, ' ')} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {current.decisions.length > 0 && (
                  <div className="flex flex-col gap-[var(--space-8)]">
                    <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Decision history</span>
                    <div className="flex flex-col divide-y divide-border">
                      {current.decisions.map((d, idx) => (
                        <div key={`${current.id}-dec-${idx}`} className="flex flex-wrap items-start justify-between gap-[var(--space-8)] py-[8px]">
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

                {(current.canDecide || current.canWithdraw) && (
                  <div className="flex flex-wrap items-center justify-end gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
                    {current.canWithdraw && (
                      <Button variant="ghost" disabled={withdrawMut.isPending} onClick={() => void handleWithdraw(current)}>
                        Withdraw request
                      </Button>
                    )}
                    {current.canDecide && (
                      <>
                        <Button
                          variant="secondary"
                          disabled={decideMut.isPending}
                          onClick={() => {
                            setRejectComment('');
                            setRejectTarget(current);
                          }}
                        >
                          Reject
                        </Button>
                        <Button
                          variant="primary"
                          disabled={decideMut.isPending}
                          onClick={() => void handleApprove(current)}
                        >
                          {current.kind === 'acknowledgment' ? 'Acknowledge' : 'Approve'}
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </SurfaceCard>
            ))}
          </div>
        )}

        {historyItems.length > 0 && (
          <div className="flex flex-col gap-[12px]">
            <h3 className="font-ui-20 text-ink">History</h3>
            <div className="flex flex-col gap-[8px]">
              {historyItems.map((ap) => (
                <SurfaceCard key={ap.id} padding="sm">
                  <div className="flex flex-wrap items-center justify-between gap-[12px]">
                    <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                      <span className="font-ui-14 font-medium text-ink">
                        {ap.code ?? 'Approval'} · {ap.approvalTypeLabel ?? ap.kind.replace(/_/g, ' ')}
                        {ap.invalidatedReason ? ` (${ap.invalidatedReason})` : ''}
                      </span>
                      <span className="font-ui-12 text-secondary tabular-nums">
                        {formatShortDate(ap.decidedDate ?? ap.requestedDate)}
                        {ap.note ? ` · ${ap.note}` : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-[8px]">
                      <StatusChip status={statusToChip(ap.status)} label={ap.status.replace(/_/g, ' ')} />
                      {ap.canDecide && (
                        <>
                          <Button
                            variant="secondary"
                            size="s"
                            onClick={() => {
                              setRejectComment('');
                              setRejectTarget(ap);
                            }}
                          >
                            Reject
                          </Button>
                          <Button variant="primary" size="s" onClick={() => void handleApprove(ap)}>
                            {ap.kind === 'acknowledgment' ? 'Acknowledge' : 'Approve'}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reject approval request dialog matching Figma 137:6202 */}
      <ModalDialog
        open={Boolean(rejectTarget)}
        onOpenChange={(open) => {
          if (!open) setRejectTarget(null);
        }}
        title="Reject approval request"
        description={`Explain why you're rejecting ${rejectTarget?.code ?? 'this request'}.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!rejectComment.trim() || decideMut.isPending}
              onClick={() => void handleConfirmReject()}
            >
              {decideMut.isPending ? 'Rejecting...' : 'Reject'}
            </Button>
          </>
        }
      >
        <TextareaField
          id="reject-approval-comment"
          label="Comment"
          required
          placeholder="Enter a comment"
          value={rejectComment}
          onChange={(e) => setRejectComment(e.target.value)}
          helper="Fields marked * are required."
        />
      </ModalDialog>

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
  canShare = false,
}: {
  phaseId: string;
  title?: string;
  canEdit: boolean;
  canShare?: boolean;
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const qc = useQueryClient();
  const fetchSignedUrl = useSignedFileUrlFetcher();
  const docsQuery = usePhaseDocumentsQuery(phaseId);
  const newVerMut = useCreateArtifactVersionMutation();
  const { showToast } = useToast();
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedVersionNo, setSelectedVersionNo] = useState<number | null>(null);
  const [newVerOpen, setNewVerOpen] = useState(false);
  const [uploadNewOpen, setUploadNewOpen] = useState(false);
  const [uploadVerOpen, setUploadVerOpen] = useState(false);
  const [draftMarkdown, setDraftMarkdown] = useState('');
  const [changeNote, setChangeNote] = useState('');
  const [conflictOpen, setConflictOpen] = useState(false);
  const [compareState, setCompareState] = useState<{
    kind: 'image' | 'text';
    olderNo: number;
    newerNo: number;
    olderId: string;
    newerId: string;
    olderLabel: string;
    newerLabel: string;
  } | null>(null);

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
  const olderVerQuery = useArtifactVersionQuery(
    activeDocId ?? undefined,
    compareState?.kind === 'text' ? compareState.olderNo : undefined,
    Boolean(activeDocId && compareState?.kind === 'text')
  );
  const newerVerQuery = useArtifactVersionQuery(
    activeDocId ?? undefined,
    compareState?.kind === 'text' ? compareState.newerNo : undefined,
    Boolean(activeDocId && compareState?.kind === 'text')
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
      const res = await apiFetch<{ versionNo: number; versionLabel: string; invalidatedApprovals: unknown[] }>(
        `/artifacts/${encodeURIComponent(det.id)}/versions/${targetVerNo}/restore`,
        {
          method: 'POST',
          token,
          body: { version: det.version, changeNote: `Restored from v${targetVerNo}` },
        }
      );
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['artifact-detail'] }),
        qc.invalidateQueries({ queryKey: ['artifact-version'] }),
        qc.invalidateQueries({ queryKey: ['phase-documents'] }),
        qc.invalidateQueries({ queryKey: ['phase-approvals'] }),
        qc.invalidateQueries({ queryKey: ['phase-detail'] }),
      ]);
      setSelectedVersionNo(res.versionNo);
      showToast(
        res.invalidatedApprovals.length > 0
          ? `Restored v${targetVerNo} as ${res.versionLabel}. ${res.invalidatedApprovals.length} approval invalidated.`
          : `Restored v${targetVerNo} as ${res.versionLabel}.`,
        res.invalidatedApprovals.length > 0 ? 'info' : 'success'
      );
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setConflictOpen(true);
        return;
      }
      showToast(err instanceof Error ? err.message : 'Could not restore version.', 'error');
    }
  };

  const handleSaveNewVersion = async () => {
    const det = detailQuery.data;
    if (!det || !draftMarkdown.trim() || !changeNote.trim()) return;
    try {
      const res = await newVerMut.mutateAsync({
        artifactId: det.id,
        body: {
          contentMarkdown: draftMarkdown,
          changeNote: changeNote.trim(),
          version: det.version,
        },
      });
      setNewVerOpen(false);
      setChangeNote('');
      setSelectedVersionNo(res.versionNo);
      if (res.invalidatedApprovals.length > 0) {
        showToast(
          `Saved ${res.versionLabel}. ${res.invalidatedApprovals.length} approval invalidated — review and request approval again.`,
          'info'
        );
      } else {
        showToast(`Saved ${res.versionLabel} (${res.chunksCreated} indexed chunks).`, 'success');
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setNewVerOpen(false);
        setConflictOpen(true);
        return;
      }
      showToast(err instanceof Error ? err.message : 'Could not save new version.', 'error');
    }
  };

  if (docsQuery.isLoading && !docsQuery.data) return <SkeletonCard rows={4} />;
  if (docsQuery.isError) return <ErrorState requestId={docsQuery.error.requestId} onRetry={() => void docsQuery.refetch()} />;

  if (docs.length === 0) {
    return (
      <>
        <EmptyState
          title={`No ${title.toLowerCase()} yet.`}
          description={
            docsQuery.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : 'Documents linked to this phase will appear here.'
          }
          actionLabel={canEdit ? 'Upload file' : undefined}
          onAction={canEdit ? () => setUploadNewOpen(true) : undefined}
        />
        {canEdit && (
          <UploadFileDialog
            open={uploadNewOpen}
            onOpenChange={setUploadNewOpen}
            phaseId={phaseId}
            artifactType="document"
            canShare={canShare}
          />
        )}
      </>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-[var(--space-24)] lg:grid-cols-12">
      <div className="flex flex-col gap-[var(--space-8)] lg:col-span-4">
        <div className="flex items-center justify-between gap-[8px]">
          <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">{title}</span>
          {canEdit && (
            <Button variant="secondary" size="s" onClick={() => setUploadNewOpen(true)}>
              Upload file
            </Button>
          )}
        </div>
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
              {canEdit && detailQuery.data && (
                <>
                  <Button variant="secondary" size="s" onClick={() => setUploadVerOpen(true)}>
                    Upload new file
                  </Button>
                  <Button
                    variant="secondary"
                    size="s"
                    onClick={() => {
                      setDraftMarkdown(verQuery.data?.contentMarkdown ?? '');
                      setChangeNote('');
                      setNewVerOpen(true);
                    }}
                  >
                    New version
                  </Button>
                </>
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
                title: detailQuery.data?.title ?? verQuery.data.title,
              }}
            />
          ) : (
            <p className="font-ui-14 text-secondary">No preview stored for this version.</p>
          )}

          {versions.length > 0 && (
            <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
              <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Versions</span>
              <div className="flex flex-col divide-y divide-border">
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
                    <div key={v.id} className="flex flex-wrap items-center justify-between gap-[var(--space-8)] py-[8px]">
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="font-ui-14 font-medium text-ink tabular-nums">
                          {v.versionLabel ?? `v${v.versionNo}`} · {formatShortDate(v.effectiveDate)}
                          {v.fileName ? ` · ${v.fileName}` : ''}
                        </span>
                        {v.changeNote && <span className="font-ui-12 text-secondary">{v.changeNote}</span>}
                      </div>
                      <div className="flex flex-wrap items-center gap-[4px]">
                        <Button
                          variant={v.versionNo === activeVersionNo ? 'secondary' : 'ghost'}
                          size="s"
                          onClick={() => setSelectedVersionNo(v.versionNo)}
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
          )}
        </SurfaceCard>
      </div>

      {/* Step 9C TipTap Rich Markdown Editor (with "Edit as Markdown" fallback) */}
      <ModalDialog
        open={newVerOpen}
        onOpenChange={setNewVerOpen}
        width="lg"
        title="New version"
        description={`Create a new immutable version of ${detailQuery.data?.key ?? 'this document'}. Saving invalidates any approved phase request linked to the previous version.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setNewVerOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!draftMarkdown.trim() || !changeNote.trim() || newVerMut.isPending}
              onClick={() => void handleSaveNewVersion()}
            >
              {newVerMut.isPending ? 'Saving...' : 'Save new version'}
            </Button>
          </>
        }
      >
        <RichMarkdownEditor
          key={`${activeDocId ?? 'none'}:${activeVersionNo ?? 0}`}
          label="Document content"
          value={draftMarkdown}
          onChange={setDraftMarkdown}
        />
        <TextareaField
          id="new-version-change-note"
          label="Change note"
          required
          rows={2}
          placeholder="Summarize what changed in this version..."
          value={changeNote}
          onChange={(e) => setChangeNote(e.target.value)}
          helper="Fields marked * are required."
        />
      </ModalDialog>

      {canEdit && (
        <>
          <UploadFileDialog
            open={uploadNewOpen}
            onOpenChange={setUploadNewOpen}
            phaseId={phaseId}
            artifactType="document"
            canShare={canShare}
          />
          {detailQuery.data && (
            <UploadFileDialog
              open={uploadVerOpen}
              onOpenChange={setUploadVerOpen}
              artifactId={detailQuery.data.id}
              artifactVersion={detailQuery.data.version}
              artifactTitle={detailQuery.data.title}
              canShare={canShare}
              onUploaded={(res) => setSelectedVersionNo(res.versionNo)}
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

      <ConflictDialog
        open={conflictOpen}
        onOpenChange={setConflictOpen}
        onReload={() => {
          setConflictOpen(false);
          void detailQuery.refetch();
          void verQuery.refetch();
        }}
      />
    </div>
  );
}
