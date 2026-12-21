import { useNavigate, useParams } from 'react-router-dom';
import { useClientDashboardQuery } from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  AddTile,
  ErrorState,
  PermissionDeniedState,
  ProjectCard,
  Skeleton,
  SkeletonCard,
  StatCard,
} from '../components/ui';
import { LABELS } from '../config/labels';

/**
 * S04 Client dashboard / 1440 (Platform Admin only).
 * Figma node: 155:1388.
 */
export function ClientDashboardPage() {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();
  const query = useClientDashboardQuery(clientId, true);

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="home" activeNav="clients" title="Client">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[320px]" />
          <SkeletonCard rows={3} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="home" activeNav="clients" title="Client">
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

  const totalModules = data.projects.reduce((s, p) => s + p.moduleCount, 0);

  return (
    <WorkspaceLayout
      mode="home"
      activeNav="clients"
      title={data.client.name}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-col gap-[var(--space-4)]">
          <h1 className="font-h1 text-ink">{data.client.name}</h1>
          <p className="font-ui-16 text-secondary">
            {data.client.industry ?? 'Client'} · {data.client.status}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-3">
          <StatCard label="Projects" value={data.projects.length} />
          <StatCard label="Modules" value={totalModules} />
          <StatCard label="Status" value={data.client.isStub ? 'Summary only' : 'Active'} />
        </div>

        <section className="flex flex-col gap-[var(--space-16)]">
          <h2 className="font-ui-20 text-ink">Projects</h2>
          <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
            {data.projects.map((p) => (
              <ProjectCard
                key={p.id}
                to={`/projects/${encodeURIComponent(p.code)}`}
                name={p.name}
                clientName={data.client.name}
                progress={p.progress}
                moduleCount={p.moduleCount}
                isStub={p.isStub}
                showRole={false}
              />
            ))}
            <AddTile
              label="Add a project"
              tooltip={LABELS.writeDisabledTooltip}
              disabled
            />
          </div>
        </section>
      </div>
    </WorkspaceLayout>
  );
}
