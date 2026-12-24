import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Check, CircleCheck, Clock, Copy, MoreHorizontal, OctagonAlert, Plus, TriangleAlert } from 'lucide-react';
import {
  useCreateInvitationMutation,
  useProjectInvitationsQuery,
  useProjectMembersQuery,
  useProjectStructureQuery,
  useResendInvitationMutation,
  useRevokeInvitationMutation,
} from '../api/queries';
import type { InvitationItemDto, MemberItemDto, RemoveMemberResponse } from '../api/types';
import { useAuth } from '../auth/AuthProvider';
import { Banner } from '../components/shell/Banner';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  ChangeMemberRoleDialog,
  ReactivateMemberDialog,
  RemovalEffectsDialog,
  RemoveMemberDialog,
  RestrictModulesDialog,
} from '../components/structure/MemberDialogs';
import {
  Button,
  CheckboxField,
  EmptyState,
  ErrorState,
  ModalDialog,
  NeutralChip,
  PermissionDeniedState,
  RoleChip,
  SelectField,
  Skeleton,
  SkeletonCard,
  SurfaceCard,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  TextField,
  UnderlineTabs,
  UserAvatar,
  useToast,
} from '../components/ui';
import { ApiError } from '../lib/api';
import { formatShortDate, pluralize } from '../lib/format';

type InviteRole =
  | 'project_manager'
  | 'developer'
  | 'tester'
  | 'designer'
  | 'client_approver'
  | 'client_viewer';

const ROLE_OPTIONS: Array<{ value: InviteRole; label: string }> = [
  { value: 'project_manager', label: 'Project Manager' },
  { value: 'developer', label: 'Developer' },
  { value: 'tester', label: 'Tester/QA' },
  { value: 'designer', label: 'Designer' },
  { value: 'client_approver', label: 'Client Approver' },
  { value: 'client_viewer', label: 'Client Viewer' },
];

function InvitationStatusChip({ status }: { status: InvitationItemDto['status'] }) {
  switch (status) {
    case 'pending':
      return (
        <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip bg-warning-tint px-[var(--space-8)] font-ui-12 text-warning-text">
          <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
          Pending
        </span>
      );
    case 'accepted':
      return (
        <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip bg-success-tint px-[var(--space-8)] font-ui-12 text-success-text">
          <CircleCheck size={14} strokeWidth={1.5} aria-hidden="true" />
          Accepted
        </span>
      );
    case 'expired':
      return (
        <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip bg-neutral-tint px-[var(--space-8)] font-ui-12 text-secondary">
          <TriangleAlert size={14} strokeWidth={1.5} aria-hidden="true" />
          Expired
        </span>
      );
    case 'revoked':
      return (
        <span className="inline-flex h-[24px] shrink-0 items-center gap-[var(--space-4)] whitespace-nowrap rounded-chip bg-danger-tint px-[var(--space-8)] font-ui-12 text-danger-text">
          <OctagonAlert size={14} strokeWidth={1.5} aria-hidden="true" />
          Revoked
        </span>
      );
  }
}

/**
 * S25 Members / 1440 (+ S25 Invitations tab & S25 Invite member dialog).
 * Per Step 6C user decision: client roles receive HTTP 403 -> PermissionDeniedState.
 * Only Platform Admin (no persona) or Project Manager of this project can manage invitations.
 * Figma nodes: 167:2343, 167:2505, 167:3037.
 */
