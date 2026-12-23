import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useHomeQuery } from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import { ProjectDialog } from '../components/structure/StructureDialogs';
import {
  ActivityRow,
  AddTile,
  AttentionRow,
  Button,
  DeadlineRow,
  EmptyState,
  ErrorState,
  ProjectCard,
  Skeleton,
  SkeletonCard,
  StatCard,
  SurfaceCard,
} from '../components/ui';
import { LABELS } from '../config/labels';
import { pluralize } from '../lib/format';

/**
 * S00 Home dashboard / 1440 (+ empty, loading, client view).
 * Figma nodes: 73:1946, 73:2036, 73:2125, 175:16781.
 */
export function HomePage() {
  const navigate = useNavigate();
  const { me } = useAuth();
  const query = useHomeQuery();
  const isClientView = me?.uiMode === 'client';
  const [addProjectOpen, setAddProjectOpen] = useState(false);

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="home" title={LABELS.homeTitle} activeNav="home">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-[var(--space-8)]">
              <h1 className="font-h1 text-ink">{LABELS.homeTitle}</h1>
              <p className="font-ui-16 text-secondary">Everything that needs attention, across your projects.</p>
            </div>
            <div className="flex flex-col items-end gap-[var(--space-8)]">
              <Skeleton className="h-[40px] w-[160px]" />
              <Skeleton className="h-[16px] w-[120px]" />
            </div>
          </div>
          <div className={`grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-2 ${isClientView ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {Array.from({ length: isClientView ? 3 : 4 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-[12px] rounded-card border border-solid border-border bg-page p-[var(--space-24)]">
                <Skeleton className="h-[16px] w-[60%]" />
                <Skeleton className="h-[28px] w-[30%]" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-[var(--space-24)] min-[1180px]:grid-cols-12">
            <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-8">
              <SkeletonCard rows={5} />
              <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
                <SkeletonCard rows={3} />
                <SkeletonCard rows={3} />
              </div>
            </div>
            <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
              <SkeletonCard rows={4} />
              <SkeletonCard rows={4} />
            </div>
          </div>
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    return (
      <WorkspaceLayout mode="home" title={LABELS.homeTitle} activeNav="home">
        <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
      </WorkspaceLayout>
    );
  }

  const data = query.data;
  if (!data || data.projects.length === 0) {
    return (
      <WorkspaceLayout mode="home" title={LABELS.homeTitle} activeNav="home">
        <div className="flex w-full flex-col gap-[var(--space-32)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{LABELS.homeTitle}</h1>
            <p className="font-ui-16 text-secondary">Everything that needs attention, across your projects.</p>
          </div>
          <div className="mx-auto flex w-full max-w-[520px] pt-[var(--space-32)]">
            <EmptyState
              title="No projects yet."
              description="Ask an administrator to add you to a project."
            />
          </div>
        </div>
      </WorkspaceLayout>
    );
  }

  const totalModules = data.projects.reduce((sum, p) => sum + p.moduleCount, 0);
  const canAddProject = !isClientView && Boolean(me?.isPlatformAdmin && !me.actingAs);
  const primaryProjectName = data.projects.find((p) => !p.isStub)?.name ?? data.projects[0]?.name ?? null;

  return (
    <WorkspaceLayout mode="home" title={LABELS.homeTitle} activeNav="home">
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{LABELS.homeTitle}</h1>
            <p className="font-ui-16 text-secondary">Everything that needs attention, across your projects.</p>
          </div>
          <div className="flex flex-col items-end gap-[var(--space-8)]">
            {canAddProject && (
              <Button
                variant="primary"
                leadingIcon={<Plus size={18} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setAddProjectOpen(true)}
              >
                Add project
              </Button>
            )}
            <span className="font-ui-14 text-secondary tabular-nums">
              {pluralize(data.projects.length, 'project')} · {pluralize(totalModules, 'module')}
            </span>
          </div>
        </div>

        {/* Stat row */}
        <div
          className={`grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-2 ${
            isClientView ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          <StatCard label="Approvals waiting" value={data.stats.approvalsWaiting} />
          {!isClientView && <StatCard label="Open alerts" value={data.stats.openAlerts ?? 0} />}
          <StatCard label="Due in 14 days" value={data.stats.dueIn14Days} />
          <StatCard label="Modules blocked" value={data.stats.modulesBlocked} />
        </div>

        {/* 8 / 4 columns */}
        <div className="grid grid-cols-1 items-start gap-[var(--space-24)] min-[1180px]:grid-cols-12">
          <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-8">
            <SurfaceCard title="Needs attention" padding="md">
              {data.attention.length === 0 ? (
                <p className="font-ui-14 text-secondary">Nothing needs immediate attention.</p>
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {data.attention.slice(0, 6).map((item) => {
                    const projectCode = data.projects.find((p) => !p.isStub)?.code;
                    const dest =
                      item.kind === 'alert' && projectCode
                        ? `/projects/${encodeURIComponent(projectCode)}/alerts`
                        : undefined;
                    return (
                      <AttentionRow
                        key={`${item.kind}-${item.id}`}
                        kind={item.kind}
                        title={item.title}
                        subtitle={
                          item.moduleName && primaryProjectName
                            ? `${primaryProjectName} · ${item.moduleName}`
                            : primaryProjectName ?? item.moduleName
                        }
                        severity={item.severity}
                        to={dest}
                      />
                    );
                  })}
                </div>
              )}
            </SurfaceCard>

            <section className="flex flex-col gap-[var(--space-16)]">
              <h2 className="font-ui-20 text-ink">Your projects</h2>
              <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
                {data.projects.map((p) => (
                  <ProjectCard
                    key={p.id}
                    to={`/projects/${encodeURIComponent(p.code)}`}
                    name={p.name}
                    clientName={p.clientName}
                    progress={p.progress}
                    moduleCount={p.moduleCount}
                    isStub={p.isStub}
                    role={p.myRole ?? (me?.isPlatformAdmin && !me.actingAs ? 'platform_admin' : null)}
                    delayed={p.delayedCount > 0}
                    atRisk={p.atRiskCount > 0}
                    showRole={!isClientView}
                  />
                ))}
                {canAddProject && (
                  <AddTile
                    label="Add a project"
                    subtitle="Create a new project workspace."
                    onClick={() => setAddProjectOpen(true)}
                  />
                )}
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-[var(--space-24)] min-[1180px]:col-span-4">
            <SurfaceCard title="Upcoming deadlines" padding="md">
              {data.upcomingDeadlines.length === 0 ? (
                <p className="font-ui-14 text-secondary">No deadlines due in the next 14 days.</p>
              ) : (
                <div className="flex flex-col gap-[var(--space-8)]">
                  {data.upcomingDeadlines.slice(0, 5).map((d) => (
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
      </div>

      {canAddProject && (
        <ProjectDialog
          open={addProjectOpen}
          onOpenChange={setAddProjectOpen}
          onSaved={(code) => navigate(`/projects/${encodeURIComponent(code)}`)}
        />
      )}
    </WorkspaceLayout>
  );
}
