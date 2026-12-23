import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import {
  useClientDashboardQuery,
  useUpdateClientMutation,
  useUpdateProjectMutation,
} from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  ArchiveConfirmDialog,
  ClientDialog,
  ProjectDialog,
  type ProjectDialogTarget,
} from '../components/structure/StructureDialogs';
import {
  AddTile,
  ArchivedBanner,
  Button,
  ErrorState,
  PermissionDeniedState,
  ProjectCard,
  Skeleton,
  SkeletonCard,
  StatCard,
  SwitchField,
  useToast,
} from '../components/ui';
import { ApiError } from '../lib/api';

/**
 * S04 Client dashboard / 1440 (Platform Admin only).
 * Figma node: 155:1388.
 */
export function ClientDashboardPage() {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [showArchived, setShowArchived] = useState(false);
  const query = useClientDashboardQuery(clientId, true, true);
  const updateClientMut = useUpdateClientMutation();
  const updateProjectMut = useUpdateProjectMutation();

  const [editClientOpen, setEditClientOpen] = useState(false);
  const [archiveClientOpen, setArchiveClientOpen] = useState(false);
  const [archiveClientErr, setArchiveClientErr] = useState<string | null>(null);
  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [editProjectTarget, setEditProjectTarget] = useState<ProjectDialogTarget | null>(null);
  const [archiveProjectTarget, setArchiveProjectTarget] = useState<{ id: string; name: string; version: number } | null>(null);
  const [archiveProjectErr, setArchiveProjectErr] = useState<string | null>(null);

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

  const clientArchived = Boolean(data.client.isArchived || data.client.status === 'archived');
  const visibleProjects = showArchived
    ? data.projects
    : data.projects.filter((p) => !p.isArchived && p.status !== 'archived');
  const totalModules = visibleProjects.reduce((s, p) => s + p.moduleCount, 0);

  const handleRestoreClient = () => {
    updateClientMut.mutate(
      { id: data.client.id, body: { archived: false, version: data.client.version ?? 1 } },
      {
        onSuccess: () => showToast('Client restored.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not restore client.', 'error'),
      }
    );
  };

  const handleArchiveClient = () => {
    setArchiveClientErr(null);
    updateClientMut.mutate(
      { id: data.client.id, body: { archived: true, version: data.client.version ?? 1 } },
      {
        onSuccess: () => {
          setArchiveClientOpen(false);
          showToast('Client archived.', 'success');
        },
        onError: (err) => setArchiveClientErr(err instanceof ApiError ? err.message : 'Could not archive client.'),
      }
    );
  };

  const handleArchiveProject = () => {
    if (!archiveProjectTarget) return;
    setArchiveProjectErr(null);
    updateProjectMut.mutate(
      { id: archiveProjectTarget.id, body: { archived: true, version: archiveProjectTarget.version } },
      {
        onSuccess: () => {
          setArchiveProjectTarget(null);
          showToast('Project archived.', 'success');
        },
        onError: (err) => setArchiveProjectErr(err instanceof ApiError ? err.message : 'Could not archive project.'),
      }
    );
  };

  const handleRestoreProject = (id: string, version: number) => {
    updateProjectMut.mutate(
      { id, body: { archived: false, version } },
      {
        onSuccess: () => showToast('Project restored.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not restore project.', 'error'),
      }
    );
  };

  return (
    <WorkspaceLayout mode="home" activeNav="clients" title={data.client.name}>
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        {clientArchived && (
          <ArchivedBanner
            message="This client is archived and read-only."
            canRestore
            restorePending={updateClientMut.isPending}
            onRestore={handleRestoreClient}
          />
        )}

        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{data.client.name}</h1>
            <p className="font-ui-16 text-secondary">
              {data.client.industry ?? 'Client'} · {data.client.status}
            </p>
          </div>
          {!clientArchived && (
            <div className="flex flex-wrap items-center gap-[var(--space-8)]">
              <Button variant="secondary" onClick={() => setEditClientOpen(true)}>
                Edit client
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setArchiveClientErr(null);
                  setArchiveClientOpen(true);
                }}
              >
                Archive
              </Button>
              <Button
                variant="primary"
                leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => setAddProjectOpen(true)}
              >
                Add project
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-24)] sm:grid-cols-3">
          <StatCard label="Projects" value={visibleProjects.length} />
          <StatCard label="Modules" value={totalModules} />
          <StatCard label="Status" value={clientArchived ? 'Archived' : data.client.isStub ? 'Summary only' : 'Active'} />
        </div>

        <section className="flex flex-col gap-[var(--space-16)]">
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
            <h2 className="font-ui-20 text-ink">Projects</h2>
            <SwitchField
              id="client-show-archived-projects"
              label="Show archived"
              checked={showArchived}
              onCheckedChange={setShowArchived}
            />
          </div>
          <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
            {visibleProjects.map((p) => {
              const pArchived = Boolean(p.isArchived || p.status === 'archived');
              return (
                <div key={p.id} className="flex flex-col gap-[var(--space-8)]">
                  <ProjectCard
                    to={`/projects/${encodeURIComponent(p.code)}`}
                    name={p.name}
                    clientName={pArchived ? `${data.client.name} · Archived` : data.client.name}
                    progress={p.progress}
                    moduleCount={p.moduleCount}
                    isStub={p.isStub}
                    showRole={false}
                  />
                  <div className="flex items-center justify-end gap-[var(--space-8)]">
                    {pArchived ? (
                      <Button
                        variant="secondary"
                        size="s"
                        disabled={updateProjectMut.isPending}
                        onClick={() => handleRestoreProject(p.id, p.version ?? 1)}
                      >
                        Restore
                      </Button>
                    ) : (
                      <>
                        <Button
                          variant="ghost"
                          size="s"
                          onClick={() =>
                            setEditProjectTarget({
                              id: p.id,
                              name: p.name,
                              description: p.description ?? null,
                              startDate: p.startDate ?? null,
                              targetEndDate: p.targetEndDate ?? null,
                              status: p.status,
                              pmPersonId: p.pmPersonId ?? null,
                              version: p.version ?? 1,
                            })
                          }
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="s"
                          onClick={() => {
                            setArchiveProjectErr(null);
                            setArchiveProjectTarget({ id: p.id, name: p.name, version: p.version ?? 1 });
                          }}
                        >
                          Archive
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
            {!clientArchived && (
              <AddTile
                label="Add a project"
                subtitle="Create a new project workspace."
                onClick={() => setAddProjectOpen(true)}
              />
            )}
          </div>
        </section>
      </div>

      <ClientDialog
        open={editClientOpen}
        onOpenChange={setEditClientOpen}
        target={{
          id: data.client.id,
          name: data.client.name,
          industry: data.client.industry,
          notes: data.client.notes ?? null,
          status: data.client.status,
          version: data.client.version ?? 1,
        }}
      />
      <ArchiveConfirmDialog
        open={archiveClientOpen}
        onOpenChange={setArchiveClientOpen}
        title={`Archive "${data.client.name}"?`}
        description="This hides the client and its projects from default views until restored."
        pending={updateClientMut.isPending}
        error={archiveClientErr}
        onConfirm={handleArchiveClient}
      />
      <ProjectDialog
        open={addProjectOpen}
        onOpenChange={setAddProjectOpen}
        fixedClientId={data.client.id}
        onSaved={(code) => navigate(`/projects/${encodeURIComponent(code)}`)}
      />
      <ProjectDialog
        open={Boolean(editProjectTarget)}
        onOpenChange={(open) => {
          if (!open) setEditProjectTarget(null);
        }}
        fixedClientId={data.client.id}
        target={editProjectTarget}
      />
      <ArchiveConfirmDialog
        open={Boolean(archiveProjectTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setArchiveProjectTarget(null);
            setArchiveProjectErr(null);
          }
        }}
        title={archiveProjectTarget ? `Archive "${archiveProjectTarget.name}"?` : 'Archive project?'}
        description="Archived projects leave default dashboards and alert evaluation until restored."
        pending={updateProjectMut.isPending}
        error={archiveProjectErr}
        onConfirm={handleArchiveProject}
      />
    </WorkspaceLayout>
  );
}
