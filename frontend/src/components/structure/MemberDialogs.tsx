import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import {
  useReactivateMemberMutation,
  useRemoveMemberMutation,
  useUpdateMemberMutation,
} from '../../api/queries';
import type { MemberItemDto, RemoveMemberResponse } from '../../api/types';
import { ApiError } from '../../lib/api';
import { Banner } from '../shell/Banner';
import { Button, CheckboxField, ModalDialog, SelectField, useToast } from '../ui';

export type ProjectMemberRole = MemberItemDto['role'];

export const MEMBER_ROLE_OPTIONS: Array<{ value: ProjectMemberRole; label: string }> = [
  { value: 'project_manager', label: 'Project Manager' },
  { value: 'developer', label: 'Developer' },
  { value: 'tester', label: 'Tester/QA' },
  { value: 'designer', label: 'Designer' },
  { value: 'client_approver', label: 'Client Approver' },
  { value: 'client_viewer', label: 'Client Viewer' },
];

export function ChangeMemberRoleDialog({
  open,
  onOpenChange,
  projectId,
  member,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto | null;
}) {
  if (!open || !member) return null;
  return (
    <ChangeMemberRoleDialogInner
      key={`role:${member.id}:${member.version}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      member={member}
    />
  );
}

function ChangeMemberRoleDialogInner({
  onOpenChange,
  projectId,
  member,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto;
}) {
  const { showToast } = useToast();
  const updateMut = useUpdateMemberMutation(projectId);
  const [role, setRole] = useState<ProjectMemberRole>(member.role);
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    setError(null);
    updateMut.mutate(
      { memberId: member.id, body: { role, version: member.version } },
      {
        onSuccess: () => {
          showToast(`Updated role for ${member.name}.`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not update role.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={`Change role — ${member.name}`}
      description="Changes apply immediately. Phase-specific rights remain unchanged."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={updateMut.isPending} onClick={handleSave}>
            {updateMut.isPending ? 'Saving...' : 'Save role'}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      <SelectField
        label="Project role"
        ariaLabel="Project role"
        value={role}
        onValueChange={(v) => setRole(v as ProjectMemberRole)}
        options={MEMBER_ROLE_OPTIONS}
      />
    </ModalDialog>
  );
}

export function RestrictModulesDialog({
  open,
  onOpenChange,
  projectId,
  member,
  modules,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto | null;
  modules: Array<{ id: string; name: string; categoryName: string }>;
}) {
  if (!open || !member) return null;
  return (
    <RestrictModulesDialogInner
      key={`mods:${member.id}:${member.version}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      member={member}
      modules={modules}
    />
  );
}

function RestrictModulesDialogInner({
  onOpenChange,
  projectId,
  member,
  modules,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto;
  modules: Array<{ id: string; name: string; categoryName: string }>;
}) {
  const { showToast } = useToast();
  const updateMut = useUpdateMemberMutation(projectId);
  const [mode, setMode] = useState<'all' | 'some'>(member.moduleRestricted ? 'some' : 'all');
  const [selectedIds, setSelectedIds] = useState<string[]>(member.allowedModuleIds ?? []);
  const [error, setError] = useState<string | null>(null);

  const toggleMod = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  };

  const handleSave = () => {
    setError(null);
    if (mode === 'some' && selectedIds.length === 0) {
      setError('Select at least one module, or choose "All modules".');
      return;
    }
    updateMut.mutate(
      {
        memberId: member.id,
        body: {
          moduleRestricted: mode === 'some',
          moduleIds: mode === 'some' ? selectedIds : [],
          version: member.version,
        },
      },
      {
        onSuccess: () => {
          showToast(`Updated module access for ${member.name}.`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not update module access.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={`Module access — ${member.name}`}
      description="Control which modules this member can view and receive Realtime updates for."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={updateMut.isPending} onClick={handleSave}>
            {updateMut.isPending ? 'Saving...' : 'Save access'}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      <fieldset className="flex flex-col gap-[12px]">
        <legend className="font-ui text-[16px] font-medium leading-[24px] text-ink">Access scope</legend>
        <label className="flex cursor-pointer items-center gap-[var(--space-8)] font-ui-14 text-ink">
          <input
            type="radio"
            name="member-module-access"
            value="all"
            checked={mode === 'all'}
            onChange={() => setMode('all')}
            className="size-[16px] accent-ink"
          />
          All modules
        </label>
        <label className="flex cursor-pointer items-center gap-[var(--space-8)] font-ui-14 text-ink">
          <input
            type="radio"
            name="member-module-access"
            value="some"
            checked={mode === 'some'}
            onChange={() => setMode('some')}
            className="size-[16px] accent-ink"
          />
          Only some modules
        </label>

        {mode === 'some' && (
          <div className="flex max-h-[220px] flex-col gap-[var(--space-8)] overflow-y-auto rounded-card border border-solid border-border bg-section p-[12px]">
            {modules.map((mod) => (
              <CheckboxField
                key={mod.id}
                id={`edit-mod-${mod.id}`}
                label={`${mod.name} (${mod.categoryName})`}
                checked={selectedIds.includes(mod.id)}
                onCheckedChange={(checked) => toggleMod(mod.id, Boolean(checked))}
              />
            ))}
          </div>
        )}
      </fieldset>
    </ModalDialog>
  );
}

export function RemoveMemberDialog({
  open,
  onOpenChange,
  projectId,
  member,
  onRemovedWithEffects,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto | null;
  onRemovedWithEffects: (result: RemoveMemberResponse) => void;
}) {
  if (!open || !member) return null;
  return (
    <RemoveMemberDialogInner
      key={`remove:${member.id}:${member.version}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      member={member}
      onRemovedWithEffects={onRemovedWithEffects}
    />
  );
}

function RemoveMemberDialogInner({
  onOpenChange,
  projectId,
  member,
  onRemovedWithEffects,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto;
  onRemovedWithEffects: (result: RemoveMemberResponse) => void;
}) {
  const { showToast } = useToast();
  const removeMut = useRemoveMemberMutation(projectId);
  const [error, setError] = useState<string | null>(null);

  const handleRemove = () => {
    setError(null);
    removeMut.mutate(
      { memberId: member.id, version: member.version },
      {
        onSuccess: (res) => {
          showToast(`${member.name} removed from project.`, 'success');
          onOpenChange(false);
          if (res.openTasks.length > 0 || res.pendingApprovals.length > 0) {
            onRemovedWithEffects(res);
          }
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not remove member.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={`Remove ${member.name}?`}
      description="Removes access to this project and stops Realtime updates immediately. Their account stays allow-listed, and past history remains labelled Former member."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="danger" disabled={removeMut.isPending} onClick={handleRemove}>
            {removeMut.isPending ? 'Removing...' : 'Remove member'}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      <p className="font-ui-14 text-secondary">
        Open tasks and pending approvals assigned to this person are not silently changed; you will be shown any items needing reassignment.
      </p>
    </ModalDialog>
  );
}

export function RemovalEffectsDialog({
  result,
  projectId,
  onClose,
}: {
  result: RemoveMemberResponse | null;
  projectId: string;
  onClose: () => void;
}) {
  if (!result) return null;
  return (
    <ModalDialog
      open
      width="lg"
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title="Follow-up items to reassign"
      description={`${result.member.name} was removed. Review these items — nothing was modified automatically.`}
      footer={
        <Button variant="primary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="flex items-start gap-[12px] rounded-card border border-solid border-warning bg-warning-tint p-[12px] text-warning-text">
        <TriangleAlert size={18} strokeWidth={1.5} className="mt-[2px] shrink-0" aria-hidden="true" />
        <p className="font-ui-14">
          {result.openTasks.length} open task(s) and {result.pendingApprovals.length} pending approval(s) still reference {result.member.name}.
        </p>
      </div>

      {result.openTasks.length > 0 && (
        <div className="flex flex-col gap-[var(--space-8)]">
          <h3 className="font-ui-14 font-medium text-ink">Open tasks to reassign</h3>
          <ul className="max-h-[180px] divide-y divide-border overflow-y-auto rounded-card border border-solid border-border bg-page">
            {result.openTasks.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-[12px] px-[12px] py-[8px]">
                <span className="truncate font-ui-14 text-ink">
                  {t.code ? `${t.code} · ` : ''}{t.title}
                </span>
                {t.moduleCode && t.phase ? (
                  <Link
                    to={`/projects/${encodeURIComponent(projectId)}/modules/${encodeURIComponent(t.moduleCode)}/phases/${encodeURIComponent(t.phase)}?tab=tasks`}
                    className="shrink-0 font-ui-12 text-success-text hover:underline"
                    onClick={onClose}
                  >
                    Open tasks
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.pendingApprovals.length > 0 && (
        <div className="flex flex-col gap-[var(--space-8)]">
          <h3 className="font-ui-14 font-medium text-ink">Pending approvals needing attention</h3>
          <ul className="max-h-[160px] divide-y divide-border overflow-y-auto rounded-card border border-solid border-border bg-page">
            {result.pendingApprovals.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-[12px] px-[12px] py-[8px]">
                <span className="truncate font-ui-14 text-ink">
                  {a.code ? `${a.code} · ` : ''}{a.approvalTypeLabel ?? 'Pending approval'} ({a.phaseCode ?? 'Phase'})
                </span>
                <span className="shrink-0 font-ui-12 text-warning-text">Needs replacement approver</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ModalDialog>
  );
}

export function ReactivateMemberDialog({
  open,
  onOpenChange,
  projectId,
  member,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto | null;
}) {
  if (!open || !member) return null;
  return (
    <ReactivateMemberDialogInner
      key={`reactivate:${member.id}:${member.version}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      member={member}
    />
  );
}

function ReactivateMemberDialogInner({
  onOpenChange,
  projectId,
  member,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  member: MemberItemDto;
}) {
  const { showToast } = useToast();
  const reactivateMut = useReactivateMemberMutation(projectId);
  const [role, setRole] = useState<ProjectMemberRole>(member.role);
  const [error, setError] = useState<string | null>(null);

  const handleReactivate = () => {
    setError(null);
    reactivateMut.mutate(
      { memberId: member.id, body: { role, version: member.version } },
      {
        onSuccess: () => {
          showToast(`Reactivated ${member.name}.`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not reactivate member.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={`Reactivate ${member.name}?`}
      description="Restores project access immediately with the selected role."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={reactivateMut.isPending} onClick={handleReactivate}>
            {reactivateMut.isPending ? 'Reactivating...' : 'Reactivate'}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      <SelectField
        label="Project role"
        ariaLabel="Reactivation role"
        value={role}
        onValueChange={(v) => setRole(v as ProjectMemberRole)}
        options={MEMBER_ROLE_OPTIONS}
      />
    </ModalDialog>
  );
}
