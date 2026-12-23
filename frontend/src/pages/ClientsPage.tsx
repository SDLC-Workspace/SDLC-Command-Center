import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useClientsQuery, useUpdateClientMutation } from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  ArchiveConfirmDialog,
  ClientDialog,
  ProjectDialog,
  type ClientDialogTarget,
} from '../components/structure/StructureDialogs';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  Skeleton,
  SkeletonCard,
  SurfaceCard,
  SwitchField,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  useToast,
} from '../components/ui';
import { ApiError } from '../lib/api';

/**
 * S03 Client list / 1440 (Platform Admin only).
 * Figma node: 155:1045.
 */
export function ClientsPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [showArchived, setShowArchived] = useState(false);
  const query = useClientsQuery(true, showArchived);
  const updateMut = useUpdateClientMutation();

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<ClientDialogTarget | null>(null);
  const [addProjectClientId, setAddProjectClientId] = useState<string | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<{ id: string; name: string; version: number } | null>(null);
  const [archiveError, setArchiveError] = useState<string | null>(null);

  const handleArchive = () => {
    if (!archiveTarget) return;
    setArchiveError(null);
    updateMut.mutate(
      { id: archiveTarget.id, body: { archived: true, version: archiveTarget.version } },
      {
        onSuccess: () => {
          setArchiveTarget(null);
          showToast('Client archived.', 'success');
        },
        onError: (err) => setArchiveError(err instanceof ApiError ? err.message : 'Could not archive client.'),
      }
    );
  };

  const handleRestore = (id: string, version: number) => {
    updateMut.mutate(
      { id, body: { archived: false, version } },
      {
        onSuccess: () => showToast('Client restored.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not restore client.', 'error'),
      }
    );
  };

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="home" activeNav="clients" title="Clients">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[200px]" />
          <SkeletonCard rows={4} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="home" activeNav="clients" title="Clients">
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const items = query.data?.items ?? [];

  return (
    <WorkspaceLayout mode="home" activeNav="clients" title="Clients">
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">Clients</h1>
            <p className="font-ui-16 text-secondary">Every client the platform manages.</p>
          </div>
          <div className="flex flex-wrap items-center gap-[var(--space-16)]">
            <SwitchField
              id="clients-show-archived"
              label="Show archived"
              checked={showArchived}
              onCheckedChange={setShowArchived}
            />
            <Button
              variant="primary"
              leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
              onClick={() => setCreateOpen(true)}
            >
              Add client
            </Button>
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="No clients yet."
            description="Clients added to the platform appear here."
            actionLabel="Add client"
            onAction={() => setCreateOpen(true)}
          />
        ) : (
          <SurfaceCard padding="md">
            <TableShell caption="Clients">
              <thead>
                <TableHeadRow>
                  <TableHeaderCell>Client</TableHeaderCell>
                  <TableHeaderCell>Industry</TableHeaderCell>
                  <TableHeaderCell>Projects</TableHeaderCell>
                  <TableHeaderCell>Owner</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Actions</TableHeaderCell>
                </TableHeadRow>
              </thead>
              <tbody>
                {items.map((c) => {
                  const isArchived = Boolean(c.isArchived || c.status === 'archived');
                  const version = c.version ?? 1;
                  return (
                    <TableBodyRow key={c.id}>
                      <TableCell>
                        <Link
                          to={`/clients/${encodeURIComponent(c.code ?? c.id)}`}
                          className="font-medium text-ink hover:underline"
                        >
                          {c.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-secondary">{c.industry ?? '–'}</TableCell>
                      <TableCell className="tabular-nums">{c.projectCount}</TableCell>
                      <TableCell className="text-secondary">{c.relationshipOwnerName ?? '–'}</TableCell>
                      <TableCell>
                        <NeutralChip label={c.isStub ? `${c.status} · Summary` : c.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-[var(--space-8)] whitespace-nowrap">
                          {isArchived ? (
                            <Button
                              variant="secondary"
                              size="s"
                              disabled={updateMut.isPending}
                              onClick={() => handleRestore(c.id, version)}
                            >
                              Restore
                            </Button>
                          ) : (
                            <>
                              <Button
                                variant="secondary"
                                size="s"
                                onClick={() => setAddProjectClientId(c.id)}
                              >
                                Add project
                              </Button>
                              <Button
                                variant="ghost"
                                size="s"
                                onClick={() =>
                                  setEditTarget({
                                    id: c.id,
                                    name: c.name,
                                    industry: c.industry,
                                    notes: c.notes ?? null,
                                    status: c.status,
                                    version,
                                  })
                                }
                              >
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="s"
                                onClick={() => {
                                  setArchiveError(null);
                                  setArchiveTarget({ id: c.id, name: c.name, version });
                                }}
                              >
                                Archive
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableBodyRow>
                  );
                })}
              </tbody>
            </TableShell>
          </SurfaceCard>
        )}
      </div>

      <ClientDialog open={createOpen} onOpenChange={setCreateOpen} />
      <ClientDialog
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null);
        }}
        target={editTarget}
      />
      <ProjectDialog
        open={Boolean(addProjectClientId)}
        onOpenChange={(open) => {
          if (!open) setAddProjectClientId(null);
        }}
        fixedClientId={addProjectClientId ?? undefined}
        onSaved={(code) => navigate(`/projects/${encodeURIComponent(code)}`)}
      />
      <ArchiveConfirmDialog
        open={Boolean(archiveTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setArchiveTarget(null);
            setArchiveError(null);
          }
        }}
        title={archiveTarget ? `Archive "${archiveTarget.name}"?` : 'Archive client?'}
        description="Archived clients and their projects are hidden from default views until restored."
        pending={updateMut.isPending}
        error={archiveError}
        onConfirm={handleArchive}
      />
    </WorkspaceLayout>
  );
}
