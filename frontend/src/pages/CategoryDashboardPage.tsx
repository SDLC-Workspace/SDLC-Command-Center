import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, Plus } from 'lucide-react';
import { useCategoryDashboardQuery, useProjectDashboardQuery, useUpdateCategoryMutation } from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { CountBadge } from '../components/shell/CountBadge';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import { ArchiveConfirmDialog, CategoryDialog, ModuleDialog } from '../components/structure/StructureDialogs';
import {
  AddTile,
  Button,
  DeadlineRow,
  ErrorState,
  MiniPhaseBar,
  PermissionDeniedState,
  ProgressBar,
  Skeleton,
  SkeletonCard,
  StatusChip,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  UserAvatar,
  useToast,
} from '../components/ui';
import { ApiError } from '../lib/api';
import { formatPct, formatShortDate, isOverdue, pluralize } from '../lib/format';

/**
 * S08 Category dashboard / 1440.
 * Figma node: 83:1532.
 */
export function CategoryDashboardPage() {
  const { projectId, categoryId } = useParams<{ projectId: string; categoryId: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const { showToast } = useToast();
  const isClientView = me?.uiMode === 'client';
  const [addModuleOpen, setAddModuleOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveErr, setArchiveErr] = useState<string | null>(null);

  const catQuery = useCategoryDashboardQuery(categoryId);
  const projQuery = useProjectDashboardQuery(projectId);
  const updateCatMut = useUpdateCategoryMutation();

  if (catQuery.isLoading && !catQuery.data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="category" activeCategoryId={categoryId}>
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[280px]" />
          <SkeletonCard rows={5} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (catQuery.isError) {
    const isDenied = catQuery.error.status === 403 || catQuery.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="category" activeCategoryId={categoryId}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate(projectId ? `/projects/${encodeURIComponent(projectId)}` : '/')} />
        ) : (
          <ErrorState requestId={catQuery.error.requestId} onRetry={() => void catQuery.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const data = catQuery.data;
  if (!data) return null;

  const projectCode = data.project.code;
  const canEdit = !isClientView && Boolean(projQuery.data?.permissions.canEdit);
  const demoDate = projQuery.data?.demoDate ?? me?.demoDate;
  const blockedModules = data.modules.filter((m) => m.blocked);
  const delayedModules = data.modules.filter((m) => m.delayed);
  const attentionModules = data.modules.filter((m) => m.blocked || m.delayed);

  const moduleNameSet = new Set(data.modules.map((m) => m.name));
  const categoryDeadlines = (projQuery.data?.deadlines ?? []).filter(
    (d) => d.moduleName && moduleNameSet.has(d.moduleName)
  );

  const handleArchiveCategory = () => {
    setArchiveErr(null);
    updateCatMut.mutate(
      { id: data.category.id, body: { archived: true, version: data.category.version ?? 1 } },
      {
        onSuccess: () => {
          setArchiveOpen(false);
          showToast('Category archived.', 'success');
          navigate(`/projects/${encodeURIComponent(projectCode)}`);
        },
        onError: (err) => setArchiveErr(err instanceof ApiError ? err.message : 'Could not archive category.'),
      }
    );
  };

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectCode}
      activeNav="category"
      activeCategoryId={data.category.code ?? data.category.id}
      breadcrumbs={[
        { label: data.project.name, to: `/projects/${encodeURIComponent(projectCode)}` },
        { label: data.category.name },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{data.category.name}</h1>
            <p className="font-ui-16 text-secondary tabular-nums">
              {pluralize(data.moduleCount, 'module')} · {formatPct(data.progress)} overall ·{' '}
              {blockedModules.length} blocked · {delayedModules.length} delayed
            </p>
          </div>
          {canEdit && (
            <div className="flex flex-wrap items-center gap-[var(--space-8)]">
              <Button variant="secondary" onClick={() => setRenameOpen(true)}>
                Rename
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setArchiveErr(null);
                  setArchiveOpen(true);
                }}
              >
                Archive
              </Button>
              <Button
                variant="primary"
                leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setAddModuleOpen(true)}
              >
                Add module
              </Button>
            </div>
          )}
        </div>

        <SurfaceCard title="Modules" padding="md">
          <TableShell caption={`${data.category.name} modules`}>
            <thead>
              <TableHeadRow>
                <TableHeaderCell>Module</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Progress</TableHeaderCell>
                <TableHeaderCell>Phases</TableHeaderCell>
                <TableHeaderCell>Owner</TableHeaderCell>
                <TableHeaderCell>Next deadline</TableHeaderCell>
                {!isClientView && <TableHeaderCell>Alerts</TableHeaderCell>}
              </TableHeadRow>
            </thead>
            <tbody>
              {data.modules.map((mod) => {
                const modParam = encodeURIComponent(mod.code ?? mod.id);
                const nextPhase = mod.phases.find((p) => p.status !== 'completed' && p.plannedEnd);
                const nextDue = nextPhase?.plannedEnd ?? null;
                const overdue = isOverdue(nextDue, demoDate);

                return (
                  <TableBodyRow key={mod.id}>
                    <TableCell>
                      <Link
                        to={`/projects/${encodeURIComponent(projectCode)}/modules/${modParam}`}
                        className="font-medium text-ink hover:underline"
                      >
                        {mod.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={mod.delayed && !mod.blocked ? 'delayed' : mod.statusRollup} />
                    </TableCell>
                    <TableCell className="min-w-[160px]">
                      <ProgressBar value={mod.progress} showLabel label={`${mod.name} progress`} />
                    </TableCell>
                    <TableCell>
                      <MiniPhaseBar phases={mod.phases} />
                    </TableCell>
                    <TableCell>
                      {mod.ownerName ? (
                        <div className="flex items-center gap-[var(--space-8)] whitespace-nowrap">
                          <UserAvatar name={mod.ownerName} size={24} />
                          <span>{mod.ownerName}</span>
                        </div>
                      ) : (
                        <span className="text-secondary">Unassigned</span>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap tabular-nums">
                      {nextDue ? (
                        <span className={`inline-flex items-center gap-[4px] ${overdue ? 'text-danger-text' : 'text-ink'}`}>
                          {overdue && <Clock size={14} strokeWidth={1.5} aria-hidden="true" />}
                          <span>
                            {formatShortDate(nextDue)}
                            {overdue ? ' · Overdue' : ''}
                          </span>
                        </span>
                      ) : (
                        <span className="text-secondary">–</span>
                      )}
                    </TableCell>
                    {!isClientView && (
                      <TableCell>
                        {mod.openAlertCount > 0 ? (
                          <CountBadge count={mod.openAlertCount} />
                        ) : (
                          <span className="text-secondary">–</span>
                        )}
                      </TableCell>
                    )}
                  </TableBodyRow>
                );
              })}
            </tbody>
          </TableShell>
          {canEdit && (
            <div className="pt-[var(--space-8)]">
              <AddTile
                label="Add a module"
                subtitle={`Create a module inside ${data.category.name}.`}
                onClick={() => setAddModuleOpen(true)}
              />
            </div>
          )}
        </SurfaceCard>

        <div className="grid grid-cols-1 gap-[var(--space-24)] lg:grid-cols-2">
          <SurfaceCard title="Blocked and delayed" padding="md">
            {attentionModules.length === 0 ? (
              <p className="font-ui-14 text-secondary">No modules in this category are blocked or delayed.</p>
            ) : (
              <div className="flex flex-col divide-y divide-border">
                {attentionModules.map((mod) => (
                  <Link
                    key={mod.id}
                    to={`/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(mod.code ?? mod.id)}`}
                    className="flex items-center justify-between gap-[var(--space-16)] py-[12px] hover:bg-hover -mx-[var(--space-8)] px-[var(--space-8)] rounded-control"
                  >
                    <div className="flex flex-col">
                      <span className="font-ui-14 font-medium text-ink">{mod.name}</span>
                      <span className="font-ui-12 text-secondary">
                        {mod.blocked ? 'Blocked phase requires resolution.' : 'Behind planned end date.'}
                      </span>
                    </div>
                    <StatusChip status={mod.blocked ? 'blocked' : 'delayed'} />
                  </Link>
                ))}
              </div>
            )}
          </SurfaceCard>

          <SurfaceCard title="Upcoming deadlines" padding="md">
            {categoryDeadlines.length === 0 ? (
              <p className="font-ui-14 text-secondary">No upcoming deadlines for this category.</p>
            ) : (
              <div className="flex flex-col gap-[var(--space-8)]">
                {categoryDeadlines.map((d) => (
                  <DeadlineRow
                    key={d.id}
                    dueDate={d.dueDate}
                    title={d.title}
                    moduleName={d.moduleName}
                    demoDate={demoDate}
                  />
                ))}
              </div>
            )}
          </SurfaceCard>
        </div>
      </div>

      {canEdit && (
        <>
          <ModuleDialog
            open={addModuleOpen}
            onOpenChange={setAddModuleOpen}
            projectId={projectCode}
            defaultCategoryId={data.category.id}
            onSaved={(code) => navigate(`/projects/${encodeURIComponent(projectCode)}/modules/${encodeURIComponent(code)}`)}
          />
          <CategoryDialog
            open={renameOpen}
            onOpenChange={setRenameOpen}
            projectId={projectCode}
            target={{
              id: data.category.id,
              name: data.category.name,
              description: data.category.description,
              version: data.category.version ?? 1,
            }}
          />
          <ArchiveConfirmDialog
            open={archiveOpen}
            onOpenChange={(open) => {
              setArchiveOpen(open);
              if (!open) setArchiveErr(null);
            }}
            title={`Archive "${data.category.name}"?`}
            description="Only empty categories (with no active modules) can be archived."
            pending={updateCatMut.isPending}
            error={archiveErr}
            onConfirm={handleArchiveCategory}
          />
        </>
      )}
    </WorkspaceLayout>
  );
}

