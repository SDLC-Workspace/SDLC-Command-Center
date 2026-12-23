import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  useAddModuleDependencyMutation,
  useAdminPeopleQuery,
  useClientsQuery,
  useCreateCategoryMutation,
  useCreateClientMutation,
  useCreateModuleMutation,
  useCreateProjectMutation,
  useDeleteModuleDependencyMutation,
  useProjectMembersQuery,
  useProjectStructureQuery,
  useStructureTemplatesQuery,
  useUpdateCategoryMutation,
  useUpdateClientMutation,
  useUpdateModuleMutation,
  useUpdateProjectMutation,
} from '../../api/queries';
import { ApiError } from '../../lib/api';
import { Banner } from '../shell/Banner';
import { Button, ModalDialog, SelectField, TextareaField, TextField, useToast } from '../ui';

const NONE_VALUE = '__none__';

export interface ClientDialogTarget {
  id: string;
  name: string;
  industry: string | null;
  notes?: string | null;
  status: 'active' | 'inactive' | 'archived';
  version: number;
}

export function ClientDialog({
  open,
  onOpenChange,
  target,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  target?: ClientDialogTarget | null;
  onSaved?: (idOrCode: string) => void;
}) {
  if (!open) return null;
  return (
    <ClientDialogInner
      key={target ? `${target.id}:${target.version}` : 'create-client'}
      onOpenChange={onOpenChange}
      target={target}
      onSaved={onSaved}
    />
  );
}

function ClientDialogInner({
  onOpenChange,
  target,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  target?: ClientDialogTarget | null;
  onSaved?: (idOrCode: string) => void;
}) {
  const { showToast } = useToast();
  const createMut = useCreateClientMutation();
  const updateMut = useUpdateClientMutation();
  const isEdit = Boolean(target);

  const [name, setName] = useState(target?.name ?? '');
  const [industry, setIndustry] = useState(target?.industry ?? '');
  const [notes, setNotes] = useState(target?.notes ?? '');
  const [status, setStatus] = useState<'active' | 'inactive'>(
    target?.status === 'inactive' ? 'inactive' : 'active'
  );
  const [nameError, setNameError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setNameError(null);
    setFormError(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Client name is required.');
      return;
    }

    if (target) {
      updateMut.mutate(
        {
          id: target.id,
          body: {
            name: trimmed,
            industry: industry.trim() || null,
            notes: notes.trim() || null,
            status,
            version: target.version,
          },
        },
        {
          onSuccess: (res) => {
            showToast('Client updated.', 'success');
            onOpenChange(false);
            onSaved?.(res.code ?? res.id);
          },
          onError: (err) => {
            if (err instanceof ApiError && err.code === 'duplicate_name') {
              setNameError(err.message);
            } else {
              setFormError(err instanceof ApiError ? err.message : 'Could not update client.');
            }
          },
        }
      );
      return;
    }

    createMut.mutate(
      {
        name: trimmed,
        industry: industry.trim() || null,
        notes: notes.trim() || null,
        status,
      },
      {
        onSuccess: (res) => {
          showToast(`Client "${res.name}" created.`, 'success');
          onOpenChange(false);
          onSaved?.(res.code ?? res.id);
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === 'duplicate_name') {
            setNameError(err.message);
          } else {
            setFormError(err instanceof ApiError ? err.message : 'Could not create client.');
          }
        },
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit client' : 'Add client'}
      description={isEdit ? 'Update client details.' : 'Create a new client organisation on the platform.'}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Create client'}
          </Button>
        </>
      }
    >
      {formError && <Banner tone="danger" message={formError} focusOnMount />}
      <TextField
        id="client-name"
        label="Client name"
        required
        placeholder="e.g. Acme Corp"
        value={name}
        error={nameError ?? undefined}
        onChange={(e) => {
          setName(e.target.value);
          if (nameError) setNameError(null);
        }}
      />
      <TextField
        id="client-industry"
        label="Industry (optional)"
        placeholder="e.g. Consumer goods"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
      />
      <SelectField
        label="Status"
        value={status}
        onValueChange={(v) => setStatus(v as 'active' | 'inactive')}
        options={[
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
        ]}
      />
      <TextareaField
        id="client-notes"
        label="Notes (optional)"
        placeholder="Relationship context or account notes."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <p className="font-ui-14 text-secondary">Fields marked * are required.</p>
    </ModalDialog>
  );
}

