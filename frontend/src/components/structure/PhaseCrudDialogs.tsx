import { useState } from 'react';
import {
  useArtifactOptionsQuery,
  useCreateCriterionMutation,
  useCreateMilestoneMutation,
  useCreateRequirementMutation,
  useCreateTaskMutation,
  useProjectMembersQuery,
  useUpdateCriterionMutation,
  useUpdateMilestoneMutation,
  useUpdateRequirementMutation,
  useUpdateTaskMutation,
} from '../../api/queries';
import type { ArtifactDetailResponse, CriterionItem, MilestoneItem, TaskItem } from '../../api/types';
import { ApiError } from '../../lib/api';
import { Banner } from '../shell/Banner';
import {
  Button,
  CheckboxField,
  ModalDialog,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
  useToast,
} from '../ui';

const NONE_VALUE = '__none__';

// ============================================================
// Task Dialog (Create / Edit)
// ============================================================
export function TaskDialog({
  open,
  onOpenChange,
  projectId,
  phaseId,
  canShare,
  target,
  onConflict,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  phaseId: string;
  canShare: boolean;
  target?: TaskItem | null;
  onConflict?: () => void;
}) {
  if (!open) return null;
  return (
    <TaskDialogInner
      key={target ? `${target.id}:${target.version}` : `create-task:${phaseId}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      phaseId={phaseId}
      canShare={canShare}
      target={target}
      onConflict={onConflict}
    />
  );
}

function TaskDialogInner({
  onOpenChange,
  projectId,
  phaseId,
  canShare,
  target,
  onConflict,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  phaseId: string;
  canShare: boolean;
  target?: TaskItem | null;
  onConflict?: () => void;
}) {
  const { showToast } = useToast();
  const membersQuery = useProjectMembersQuery(projectId, true);
  const createMut = useCreateTaskMutation();
  const updateMut = useUpdateTaskMutation();
  const isEdit = Boolean(target);

  const [title, setTitle] = useState(target?.title ?? '');
  const [description, setDescription] = useState(target?.description ?? '');
  const [assigneeId, setAssigneeId] = useState(target?.assigneeId ?? NONE_VALUE);
  const [reviewerId, setReviewerId] = useState(target?.reviewerId ?? NONE_VALUE);
  const [priority, setPriority] = useState<string>(target?.priority ?? 'Medium');
  const [startDate, setStartDate] = useState(target?.startDate ?? '');
  const [dueDate, setDueDate] = useState(target?.dueDate ?? '');
  const [estHours, setEstHours] = useState(target?.estHours !== null && target?.estHours !== undefined ? String(target.estHours) : '');
  const [sharedWithClient, setSharedWithClient] = useState(target?.visibility === 'shared');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;
  const memberOptions = [
    { value: NONE_VALUE, label: 'Unassigned' },
    ...(membersQuery.data?.items ?? []).map((m) => ({
      value: m.personId,
      label: `${m.name} (${m.role.replace(/_/g, ' ')})`,
    })),
  ];

  const handleSubmit = () => {
    setTitleError(null);
    setFormError(null);
    const trimmed = title.trim();
    if (!trimmed) {
      setTitleError('Task title is required.');
      return;
    }
    if (startDate && dueDate && dueDate < startDate) {
      setFormError('Due date cannot be before start date.');
      return;
    }
    let parsedHours: number | null = null;
    if (estHours.trim()) {
      const n = Number(estHours.trim());
      if (!Number.isFinite(n) || n < 0 || n > 10000) {
        setFormError('Estimated hours must be a number between 0 and 10,000.');
        return;
      }
      parsedHours = n;
    }

    const common = {
      title: trimmed,
      description: description.trim() || null,
      assigneeId: assigneeId === NONE_VALUE ? null : assigneeId,
      reviewerId: reviewerId === NONE_VALUE ? null : reviewerId,
      priority: priority as 'Critical' | 'High' | 'Medium' | 'Low',
      startDate: startDate || null,
      dueDate: dueDate || null,
      estHours: parsedHours,
      ...(canShare ? { visibility: (sharedWithClient ? 'shared' : 'internal') as 'shared' | 'internal' } : {}),
    };

    const onError = (err: ApiError) => {
      if (err.status === 409) {
        onOpenChange(false);
        onConflict?.();
        return;
      }
      setFormError(err.message);
    };

    if (target) {
      updateMut.mutate(
        { taskId: target.id, body: { ...common, version: target.version } },
        {
          onSuccess: () => {
            showToast(`Updated "${trimmed}".`, 'success');
            onOpenChange(false);
          },
          onError,
        }
      );
      return;
    }

    createMut.mutate(
      { phaseId, body: common },
      {
        onSuccess: (res) => {
          showToast(`Added ${res.code ?? 'task'}: "${res.title}".`, 'success');
          onOpenChange(false);
        },
        onError,
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? `Edit ${target?.code ?? 'task'}` : 'Add task'}
      description="Tasks start as To Do. Status transitions stay in the task status menu."
      width="lg"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Create task'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {formError && <Banner tone="danger" message={formError} focusOnMount />}
        <TextField
          id="task-title"
          label="Title"
          required
          placeholder="e.g. Finalize search API pagination"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={titleError ?? undefined}
        />
        <TextareaField
          id="task-description"
          label="Description"
          placeholder="Optional context or acceptance notes..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
          <SelectField
            label="Assignee"
            value={assigneeId}
            onValueChange={setAssigneeId}
            options={memberOptions}
          />
          <SelectField
            label="Reviewer"
            value={reviewerId}
            onValueChange={setReviewerId}
            options={memberOptions}
          />
        </div>
        <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-3">
          <SelectField
            label="Priority"
            value={priority}
            onValueChange={setPriority}
            options={[
              { value: 'Critical', label: 'Critical' },
              { value: 'High', label: 'High' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Low', label: 'Low' },
            ]}
          />
          <TextField
            id="task-start-date"
            label="Start date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <TextField
            id="task-due-date"
            label="Due date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 items-end gap-[var(--space-16)] sm:grid-cols-2">
          <TextField
            id="task-est-hours"
            label="Estimated hours"
            type="number"
            min="0"
            max="10000"
            step="0.5"
            placeholder="e.g. 6"
            value={estHours}
            onChange={(e) => setEstHours(e.target.value)}
          />
          {canShare && (
            <div className="pb-[8px]">
              <SwitchField
                id="task-share-client"
                label="Share with client"
                checked={sharedWithClient}
                onCheckedChange={setSharedWithClient}
              />
            </div>
          )}
        </div>
      </div>
    </ModalDialog>
  );
}

// ============================================================
// Exit Criterion Dialog (Add / Edit)
// ============================================================
export function CriterionDialog({
  open,
  onOpenChange,
  phaseId,
  target,
  onConflict,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phaseId: string;
  target?: CriterionItem | null;
  onConflict?: () => void;
}) {
  if (!open) return null;
  return (
    <CriterionDialogInner
      key={target ? `${target.id}:${target.version}` : `create-crit:${phaseId}`}
      onOpenChange={onOpenChange}
      phaseId={phaseId}
      target={target}
      onConflict={onConflict}
    />
  );
}

function CriterionDialogInner({
  onOpenChange,
  phaseId,
  target,
  onConflict,
}: {
  onOpenChange: (open: boolean) => void;
  phaseId: string;
  target?: CriterionItem | null;
  onConflict?: () => void;
}) {
  const { showToast } = useToast();
  const createMut = useCreateCriterionMutation();
  const updateMut = useUpdateCriterionMutation();
  const isEdit = Boolean(target);

  const [text, setText] = useState(target?.text ?? '');
  const [required, setRequired] = useState(target?.required ?? true);
  const [textError, setTextError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setTextError(null);
    setFormError(null);
    const trimmed = text.trim();
    if (!trimmed) {
      setTextError('Criterion text is required.');
      return;
    }

    const onError = (err: ApiError) => {
      if (err.status === 409) {
        onOpenChange(false);
        onConflict?.();
        return;
      }
      setFormError(err.message);
    };

    if (target) {
      updateMut.mutate(
        { criterionId: target.id, body: { text: trimmed, required, version: target.version } },
        {
          onSuccess: () => {
            showToast('Exit criterion updated.', 'success');
            onOpenChange(false);
          },
          onError,
        }
      );
      return;
    }

    createMut.mutate(
      { phaseId, body: { text: trimmed, required } },
      {
        onSuccess: () => {
          showToast('Exit criterion added.', 'success');
          onOpenChange(false);
        },
        onError,
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit exit criterion' : 'Add exit criterion'}
      description="Changes apply to this phase only. Project-level default templates remain untouched."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Add criterion'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {formError && <Banner tone="danger" message={formError} focusOnMount />}
        <TextareaField
          id="criterion-text"
          label="Criterion"
          required
          placeholder="e.g. Security checklist signed off by tech lead"
          value={text}
          onChange={(e) => setText(e.target.value)}
          error={textError ?? undefined}
        />
        <CheckboxField
          id="criterion-required"
          label="Required before phase approval"
          checked={required}
          onCheckedChange={setRequired}
        />
      </div>
    </ModalDialog>
  );
}

// ============================================================
// Requirement Form + Create Dialog
// ============================================================
function strField(data: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const v = data[k];
    if (typeof v === 'string') return v;
  }
  return '';
}

function toggleId(list: string[], id: string, checked: boolean): string[] {
  if (checked) return list.includes(id) ? list : [...list, id];
  return list.filter((x) => x !== id);
}

export function RequirementDialog({
  open,
  onOpenChange,
  projectId,
  phaseId,
  canShare,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  phaseId: string;
  canShare: boolean;
}) {
  if (!open) return null;
  return (
    <RequirementDialogInner
      key={`create-req:${phaseId}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      phaseId={phaseId}
      canShare={canShare}
    />
  );
}

function RequirementDialogInner({
  onOpenChange,
  projectId,
  phaseId,
  canShare,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  phaseId: string;
  canShare: boolean;
}) {
  const { showToast } = useToast();
  const optionsQuery = useArtifactOptionsQuery(projectId, 'design_element,test_case', true);
  const createMut = useCreateRequirementMutation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Must' | 'Should' | 'Could' | 'High' | 'Medium' | 'Low'>('Must');
  const [status, setStatus] = useState<'Active' | 'Draft' | 'Proposed' | 'Approved' | 'Deferred' | 'Deprecated'>('Active');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState('');
  const [source, setSource] = useState('');
  const [sharedWithClient, setSharedWithClient] = useState(false);
  const [designElementIds, setDesignElementIds] = useState<string[]>([]);
  const [testCaseIds, setTestCaseIds] = useState<string[]>([]);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const designOptions = (optionsQuery.data?.items ?? []).filter((i) => i.type === 'design_element');
  const testOptions = (optionsQuery.data?.items ?? []).filter((i) => i.type === 'test_case');

  const handleSubmit = () => {
    setTitleError(null);
    setFormError(null);
    const trimmed = title.trim();
    if (!trimmed) {
      setTitleError('Requirement title is required.');
      return;
    }

    createMut.mutate(
      {
        phaseId,
        body: {
          title: trimmed,
          description: description.trim() || null,
          priority,
          status,
          acceptanceCriteria: acceptanceCriteria.trim() || null,
          source: source.trim() || null,
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
          designElementIds,
          testCaseIds,
        },
      },
      {
        onSuccess: (res) => {
          showToast(`Created ${res.key}: "${res.title}".`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setFormError(err.message),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Add requirement"
      description="Key is assigned automatically (REQ-n per project). Defaults to Internal visibility."
      width="lg"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={createMut.isPending} onClick={handleSubmit}>
            {createMut.isPending ? 'Creating...' : 'Create requirement'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {formError && <Banner tone="danger" message={formError} focusOnMount />}
        <TextField
          id="req-title"
          label="Title"
          required
          placeholder="e.g. Support keyboard navigation across search results"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={titleError ?? undefined}
        />
        <TextareaField
          id="req-desc"
          label="Description"
          placeholder="Describe what the system must do..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
          <SelectField
            label="Priority"
            value={priority}
            onValueChange={(v) => setPriority(v as typeof priority)}
            options={[
              { value: 'Must', label: 'Must' },
              { value: 'Should', label: 'Should' },
              { value: 'Could', label: 'Could' },
              { value: 'High', label: 'High' },
              { value: 'Medium', label: 'Medium' },
              { value: 'Low', label: 'Low' },
            ]}
          />
          <SelectField
            label="Status"
            value={status}
            onValueChange={(v) => setStatus(v as typeof status)}
            options={[
              { value: 'Active', label: 'Active' },
              { value: 'Draft', label: 'Draft' },
              { value: 'Proposed', label: 'Proposed' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Deferred', label: 'Deferred' },
              { value: 'Deprecated', label: 'Deprecated' },
            ]}
          />
        </div>
        <TextareaField
          id="req-ac"
          label="Acceptance criteria"
          placeholder="How will this requirement be verified?"
          value={acceptanceCriteria}
          onChange={(e) => setAcceptanceCriteria(e.target.value)}
        />
        <TextField
          id="req-source"
          label="Source"
          placeholder="e.g. Stakeholder workshop Dec 2026"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        {canShare && (
          <SwitchField
            id="req-share-client"
            label="Share with client"
            checked={sharedWithClient}
            onCheckedChange={setSharedWithClient}
          />
        )}
        {designOptions.length > 0 && (
          <div className="flex flex-col gap-[8px]">
            <span className="font-ui-14 font-medium text-ink">Link design elements (optional)</span>
            <div className="flex max-h-[140px] flex-col gap-[6px] overflow-y-auto rounded-control border border-solid border-border bg-section p-[12px]">
              {designOptions.map((item) => (
                <CheckboxField
                  key={item.id}
                  id={`req-de-${item.id}`}
                  label={`${item.key} · ${item.title}`}
                  checked={designElementIds.includes(item.id)}
                  onCheckedChange={(c) => setDesignElementIds((prev) => toggleId(prev, item.id, c))}
                />
              ))}
            </div>
          </div>
        )}
        {testOptions.length > 0 && (
          <div className="flex flex-col gap-[8px]">
            <span className="font-ui-14 font-medium text-ink">Link test cases (optional)</span>
            <div className="flex max-h-[140px] flex-col gap-[6px] overflow-y-auto rounded-control border border-solid border-border bg-section p-[12px]">
              {testOptions.map((item) => (
                <CheckboxField
                  key={item.id}
                  id={`req-tc-${item.id}`}
                  label={`${item.key} · ${item.title}`}
                  checked={testCaseIds.includes(item.id)}
                  onCheckedChange={(c) => setTestCaseIds((prev) => toggleId(prev, item.id, c))}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}

export function RequirementEditForm({
  formId,
  projectId,
  detail,
  canShare,
  onConflict,
  onPendingChange,
}: {
  formId: string;
  projectId: string;
  detail: ArtifactDetailResponse;
  canShare: boolean;
  onConflict?: () => void;
  onPendingChange?: (pending: boolean) => void;
}) {
  const { showToast } = useToast();
  const optionsQuery = useArtifactOptionsQuery(projectId, 'design_element,test_case', true);
  const updateMut = useUpdateRequirementMutation();

  const dataObj = (detail.data ?? {}) as Record<string, unknown>;
  const initialDesignIds = detail.linksIn
    .filter((l) => l.linkType === 'satisfied_by' && l.artifact.type === 'design_element')
    .map((l) => l.artifact.id);
  const initialTestIds = detail.linksIn
    .filter((l) => l.linkType === 'verifies' && l.artifact.type === 'test_case')
    .map((l) => l.artifact.id);

  const [title, setTitle] = useState(detail.title);
  const [description, setDescription] = useState(strField(dataObj, 'description'));
  const [priority, setPriority] = useState(detail.priority ?? 'Must');
  const [status, setStatus] = useState(detail.status ?? 'Active');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState(
    strField(dataObj, 'acceptance_criteria', 'acceptanceCriteria')
  );
  const [source, setSource] = useState(strField(dataObj, 'source'));
  const [sharedWithClient, setSharedWithClient] = useState(detail.visibility === 'shared');
  const [designElementIds, setDesignElementIds] = useState<string[]>(initialDesignIds);
  const [testCaseIds, setTestCaseIds] = useState<string[]>(initialTestIds);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const designOptions = (optionsQuery.data?.items ?? []).filter((i) => i.type === 'design_element');
  const testOptions = (optionsQuery.data?.items ?? []).filter((i) => i.type === 'test_case');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTitleError(null);
    setFormError(null);
    const trimmed = title.trim();
    if (!trimmed) {
      setTitleError('Requirement title is required.');
      return;
    }

    onPendingChange?.(true);
    updateMut.mutate(
      {
        artifactId: detail.id,
        body: {
          title: trimmed,
          description: description.trim() || null,
          priority: priority as 'Must' | 'Should' | 'Could' | 'High' | 'Medium' | 'Low',
          status: status as 'Active' | 'Draft' | 'Proposed' | 'Approved' | 'Deferred' | 'Deprecated',
          acceptanceCriteria: acceptanceCriteria.trim() || null,
          source: source.trim() || null,
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
          designElementIds,
          testCaseIds,
          version: detail.version,
        },
      },
      {
        onSuccess: (res) => {
          onPendingChange?.(false);
          showToast(`Saved ${res.key}.`, 'success');
        },
        onError: (err) => {
          onPendingChange?.(false);
          if (err.status === 409) {
            onConflict?.();
            return;
          }
          setFormError(err.message);
        },
      }
    );
  };

  return (
    <form id={formId} onSubmit={handleSubmit} className="flex flex-col gap-[var(--space-16)]">
      {formError && <Banner tone="danger" message={formError} focusOnMount />}
      <TextField
        id="edit-req-title"
        label="Title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={titleError ?? undefined}
      />
      <TextareaField
        id="edit-req-desc"
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <SelectField
          label="Priority"
          value={priority}
          onValueChange={setPriority}
          options={[
            { value: 'Must', label: 'Must' },
            { value: 'Should', label: 'Should' },
            { value: 'Could', label: 'Could' },
            { value: 'High', label: 'High' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Low', label: 'Low' },
          ]}
        />
        <SelectField
          label="Status"
          value={status}
          onValueChange={setStatus}
          options={[
            { value: 'Active', label: 'Active' },
            { value: 'Draft', label: 'Draft' },
            { value: 'Proposed', label: 'Proposed' },
            { value: 'Approved', label: 'Approved' },
            { value: 'Deferred', label: 'Deferred' },
            { value: 'Deprecated', label: 'Deprecated' },
          ]}
        />
      </div>
      <TextareaField
        id="edit-req-ac"
        label="Acceptance criteria"
        value={acceptanceCriteria}
        onChange={(e) => setAcceptanceCriteria(e.target.value)}
      />
      <TextField
        id="edit-req-source"
        label="Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />
      {canShare && (
        <SwitchField
          id="edit-req-share"
          label="Share with client"
          checked={sharedWithClient}
          onCheckedChange={setSharedWithClient}
        />
      )}
      {designOptions.length > 0 && (
        <div className="flex flex-col gap-[8px]">
          <span className="font-ui-14 font-medium text-ink">Linked design elements</span>
          <div className="flex max-h-[140px] flex-col gap-[6px] overflow-y-auto rounded-control border border-solid border-border bg-section p-[12px]">
            {designOptions.map((item) => (
              <CheckboxField
                key={item.id}
                id={`edit-req-de-${item.id}`}
                label={`${item.key} · ${item.title}`}
                checked={designElementIds.includes(item.id)}
                onCheckedChange={(c) => setDesignElementIds((prev) => toggleId(prev, item.id, c))}
              />
            ))}
          </div>
        </div>
      )}
      {testOptions.length > 0 && (
        <div className="flex flex-col gap-[8px]">
          <span className="font-ui-14 font-medium text-ink">Linked test cases</span>
          <div className="flex max-h-[140px] flex-col gap-[6px] overflow-y-auto rounded-control border border-solid border-border bg-section p-[12px]">
            {testOptions.map((item) => (
              <CheckboxField
                key={item.id}
                id={`edit-req-tc-${item.id}`}
                label={`${item.key} · ${item.title}`}
                checked={testCaseIds.includes(item.id)}
                onCheckedChange={(c) => setTestCaseIds((prev) => toggleId(prev, item.id, c))}
              />
            ))}
          </div>
        </div>
      )}
    </form>
  );
}

// ============================================================
// Milestone Dialog (Add / Edit)
// ============================================================
export function MilestoneDialog({
  open,
  onOpenChange,
  projectId,
  defaultPhaseId,
  canManageProjectScope,
  canShare,
  target,
  onConflict,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  defaultPhaseId?: string | null;
  canManageProjectScope: boolean;
  canShare: boolean;
  target?: MilestoneItem | null;
  onConflict?: () => void;
}) {
  if (!open) return null;
  return (
    <MilestoneDialogInner
      key={target ? `${target.id}:${target.version ?? 1}` : `create-ms:${defaultPhaseId ?? 'project'}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      defaultPhaseId={defaultPhaseId ?? null}
      canManageProjectScope={canManageProjectScope}
      canShare={canShare}
      target={target}
      onConflict={onConflict}
    />
  );
}

function MilestoneDialogInner({
  onOpenChange,
  projectId,
  defaultPhaseId,
  canManageProjectScope,
  canShare,
  target,
  onConflict,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  defaultPhaseId: string | null;
  canManageProjectScope: boolean;
  canShare: boolean;
  target?: MilestoneItem | null;
  onConflict?: () => void;
}) {
  const { showToast } = useToast();
  const createMut = useCreateMilestoneMutation();
  const updateMut = useUpdateMilestoneMutation();
  const isEdit = Boolean(target);

  const [title, setTitle] = useState(target?.title ?? '');
  const [dueDate, setDueDate] = useState(target?.dueDate ?? '');
  const [scopeChoice, setScopeChoice] = useState<'phase' | 'project'>(
    target ? target.scope : defaultPhaseId ? 'phase' : 'project'
  );
  const [status, setStatus] = useState<'open' | 'done' | 'missed'>(target?.status ?? 'open');
  const [sharedWithClient, setSharedWithClient] = useState(target ? target.visibility === 'shared' : canShare);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setTitleError(null);
    setDateError(null);
    setFormError(null);
    const trimmed = title.trim();
    if (!trimmed) {
      setTitleError('Milestone title is required.');
      return;
    }
    if (!dueDate) {
      setDateError('Due date is required.');
      return;
    }

    const phaseInstanceId =
      scopeChoice === 'project'
        ? null
        : target?.phaseInstanceId ?? defaultPhaseId ?? null;

    const onError = (err: ApiError) => {
      if (err.status === 409) {
        onOpenChange(false);
        onConflict?.();
        return;
      }
      setFormError(err.message);
    };

    if (target) {
      updateMut.mutate(
        {
          milestoneId: target.id,
          body: {
            title: trimmed,
            dueDate,
            phaseInstanceId,
            status,
            ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
            version: target.version ?? 1,
          },
        },
        {
          onSuccess: () => {
            showToast('Milestone updated.', 'success');
            onOpenChange(false);
          },
          onError,
        }
      );
      return;
    }

    createMut.mutate(
      {
        projectId,
        body: {
          title: trimmed,
          dueDate,
          phaseInstanceId,
          status,
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
        },
      },
      {
        onSuccess: (res) => {
          showToast(`Added milestone ${res.code ?? ''}: "${res.title}".`, 'success');
          onOpenChange(false);
        },
        onError,
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit milestone' : 'Add milestone'}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Add milestone'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {formError && <Banner tone="danger" message={formError} focusOnMount />}
        <TextField
          id="ms-title"
          label="Title"
          required
          placeholder="e.g. UAT sign-off"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={titleError ?? undefined}
        />
        <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
          <TextField
            id="ms-due-date"
            label="Due date"
            type="date"
            required
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            error={dateError ?? undefined}
          />
          <SelectField
            label="Status"
            value={status}
            onValueChange={(v) => setStatus(v as 'open' | 'done' | 'missed')}
            options={[
              { value: 'open', label: 'Open' },
              { value: 'done', label: 'Done' },
              { value: 'missed', label: 'Missed' },
            ]}
          />
        </div>
        {canManageProjectScope && defaultPhaseId && (
          <SelectField
            label="Scope"
            value={scopeChoice}
            onValueChange={(v) => setScopeChoice(v as 'phase' | 'project')}
            options={[
              { value: 'phase', label: 'Current phase milestone' },
              { value: 'project', label: 'Project-wide milestone' },
            ]}
          />
        )}
        {canShare && (
          <SwitchField
            id="ms-share-client"
            label="Share with client"
            checked={sharedWithClient}
            onCheckedChange={setSharedWithClient}
          />
        )}
      </div>
    </ModalDialog>
  );
}