export function MembersPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState('members');

  const canManageInvites =
    Boolean(projectId) &&
    ((me?.isPlatformAdmin && !me.actingAs) ||
      Boolean(me?.memberships.some((m) => m.projectCode === projectId && m.role === 'project_manager')));

  const structQuery = useProjectStructureQuery(projectId);
  const query = useProjectMembersQuery(projectId, true, canManageInvites);
  const invitationsQuery = useProjectInvitationsQuery(projectId, canManageInvites);
  const createInviteMut = useCreateInvitationMutation(projectId);
  const resendInviteMut = useResendInvitationMutation();
  const revokeInviteMut = useRevokeInvitationMutation();

  // Member filter & row action state (Step 9F)
  const [memberFilter, setMemberFilter] = useState<'active' | 'former'>('active');
  const [openRowMenuId, setOpenRowMenuId] = useState<string | null>(null);
  const [roleTarget, setRoleTarget] = useState<MemberItemDto | null>(null);
  const [modsTarget, setModsTarget] = useState<MemberItemDto | null>(null);
  const [removeTarget, setRemoveTarget] = useState<MemberItemDto | null>(null);
  const [reactivateTarget, setReactivateTarget] = useState<MemberItemDto | null>(null);
  const [removalEffects, setRemovalEffects] = useState<RemoveMemberResponse | null>(null);

  // Invite dialog state (S25 Invite member, 167:3037)
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteeName, setInviteeName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<InviteRole>('client_viewer');
  const [accessMode, setAccessMode] = useState<'all' | 'some'>('all');
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([]);
  const [inviteError, setInviteError] = useState<string | null>(null);

  // One-time copyable link modal state (shown once after create or resend)
  const [oneTimeLink, setOneTimeLink] = useState<{ url: string; email: string; heading: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Revoke confirmation modal state
  const [revokeTarget, setRevokeTarget] = useState<InvitationItemDto | null>(null);

  const projectModules = (structQuery.data?.categories ?? []).flatMap((cat) =>
    cat.modules.map((m) => ({ id: m.id, name: m.name, categoryName: cat.name }))
  );

  const resetInviteForm = () => {
    setInviteeName('');
    setInviteEmail('');
    setInviteRole('client_viewer');
    setAccessMode('all');
    setSelectedModuleIds([]);
    setInviteError(null);
  };

  const openInviteDialog = () => {
    resetInviteForm();
    setInviteOpen(true);
  };

  const toggleModule = (moduleId: string, checked: boolean) => {
    setSelectedModuleIds((prev) =>
      checked ? (prev.includes(moduleId) ? prev : [...prev, moduleId]) : prev.filter((id) => id !== moduleId)
    );
  };

  const handleCreateInvite = () => {
    setInviteError(null);
    const trimmedEmail = inviteEmail.trim();
    const trimmedName = inviteeName.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setInviteError('Enter a valid email address.');
      return;
    }
    if (accessMode === 'some' && selectedModuleIds.length === 0) {
      setInviteError('Select at least one module, or choose "All modules".');
      return;
    }

    createInviteMut.mutate(
      {
        email: trimmedEmail,
        ...(trimmedName ? { inviteeName: trimmedName } : {}),
        role: inviteRole,
        moduleIds: accessMode === 'some' ? selectedModuleIds : [],
      },
      {
        onSuccess: (res) => {
          setInviteOpen(false);
          resetInviteForm();
          setCopied(false);
          setOneTimeLink({
            url: res.inviteUrl,
            email: res.invitation.email,
            heading: 'Invitation created',
          });
          setTab('invitations');
          showToast('Invitation created. Copy the link before closing.', 'success');
        },
        onError: (err) => {
          setInviteError(err instanceof ApiError ? err.message : 'Could not create invitation.');
        },
      }
    );
  };

  const handleResend = (inv: InvitationItemDto) => {
    resendInviteMut.mutate(
      { invitationId: inv.id },
      {
        onSuccess: (res) => {
          setCopied(false);
          setOneTimeLink({
            url: res.inviteUrl,
            email: res.invitation.email,
            heading: 'New invitation link generated',
          });
          showToast('New link created. Copy it before closing.', 'success');
        },
        onError: (err) => {
          showToast(err instanceof ApiError ? err.message : 'Could not resend invitation.', 'error');
        },
      }
    );
  };

  const handleConfirmRevoke = () => {
    if (!revokeTarget) return;
    revokeInviteMut.mutate(
      { invitationId: revokeTarget.id },
      {
        onSuccess: () => {
          setRevokeTarget(null);
          showToast('Invitation revoked.', 'success');
        },
        onError: (err) => {
          showToast(err instanceof ApiError ? err.message : 'Could not revoke invitation.', 'error');
        },
      }
    );
  };

  const handleCopyLink = async () => {
    if (!oneTimeLink) return;
    try {
      await navigator.clipboard.writeText(oneTimeLink.url);
      setCopied(true);
      showToast('Invitation link copied.', 'success');
    } catch {
      showToast('Select the link and press Ctrl+C to copy.', 'info');
    }
  };

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="members">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[240px]" />
          <SkeletonCard rows={6} />
        </div>
        <ChangeMemberRoleDialog
        open={Boolean(roleTarget)}
        onOpenChange={(open) => {
          if (!open) setRoleTarget(null);
        }}
        projectId={projectId ?? ''}
        member={roleTarget}
      />

      <RestrictModulesDialog
        open={Boolean(modsTarget)}
        onOpenChange={(open) => {
          if (!open) setModsTarget(null);
        }}
        projectId={projectId ?? ''}
        member={modsTarget}
        modules={projectModules}
      />

      <RemoveMemberDialog
        open={Boolean(removeTarget)}
        onOpenChange={(open) => {
          if (!open) setRemoveTarget(null);
        }}
        projectId={projectId ?? ''}
        member={removeTarget}
        onRemovedWithEffects={(res) => setRemovalEffects(res)}
      />

      <RemovalEffectsDialog
        result={removalEffects}
        projectId={projectId ?? ''}
        onClose={() => setRemovalEffects(null)}
      />

      <ReactivateMemberDialog
        open={Boolean(reactivateTarget)}
        onOpenChange={(open) => {
          if (!open) setReactivateTarget(null);
        }}
        projectId={projectId ?? ''}
        member={reactivateTarget}
      />
    </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="project" projectId={projectId} activeNav="members">
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate(projectId ? `/projects/${encodeURIComponent(projectId)}` : '/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
        <ChangeMemberRoleDialog
        open={Boolean(roleTarget)}
        onOpenChange={(open) => {
          if (!open) setRoleTarget(null);
        }}
        projectId={projectId ?? ''}
        member={roleTarget}
      />

      <RestrictModulesDialog
        open={Boolean(modsTarget)}
        onOpenChange={(open) => {
          if (!open) setModsTarget(null);
        }}
        projectId={projectId ?? ''}
        member={modsTarget}
        modules={projectModules}
      />

      <RemoveMemberDialog
        open={Boolean(removeTarget)}
        onOpenChange={(open) => {
          if (!open) setRemoveTarget(null);
        }}
        projectId={projectId ?? ''}
        member={removeTarget}
        onRemovedWithEffects={(res) => setRemovalEffects(res)}
      />

      <RemovalEffectsDialog
        result={removalEffects}
        projectId={projectId ?? ''}
        onClose={() => setRemovalEffects(null)}
      />

      <ReactivateMemberDialog
        open={Boolean(reactivateTarget)}
        onOpenChange={(open) => {
          if (!open) setReactivateTarget(null);
        }}
        projectId={projectId ?? ''}
        member={reactivateTarget}
      />
    </WorkspaceLayout>
    );
  }

  const allMembers = query.data?.items ?? [];
  const activeMembers = allMembers.filter((m) => m.status !== 'removed');
  const formerMembers = allMembers.filter((m) => m.status === 'removed');
  const visibleMembers = memberFilter === 'former' ? formerMembers : activeMembers;
  const invitations = invitationsQuery.data?.items ?? [];
  const pendingCount = invitations.filter((i) => i.status === 'pending').length;

  const isSelfMember = (m: MemberItemDto) =>
    Boolean(me?.persona?.code && m.personCode && me.persona.code === m.personCode) ||
    Boolean(me?.user.email && m.email.toLowerCase() === me.user.email.toLowerCase());

  const tabs = [
    {
      value: 'members',
      label: 'Members',
      count: activeMembers.length,
      content: (
        <div className="flex flex-col gap-[var(--space-16)]">
          {canManageInvites && (
            <div className="flex items-center gap-[var(--space-8)]" role="group" aria-label="Member status filter">
              <Button
                variant={memberFilter === 'active' ? 'primary' : 'secondary'}
                size="s"
                onClick={() => setMemberFilter('active')}
              >
                Active ({activeMembers.length})
              </Button>
              <Button
                variant={memberFilter === 'former' ? 'primary' : 'secondary'}
                size="s"
                onClick={() => setMemberFilter('former')}
              >
                Former members ({formerMembers.length})
              </Button>
            </div>
          )}

          {visibleMembers.length === 0 ? (
            <EmptyState
              title={memberFilter === 'former' ? 'No former members.' : 'No active members.'}
              description={
                memberFilter === 'former'
                  ? 'Removed members keep their history here and can be reactivated anytime.'
                  : 'Invite a teammate or client to give them project access.'
              }
            />
          ) : (
            <SurfaceCard padding="md">
              <TableShell caption={memberFilter === 'former' ? 'Former project members' : 'Project members'}>
                <thead>
                  <TableHeadRow>
                    <TableHeaderCell>Name</TableHeaderCell>
                    <TableHeaderCell>Email</TableHeaderCell>
                    <TableHeaderCell>Role</TableHeaderCell>
                    <TableHeaderCell>Module access</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    {canManageInvites && <TableHeaderCell>Actions</TableHeaderCell>}
                  </TableHeadRow>
                </thead>
                <tbody>
                  {visibleMembers.map((m) => {
                    const isSelf = isSelfMember(m);
                    return (
                      <TableBodyRow key={m.id}>
                        <TableCell>
                          <div className="flex items-center gap-[var(--space-8)] whitespace-nowrap">
                            <UserAvatar name={m.name} size={32} />
                            <span className="font-medium text-ink">{m.name}</span>
                            {isSelf && <NeutralChip label="You" />}
                          </div>
                        </TableCell>
                        <TableCell className="text-secondary">{m.email}</TableCell>
                        <TableCell>
                          <RoleChip role={m.role} />
                        </TableCell>
                        <TableCell className="text-secondary">
                          {m.moduleRestricted
                            ? `Restricted (${m.allowedModuleIds.length || 0})`
                            : 'All modules'}
                        </TableCell>
                        <TableCell>
                          <NeutralChip label={m.status === 'removed' ? 'Former member' : 'Active'} />
                        </TableCell>
                        {canManageInvites && (
                          <TableCell>
                            {isSelf ? (
                              <span className="font-ui-12 text-secondary">—</span>
                            ) : (
                              <PopoverPrimitive.Root
                                open={openRowMenuId === m.id}
                                onOpenChange={(open) => setOpenRowMenuId(open ? m.id : null)}
                              >
                                <PopoverPrimitive.Trigger asChild>
                                  <button
                                    type="button"
                                    aria-label={`Actions for ${m.name}`}
                                    className="flex size-[32px] items-center justify-center rounded-control text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                                  >
                                    <MoreHorizontal size={16} strokeWidth={1.5} aria-hidden="true" />
                                  </button>
                                </PopoverPrimitive.Trigger>
                                <PopoverPrimitive.Portal>
                                  <PopoverPrimitive.Content
                                    align="end"
                                    sideOffset={4}
                                    className="z-50 flex w-[184px] flex-col gap-[2px] rounded-card border border-solid border-border bg-page p-[var(--space-4)]"
                                  >
                                    {m.status === 'removed' ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenRowMenuId(null);
                                          setReactivateTarget(m);
                                        }}
                                        className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover"
                                      >
                                        Reactivate
                                      </button>
                                    ) : (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenRowMenuId(null);
                                            setRoleTarget(m);
                                          }}
                                          className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover"
                                        >
                                          Change role
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenRowMenuId(null);
                                            setModsTarget(m);
                                          }}
                                          className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover"
                                        >
                                          Restrict to modules
                                        </button>
                                        <div className="my-[2px] h-px w-full bg-border" />
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenRowMenuId(null);
                                            setRemoveTarget(m);
                                          }}
                                          className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-danger-text hover:bg-danger-tint"
                                        >
                                          Remove
                                        </button>
                                      </>
                                    )}
                                  </PopoverPrimitive.Content>
                                </PopoverPrimitive.Portal>
                              </PopoverPrimitive.Root>
                            )}
                          </TableCell>
                        )}
                      </TableBodyRow>
                    );
                  })}
                </tbody>
              </TableShell>
            </SurfaceCard>
          )}
        </div>
      ),
    },
    ...(canManageInvites
      ? [
          {
            value: 'invitations',
            label: 'Invitations',
            count: pendingCount,
            content: invitationsQuery.isLoading && !invitationsQuery.data ? (
              <SkeletonCard rows={3} />
            ) : invitationsQuery.isError ? (
              <ErrorState
                requestId={invitationsQuery.error.requestId}
                onRetry={() => void invitationsQuery.refetch()}
              />
            ) : invitations.length === 0 ? (
              <EmptyState
                title="No invitations sent yet."
                description="Create a one-time invitation link to give a teammate or client access."
                actionLabel="Invite member"
                onAction={openInviteDialog}
              />
            ) : (
              <SurfaceCard padding="md">
                <TableShell caption="Project invitations">
                  <thead>
                    <TableHeadRow>
                      <TableHeaderCell>Invitee</TableHeaderCell>
                      <TableHeaderCell>Role</TableHeaderCell>
                      <TableHeaderCell>Module access</TableHeaderCell>
                      <TableHeaderCell>Invited by</TableHeaderCell>
                      <TableHeaderCell>Expires</TableHeaderCell>
                      <TableHeaderCell>Status</TableHeaderCell>
                      <TableHeaderCell>Actions</TableHeaderCell>
                    </TableHeadRow>
                  </thead>
                  <tbody>
                    {invitations.map((inv) => {
                      const canAct = inv.status === 'pending' || inv.status === 'expired';
                      return (
                        <TableBodyRow key={inv.id}>
                          <TableCell>
                            <div className="flex flex-col gap-[2px]">
                              <span className="font-medium text-ink">
                                {inv.inviteeName || inv.email}
                              </span>
                              {inv.inviteeName && (
                                <span className="font-ui-12 text-secondary">{inv.email}</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <RoleChip role={inv.role} />
                          </TableCell>
                          <TableCell className="text-secondary">
                            {inv.restricted
                              ? `Restricted: ${pluralize(inv.moduleIds.length, 'module')}`
                              : 'All modules'}
                          </TableCell>
                          <TableCell className="text-secondary">{inv.invitedByName ?? 'Platform Admin'}</TableCell>
                          <TableCell className="whitespace-nowrap text-secondary">
                            {formatShortDate(inv.expiresAt)}
                          </TableCell>
                          <TableCell>
                            <InvitationStatusChip status={inv.status} />
                          </TableCell>
                          <TableCell>
                            {canAct ? (
                              <div className="flex items-center gap-[var(--space-8)] whitespace-nowrap">
                                <Button
                                  variant="secondary"
                                  size="s"
                                  disabled={resendInviteMut.isPending}
                                  onClick={() => handleResend(inv)}
                                >
                                  Resend
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="s"
                                  disabled={revokeInviteMut.isPending}
                                  onClick={() => setRevokeTarget(inv)}
                                >
                                  Revoke
                                </Button>
                              </div>
                            ) : (
                              <span className="font-ui-12 text-secondary">—</span>
                            )}
                          </TableCell>
                        </TableBodyRow>
                      );
                    })}
                  </tbody>
                </TableShell>
              </SurfaceCard>
            ),
          },
        ]
      : []),
  ];

  return (
    <WorkspaceLayout
      mode="project"
      projectId={projectId}
      activeNav="members"
      breadcrumbs={[
        ...(structQuery.data
          ? [{ label: structQuery.data.project.name, to: `/projects/${encodeURIComponent(structQuery.data.project.code)}` }]
          : []),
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
          {canManageInvites && (
            <Button
              variant="primary"
              leadingIcon={<Plus size={16} strokeWidth={1.5} aria-hidden="true" />}
              onClick={openInviteDialog}
            >
              Invite member
            </Button>
          )}
        </div>

        <UnderlineTabs ariaLabel="Members sections" value={tab} onValueChange={setTab} tabs={tabs} />
      </div>

      {/* S25 Invite member dialog (Figma node 167:3037) */}
      <ModalDialog
        open={inviteOpen}
        onOpenChange={(open) => {
          setInviteOpen(open);
          if (!open) setInviteError(null);
        }}
        title="Invite member"
        description="Create a one-time invitation link for a teammate or client."
        footer={
          <>
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={createInviteMut.isPending} onClick={handleCreateInvite}>
              {createInviteMut.isPending ? 'Creating...' : 'Create invitation'}
            </Button>
          </>
        }
      >
        {inviteError && <Banner tone="danger" message={inviteError} focusOnMount />}

        <TextField
          id="invite-name"
          label="Full name"
          placeholder="e.g. Priya Sharma"
          helper="Optional. Defaults from the email address if left blank."
          value={inviteeName}
          onChange={(e) => setInviteeName(e.target.value)}
        />

        <TextField
          id="invite-email"
          type="email"
          label="Email"
          required
          placeholder="name@company.com"
          value={inviteEmail}
          onChange={(e) => setInviteEmail(e.target.value)}
        />

        <SelectField
          label="Role"
          ariaLabel="Invitation role"
          value={inviteRole}
          onValueChange={(v) => setInviteRole(v as InviteRole)}
          options={ROLE_OPTIONS}
        />

        <fieldset className="flex flex-col gap-[12px]">
          <legend className="font-ui text-[16px] font-medium leading-[24px] text-ink">Module access</legend>
          <label className="flex cursor-pointer items-center gap-[var(--space-8)] font-ui-14 text-ink">
            <input
              type="radio"
              name="invite-module-access"
              value="all"
              checked={accessMode === 'all'}
              onChange={() => setAccessMode('all')}
              className="size-[16px] accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
            All modules
          </label>
          <label className="flex cursor-pointer items-center gap-[var(--space-8)] font-ui-14 text-ink">
            <input
              type="radio"
              name="invite-module-access"
              value="some"
              checked={accessMode === 'some'}
              onChange={() => setAccessMode('some')}
              className="size-[16px] accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
            Only some modules
          </label>

          {accessMode === 'some' && (
            <div className="flex max-h-[200px] flex-col gap-[var(--space-8)] overflow-y-auto rounded-card border border-solid border-border bg-section p-[12px]">
              {projectModules.length === 0 ? (
                <p className="font-ui-12 text-secondary">No modules found for this project.</p>
              ) : (
                projectModules.map((mod) => (
                  <CheckboxField
                    key={mod.id}
                    id={`invite-mod-${mod.id}`}
                    label={`${mod.name} (${mod.categoryName})`}
                    checked={selectedModuleIds.includes(mod.id)}
                    onCheckedChange={(checked) => toggleModule(mod.id, checked)}
                  />
                ))
              )}
            </div>
          )}
        </fieldset>

        <p className="font-ui-14 text-secondary">The invitation expires in 7 days.</p>
      </ModalDialog>

      {/* One-time copyable invitation link dialog */}
      <ModalDialog
        open={Boolean(oneTimeLink)}
        onOpenChange={(open) => {
          if (!open) {
            setOneTimeLink(null);
            setCopied(false);
          }
        }}
        title={oneTimeLink?.heading ?? 'Invitation link'}
        description={oneTimeLink ? `Link generated for ${oneTimeLink.email}.` : undefined}
        footer={
          <Button
            variant="primary"
            onClick={() => {
              setOneTimeLink(null);
              setCopied(false);
            }}
          >
            Done
          </Button>
        }
      >
        <div
          role="alert"
          className="flex w-full items-start gap-[12px] rounded-card border border-solid border-border bg-warning-tint p-[var(--space-16)] text-warning-text"
        >
          <TriangleAlert size={18} strokeWidth={1.5} aria-hidden="true" className="mt-[2px] shrink-0" />
          <p className="font-ui-14 font-medium">Shown once. Send it to the invitee yourself.</p>
        </div>

        <div className="flex w-full flex-col gap-[var(--space-8)] sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <TextField
              id="one-time-invite-url"
              label="Invitation link"
              readOnly
              value={oneTimeLink?.url ?? ''}
              onFocus={(e) => e.currentTarget.select()}
              className="font-mono text-[13px]"
            />
          </div>
          <Button
            variant="secondary"
            leadingIcon={
              copied ? (
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
              )
            }
            onClick={() => void handleCopyLink()}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </ModalDialog>

      {/* Revoke confirmation dialog */}
      <ModalDialog
        open={Boolean(revokeTarget)}
        onOpenChange={(open) => {
          if (!open) setRevokeTarget(null);
        }}
        title="Revoke invitation?"
        description={
          revokeTarget
            ? `This invalidates the link sent to ${revokeTarget.email}. Any matching non-admin access will be disabled.`
            : undefined
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setRevokeTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" disabled={revokeInviteMut.isPending} onClick={handleConfirmRevoke}>
              {revokeInviteMut.isPending ? 'Revoking...' : 'Revoke invitation'}
            </Button>
          </>
        }
      >
        <p className="font-ui-14 text-secondary">
          You can send a new invitation later if you want to grant access again.
        </p>
      </ModalDialog>
      <ChangeMemberRoleDialog
        open={Boolean(roleTarget)}
        onOpenChange={(open) => {
          if (!open) setRoleTarget(null);
        }}
        projectId={projectId ?? ''}
        member={roleTarget}
      />

      <RestrictModulesDialog
        open={Boolean(modsTarget)}
        onOpenChange={(open) => {
          if (!open) setModsTarget(null);
        }}
        projectId={projectId ?? ''}
        member={modsTarget}
        modules={projectModules}
      />

      <RemoveMemberDialog
        open={Boolean(removeTarget)}
        onOpenChange={(open) => {
          if (!open) setRemoveTarget(null);
        }}
        projectId={projectId ?? ''}
        member={removeTarget}
        onRemovedWithEffects={(res) => setRemovalEffects(res)}
      />

      <RemovalEffectsDialog
        result={removalEffects}
        projectId={projectId ?? ''}
        onClose={() => setRemovalEffects(null)}
      />

      <ReactivateMemberDialog
        open={Boolean(reactivateTarget)}
        onOpenChange={(open) => {
          if (!open) setReactivateTarget(null);
        }}
        projectId={projectId ?? ''}
        member={reactivateTarget}
      />
    </WorkspaceLayout>
  );
}