export interface ProjectDialogTarget {
  id: string;
  name: string;
  description?: string | null;
  startDate?: string | null;
  targetEndDate?: string | null;
  status: 'planning' | 'active' | 'on_hold' | 'delivered' | 'archived';
  pmPersonId?: string | null;
  version: number;
}

export function ProjectDialog({
  open,
  onOpenChange,
  fixedClientId,
  initialStructureTemplateId,
  target,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fixedClientId?: string;
  initialStructureTemplateId?: string | null;
  target?: ProjectDialogTarget | null;
  onSaved?: (projectCode: string) => void;
}) {
  if (!open) return null;
  return (
    <ProjectDialogInner
      key={target ? `${target.id}:${target.version}` : `create-project:${fixedClientId ?? 'pick'}:${initialStructureTemplateId ?? 'none'}`}
      onOpenChange={onOpenChange}
      fixedClientId={fixedClientId}
      initialStructureTemplateId={initialStructureTemplateId}
      target={target}
      onSaved={onSaved}
    />
  );
}

function ProjectDialogInner({
  onOpenChange,
  fixedClientId,
  initialStructureTemplateId,
  target,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  fixedClientId?: string;
  initialStructureTemplateId?: string | null;
  target?: ProjectDialogTarget | null;
  onSaved?: (projectCode: string) => void;
}) {
  const { showToast } = useToast();
  const isEdit = Boolean(target);
  const clientsQuery = useClientsQuery(!isEdit && !fixedClientId, false);
  const peopleQuery = useAdminPeopleQuery(true);
  const templatesQuery = useStructureTemplatesQuery(!isEdit);
  const createMut = useCreateProjectMutation();
  const updateMut = useUpdateProjectMutation();

  const [selectedClientId, setSelectedClientId] = useState(fixedClientId ?? '');
  const [name, setName] = useState(target?.name ?? '');
  const [description, setDescription] = useState(target?.description ?? '');
  const [startDate, setStartDate] = useState(target?.startDate ?? '');
  const [targetEndDate, setTargetEndDate] = useState(target?.targetEndDate ?? '');
  const [status, setStatus] = useState<'planning' | 'active' | 'on_hold' | 'delivered'>(
    target && target.status !== 'archived' ? target.status : 'planning'
  );
  const [pmPersonId, setPmPersonId] = useState(target?.pmPersonId ?? NONE_VALUE);
  const [structureTemplateId, setStructureTemplateId] = useState(initialStructureTemplateId ?? NONE_VALUE);
  const [nameError, setNameError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const effectiveClientId = fixedClientId ?? (selectedClientId || clientsQuery.data?.items[0]?.id || '');
  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setNameError(null);
    setFormError(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Project name is required.');
      return;
    }
    if (!isEdit && !effectiveClientId) {
      setFormError('Select a client for this project.');
      return;
    }
    if (startDate && targetEndDate && targetEndDate < startDate) {
      setFormError('Target end date cannot be before start date.');
      return;
    }

    if (target) {
      updateMut.mutate(
        {
          id: target.id,
          body: {
            name: trimmed,
            description: description.trim() || null,
            startDate: startDate || null,
            targetEndDate: targetEndDate || null,
            status,
            pmPersonId: pmPersonId === NONE_VALUE ? null : pmPersonId,
            version: target.version,
          },
        },
        {
          onSuccess: (res) => {
            showToast('Project updated.', 'success');
            onOpenChange(false);
            onSaved?.(res.code);
          },
          onError: (err) => {
            if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
            else setFormError(err instanceof ApiError ? err.message : 'Could not update project.');
          },
        }
      );
      return;
    }

    createMut.mutate(
      {
        clientId: effectiveClientId,
        body: {
          name: trimmed,
          description: description.trim() || null,
          startDate: startDate || null,
          targetEndDate: targetEndDate || null,
          status,
          pmPersonId: pmPersonId === NONE_VALUE ? null : pmPersonId,
          structureTemplateId: structureTemplateId === NONE_VALUE ? null : structureTemplateId,
        },
      },
      {
        onSuccess: (res) => {
          showToast(`Project "${res.name}" created.`, 'success');
          onOpenChange(false);
          onSaved?.(res.code);
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
          else setFormError(err instanceof ApiError ? err.message : 'Could not create project.');
        },
      }
    );
  };

  const clientOptions = (clientsQuery.data?.items ?? []).map((c) => ({ value: c.id, label: c.name }));
  const pmOptions = [
    { value: NONE_VALUE, label: 'Assign later' },
    ...(peopleQuery.data?.items ?? []).map((p) => ({
      value: p.id,
      label: p.jobTitle ? `${p.name} (${p.jobTitle})` : p.name,
    })),
  ];

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit project' : 'Add project'}
      description={
        isEdit
          ? 'Update project details and manager.'
          : 'Creates a project with its Planning phase and 5 default alert rules.'
      }
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Create project'}
          </Button>
        </>
      }
    >
      {formError && <Banner tone="danger" message={formError} focusOnMount />}

      {!isEdit && !fixedClientId && (
        <SelectField
          label="Client"
          value={effectiveClientId}
          onValueChange={setSelectedClientId}
          options={clientOptions}
          placeholder="Select client..."
        />
      )}

      <TextField
        id="project-name"
        label="Project name"
        required
        placeholder="e.g. Mobile Checkout Redesign"
        value={name}
        error={nameError ?? undefined}
        onChange={(e) => {
          setName(e.target.value);
          if (nameError) setNameError(null);
        }}
      />

      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <SelectField
          label="Project manager"
          value={pmPersonId}
          onValueChange={setPmPersonId}
          options={pmOptions}
        />
        <SelectField
          label="Status"
          value={status}
          onValueChange={(v) => setStatus(v as 'planning' | 'active' | 'on_hold' | 'delivered')}
          options={[
            { value: 'planning', label: 'Planning' },
            { value: 'active', label: 'Active' },
            { value: 'on_hold', label: 'On hold' },
            { value: 'delivered', label: 'Delivered' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <TextField
          id="project-start-date"
          type="date"
          label="Start date (optional)"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <TextField
          id="project-end-date"
          type="date"
          label="Target end date (optional)"
          value={targetEndDate}
          onChange={(e) => setTargetEndDate(e.target.value)}
        />
      </div>

      {!isEdit && (
        <SelectField
          label="Structure template (optional)"
          value={structureTemplateId}
          onValueChange={setStructureTemplateId}
          options={[
            { value: NONE_VALUE, label: 'None (start blank)' },
            ...(templatesQuery.data?.items ?? []).map((t) => ({
              value: t.id,
              label: `${t.name} (${t.categoryCount} categories, ${t.moduleCount} modules)`,
            })),
          ]}
        />
      )}

      <TextareaField
        id="project-description"
        label="Description (optional)"
        placeholder="Short summary of project scope and goals."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <p className="font-ui-14 text-secondary">Fields marked * are required.</p>
    </ModalDialog>
  );
}

export interface CategoryDialogTarget {
  id: string;
  name: string;
  description?: string | null;
  version: number;
}

export function CategoryDialog({
  open,
  onOpenChange,
  projectId,
  target,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  target?: CategoryDialogTarget | null;
  onSaved?: () => void;
}) {
  if (!open) return null;
  return (
    <CategoryDialogInner
      key={target ? `${target.id}:${target.version}` : `create-cat:${projectId}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      target={target}
      onSaved={onSaved}
    />
  );
}

function CategoryDialogInner({
  onOpenChange,
  projectId,
  target,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  target?: CategoryDialogTarget | null;
  onSaved?: () => void;
}) {
  const { showToast } = useToast();
  const createMut = useCreateCategoryMutation();
  const updateMut = useUpdateCategoryMutation();
  const isEdit = Boolean(target);

  const [name, setName] = useState(target?.name ?? '');
  const [description, setDescription] = useState(target?.description ?? '');
  const [nameError, setNameError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setNameError(null);
    setFormError(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Category name is required.');
      return;
    }

    if (target) {
      updateMut.mutate(
        {
          id: target.id,
          body: { name: trimmed, description: description.trim() || null, version: target.version },
        },
        {
          onSuccess: () => {
            showToast('Category updated.', 'success');
            onOpenChange(false);
            onSaved?.();
          },
          onError: (err) => {
            if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
            else setFormError(err instanceof ApiError ? err.message : 'Could not update category.');
          },
        }
      );
      return;
    }

    createMut.mutate(
      { projectId, body: { name: trimmed, description: description.trim() || null } },
      {
        onSuccess: (res) => {
          showToast(`Category "${res.name}" created.`, 'success');
          onOpenChange(false);
          onSaved?.();
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
          else setFormError(err instanceof ApiError ? err.message : 'Could not create category.');
        },
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Rename category' : 'Add category'}
      description={isEdit ? 'Update category name or description.' : 'Group related modules in this project.'}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Create category'}
          </Button>
        </>
      }
    >
      {formError && <Banner tone="danger" message={formError} focusOnMount />}
      <TextField
        id="category-name"
        label="Category name"
        required
        placeholder="e.g. Payments"
        value={name}
        error={nameError ?? undefined}
        onChange={(e) => {
          setName(e.target.value);
          if (nameError) setNameError(null);
        }}
      />
      <TextareaField
        id="category-description"
        label="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <p className="font-ui-14 text-secondary">Fields marked * are required.</p>
    </ModalDialog>
  );
}

export interface ModuleDialogTarget {
  id: string;
  name: string;
  description?: string | null;
  categoryId?: string | null;
  ownerId?: string | null;
  plannedStart?: string | null;
  plannedEnd?: string | null;
  priority?: string | null;
  targetReleaseCode?: string | null;
  version: number;
}

/**
 * Exact Figma Foundation Board "Add module" dialog (11:231) and duplicate-name validation (11:267).
 */
export function ModuleDialog({
  open,
  onOpenChange,
  projectId,
  defaultCategoryId,
  target,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  defaultCategoryId?: string | null;
  target?: ModuleDialogTarget | null;
  onSaved?: (moduleCode: string) => void;
}) {
  if (!open) return null;
  return (
    <ModuleDialogInner
      key={target ? `${target.id}:${target.version}` : `create-mod:${projectId}:${defaultCategoryId ?? 'none'}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      defaultCategoryId={defaultCategoryId}
      target={target}
      onSaved={onSaved}
    />
  );
}

function ModuleDialogInner({
  onOpenChange,
  projectId,
  defaultCategoryId,
  target,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  defaultCategoryId?: string | null;
  target?: ModuleDialogTarget | null;
  onSaved?: (moduleCode: string) => void;
}) {
  const { showToast } = useToast();
  const isEdit = Boolean(target);
  const structQuery = useProjectStructureQuery(projectId, false);
  const membersQuery = useProjectMembersQuery(projectId, true);
  const createMut = useCreateModuleMutation();
  const updateMut = useUpdateModuleMutation();

  const [name, setName] = useState(target?.name ?? '');
  const [categoryId, setCategoryId] = useState<string>(
    target ? target.categoryId ?? NONE_VALUE : defaultCategoryId ?? NONE_VALUE
  );
  const [ownerId, setOwnerId] = useState<string>(target?.ownerId ?? NONE_VALUE);
  const [description, setDescription] = useState(target?.description ?? '');
  const [plannedStart, setPlannedStart] = useState(target?.plannedStart ?? '');
  const [plannedEnd, setPlannedEnd] = useState(target?.plannedEnd ?? '');
  const [priority, setPriority] = useState<string>(target?.priority ?? NONE_VALUE);
  const [targetReleaseCode, setTargetReleaseCode] = useState(target?.targetReleaseCode ?? '');
  const [nameError, setNameError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pending = createMut.isPending || updateMut.isPending;

  const handleSubmit = () => {
    setNameError(null);
    setFormError(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Module name is required.');
      return;
    }
    if (plannedStart && plannedEnd && plannedEnd < plannedStart) {
      setFormError('Planned end date cannot be before planned start date.');
      return;
    }

    const validPriority =
      priority === 'Critical' || priority === 'High' || priority === 'Medium' || priority === 'Low'
        ? priority
        : null;

    if (target) {
      updateMut.mutate(
        {
          id: target.id,
          body: {
            name: trimmed,
            categoryId: categoryId === NONE_VALUE ? null : categoryId,
            ownerId: ownerId === NONE_VALUE ? null : ownerId,
            description: description.trim() || null,
            plannedStart: plannedStart || null,
            plannedEnd: plannedEnd || null,
            priority: validPriority,
            targetReleaseCode: targetReleaseCode.trim() || null,
            version: target.version,
          },
        },
        {
          onSuccess: (res) => {
            showToast('Module updated.', 'success');
            onOpenChange(false);
            onSaved?.(res.code ?? res.id);
          },
          onError: (err) => {
            if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
            else setFormError(err instanceof ApiError ? err.message : 'Could not update module.');
          },
        }
      );
      return;
    }

    createMut.mutate(
      {
        projectId,
        body: {
          name: trimmed,
          categoryId: categoryId === NONE_VALUE ? null : categoryId,
          ownerId: ownerId === NONE_VALUE ? null : ownerId,
          description: description.trim() || null,
          plannedStart: plannedStart || null,
          plannedEnd: plannedEnd || null,
          priority: validPriority,
          targetReleaseCode: targetReleaseCode.trim() || null,
        },
      },
      {
        onSuccess: (res) => {
          showToast(`Module "${res.name}" created with 7 phases.`, 'success');
          onOpenChange(false);
          onSaved?.(res.code ?? res.id);
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === 'duplicate_name') setNameError(err.message);
          else setFormError(err instanceof ApiError ? err.message : 'Could not create module.');
        },
      }
    );
  };

  const categoryOptions = [
    { value: NONE_VALUE, label: 'None (uncategorised)' },
    ...(structQuery.data?.categories ?? [])
      .filter((c) => !c.isArchived)
      .map((c) => ({ value: c.id, label: c.name })),
  ];
  const ownerOptions = [
    { value: NONE_VALUE, label: 'Assign later' },
    ...(membersQuery.data?.items ?? []).map((m) => ({ value: m.personId, label: m.name })),
  ];

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit module' : 'Add module'}
      description={
        isEdit
          ? 'Update module details, category, or owner.'
          : 'Create a new workspace area for phases and deliverables.'
      }
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={pending} onClick={handleSubmit}>
            {pending ? 'Saving...' : isEdit ? 'Save changes' : 'Create module'}
          </Button>
        </>
      }
    >
      {formError && <Banner tone="danger" message={formError} focusOnMount />}

      <TextField
        id="module-name"
        label="Module name"
        required
        placeholder="e.g. Student lookup"
        helper="Use a short, clear name."
        value={name}
        error={nameError ?? undefined}
        onChange={(e) => {
          setName(e.target.value);
          if (nameError) setNameError(null);
        }}
      />

      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <SelectField
          label="Category"
          value={categoryId}
          onValueChange={setCategoryId}
          options={categoryOptions}
        />
        <SelectField
          label="Owner"
          value={ownerId}
          onValueChange={setOwnerId}
          options={ownerOptions}
        />
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <TextField
          id="module-planned-start"
          type="date"
          label="Planned start (optional)"
          value={plannedStart}
          onChange={(e) => setPlannedStart(e.target.value)}
        />
        <TextField
          id="module-planned-end"
          type="date"
          label="Planned end (optional)"
          value={plannedEnd}
          onChange={(e) => setPlannedEnd(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
        <SelectField
          label="Priority"
          value={priority}
          onValueChange={setPriority}
          options={[
            { value: NONE_VALUE, label: 'None' },
            { value: 'Critical', label: 'Critical' },
            { value: 'High', label: 'High' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Low', label: 'Low' },
          ]}
        />
        <TextField
          id="module-target-release"
          label="Target release (optional)"
          placeholder="e.g. REL-R1"
          value={targetReleaseCode}
          onChange={(e) => setTargetReleaseCode(e.target.value)}
        />
      </div>

      <TextareaField
        id="module-description"
        label="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <p className="font-ui-14 text-secondary">Fields marked * are required.</p>
    </ModalDialog>
  );
}

export function MoveModuleDialog({
  open,
  onOpenChange,
  projectId,
  moduleTarget,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  moduleTarget: { id: string; name: string; categoryId: string | null; version: number };
  onSaved?: () => void;
}) {
  if (!open) return null;
  return (
    <MoveModuleDialogInner
      key={`${moduleTarget.id}:${moduleTarget.version}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      moduleTarget={moduleTarget}
      onSaved={onSaved}
    />
  );
}

function MoveModuleDialogInner({
  onOpenChange,
  projectId,
  moduleTarget,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  moduleTarget: { id: string; name: string; categoryId: string | null; version: number };
  onSaved?: () => void;
}) {
  const { showToast } = useToast();
  const structQuery = useProjectStructureQuery(projectId, false);
  const updateMut = useUpdateModuleMutation();
  const [targetCat, setTargetCat] = useState(moduleTarget.categoryId ?? NONE_VALUE);
  const [error, setError] = useState<string | null>(null);

  const options = [
    { value: NONE_VALUE, label: 'Uncategorised' },
    ...(structQuery.data?.categories ?? [])
      .filter((c) => !c.isArchived)
      .map((c) => ({ value: c.id, label: c.name })),
  ];

  const handleMove = () => {
    setError(null);
    updateMut.mutate(
      {
        id: moduleTarget.id,
        body: {
          categoryId: targetCat === NONE_VALUE ? null : targetCat,
          version: moduleTarget.version,
        },
      },
      {
        onSuccess: () => {
          showToast(`Moved "${moduleTarget.name}".`, 'success');
          onOpenChange(false);
          onSaved?.();
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not move module.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Move module"
      description={`Move "${moduleTarget.name}" to another category. No phases, tasks, or documents are deleted.`}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={updateMut.isPending} onClick={handleMove}>
            {updateMut.isPending ? 'Moving...' : 'Move module'}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      <SelectField
        label="Target category"
        value={targetCat}
        onValueChange={setTargetCat}
        options={options}
      />
    </ModalDialog>
  );
}

export function ModuleDependenciesDialog({
  open,
  onOpenChange,
  projectId,
  moduleId,
  moduleName,
  dependencies,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  moduleId: string;
  moduleName: string;
  dependencies: ReadonlyArray<{ id: string; code: string | null; name: string; kind: string }>;
}) {
  if (!open) return null;
  return (
    <ModuleDependenciesDialogInner
      key={`deps:${moduleId}`}
      onOpenChange={onOpenChange}
      projectId={projectId}
      moduleId={moduleId}
      moduleName={moduleName}
      dependencies={dependencies}
    />
  );
}

function ModuleDependenciesDialogInner({
  onOpenChange,
  projectId,
  moduleId,
  moduleName,
  dependencies,
}: {
  onOpenChange: (open: boolean) => void;
  projectId: string;
  moduleId: string;
  moduleName: string;
  dependencies: ReadonlyArray<{ id: string; code: string | null; name: string; kind: string }>;
}) {
  const { showToast } = useToast();
  const structQuery = useProjectStructureQuery(projectId, false);
  const addMut = useAddModuleDependencyMutation();
  const delMut = useDeleteModuleDependencyMutation();

  const [selectedDep, setSelectedDep] = useState('');
  const [error, setError] = useState<string | null>(null);

  const linkedIds = new Set(dependencies.map((d) => d.id));
  const candidateModules = (structQuery.data?.categories ?? [])
    .flatMap((c) => c.modules)
    .concat(structQuery.data?.uncategorizedModules ?? [])
    .filter((m) => !m.isArchived && m.id !== moduleId && !linkedIds.has(m.id));

  const handleAdd = () => {
    if (!selectedDep) {
      setError('Select a module to link.');
      return;
    }
    setError(null);
    addMut.mutate(
      { moduleId, body: { dependsOnModuleId: selectedDep } },
      {
        onSuccess: (res) => {
          showToast(`Added dependency on ${res.toModuleName}.`, 'success');
          setSelectedDep('');
        },
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not add dependency.'),
      }
    );
  };

  const handleRemove = (depId: string, depName: string) => {
    setError(null);
    delMut.mutate(
      { moduleId, dependsOnModuleId: depId },
      {
        onSuccess: () => showToast(`Removed dependency on ${depName}.`, 'success'),
        onError: (err) => setError(err instanceof ApiError ? err.message : 'Could not remove dependency.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Module dependencies"
      description={`Manage which modules "${moduleName}" depends on.`}
      footer={
        <Button variant="primary" onClick={() => onOpenChange(false)}>
          Done
        </Button>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}

      <div className="flex flex-col gap-[var(--space-8)]">
        <span className="font-ui-14 font-medium text-ink">Current dependencies</span>
        {dependencies.length === 0 ? (
          <p className="font-ui-14 text-secondary">No dependencies yet.</p>
        ) : (
          <div className="flex flex-col gap-[var(--space-8)]">
            {dependencies.map((d) => (
              <div
                key={`${d.id}-${d.kind}`}
                className="flex items-center justify-between gap-[var(--space-8)] rounded-control border border-solid border-border bg-section px-[12px] py-[8px]"
              >
                <span className="truncate font-ui-14 text-ink">{d.name}</span>
                <Button
                  variant="ghost"
                  size="s"
                  disabled={delMut.isPending}
                  leadingIcon={<Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />}
                  onClick={() => handleRemove(d.id, d.name)}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
        <SelectField
          label="Add dependency"
          value={selectedDep}
          onValueChange={setSelectedDep}
          placeholder="Select module..."
          options={candidateModules.map((m) => ({ value: m.id, label: m.name }))}
        />
        <div>
          <Button variant="secondary" disabled={addMut.isPending || candidateModules.length === 0} onClick={handleAdd}>
            {addMut.isPending ? 'Adding...' : 'Add dependency'}
          </Button>
        </div>
      </div>
    </ModalDialog>
  );
}

export function ArchiveConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Archive',
  note = 'Archived items leave default views, progress roll-ups, and alert evaluation, and can be restored later.',
  pending,
  error,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  note?: string | null;
  pending: boolean;
  error?: string | null;
  onConfirm: () => void;
}) {
  return (
    <ModalDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="danger" disabled={pending} onClick={onConfirm}>
            {pending ? 'Working...' : confirmLabel}
          </Button>
        </>
      }
    >
      {error && <Banner tone="danger" message={error} focusOnMount />}
      {note && <p className="font-ui-14 text-secondary">{note}</p>}
    </ModalDialog>
  );
}
