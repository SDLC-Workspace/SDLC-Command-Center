import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useProjectMembersQuery, useProjectStructureQuery } from '../api/queries';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  RoleChip,
  Skeleton,
  SkeletonCard,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  UnderlineTabs,
  UserAvatar,
} from '../components/ui';
import { LABELS } from '../config/labels';

/**
 * S25 Members / 1440 (read-only list + empty Invitations tab).
 * Per Step 6C user decision: client roles receive HTTP 403 -> PermissionDeniedState.
 * Figma nodes: 167:2343, 167:2505.
 */
export function MembersPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState('members');

  const structQuery = useProjectStructureQuery(projectId);
  const query = useProjectMembersQuery(projectId, true);

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId}>
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[240px]" />
          <SkeletonCard rows={6} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId}>
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate(projectId ? `/projects/${encodeURIComponent(projectId)}` : '/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const items = query.data?.items ?? [];

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectId}
      breadcrumbs={[
        ...(structQuery.data ? [{ label: structQuery.data.project.name, to: `/projects/${encodeURIComponent(structQuery.data.project.code)}` }] : []),
        { label: 'Members' },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">Members</h1>
            <p className="font-ui-16 text-secondary">
              People who can access {structQuery.data?.project.name ?? 'this project'} and its modules.
            </p>
          </div>
          <Button
            variant="primary"
            leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
            tooltip={LABELS.writeDisabledTooltip}
            aria-disabled="true"
          >
            Invite member
          </Button>
        </div>

        <UnderlineTabs
          ariaLabel="Members sections"
          value={tab}
          onValueChange={setTab}
          tabs={[
            {
              value: 'members',
              label: 'Members',
              count: items.length,
              content: (
                <SurfaceCard padding="md">
                  <TableShell caption="Project members">
                    <thead>
                      <TableHeadRow>
                        <TableHeaderCell>Name</TableHeaderCell>
                        <TableHeaderCell>Email</TableHeaderCell>
                        <TableHeaderCell>Role</TableHeaderCell>
                        <TableHeaderCell>Module access</TableHeaderCell>
                        <TableHeaderCell>Status</TableHeaderCell>
                      </TableHeadRow>
                    </thead>
                    <tbody>
                      {items.map((m) => (
                        <TableBodyRow key={m.id}>
                          <TableCell>
                            <div className="flex items-center gap-[var(--space-8)] whitespace-nowrap">
                              <UserAvatar name={m.name} size={32} />
                              <span className="font-medium text-ink">{m.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-secondary">{m.email}</TableCell>
                          <TableCell>
                            <RoleChip role={m.role} />
                          </TableCell>
                          <TableCell className="text-secondary">
                            {m.moduleRestricted ? 'Restricted' : 'All modules'}
                          </TableCell>
                          <TableCell>
                            <NeutralChip label="Active" />
                          </TableCell>
                        </TableBodyRow>
                      ))}
                    </tbody>
                  </TableShell>
                </SurfaceCard>
              ),
            },
            {
              value: 'invitations',
              label: 'Invitations',
              count: 0,
              content: (
                <EmptyState
                  title="No invitations sent yet."
                  description="Invitation creation and management arrive in Step 9A."
                />
              ),
            },
          ]}
        />
      </div>
    </WorkspaceLayout>
  );
}
