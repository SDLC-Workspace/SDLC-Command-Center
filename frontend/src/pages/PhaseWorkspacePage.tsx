import { useState, type ReactNode } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  useModuleOverviewQuery,
  usePhaseDetailQuery,
  useRequestApprovalMutation,
  useTransitionPhaseMutation,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  ConflictDialog,
  CriteriaCounter,
  ErrorState,
  InlineBanner,
  MemberRow,
  ModalDialog,
  NeutralChip,
  PermissionDeniedState,
  PhaseStepper,
  ProgressRing,
  Skeleton,
  SkeletonCard,
  StatusChip,
  SurfaceCard,
  TextareaField,
  UnderlineTabs,
  UserAvatar,
  useToast,
} from '../components/ui';
import { ApiError } from '../lib/api';
import { LABELS } from '../config/labels';
import {
  formatPct,
  formatPlannedRange,
  formatShortDate,
  getPhaseLabel,
  type PhaseName,
} from '../lib/format';
import {
  ArtifactRegisterTab,
  BudgetTab,
  CoverageMatrixTab,
  EmptyGapTab,
  MonitoringTab,
  ResourcesTab,
  StakeholderInputsTab,
  TimelineTab,
} from './phase-tabs/ArtifactTabs';
import { DesignGalleryTab, EnvironmentsTab } from '../components/files/PhaseFilesPanels';
import {
  ApprovalsTab,
  DiscussionTab,
  DocumentsTab,
  ExitCriteriaTab,
  HistoryTab,
  PhaseOverviewTab,
  TasksTab,
} from './phase-tabs/CommonTabs';
import { getTabLabel, PHASE_FULL_TITLES } from './phase-tabs/tabConfig';

/**
 * S10 Phase workspace — all 7 SDLC phases, read-only (Step 6B).
 * Tabs driven strictly by backend availableTabs (internal tabs stripped for client roles).
 */
