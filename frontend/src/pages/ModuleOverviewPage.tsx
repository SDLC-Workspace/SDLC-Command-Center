import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, MoreVertical } from 'lucide-react';
import {
  useModuleOverviewQuery,
  usePhaseMilestonesQuery,
  usePhaseTasksQuery,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  ActivityRow,
  ArchivedBanner,
  AttentionRow,
  Button,
  CompactDocumentCard,
  ErrorState,
  IconButton,
  MemberRow,
  MetaPill,
  MilestoneRow,
  PermissionDeniedState,
  PhaseStepper,
  ProgressBar,
  ProgressRing,
  Skeleton,
  SkeletonCard,
  StatusChip,
  StatusIcon,
  SurfaceCard,
  UserAvatar,
} from '../components/ui';
import { LABELS } from '../config/labels';
import {
  formatPct,
  formatPlannedRange,
  formatShortDate,
  getPhaseLabel,
  isOverdue,
} from '../lib/format';

/**
 * S09 Module overview / 1440 (+ client view, loading, archived, 1280, 1024).
 * Figma nodes: 88:1926, 90:4073, 90:4691, 90:5443, 176:26619, 176:27387.
 */
export function ModuleOverviewPage() {
  const { projectId, moduleId } = useParams<{ projectId: string; moduleId: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const isClientView = me?.uiMode === 'client';

  const query = useModuleOverviewQuery(moduleId);
  const data = query.data;

  const currentPhaseObj = data?.module.phases.find((p) => p.phase === data.module.currentPhase);
  const planningPhaseObj = data?.module.phases.find((p) => p.phase === 'planning');

  const tasksQuery = usePhaseTasksQuery(currentPhaseObj?.id);
  const milestonesQuery = usePhaseMilestonesQuery(planningPhaseObj?.id ?? currentPhaseObj?.id);

  if (query.isLoading && !data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="module" activeModuleId={moduleId}>
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-[var(--space-8)]">
              <Skeleton className="h-[40px] w-[260px]" />
              <Skeleton className="h-[20px] w-[420px]" />
            </div>
            <Skeleton className="h-[56px] w-[240px]" />
          </div>
          <Skeleton className="h-[72px] w-full" />
          <div className="grid grid-cols-1 gap-[var(--space-24)] min-[1180px]:grid-cols-12">
            <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-8">
              <SkeletonCard rows={3} />
              <SkeletonCard rows={7} />
            </div>
            <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
              <SkeletonCard rows={5} />
              <SkeletonCard rows={3} />
            </div>
          </div>
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="module" activeModuleId={moduleId}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate(projectId ? `/projects/${encodeURIComponent(projectId)}` : '/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  if (!data) return null;

  const { module: mod, project, category } = data;
  const projectCode = project.code;
  const modParam = encodeURIComponent(mod.code ?? mod.id);
  const projectBase = `/projects/${encodeURIComponent(projectCode)}`;
  const isArchived = data.isArchived;
  const plannedStart = mod.phases.find((p) => p.plannedStart)?.plannedStart ?? null;
  const plannedEnd = [...mod.phases].reverse().find((p) => p.plannedEnd)?.plannedEnd ?? null;

  const stepperPhases = mod.phases.map((p) => ({
    phaseId: p.id,
    phaseCode: p.code,
    phase: p.phase,
    status: p.status,
    progress: p.progress,
    health: p.health,
    delayed: p.delayed,
    to: `${projectBase}/modules/${modParam}/phases/${p.phase}`,
  }));

  const pendingTasks = (tasksQuery.data?.items ?? []).filter((t) => t.status !== 'completed');
  const milestones = (milestonesQuery.data?.items ?? []).slice(0, 4);

  const breadcrumbs = [
    { label: project.name, to: projectBase },
    ...(category
      ? [{ label: category.name, to: `${projectBase}/categories/${encodeURIComponent(category.code ?? category.id)}` }]
      : []),
    { label: mod.name },
  ];

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectCode}
      activeNav="module"
      activeModuleId={mod.code ?? mod.id}
      breadcrumbs={breadcrumbs}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        {isArchived && <ArchivedBanner canRestore={!isClientView && data.permissions.canEdit} />}

        {/* Module header */}
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-8)]">
            <h1 className="font-h2 text-ink">{mod.name}</h1>
            <div className="flex flex-wrap items-center gap-[var(--space-8)] font-ui-14 text-secondary">
              {category && <span>{category.name}</span>}
              {category && <span aria-hidden="true">·</span>}
              {mod.ownerName && (
                <span className="inline-flex items-center gap-[6px]">
                  <UserAvatar name={mod.ownerName} size={24} />
                  <span>{mod.ownerName}</span>
                </span>
              )}
              {plannedEnd && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Planned end {formatShortDate(plannedEnd)}</span>
                </>
              )}
              {mod.targetReleaseCode && <MetaPill label={mod.targetReleaseCode} />}
              {mod.priority && <MetaPill label={`Priority: ${mod.priority}`} />}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[var(--space-16)]">
            <div className="flex items-center gap-[12px]">
              <ProgressRing value={mod.progress} size={56} label={`${mod.name} progress ${formatPct(mod.progress)}`} />
              <StatusChip status={mod.blocked ? 'blocked' : mod.delayed ? 'delayed' : mod.statusRollup} />
            </div>
            {!isClientView && data.permissions.canEdit && (
              <div className="flex items-center gap-[var(--space-8)]">
                <Button variant="secondary" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Edit module
                </Button>
                <IconButton label="More module actions" variant="secondary" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  <MoreVertical size={18} strokeWidth={1.5} aria-hidden="true" />
                </IconButton>
              </div>
            )}
          </div>
        </div>

        {/* Phase stepper (Overview + 7 phases) */}
        <PhaseStepper
          overviewTo={`${projectBase}/modules/${modParam}`}
          phases={stepperPhases}
          activePhase="overview"
        />

        {/* 8 / 4 body */}
        <div className="grid grid-cols-1 items-start gap-[var(--space-24)] min-[1180px]:grid-cols-12">
          {/* Left column */}
          <div className="flex min-w-0 flex-col gap-[var(--space-24)] min-[1180px]:col-span-8">
            {!isClientView && (
              <SurfaceCard title="Needs attention" padding="md">
                {data.alerts.length === 0 ? (
                  <AttentionRow kind="note" title="No open alerts for this module." />
                ) : (
                  <div className="flex flex-col divide-y divide-border">
                    {data.alerts.map((alert) => (
                      <AttentionRow
                        key={alert.id}
                        kind="alert"
                        title={alert.title}
                        subtitle={alert.phase ? getPhaseLabel(alert.phase) : undefined}
                        severity={alert.severity}
                        to={`${projectBase}/alerts`}
                      />
                    ))}
                  </div>
                )}
              </SurfaceCard>
            )}

            <SurfaceCard title="Phase progress" padding="md">
              <div className="flex flex-col divide-y divide-border">
                {mod.phases.map((p) => (
                  <Link
                    key={p.id}
                    to={`${projectBase}/modules/${modParam}/phases/${p.phase}`}
                    className="grid grid-cols-1 items-center gap-[12px] py-[12px] transition-colors hover:bg-hover sm:grid-cols-[150px_132px_1fr_160px] -mx-[var(--space-8)] px-[var(--space-8)] rounded-control"
                  >
                    <span className="inline-flex items-center gap-[var(--space-8)] font-ui-14 font-medium text-ink">
                      <StatusIcon status={p.delayed && p.status !== 'blocked' && p.status !== 'completed' ? 'delayed' : p.status} size={16} />
                      <span>{getPhaseLabel(p.phase)}</span>
                    </span>
                    <StatusChip status={p.status} />
                    {p.phase === 'maintenance' ? (
                      <span className="font-ui-14 text-secondary">
                        {p.health ?? (p.status === 'not_started' ? 'Not live' : 'Live')}
                      </span>
                    ) : (
                      <ProgressBar value={p.progress} showLabel label={`${getPhaseLabel(p.phase)} progress`} />
                    )}
                    <span className="text-right font-ui-12 text-secondary tabular-nums">
                      {formatPlannedRange(p.plannedStart, p.plannedEnd)}
                    </span>
                  </Link>
                ))}
              </div>
            </SurfaceCard>

            <SurfaceCard
              title={`Pending ${LABELS.tasksTab.toLowerCase()}`}
              padding="md"
              action={
                currentPhaseObj && (
                  <Link
                    to={`${projectBase}/modules/${modParam}/phases/${currentPhaseObj.phase}`}
                    className="font-ui-14 text-ink hover:underline"
                  >
                    View all
                  </Link>
                )
              }
            >
              {pendingTasks.length === 0 ? (
                <p className="font-ui-14 text-secondary">
                  {tasksQuery.data?.reason === 'no_shared_items'
                    ? LABELS.noSharedItemsReason
                    : `No pending ${LABELS.tasksTab.toLowerCase()} in ${getPhaseLabel(mod.currentPhase)}.`}
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {pendingTasks.slice(0, 5).map((t) => {
                    const overdue = isOverdue(t.dueDate, data.demoDate);
                    return (
                      <div key={t.id} className="flex flex-wrap items-center gap-[12px] py-[10px]">
                        <span className="min-w-0 flex-1 truncate font-ui-14 text-ink">{t.title}</span>
                        {t.assigneeName && (
                          <span className="inline-flex items-center gap-[6px] font-ui-12 text-secondary">
                            <UserAvatar name={t.assigneeName} size={24} />
                            <span>{t.assigneeName}</span>
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-[4px] font-ui-12 tabular-nums ${
                            overdue ? 'text-danger-text' : 'text-secondary'
                          }`}
                        >
                          {overdue && <Clock size={14} strokeWidth={1.5} aria-hidden="true" />}
                          <span>{formatShortDate(t.dueDate)}</span>
                        </span>
                        <StatusChip status={t.status} />
                      </div>
                    );
                  })}
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard title="Milestones and deadlines" padding="md">
              {milestones.length === 0 ? (
                <p className="font-ui-14 text-secondary">No milestones recorded yet.</p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {milestones.map((m) => (
                    <MilestoneRow
                      key={m.id}
                      date={m.dueDate}
                      title={m.title}
                      status={m.status}
                      scope={m.scope}
                    />
                  ))}
                </div>
              )}
            </SurfaceCard>
          </div>

          {/* Right column */}
          <div className="flex min-w-0 flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
            <SurfaceCard title="Summary" padding="md">
              <dl className="flex flex-col divide-y divide-border font-ui-14">
                <div className="flex items-center justify-between py-[8px]">
                  <dt className="text-secondary">Category</dt>
                  <dd className="text-ink">{category?.name ?? '–'}</dd>
                </div>
                <div className="flex items-center justify-between py-[8px]">
                  <dt className="text-secondary">Owner</dt>
                  <dd className="text-ink">{mod.ownerName ?? 'Unassigned'}</dd>
                </div>
                <div className="flex items-center justify-between py-[8px]">
                  <dt className="text-secondary">Planned start</dt>
                  <dd className="text-ink tabular-nums">{formatShortDate(plannedStart)}</dd>
                </div>
                <div className="flex items-center justify-between py-[8px]">
                  <dt className="text-secondary">Planned end</dt>
                  <dd className="text-ink tabular-nums">{formatShortDate(plannedEnd)}</dd>
                </div>
                <div className="flex items-center justify-between py-[8px]">
                  <dt className="text-secondary">Target release</dt>
                  <dd className="text-ink">{mod.targetReleaseCode ?? '–'}</dd>
                </div>
                {!isClientView && (
                  <div className="flex items-center justify-between py-[8px]">
                    <dt className="text-secondary">Visibility</dt>
                    <dd className="text-ink">Shared with client</dd>
                  </div>
                )}
              </dl>
            </SurfaceCard>

            <SurfaceCard title="Members" padding="md">
              {data.members.length === 0 ? (
                <p className="font-ui-14 text-secondary">No active members recorded.</p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {data.members.slice(0, 6).map((m) => (
                    <MemberRow
                      key={m.id}
                      name={m.name}
                      role={m.role}
                      detail={
                        m.phases.length > 0
                          ? m.phases.map((p) => getPhaseLabel(p)).join(', ')
                          : m.jobTitle ?? m.side
                      }
                    />
                  ))}
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard title="Dependencies" padding="md">
              {data.dependencies.length === 0 ? (
                <p className="font-ui-14 text-secondary">No module dependencies recorded.</p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {data.dependencies.map((dep) => (
                    <Link
                      key={`${dep.id}-${dep.kind}`}
                      to={`${projectBase}/modules/${encodeURIComponent(dep.code ?? dep.id)}`}
                      className="flex items-center justify-between rounded-control border border-solid border-border bg-page px-[12px] py-[10px] hover:bg-hover"
                    >
                      <span className="font-ui-14 font-medium text-ink">{dep.name}</span>
                      <span className="font-ui-12 text-secondary">{dep.kind.replace(/_/g, ' ')}</span>
                    </Link>
                  ))}
                </div>
              )}
            </SurfaceCard>

            <SurfaceCard title="Documents" padding="md">
              {data.documents.length === 0 ? (
                <p className="font-ui-14 text-secondary">No documents linked to this module yet.</p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {data.documents.map((doc) => (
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

            <SurfaceCard title="Recent activity" padding="md">
              {data.recentActivity.length === 0 ? (
                <p className="font-ui-14 text-secondary">
                  {isClientView ? 'No client-visible activity yet.' : 'No recent activity for this module.'}
                </p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {data.recentActivity.slice(0, 5).map((ev) => (
                    <ActivityRow
                      key={ev.id}
                      actorName={ev.actorName}
                      summary={ev.summary}
                      eventDate={ev.eventDate}
                    />
                  ))}
                </div>
              )}
            </SurfaceCard>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
