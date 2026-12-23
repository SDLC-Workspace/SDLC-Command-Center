import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import {
  useCloneDocumentTemplateMutation,
  useSaveProjectAsTemplateMutation,
  useUpdateDocumentTemplateMutation,
  useUpsertExitCriteriaDefaultsMutation,
} from '../../api/queries';
import type { DocumentTemplateDto, ExitCriteriaPhaseGroupDto } from '../../api/types';
import { ApiError } from '../../lib/api';
import { Banner } from '../shell/Banner';
import {
  Button,
  CheckboxField,
  MarkdownViewer,
  ModalDialog,
  SelectField,
  TextareaField,
  TextField,
  useToast,
} from '../ui';

export interface ProjectOption {
  id: string;
  code: string;
  name: string;
}

export function SaveStructureTemplateDialog({
  open,
  onOpenChange,
  projects,
  defaultProjectCode,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: ProjectOption[];
  defaultProjectCode?: string;
  onSaved?: () => void;
}) {
  if (!open) return null;
  return (
    <SaveStructureTemplateDialogInner
      key={`save-tpl:${defaultProjectCode ?? 'pick'}`}
      onOpenChange={onOpenChange}
      projects={projects}
      defaultProjectCode={defaultProjectCode}
      onSaved={onSaved}
    />
  );
}

function SaveStructureTemplateDialogInner({
  onOpenChange,
  projects,
  defaultProjectCode,
  onSaved,
}: {
  onOpenChange: (open: boolean) => void;
  projects: ProjectOption[];
  defaultProjectCode?: string;
  onSaved?: () => void;
}) {
  const { showToast } = useToast();
  const saveMut = useSaveProjectAsTemplateMutation();
  const [projectCode, setProjectCode] = useState(defaultProjectCode ?? projects[0]?.code ?? '');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [nameErr, setNameErr] = useState<string | null>(null);
  const [formErr, setFormErr] = useState<string | null>(null);

  const handleSubmit = () => {
    setNameErr(null);
    setFormErr(null);
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setNameErr('Template name must be at least 2 characters.');
      return;
    }
    if (!projectCode) {
      setFormErr('Select a source project.');
      return;
    }
    saveMut.mutate(
      {
        projectId: projectCode,
        body: { name: trimmed, description: description.trim() || null },
      },
      {
        onSuccess: (tpl) => {
          showToast(`Saved template "${tpl.name}" (${tpl.categoryCount} categories, ${tpl.moduleCount} modules).`, 'success');
          onOpenChange(false);
          onSaved?.();
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === 'duplicate_name') setNameErr(err.message);
          else setFormErr(err instanceof ApiError ? err.message : 'Could not save template.');
        },
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Save current structure as template"
      description="Copies categories and modules into a reusable template. Future edits never stay linked."
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={saveMut.isPending} onClick={handleSubmit}>
            {saveMut.isPending ? 'Saving...' : 'Save template'}
          </Button>
        </>
      }
    >
      {formErr && <Banner tone="danger" message={formErr} focusOnMount />}
      {!defaultProjectCode && (
        <SelectField
          label="Source project"
          value={projectCode}
          onValueChange={setProjectCode}
          options={projects.map((p) => ({ value: p.code, label: `${p.name} (${p.code})` }))}
        />
      )}
      <TextField
        id="struct-tpl-name"
        label="Template name"
        required
        placeholder="e.g. Corporate portal starter"
        value={name}
        error={nameErr ?? undefined}
        onChange={(e) => {
          setName(e.target.value);
          if (nameErr) setNameErr(null);
        }}
      />
      <TextareaField
        id="struct-tpl-desc"
        label="Description (optional)"
        placeholder="Short summary of when to use this structure."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
    </ModalDialog>
  );
}

export function CloneDocumentTemplateDialog({
  open,
  onOpenChange,
  template,
  projects,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: DocumentTemplateDto | null;
  projects: ProjectOption[];
}) {
  if (!open || !template) return null;
  return (
    <CloneDocumentTemplateDialogInner
      key={`clone-doc:${template.id}`}
      onOpenChange={onOpenChange}
      template={template}
      projects={projects}
    />
  );
}

