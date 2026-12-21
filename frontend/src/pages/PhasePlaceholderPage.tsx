import { useNavigate, useParams } from 'react-router-dom';
import { useModuleOverviewQuery, usePhaseDetailQuery } from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  CriteriaCounter,
  EmptyState,
  ErrorState,
  PermissionDeniedState,
  PhaseStepper,
  ProgressRing,
  Skeleton,
  SkeletonCard,
  StatusChip,
  SurfaceCard,
} from '../components/ui';
import { LABELS } from '../config/labels';
import { formatPct, formatPlannedRange, getPhaseLabel, type PhaseName } from '../lib/format';

/**
 * S10 Phase workspace shell placeholder for Part 6A (per Step 6 Part 6A spec).
 * Full 7-phase tabs arrive in Part 6B.
 */
export function PhasePlaceholderPage() {
  const { projectId, moduleId, phase } = useParams<{
    projectId: string;
    moduleId: string;
    phase: string;
  }>();
  const navigate = useNavigate();

  const modQuery = useModuleOverviewQuery(moduleId);
  const mod = modQuery.data?.module;
  const phaseObj = mod?.phases.find((p) => p.phase === phase);
  const phaseDetailQuery = usePhaseDetailQuery(phaseObj?.id);

  if (modQuery.isLoading && !mod) {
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

  if (!modQuery.data || !mod) return null;

  const projectCode = modQuery.data.project.code;
  const modParam = encodeURIComponent(mod.code ?? mod.id);
  const projectBase = `/projects/${encodeURIComponent(projectCode)}`;
  const activePhase = (phaseObj?.phase ?? 'analysis') as PhaseName;
  const detail = phaseDetailQuery.data;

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

  const actionLabel =
    phaseObj?.status === 'not_started'
      ? 'Start phase'
      : phaseObj?.status === 'under_review'
      ? 'Withdraw request'
      : phaseObj?.status === 'completed'
      ? 'Reopen phase'
      : 'Request approval';

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectCode}
      activeNav="module"
      activeModuleId={mod.code ?? mod.id}
      breadcrumbs={[
        { label: modQuery.data.project.name, to: projectBase },
        { label: mod.name, to: `${projectBase}/modules/${modParam}` },
        { label: getPhaseLabel(activePhase) },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        {/* Compact module header */}
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex items-center gap-[12px]">
            <h1 className="font-h3 text-ink">{mod.name}</h1>
            <StatusChip status={mod.statusRollup} />
          </div>
          <ProgressRing value={mod.progress} size={56} label={`${mod.name} progress ${formatPct(mod.progress)}`} />
        </div>

        <PhaseStepper
          overviewTo={`${projectBase}/modules/${modParam}`}
          phases={stepperPhases}
          activePhase={activePhase}
        />

        {phaseObj && (
          <SurfaceCard tone="section" padding="md">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
              <div className="flex flex-col gap-[12px]">
                <div className="flex flex-wrap items-center gap-[12px]">
                  <h2 className="font-ui-20 text-ink">{getPhaseLabel(phaseObj.phase)}</h2>
                  <StatusChip status={phaseObj.status} />
                </div>
                <CriteriaCounter
                  met={detail?.criteriaMet ?? phaseObj.criteriaMet}
                  total={detail?.criteriaTotal ?? phaseObj.criteriaTotal}
                />
                <span className="font-ui-14 text-secondary tabular-nums">
                  {formatPlannedRange(phaseObj.plannedStart, phaseObj.plannedEnd)}
                </span>
              </div>
              <Button
                variant={phaseObj.status === 'under_review' || phaseObj.status === 'completed' ? 'secondary' : 'primary'}
                tooltip={LABELS.writeDisabledTooltip}
                aria-disabled="true"
              >
                {actionLabel}
              </Button>
            </div>
          </SurfaceCard>
        )}

        <EmptyState
          title={LABELS.comingIn6BTitle}
          description={LABELS.comingIn6BBody}
          actionLabel="Back to module overview"
          onAction={() => navigate(`${projectBase}/modules/${modParam}`)}
        />
      </div>
    </WorkspaceLayout>
  );
}