export function PhaseWorkspacePage() {
  const { projectId, moduleId, phase } = useParams<{
    projectId: string;
    moduleId: string;
    phase: string;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { me } = useAuth();
  const isClientView = me?.uiMode === 'client';

  const modQuery = useModuleOverviewQuery(moduleId);
  const modData = modQuery.data;
  const mod = modData?.module;
  const phaseObj = mod?.phases.find((p) => p.phase === phase);
  const phaseDetailQuery = usePhaseDetailQuery(phaseObj?.id);
  const phaseDetail = phaseDetailQuery.data;

  const transitionMut = useTransitionPhaseMutation(phaseDetail?.id ?? '');
  const reqApprovalMut = useRequestApprovalMutation(phaseDetail?.id ?? '');
  const { showToast } = useToast();
  const [phaseDialog, setPhaseDialog] = useState<
    | { kind: 'overlap'; to: 'in_progress'; reason: string }
    | { kind: 'block' | 'reopen' | 'override'; to: 'blocked' | 'in_progress' | 'completed'; reason: string }
    | null
  >(null);
  const [conflictOpen, setConflictOpen] = useState(false);

  if ((modQuery.isLoading && !mod) || (phaseObj && phaseDetailQuery.isLoading && !phaseDetail)) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="module" activeModuleId={moduleId}>
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[40px] w-[260px]" />
          <Skeleton className="h-[72px] w-full" />
          <SkeletonCard rows={5} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (modQuery.isError) {
    const isDenied = modQuery.error.status === 403 || modQuery.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="module" activeModuleId={moduleId}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={modQuery.error.requestId} onRetry={() => void modQuery.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  if (phaseDetailQuery.isError) {
    const isDenied = phaseDetailQuery.error.status === 403 || phaseDetailQuery.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="module" activeModuleId={moduleId}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate(projectId ? `/projects/${encodeURIComponent(projectId)}` : '/')} />
        ) : (
          <ErrorState requestId={phaseDetailQuery.error.requestId} onRetry={() => void phaseDetailQuery.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  if (!modData || !mod || !phaseDetail) return null;

  const projectCode = modData.project.code;
  const modParam = encodeURIComponent(mod.code ?? mod.id);
  const projectBase = `/projects/${encodeURIComponent(projectCode)}`;
  const activePhase = phaseDetail.phase as PhaseName;
  const availableTabs = phaseDetail.availableTabs;
  const requestedTab = searchParams.get('tab') ?? 'overview';
  const activeTab = availableTabs.includes(requestedTab) ? requestedTab : availableTabs[0] ?? 'overview';
  const setTab = (next: string) => {
    setSearchParams({ tab: next }, { replace: true });
  };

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

  const canEdit = !isClientView && phaseDetail.permissions.canEdit;
  const canShare = !isClientView && phaseDetail.permissions.canShare;
  const canEditEnvs =
    !isClientView &&
    (Boolean(me?.isPlatformAdmin && !me.actingAs) ||
      Boolean(
        me?.memberships.some(
          (m) =>
            m.projectCode === projectCode &&
            (m.role === 'project_manager' || m.role === 'developer')
        )
      ));
  const isPmOrAdmin = Boolean(me?.isPlatformAdmin && !me.actingAs) || me?.memberships.some((m) => m.projectCode === projectCode && m.role === 'project_manager');
  const isApprovalPhase = ['planning', 'analysis', 'design', 'testing', 'deployment'].includes(activePhase);
  const unmetBeforeRequest = phaseDetail.criteriaRequiredNonApprovalUnmet;

  const runTransition = async (
    to: 'in_progress' | 'blocked' | 'on_hold' | 'completed',
    opts: { reason?: string; confirmOverlap?: boolean; override?: boolean } = {}
  ) => {
    try {
      await transitionMut.mutateAsync({
        to,
        version: phaseDetail.version,
        reason: opts.reason,
        confirmOverlap: opts.confirmOverlap,
        override: opts.override,
      });
      setPhaseDialog(null);
      showToast(`Phase moved to ${LABELS.statusLabels[to]}.`, 'success');
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setPhaseDialog(null);
        setConflictOpen(true);
        return;
      }
      if (
        err instanceof ApiError &&
        err.status === 422 &&
        typeof err.details === 'object' &&
        err.details !== null
      ) {
        const rule = (err.details as Record<string, unknown>).rule;
        if (rule === 'gating_overlap') {
          setPhaseDialog({ kind: 'overlap', to: 'in_progress', reason: '' });
          return;
        }
        if (rule === 'criteria_unmet' && isPmOrAdmin && !isApprovalPhase) {
          setPhaseDialog({ kind: 'override', to: 'completed', reason: '' });
          return;
        }
      }
      showToast(err instanceof Error ? err.message : 'Could not update phase status.', 'error');
    }
  };

  const handlePrimaryPhaseAction = () => {
    if (phaseDetail.status === 'not_started' || phaseDetail.status === 'to_do') {
      void runTransition('in_progress');
      return;
    }
    if (phaseDetail.status === 'blocked' || phaseDetail.status === 'on_hold') {
      void runTransition('in_progress');
      return;
    }
    if (phaseDetail.status === 'completed') {
      setPhaseDialog({ kind: 'reopen', to: 'in_progress', reason: '' });
      return;
    }
    if (phaseDetail.status === 'under_review') {
      setTab('approvals');
      return;
    }
    if (isApprovalPhase) {
      void reqApprovalMut
        .mutateAsync({})
        .then((res) => showToast(`Requested ${res.code ?? 'approval'}.`, 'success'))
        .catch((err) => showToast(err instanceof Error ? err.message : 'Could not request approval.', 'error'));
      return;
    }
    void runTransition('completed');
  };

  const actionLabel =
    phaseDetail.status === 'not_started' || phaseDetail.status === 'to_do'
      ? 'Start phase'
      : phaseDetail.status === 'blocked' || phaseDetail.status === 'on_hold'
      ? 'Resume phase'
      : phaseDetail.status === 'under_review'
      ? 'View approval'
      : phaseDetail.status === 'completed'
      ? 'Reopen phase'
      : isApprovalPhase
      ? 'Request approval'
      : 'Complete phase';

  const primaryDisabled =
    transitionMut.isPending ||
    reqApprovalMut.isPending ||
    (phaseDetail.status === 'in_progress' && isApprovalPhase && (!isPmOrAdmin || unmetBeforeRequest > 0));
  const primaryTooltip =
    phaseDetail.status === 'in_progress' && isApprovalPhase && !isPmOrAdmin
      ? 'Only Project Managers or Platform Admin can request approval'
      : phaseDetail.status === 'in_progress' && isApprovalPhase && unmetBeforeRequest > 0
      ? `Complete ${unmetBeforeRequest} required exit criteria before requesting approval`
      : undefined;

  const showRightRail = activeTab === 'overview' || activeTab === 'stakeholder_inputs';
  const phaseAlerts = modData.alerts.filter((a) => a.phase === activePhase);

  const renderTabContent = (tabKey: string): ReactNode => {
    switch (tabKey) {
      case 'overview':
        return (
          <PhaseOverviewTab
            phaseDetail={phaseDetail}
            moduleData={modData}
            demoDate={modData.demoDate}
            isClientView={isClientView}
            onSelectTab={setTab}
          />
        );
      case 'tasks':
        return (
          <TasksTab
            projectId={projectCode}
            phaseId={phaseDetail.id}
            demoDate={modData.demoDate}
            canEdit={canEdit}
            canShare={canShare}
          />
        );
      case 'criteria':
      case 'checklist':
        return (
          <ExitCriteriaTab
            phaseId={phaseDetail.id}
            phaseStatus={phaseDetail.status}
            canEdit={canEdit}
            canCustomize={canShare}
          />
        );
      case 'discussion':
        return (
          <DiscussionTab
            phaseId={phaseDetail.id}
            isClientView={isClientView}
            canComment={phaseDetail.permissions.canComment}
            canCommentInternal={phaseDetail.permissions.canCommentInternal}
          />
        );
      case 'approvals':
      case 'uat':
        return (
          <ApprovalsTab
            phaseId={phaseDetail.id}
            phaseDetail={phaseDetail}
            canRequestApproval={Boolean(isPmOrAdmin)}
          />
        );
      case 'history':
        return <HistoryTab phaseId={phaseDetail.id} />;

      // Planning
      case 'scope':
        return <DocumentsTab phaseId={phaseDetail.id} title="Scope and goals documents" canEdit={canEdit} canShare={canShare} />;
      case 'timeline':
        return (
          <TimelineTab
            projectId={projectCode}
            phaseId={phaseDetail.id}
            canEdit={canEdit}
            canShare={canShare}
          />
        );
      case 'budget':
        return <BudgetTab projectId={projectCode} />;
      case 'feasibility':
        return <DocumentsTab phaseId={phaseDetail.id} title="Feasibility documents" canEdit={canEdit} canShare={canShare} />;
      case 'resources':
        return <ResourcesTab projectId={projectCode} isClientView={isClientView} />;
      case 'deliverables':
        return <DocumentsTab phaseId={phaseDetail.id} title="Deliverables" canEdit={canEdit} canShare={canShare} />;

      // Analysis
      case 'stakeholder_inputs':
        return <StakeholderInputsTab projectId={projectCode} isClientView={isClientView} />;
      case 'requirements':
        return (
          <ArtifactRegisterTab
            projectId={projectCode}
            phaseId={phaseDetail.id}
            artifactType="requirement"
            label="Requirements"
            singularLabel="requirement"
            canEdit={canEdit}
            canShare={canShare}
          />
        );
      case 'srs':
        return <DocumentsTab phaseId={phaseDetail.id} title="SRS documents" canEdit={canEdit} canShare={canShare} />;

      // Design
      case 'design_gallery':
        return <DesignGalleryTab phaseId={phaseDetail.id} canEdit={canEdit} canShare={canShare} />;
      case 'architecture':
        return <DocumentsTab phaseId={phaseDetail.id} title="Architecture and data design" canEdit={canEdit} canShare={canShare} />;
      case 'design_elements':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="design_element"
            label="Design elements"
            singularLabel="design element"
            canEdit={canEdit}
          />
        );

      // Development
      case 'implementation':
        return (
          <EmptyGapTab
            title="No implementation items recorded."
            phaseId={phaseDetail.id}
            artifactType="implementation_item"
            label="implementation item"
          />
        );
      case 'code_and_builds':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="pull_request"
            label="Pull requests"
            singularLabel="pull request"
            canEdit={canEdit}
          />
        );
      case 'environments':
        return <EnvironmentsTab phaseId={phaseDetail.id} canEditEnvs={canEditEnvs} />;

      // Testing
      case 'test_cases':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="test_case"
            label="Test cases"
            singularLabel="test case"
            canEdit={canEdit}
          />
        );
      case 'test_runs':
        return (
          <EmptyGapTab
            title="No test runs recorded."
            phaseId={phaseDetail.id}
            artifactType="test_run"
            label="test run"
          />
        );
      case 'defects':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="defect"
            label="Defects"
            singularLabel="defect"
            canEdit={canEdit}
          />
        );
      case 'coverage':
        return <CoverageMatrixTab moduleId={mod.id} isClientView={isClientView} />;

      // Deployment & Maintenance
      case 'releases':
      case 'release_history':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="release"
            label="Releases"
            singularLabel="release"
            canEdit={canEdit}
          />
        );
      case 'release_notes':
        return <DocumentsTab phaseId={phaseDetail.id} title="Release notes" canEdit={canEdit} canShare={canShare} />;
      case 'incidents':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="incident"
            label="Incidents"
            singularLabel="incident"
            canEdit={canEdit}
          />
        );
      case 'change_requests':
        return (
          <ArtifactRegisterTab
            phaseId={phaseDetail.id}
            artifactType="change_request"
            label="Change requests"
            singularLabel="change request"
            canEdit={canEdit}
          />
        );
      case 'monitoring':
        return <MonitoringTab phaseId={phaseDetail.id} />;
      default:
        return null;
    }
  };

  const tabs = availableTabs.map((key) => ({
    value: key,
    label: getTabLabel(key, activePhase),
    content: showRightRail && key === activeTab ? (
      <div className="grid grid-cols-1 items-start gap-[var(--space-24)] min-[1180px]:grid-cols-12">
        <div className="min-w-0 min-[1180px]:col-span-8">{renderTabContent(key)}</div>
        <aside aria-label="Phase context" className="flex min-w-0 flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
          <SurfaceCard title="Members" padding="md">
            {modData.members.length === 0 ? (
              <p className="font-ui-14 text-secondary">No active members recorded.</p>
            ) : (
              <div className="flex flex-col divide-y divide-border">
                {modData.members.slice(0, 4).map((m) => (
                  <MemberRow
                    key={m.id}
                    name={m.name}
                    role={m.role}
                    detail={m.phases.length > 0 ? m.phases.map((p) => getPhaseLabel(p)).join(', ') : m.jobTitle ?? m.side}
                  />
                ))}
              </div>
            )}
          </SurfaceCard>

          <SurfaceCard title="Dependencies" padding="md">
            {modData.dependencies.length === 0 ? (
              <p className="font-ui-14 text-secondary">No dependencies recorded.</p>
            ) : (
              <div className="flex flex-col gap-[var(--space-8)]">
                {modData.dependencies.map((d) => (
                  <div
                    key={`${d.id}-${d.kind}`}
                    className="flex items-center justify-between rounded-control border border-solid border-border bg-page px-[12px] py-[8px]"
                  >
                    <span className="truncate font-ui-14 text-ink">{d.name}</span>
                    <NeutralChip label={d.kind.replace(/_/g, ' ')} />
                  </div>
                ))}
              </div>
            )}
          </SurfaceCard>

          <SurfaceCard title="Key dates" padding="md">
            <dl className="flex flex-col divide-y divide-border font-ui-14">
              <div className="flex items-center justify-between py-[8px]">
                <dt className="text-secondary">Planned start</dt>
                <dd className="text-ink tabular-nums">{formatShortDate(phaseDetail.plannedStart)}</dd>
              </div>
              <div className="flex items-center justify-between py-[8px]">
                <dt className="text-secondary">Planned end</dt>
                <dd className="text-ink tabular-nums">{formatShortDate(phaseDetail.plannedEnd)}</dd>
              </div>
              <div className="flex items-center justify-between py-[8px]">
                <dt className="text-secondary">Actual start</dt>
                <dd className="text-ink tabular-nums">{formatShortDate(phaseDetail.actualStart)}</dd>
              </div>
              <div className="flex items-center justify-between py-[8px]">
                <dt className="text-secondary">Actual end</dt>
                <dd className="text-ink tabular-nums">{formatShortDate(phaseDetail.actualEnd)}</dd>
              </div>
            </dl>
          </SurfaceCard>

          {!isClientView && (
            <SurfaceCard title="Alerts" padding="md">
              {phaseAlerts.length === 0 ? (
                <p className="font-ui-14 text-secondary">No open alerts for this phase.</p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {phaseAlerts.map((a) => (
                    <div key={a.id} className="flex flex-col gap-[4px] rounded-control border border-solid border-border p-[12px]">
                      <NeutralChip label={a.severity} tone={a.severity === 'high' ? 'danger' : 'warning'} />
                      <span className="font-ui-14 text-ink">{a.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </SurfaceCard>
          )}
        </aside>
      </div>
    ) : (
      renderTabContent(key)
    ),
  }));

  const breadcrumbs = [
    { label: modData.project.name, to: projectBase },
    ...(modData.category
      ? [{ label: modData.category.name, to: `${projectBase}/categories/${encodeURIComponent(modData.category.code ?? modData.category.id)}` }]
      : []),
    { label: mod.name, to: `${projectBase}/modules/${modParam}` },
    { label: getPhaseLabel(activePhase) },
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
        {/* Compact module header */}
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex flex-wrap items-center gap-[12px]">
            <h1 className="font-h3 text-ink">{mod.name}</h1>
            <StatusChip status={mod.statusRollup} />
          </div>
          <ProgressRing value={mod.progress} size={56} label={`${mod.name} progress ${formatPct(mod.progress)}`} />
        </div>

        {/* Phase stepper */}
        <PhaseStepper
          overviewTo={`${projectBase}/modules/${modParam}`}
          phases={stepperPhases}
          activePhase={activePhase}
        />

        {/* Phase header card */}
        <SurfaceCard tone="section" padding="md">
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
            <div className="flex flex-col gap-[12px]">
              <div className="flex flex-wrap items-center gap-[12px]">
                <h2 className="font-ui-20 text-ink">{PHASE_FULL_TITLES[activePhase]}</h2>
                <StatusChip status={phaseDetail.status} />
              </div>
              <CriteriaCounter met={phaseDetail.criteriaMet} total={phaseDetail.criteriaTotal} />
              <div className="flex flex-wrap items-center gap-[var(--space-8)] font-ui-14 text-secondary tabular-nums">
                {mod.ownerName && (
                  <span className="inline-flex items-center gap-[6px]">
                    <UserAvatar name={mod.ownerName} size={24} />
                    <span>{mod.ownerName}</span>
                  </span>
                )}
                {mod.ownerName && <span aria-hidden="true">·</span>}
                <span>{formatPlannedRange(phaseDetail.plannedStart, phaseDetail.plannedEnd)}</span>
              </div>
            </div>

            {!isClientView && canEdit && (
              <div className="flex flex-wrap items-center gap-[8px]">
                {phaseDetail.status === 'in_progress' && (
                  <Button
                    variant="ghost"
                    size="s"
                    onClick={() => setPhaseDialog({ kind: 'block', to: 'blocked', reason: '' })}
                  >
                    Mark blocked
                  </Button>
                )}
                <Button
                  variant={phaseDetail.status === 'under_review' || phaseDetail.status === 'completed' ? 'secondary' : 'primary'}
                  disabled={primaryDisabled}
                  tooltip={primaryTooltip}
                  onClick={handlePrimaryPhaseAction}
                >
                  {actionLabel}
                </Button>
              </div>
            )}
          </div>
        </SurfaceCard>

        {/* Approval & invalidation banners (Figma 124:5020) */}
        {phaseDetail.upstreamReopened && (
          <InlineBanner
            tone="info"
            message="An earlier phase was reopened or edited. Review downstream deliverables before advancing."
          />
        )}
        {phaseDetail.approvalBanner?.status === 'pending' && (
          <InlineBanner
            tone="info"
            message={`Awaiting ${phaseDetail.approvalBanner.approvalTypeLabel ?? phaseDetail.approvalBanner.kind.replace(/_/g, ' ')} (${phaseDetail.approvalBanner.code ?? 'pending'}).`}
          />
        )}
        {phaseDetail.approvalBanner?.status === 'invalidated' && (
          <InlineBanner
            tone="warning"
            message={
              phaseDetail.approvalBanner.invalidatedReason
                ? `Approval invalidated. ${phaseDetail.approvalBanner.invalidatedReason}. Review and request approval again.`
                : 'Approval invalidated. The deliverable was edited after approval. Review and request approval again.'
            }
          />
        )}

        {/* Phase tabs */}
        <UnderlineTabs
          value={activeTab}
          onValueChange={setTab}
          tabs={tabs}
          ariaLabel={`${getPhaseLabel(activePhase)} workspace tabs`}
        />
      </div>

      {/* Phase transition dialogs (overlap, block, reopen, override 134:5966) */}
      <ModalDialog
        open={Boolean(phaseDialog)}
        onOpenChange={(open) => {
          if (!open) setPhaseDialog(null);
        }}
        title={
          phaseDialog?.kind === 'overlap'
            ? 'Previous phase is not completed'
            : phaseDialog?.kind === 'block'
            ? 'Mark phase as Blocked'
            : phaseDialog?.kind === 'override'
            ? 'Override exit criteria'
            : 'Reopen phase?'
        }
        description={
          phaseDialog?.kind === 'overlap'
            ? 'Soft gating allows overlap when you record a reason. This will be logged in phase history.'
            : phaseDialog?.kind === 'override'
            ? 'Complete this internal phase with unmet required exit criteria. The reason is audited and stored on each overridden criterion.'
            : phaseDialog?.kind === 'reopen'
            ? 'Later phases will be flagged for review without automatic reset.'
            : 'Explain what is blocking progress on this phase.'
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setPhaseDialog(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!phaseDialog?.reason.trim() || transitionMut.isPending}
              onClick={() => {
                if (!phaseDialog || !phaseDialog.reason.trim()) return;
                void runTransition(phaseDialog.to, {
                  reason: phaseDialog.reason.trim(),
                  confirmOverlap: phaseDialog.kind === 'overlap',
                  override: phaseDialog.kind === 'override',
                });
              }}
            >
              {transitionMut.isPending
                ? 'Saving...'
                : phaseDialog?.kind === 'override'
                ? 'Confirm override'
                : phaseDialog?.kind === 'overlap'
                ? 'Proceed with overlap'
                : 'Confirm'}
            </Button>
          </>
        }
      >
        {phaseDialog && (
          <TextareaField
            id="phase-transition-reason"
            label="Reason"
            required
            placeholder="Explain why..."
            value={phaseDialog.reason}
            onChange={(e) => setPhaseDialog({ ...phaseDialog, reason: e.target.value })}
            helper="Fields marked * are required."
          />
        )}
      </ModalDialog>

      <ConflictDialog
        open={conflictOpen}
        onOpenChange={setConflictOpen}
        onReload={() => {
          setConflictOpen(false);
          void phaseDetailQuery.refetch();
          void modQuery.refetch();
        }}
      />
    </WorkspaceLayout>
  );
}
