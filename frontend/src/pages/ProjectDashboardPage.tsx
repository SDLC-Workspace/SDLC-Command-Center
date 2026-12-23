import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, LayoutTemplate, Plus } from 'lucide-react';
import {
  useProjectDashboardQuery,
  useProjectStructureQuery,
  useReorderStructureMutation,
  useUpdateCategoryMutation,
  useUpdateModuleMutation,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import { CategoryDialog, ModuleDialog } from '../components/structure/StructureDialogs';
import { SaveStructureTemplateDialog } from '../components/structure/TemplateDialogs';
import {
  ActivityRow,
  AddTile,
  Button,
  CompactAlertRow,
  DeadlineRow,
  EmptyState,
  ErrorState,
  PermissionDeniedState,
  PhaseGridCell,
  Skeleton,
  SkeletonCard,
  StatCard,
  StatusIcon,
  SurfaceCard,
  SwitchField,
  useToast,
} from '../components/ui';
import { LABELS } from '../config/labels';
import { ApiError } from '../lib/api';
import { formatPct, getPhaseShortLabel, PHASE_ORDER, pluralize } from '../lib/format';

/**
 * S06 Project dashboard / 1440 (+ client view, 1280, 1024).
 * Figma nodes: 81:761, 81:1472, 176:16330, 176:25918.
 */
export function ProjectDashboardPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const { showToast } = useToast();
  const isClientView = me?.uiMode === 'client';
  const [showArchived, setShowArchived] = useState(false);
  const [addModuleOpen, setAddModuleOpen] = useState(false);
  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [saveTemplateOpen, setSaveTemplateOpen] = useState(false);

  const query = useProjectDashboardQuery(projectId);
  const structQuery = useProjectStructureQuery(projectId, showArchived);
  const reorderMut = useReorderStructureMutation();
  const updateCatMut = useUpdateCategoryMutation();
  const updateModMut = useUpdateModuleMutation();

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="project-dashboard">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-[var(--space-8)]">
              <Skeleton className="h-[48px] w-[360px]" />
              <Skeleton className="h-[20px] w-[280px]" />
            </div>
            <Skeleton className="h-[40px] w-[160px]" />
          </div>
          <div className={`grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-2 ${isClientView ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {Array.from({ length: isClientView ? 3 : 4 }).map((_, i) => (
              <SkeletonCard key={i} rows={1} />
            ))}
          </div>
          <SkeletonCard rows={8} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="project-dashboard">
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
  const severityOrder = { high: 0, medium: 1, low: 2 } as const;
  const sortedAlerts = [...data.topAlerts].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const categoryRows = data.categoryRollups.map((cat) => ({
    ...cat,
    modules: data.grid.filter((row) => row.categoryName === cat.name),
  }));
  const uncategorized = data.grid.filter(
    (row) => !data.categoryRollups.some((c) => c.name === row.categoryName)
  );
  if (uncategorized.length > 0) {
    categoryRows.push({
      id: '__other__',
      code: null,
      name: 'Other',
      progress: 0,
      moduleCount: uncategorized.length,
      modules: uncategorized,
    });
  }

  const catCodeByName = new Map(
    (structQuery.data?.categories ?? []).map((c) => [c.name, c.code ?? c.id])
  );
  const canEdit = !isClientView && data.permissions.canEdit;
  const activeStructCats = (structQuery.data?.categories ?? []).filter((c) => !c.isArchived);
  const archivedCats = showArchived ? (structQuery.data?.categories ?? []).filter((c) => c.isArchived) : [];
  const archivedMods = showArchived
    ? (structQuery.data?.categories ?? [])
        .flatMap((c) => c.modules.filter((m) => m.isArchived).map((m) => ({ ...m, categoryName: c.name })))
        .concat((structQuery.data?.uncategorizedModules ?? []).filter((m) => m.isArchived).map((m) => ({ ...m, categoryName: 'Uncategorised' })))
    : [];

  const handleMoveCategory = (catId: string, dir: -1 | 1) => {
    const idx = activeStructCats.findIndex((c) => c.id === catId);
    const nextIdx = idx + dir;
    if (idx < 0 || nextIdx < 0 || nextIdx >= activeStructCats.length) return;
    const ordered = [...activeStructCats];
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(nextIdx, 0, moved);
    reorderMut.mutate(
      { projectId: projectCode, body: { categoryIds: ordered.map((c) => c.id) } },
      {
        onSuccess: () => showToast('Category order updated.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not reorder categories.', 'error'),
      }
    );
  };

  const handleMoveModule = (catId: string | null, modId: string, dir: -1 | 1) => {
    const sourceList = catId
      ? activeStructCats.find((c) => c.id === catId)?.modules.filter((m) => !m.isArchived) ?? []
      : (structQuery.data?.uncategorizedModules ?? []).filter((m) => !m.isArchived);
    const idx = sourceList.findIndex((m) => m.id === modId);
    const nextIdx = idx + dir;
    if (idx < 0 || nextIdx < 0 || nextIdx >= sourceList.length) return;
    const ordered = [...sourceList];
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(nextIdx, 0, moved);
    reorderMut.mutate(
      {
        projectId: projectCode,
        body: { moduleGroups: [{ categoryId: catId, moduleIds: ordered.map((m) => m.id) }] },
      },
      {
        onSuccess: () => showToast('Module order updated.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not reorder modules.', 'error'),
      }
    );
  };

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectCode}
      activeNav="project-dashboard"
      breadcrumbs={[{ label: data.project.name }]}
      alertCountOverride={data.stats.openAlerts}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)] md:flex-nowrap">
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{data.project.name}</h1>
            <p className="font-ui-16 text-secondary">
              {data.project.clientName} · {pluralize(data.stats.moduleCount, 'module')} ·{' '}
              {pluralize(data.categoryRollups.length, 'category', 'categories')}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-[var(--space-8)] pt-[var(--space-8)]">
            {canEdit && (
              <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                <Button
                  variant="ghost"
                  leadingIcon={<LayoutTemplate size={16} strokeWidth={1.5} aria-hidden="true" />}
                  onClick={() => setSaveTemplateOpen(true)}
                >
                  Save as template
                </Button>
                <Button
                  variant="secondary"
                  leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                  onClick={() => setAddCategoryOpen(true)}
                >
                  Add category
                </Button>
                <Button
                  variant="primary"
                  leadingIcon={<Plus size={18} strokeWidth={1.5} aria-hidden="true" />}
                  onClick={() => setAddModuleOpen(true)}
                >
                  Add module
                </Button>
              </div>
            )}
            <span className="font-ui-14 text-secondary tabular-nums">
              {formatPct(data.stats.projectProgress)} overall
            </span>
          </div>
        </div>

        {/* Stat cards */}
        <div
          className={`grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-2 ${
            isClientView ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          <StatCard
            label="Overall progress"
            value={formatPct(data.stats.projectProgress)}
            progress={data.stats.projectProgress}
          />
          <StatCard label="Modules at risk" value={data.stats.atRiskModuleCodes.length} />
          <StatCard label="Approvals waiting" value={data.stats.pendingApprovals} />
          {!isClientView && <StatCard label="Open alerts" value={data.stats.openAlerts} />}
        </div>

        {/* Grid + Side column */}
        {data.grid.length === 0 ? (
          <div className="flex flex-col gap-[var(--space-16)]">
            <EmptyState
              title="No module breakdown recorded yet."
              description={
                canEdit
                  ? 'Add a module to generate its 7 SDLC phases and default exit criteria.'
                  : 'This project is currently a summary record with no seeded modules.'
              }
              actionLabel={canEdit ? 'Add module' : undefined}
              onAction={canEdit ? () => setAddModuleOpen(true) : undefined}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-[var(--space-24)] min-[1180px]:grid-cols-12">
            {/* Left column (8 of 12) */}
            <div className="flex min-w-0 flex-col gap-[var(--space-24)] min-[1180px]:col-span-8">
              <SurfaceCard
                title="Modules by phase"
                padding="md"
                action={
                  canEdit ? (
                    <SwitchField
                      id="project-show-archived"
                      label="Show archived"
                      checked={showArchived}
                      onCheckedChange={setShowArchived}
                    />
                  ) : undefined
                }
              >
                <div className="w-full overflow-x-auto">
                  <div className="min-w-[660px]">
                    {/* Column headings */}
                    <div className="grid grid-cols-[minmax(160px,1.8fr)_repeat(7,minmax(64px,1fr))] items-center gap-[4px] border-b border-solid border-border bg-section py-[var(--space-8)] px-[var(--space-8)]">
                      <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Module</span>
                      {PHASE_ORDER.map((phase) => (
                        <span
                          key={phase}
                          className="text-center font-ui-12 uppercase tracking-[0.04em] text-secondary"
                        >
                          {getPhaseShortLabel(phase)}
                        </span>
                      ))}
                    </div>

                    {/* Grouped rows */}
                    <div className="flex flex-col gap-[var(--space-8)] pt-[var(--space-8)]">
                      {categoryRows.map((cat) => {
                        const catCode = catCodeByName.get(cat.name) ?? cat.code ?? cat.id;
                        const activeCatIdx = activeStructCats.findIndex((c) => c.id === cat.id);
                        return (
                          <div key={cat.id} className="flex flex-col gap-[4px]">
                            <div className="flex items-center justify-between gap-[var(--space-8)] px-[var(--space-8)] pt-[var(--space-4)]">
                              <Link
                                to={`/projects/${encodeURIComponent(projectCode)}/categories/${encodeURIComponent(catCode)}`}
                                className="inline-flex w-fit font-ui-12 uppercase tracking-[0.04em] text-secondary hover:text-ink"
                              >
                                {cat.name}
                              </Link>
                              {canEdit && cat.id !== '__other__' && activeCatIdx >= 0 && (
                                <div className="flex items-center gap-[2px]">
                                  <button
                                    type="button"
                                    aria-label={`Move ${cat.name} up`}
                                    disabled={activeCatIdx === 0 || reorderMut.isPending}
                                    onClick={() => handleMoveCategory(cat.id, -1)}
                                    className="flex size-[24px] items-center justify-center rounded-[4px] text-secondary hover:bg-hover hover:text-ink disabled:text-disabled focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                  >
                                    <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Move ${cat.name} down`}
                                    disabled={activeCatIdx === activeStructCats.length - 1 || reorderMut.isPending}
                                    onClick={() => handleMoveCategory(cat.id, 1)}
                                    className="flex size-[24px] items-center justify-center rounded-[4px] text-secondary hover:bg-hover hover:text-ink disabled:text-disabled focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                  >
                                    <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
                                  </button>
                                </div>
                              )}
                            </div>
                            {cat.modules.map((mod, modIdx) => {
                              const modParam = encodeURIComponent(mod.moduleCode ?? mod.moduleId);
                              const targetCatId = cat.id === '__other__' ? null : cat.id;
                              return (
                                <div
                                  key={mod.moduleId}
                                  className="grid grid-cols-[minmax(160px,1.8fr)_repeat(7,minmax(64px,1fr))] items-center gap-[4px]"
                                >
                                  <div className="flex min-w-0 items-center justify-between gap-[4px] px-[var(--space-8)]">
                                    <Link
                                      to={`/projects/${encodeURIComponent(projectCode)}/modules/${modParam}`}
                                      className="truncate font-ui-14 text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                    >
                                      {mod.moduleName}
                                    </Link>
                                    {canEdit && (
                                      <div className="flex shrink-0 items-center gap-[2px]">
                                        <button
                                          type="button"
                                          aria-label={`Move ${mod.moduleName} up`}
                                          disabled={modIdx === 0 || reorderMut.isPending}
                                          onClick={() => handleMoveModule(targetCatId, mod.moduleId, -1)}
                                          className="flex size-[22px] items-center justify-center rounded-[4px] text-secondary hover:bg-hover hover:text-ink disabled:text-disabled focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                        >
                                          <ArrowUp size={12} strokeWidth={1.5} aria-hidden="true" />
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Move ${mod.moduleName} down`}
                                          disabled={modIdx === cat.modules.length - 1 || reorderMut.isPending}
                                          onClick={() => handleMoveModule(targetCatId, mod.moduleId, 1)}
                                          className="flex size-[22px] items-center justify-center rounded-[4px] text-secondary hover:bg-hover hover:text-ink disabled:text-disabled focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                        >
                                          <ArrowDown size={12} strokeWidth={1.5} aria-hidden="true" />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                  {PHASE_ORDER.map((phaseName) => {
                                    const p = mod.phases.find((x) => x.phase === phaseName);
                                    if (!p) {
                                      return (
                                        <span key={phaseName} className="text-center font-ui-12 text-secondary">
                                          –
                                        </span>
                                      );
                                    }
                                    return (
                                      <PhaseGridCell
                                        key={p.phaseId}
                                        to={`/projects/${encodeURIComponent(projectCode)}/modules/${modParam}/phases/${p.phase}`}
                                        moduleName={mod.moduleName}
                                        phase={p.phase}
                                        status={p.status}
                                        progress={p.progress}
                                        health={p.health}
                                        delayed={p.delayed}
                                      />
                                    );
                                  })}
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Status legend */}
                <div className="flex flex-wrap items-center gap-x-[var(--space-16)] gap-y-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
                  {(
                    [
                      ['completed', LABELS.statusLabels.completed],
                      ['in_progress', LABELS.statusLabels.in_progress],
                      ['under_review', LABELS.statusLabels.under_review],
                      ['blocked', LABELS.statusLabels.blocked],
                      ['to_do', LABELS.statusLabels.to_do],
                      ['on_hold', LABELS.statusLabels.on_hold],
                      ['not_started', LABELS.statusLabels.not_started],
                      ['delayed', LABELS.flagLabels.delayed],
                    ] as const
                  ).map(([status, label]) => (
                    <span key={status} className="inline-flex items-center gap-[6px] font-ui-12 text-secondary">
                      <StatusIcon status={status} size={14} />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>
                {data.delayedPhases.length > 0 && (
                  <p className="font-ui-12 text-secondary">
                    {pluralize(data.delayedPhases.length, 'delayed phase')} ·{' '}
                    {data.delayedPhases
                      .slice(0, 3)
                      .map((dp) => `${dp.moduleName} ${getPhaseShortLabel(dp.phase)}`)
                      .join(', ')}
                  </p>
                )}

                {canEdit && (
                  <div className="pt-[var(--space-8)]">
                    <AddTile
                      label="Add a module"
                      subtitle="Create a new workspace area."
                      onClick={() => setAddModuleOpen(true)}
                    />
                  </div>
                )}
              </SurfaceCard>

              {canEdit && showArchived && (archivedCats.length > 0 || archivedMods.length > 0) && (
                <SurfaceCard title="Archived structure" padding="md">
                  <div className="flex flex-col divide-y divide-border">
                    {archivedCats.map((ac) => (
                      <div key={ac.id} className="flex items-center justify-between gap-[var(--space-16)] py-[10px]">
                        <span className="font-ui-14 text-ink">
                          {ac.name} <span className="font-ui-12 text-secondary">(Category)</span>
                        </span>
                        <Button
                          variant="secondary"
                          size="s"
                          disabled={updateCatMut.isPending}
                          onClick={() =>
                            updateCatMut.mutate(
                              { id: ac.id, body: { archived: false, version: ac.version ?? 1 } },
                              {
                                onSuccess: () => showToast(`Restored "${ac.name}".`, 'success'),
                                onError: (err) =>
                                  showToast(err instanceof ApiError ? err.message : 'Could not restore category.', 'error'),
                              }
                            )
                          }
                        >
                          Restore
                        </Button>
                      </div>
                    ))}
                    {archivedMods.map((am) => (
                      <div key={am.id} className="flex items-center justify-between gap-[var(--space-16)] py-[10px]">
                        <Link
                          to={`/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(am.code ?? am.id)}`}
                          className="font-ui-14 text-ink hover:underline"
                        >
                          {am.name} <span className="font-ui-12 text-secondary">({am.categoryName} · Module)</span>
                        </Link>
                        <Button
                          variant="secondary"
                          size="s"
                          disabled={updateModMut.isPending}
                          onClick={() =>
                            updateModMut.mutate(
                              { id: am.id, body: { archived: false, version: am.version ?? 1 } },
                              {
                                onSuccess: () => showToast(`Restored "${am.name}".`, 'success'),
                                onError: (err) =>
                                  showToast(err instanceof ApiError ? err.message : 'Could not restore module.', 'error'),
                              }
                            )
                          }
                        >
                          Restore
                        </Button>
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              )}
            </div>

            {/* Right column (4 of 12) */}
            <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
              {!isClientView && (
                <SurfaceCard
                  title="Alerts"
                  padding="md"
                  action={
                    <Link
                      to={`/projects/${encodeURIComponent(projectCode)}/alerts`}
                      className="font-ui-14 text-ink underline underline-offset-4 hover:text-secondary"
                    >
                      View all {data.stats.openAlerts}
                    </Link>
                  }
                >
                  {sortedAlerts.length === 0 ? (
                    <p className="font-ui-14 text-secondary">No open alerts.</p>
                  ) : (
                    <div className="flex flex-col gap-[var(--space-8)]">
                      {sortedAlerts.slice(0, 3).map((alert) => (
                        <CompactAlertRow
                          key={alert.id}
                          severity={alert.severity}
                          title={alert.title}
                          moduleName={alert.moduleName}
                          to={`/projects/${encodeURIComponent(projectCode)}/alerts`}
                        />
                      ))}
                    </div>
                  )}
                </SurfaceCard>
              )}

              <SurfaceCard title="Upcoming deadlines" padding="md">
                {data.deadlines.length === 0 ? (
                  <p className="font-ui-14 text-secondary">No upcoming deadlines.</p>
                ) : (
                  <div className="flex flex-col gap-[var(--space-8)]">
                    {data.deadlines.slice(0, 5).map((d) => (
                      <DeadlineRow
                        key={d.id}
                        dueDate={d.dueDate}
                        title={d.title}
                        moduleName={d.moduleName}
                        demoDate={data.demoDate}
                      />
                    ))}
                  </div>
                )}
              </SurfaceCard>

              <SurfaceCard title="Recent activity" padding="md">
                {data.recentActivity.length === 0 ? (
                  <p className="font-ui-14 text-secondary">No recent activity.</p>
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
        )}
      </div>

      {canEdit && (
        <>
          <ModuleDialog
            open={addModuleOpen}
            onOpenChange={setAddModuleOpen}
            projectId={projectCode}
            onSaved={(code) => navigate(`/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(code)}`)}
          />
          <CategoryDialog
            open={addCategoryOpen}
            onOpenChange={setAddCategoryOpen}
            projectId={projectCode}
          />
          <SaveStructureTemplateDialog
            open={saveTemplateOpen}
            onOpenChange={setSaveTemplateOpen}
            projects={[{ id: data.project.id, code: projectCode, name: data.project.name }]}
            defaultProjectCode={projectCode}
          />
        </>
      )}
    </WorkspaceLayout>
  );
}