function CloneDocumentTemplateDialogInner({
  onOpenChange,
  template,
  projects,
}: {
  onOpenChange: (open: boolean) => void;
  template: DocumentTemplateDto;
  projects: ProjectOption[];
}) {
  const { showToast } = useToast();
  const cloneMut = useCloneDocumentTemplateMutation();
  const [projectCode, setProjectCode] = useState(projects[0]?.code ?? '');
  const [name, setName] = useState(`${template.name} (${projects[0]?.code ?? 'Project'})`);
  const [formErr, setFormErr] = useState<string | null>(null);

  const handleProjectChange = (code: string) => {
    setProjectCode(code);
    setName(`${template.name} (${code})`);
  };

  const handleClone = () => {
    setFormErr(null);
    if (!projectCode) {
      setFormErr('Select a target project.');
      return;
    }
    cloneMut.mutate(
      { templateId: template.id, body: { projectId: projectCode, name: name.trim() || undefined } },
      {
        onSuccess: (created) => {
          showToast(`Cloned "${created.name}".`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setFormErr(err instanceof ApiError ? err.message : 'Could not clone template.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Clone document template"
      description={`Copy "${template.name}" (v${template.templateVersion}.0) into a project so it can be customised without changing the system template.`}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={cloneMut.isPending || projects.length === 0} onClick={handleClone}>
            {cloneMut.isPending ? 'Cloning...' : 'Clone to project'}
          </Button>
        </>
      }
    >
      {formErr && <Banner tone="danger" message={formErr} focusOnMount />}
      <SelectField
        label="Target project"
        value={projectCode}
        onValueChange={handleProjectChange}
        options={projects.map((p) => ({ value: p.code, label: `${p.name} (${p.code})` }))}
      />
      <TextField
        id="clone-doc-name"
        label="Template name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </ModalDialog>
  );
}

export function DocumentTemplateEditorDialog({
  open,
  onOpenChange,
  template,
  readOnly,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: DocumentTemplateDto | null;
  readOnly: boolean;
}) {
  if (!open || !template) return null;
  return (
    <DocumentTemplateEditorDialogInner
      key={`doc-tpl:${template.id}:${template.version}:${readOnly ? 'ro' : 'rw'}`}
      onOpenChange={onOpenChange}
      template={template}
      readOnly={readOnly}
    />
  );
}

function DocumentTemplateEditorDialogInner({
  onOpenChange,
  template,
  readOnly,
}: {
  onOpenChange: (open: boolean) => void;
  template: DocumentTemplateDto;
  readOnly: boolean;
}) {
  const { showToast } = useToast();
  const updateMut = useUpdateDocumentTemplateMutation();
  const [name, setName] = useState(template.name);
  const [usedFor, setUsedFor] = useState(template.usedFor);
  const [markdown, setMarkdown] = useState(template.markdown);
  const [mode, setMode] = useState<'edit' | 'preview'>(readOnly ? 'preview' : 'edit');
  const [formErr, setFormErr] = useState<string | null>(null);

  const handleSave = () => {
    setFormErr(null);
    if (name.trim().length < 2) {
      setFormErr('Template name must be at least 2 characters.');
      return;
    }
    if (!markdown.trim()) {
      setFormErr('Markdown structure cannot be empty.');
      return;
    }
    updateMut.mutate(
      {
        templateId: template.id,
        body: {
          name: name.trim(),
          usedFor: usedFor.trim(),
          markdown,
          version: template.version,
        },
      },
      {
        onSuccess: (updated) => {
          showToast(`Saved "${updated.name}" (v${updated.templateVersion}.0).`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setFormErr(err instanceof ApiError ? err.message : 'Could not save document template.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      width="lg"
      onOpenChange={onOpenChange}
      title={readOnly ? template.name : `Edit ${template.name}`}
      description={`${template.scope === 'system' ? 'System template' : `Project clone · ${template.projectCode ?? ''}`} · v${template.templateVersion}.0`}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {readOnly ? 'Close' : 'Cancel'}
          </Button>
          {!readOnly && (
            <Button variant="primary" disabled={updateMut.isPending} onClick={handleSave}>
              {updateMut.isPending ? 'Saving...' : `Save as v${template.templateVersion + 1}.0`}
            </Button>
          )}
        </>
      }
    >
      {formErr && <Banner tone="danger" message={formErr} focusOnMount />}

      {!readOnly && (
        <div className="grid grid-cols-1 gap-[var(--space-16)] sm:grid-cols-2">
          <TextField
            id="doc-tpl-name"
            label="Template name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            id="doc-tpl-used-for"
            label="Used for"
            value={usedFor}
            onChange={(e) => setUsedFor(e.target.value)}
          />
        </div>
      )}

      {!readOnly && (
        <div className="flex items-center gap-[var(--space-8)]">
          <Button
            variant={mode === 'edit' ? 'primary' : 'secondary'}
            size="s"
            onClick={() => setMode('edit')}
          >
            Markdown
          </Button>
          <Button
            variant={mode === 'preview' ? 'primary' : 'secondary'}
            size="s"
            onClick={() => setMode('preview')}
          >
            Preview
          </Button>
        </div>
      )}

      {mode === 'preview' ? (
        <div className="max-h-[380px] overflow-y-auto rounded-card border border-solid border-border bg-section p-[var(--space-16)]">
          <MarkdownViewer markdown={markdown} />
        </div>
      ) : (
        <TextareaField
          id="doc-tpl-markdown"
          label="Markdown structure"
          helper="Use placeholders such as {{project.name}}, {{requirements_table}}, and {{exit_criteria_table}}. Generation arrives in Step 9D."
          className="min-h-[300px] font-mono text-[13px] leading-[20px]"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
      )}
    </ModalDialog>
  );
}

interface DraftCriterionRow {
  localId: string;
  title: string;
  kind: 'manual' | 'approval' | 'derived';
  required: boolean;
}

export function EditPhaseCriteriaDefaultsDialog({
  open,
  onOpenChange,
  phaseGroup,
  scope,
  projectId,
  projectName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phaseGroup: ExitCriteriaPhaseGroupDto | null;
  scope: 'system' | 'project';
  projectId: string | null;
  projectName: string | null;
}) {
  if (!open || !phaseGroup) return null;
  return (
    <EditPhaseCriteriaDefaultsDialogInner
      key={`crit-def:${scope}:${projectId ?? 'sys'}:${phaseGroup.phase}`}
      onOpenChange={onOpenChange}
      phaseGroup={phaseGroup}
      scope={scope}
      projectId={projectId}
      projectName={projectName}
    />
  );
}

function EditPhaseCriteriaDefaultsDialogInner({
  onOpenChange,
  phaseGroup,
  scope,
  projectId,
  projectName,
}: {
  onOpenChange: (open: boolean) => void;
  phaseGroup: ExitCriteriaPhaseGroupDto;
  scope: 'system' | 'project';
  projectId: string | null;
  projectName: string | null;
}) {
  const { showToast } = useToast();
  const upsertMut = useUpsertExitCriteriaDefaultsMutation();
  const [rows, setRows] = useState<DraftCriterionRow[]>(() =>
    phaseGroup.items.map((it, idx) => ({
      localId: `${it.id}-${idx}`,
      title: it.title,
      kind: it.kind,
      required: it.required,
    }))
  );
  const [formErr, setFormErr] = useState<string | null>(null);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { localId: `new-${Date.now()}-${prev.length}`, title: '', kind: 'manual', required: true },
    ]);
  };

  const moveRow = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= rows.length) return;
    setRows((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const handleSave = () => {
    setFormErr(null);
    const cleaned = rows.map((r) => ({ ...r, title: r.title.trim() }));
    if (cleaned.length === 0) {
      setFormErr('Keep at least one criterion for this phase.');
      return;
    }
    if (cleaned.some((r) => r.title.length < 2)) {
      setFormErr('Each criterion must be at least 2 characters.');
      return;
    }
    upsertMut.mutate(
      {
        scope,
        projectId: scope === 'project' ? projectId : null,
        phase: phaseGroup.phase,
        items: cleaned.map((r) => ({ title: r.title, kind: r.kind, required: r.required })),
      },
      {
        onSuccess: () => {
          showToast(`${phaseGroup.label} defaults saved. Applies only to phases created afterwards.`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setFormErr(err instanceof ApiError ? err.message : 'Could not save criteria defaults.'),
      }
    );
  };

  const handleReset = () => {
    if (scope !== 'project' || !projectId) return;
    setFormErr(null);
    upsertMut.mutate(
      { scope: 'project', projectId, phase: phaseGroup.phase, resetToSystem: true },
      {
        onSuccess: () => {
          showToast(`${phaseGroup.label} reset to system defaults.`, 'success');
          onOpenChange(false);
        },
        onError: (err) => setFormErr(err instanceof ApiError ? err.message : 'Could not reset defaults.'),
      }
    );
  };

  return (
    <ModalDialog
      open
      width="lg"
      onOpenChange={onOpenChange}
      title={`Edit ${phaseGroup.label} exit criteria defaults`}
      description={
        scope === 'system'
          ? 'System defaults. Changes affect only phases created afterwards; existing phase instances are unchanged.'
          : `Project defaults for ${projectName ?? 'this project'}. Changes affect only phases created afterwards.`
      }
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-[var(--space-8)]">
          <div>
            {scope === 'project' && phaseGroup.hasProjectOverride && (
              <Button variant="ghost" disabled={upsertMut.isPending} onClick={handleReset}>
                Reset to system defaults
              </Button>
            )}
          </div>
          <div className="flex items-center gap-[var(--space-8)]">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={upsertMut.isPending} onClick={handleSave}>
              {upsertMut.isPending ? 'Saving...' : 'Save defaults'}
            </Button>
          </div>
        </div>
      }
    >
      {formErr && <Banner tone="danger" message={formErr} focusOnMount />}

      <div className="flex max-h-[420px] flex-col gap-[12px] overflow-y-auto pr-[4px]">
        {rows.map((row, idx) => (
          <div
            key={row.localId}
            className="flex flex-col gap-[var(--space-8)] rounded-card border border-solid border-border bg-section p-[12px]"
          >
            <div className="flex items-center gap-[var(--space-8)]">
              <div className="min-w-0 flex-1">
                <TextField
                  id={`crit-title-${row.localId}`}
                  aria-label={`Criterion ${idx + 1} text`}
                  placeholder="Describe the exit criterion..."
                  value={row.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRows((prev) => prev.map((r) => (r.localId === row.localId ? { ...r, title: val } : r)));
                  }}
                />
              </div>
              <button
                type="button"
                aria-label={`Move criterion ${idx + 1} up`}
                disabled={idx === 0}
                onClick={() => moveRow(idx, -1)}
                className="flex size-[36px] shrink-0 items-center justify-center rounded-control border border-solid border-border bg-page text-ink hover:bg-hover disabled:text-disabled"
              >
                <ArrowUp size={14} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label={`Move criterion ${idx + 1} down`}
                disabled={idx === rows.length - 1}
                onClick={() => moveRow(idx, 1)}
                className="flex size-[36px] shrink-0 items-center justify-center rounded-control border border-solid border-border bg-page text-ink hover:bg-hover disabled:text-disabled"
              >
                <ArrowDown size={14} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label={`Remove criterion ${idx + 1}`}
                disabled={rows.length <= 1}
                onClick={() => setRows((prev) => prev.filter((r) => r.localId !== row.localId))}
                className="flex size-[36px] shrink-0 items-center justify-center rounded-control border border-solid border-border bg-page text-danger-text hover:bg-danger-tint disabled:text-disabled"
              >
                <Trash2 size={14} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-[12px]">
              <div className="w-[160px]">
                <SelectField
                  ariaLabel={`Criterion ${idx + 1} kind`}
                  value={row.kind}
                  onValueChange={(v) =>
                    setRows((prev) =>
                      prev.map((r) =>
                        r.localId === row.localId ? { ...r, kind: v as 'manual' | 'approval' | 'derived' } : r
                      )
                    )
                  }
                  options={[
                    { value: 'manual', label: 'Manual' },
                    { value: 'approval', label: 'Approval' },
                    { value: 'derived', label: 'Derived' },
                  ]}
                />
              </div>
              <CheckboxField
                id={`crit-req-${row.localId}`}
                label="Required to complete phase"
                checked={row.required}
                onCheckedChange={(checked) =>
                  setRows((prev) =>
                    prev.map((r) => (r.localId === row.localId ? { ...r, required: Boolean(checked) } : r))
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>

      <div>
        <Button
          variant="secondary"
          size="s"
          leadingIcon={<Plus size={14} strokeWidth={1.5} aria-hidden="true" />}
          onClick={addRow}
        >
          Add criterion
        </Button>
      </div>
    </ModalDialog>
  );
}
