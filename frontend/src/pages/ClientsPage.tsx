import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useClientsQuery } from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  Skeleton,
  SkeletonCard,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
} from '../components/ui';
import { LABELS } from '../config/labels';

/**
 * S03 Client list / 1440 (Platform Admin only).
 * Figma node: 155:1045.
 */
export function ClientsPage() {
  const navigate = useNavigate();
  const query = useClientsQuery(true);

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
          <Button
            variant="primary"
            leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
            tooltip={LABELS.writeDisabledTooltip}
            aria-disabled="true"
          >
            Add client
          </Button>
        </div>

        {items.length === 0 ? (
          <EmptyState title="No clients yet." description="Clients added to the platform appear here." />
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
                </TableHeadRow>
              </thead>
              <tbody>
                {items.map((c) => (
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
                  </TableBodyRow>
                ))}
              </tbody>
            </TableShell>
          </SurfaceCard>
        )}
      </div>
    </WorkspaceLayout>
  );
}
