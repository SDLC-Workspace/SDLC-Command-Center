import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Hand,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  useDeleteStructureTemplateMutation,
  useDocumentTemplatesQuery,
  useExitCriteriaDefaultsQuery,
  useHomeQuery,
  useStructureTemplatesQuery,
} from '../api/queries';
import type {
  DocumentTemplateDto,
  ExitCriteriaPhaseGroupDto,
  StructureTemplateDto,
} from '../api/types';
import { useAuth } from '../auth/AuthProvider';
import { Banner } from '../components/shell/Banner';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import { ArchiveConfirmDialog, ProjectDialog } from '../components/structure/StructureDialogs';
import {
  CloneDocumentTemplateDialog,
  DocumentTemplateEditorDialog,
  EditPhaseCriteriaDefaultsDialog,
  SaveStructureTemplateDialog,
} from '../components/structure/TemplateDialogs';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  SelectField,
  SkeletonCard,
  UnderlineTabs,
  useToast,
  WithTooltip,
} from '../components/ui';
import { ApiError } from '../lib/api';
import { formatShortDate, pluralize } from '../lib/format';

const SYSTEM_SCOPE_VALUE = '__system__';

function kindBadge(kind: 'manual' | 'approval' | 'derived') {
  if (kind === 'approval') {
    return (
      <span className="inline-flex h-[24px] items-center gap-[4px] rounded-full border border-solid border-border bg-page px-[10px] font-ui-12 text-ink">
        <CheckCircle2 size={12} strokeWidth={1.5} aria-hidden="true" />
        Approval
      </span>
    );
  }
  if (kind === 'derived') {
    return (
      <span className="inline-flex h-[24px] items-center gap-[4px] rounded-full border border-solid border-border bg-page px-[10px] font-ui-12 text-ink">
        <Sparkles size={12} strokeWidth={1.5} aria-hidden="true" />
        Derived
      </span>
    );
  }
  return (
    <span className="inline-flex h-[24px] items-center gap-[4px] rounded-full border border-solid border-border bg-page px-[10px] font-ui-12 text-ink">
      <Hand size={12} strokeWidth={1.5} aria-hidden="true" />
      Manual
    </span>
  );
}

/**
 * S26 Templates screen matching Figma frames:
 * - Structure templates (171:2498)
 * - Document templates (171:2627)
 * - Exit criteria defaults (171:2756)
 */
export function TemplatesPage() {
  const { me } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'structure' | 'documents' | 'criteria'>('structure');
  const [saveStructOpen, setSaveStructOpen] = useState(false);
  const [useTemplateId, setUseTemplateId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StructureTemplateDto | null>(null);
  const [deleteErr, setDeleteErr] = useState<string | null>(null);

  const [cloneDocTarget, setCloneDocTarget] = useState<DocumentTemplateDto | null>(null);
  const [editDocTarget, setEditDocTarget] = useState<{ tpl: DocumentTemplateDto; readOnly: boolean } | null>(null);

  const isAdminNoPersona = Boolean(me?.isPlatformAdmin && !me.actingAs && !me.persona);
  const homeQuery = useHomeQuery();
  const allProjects = (homeQuery.data?.projects ?? []).map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
  }));
  const manageableProjects = isAdminNoPersona
    ? allProjects
    : allProjects.filter((p) =>
        me?.memberships.some((m) => (m.projectCode === p.code || m.projectId === p.id) && m.role === 'project_manager')
      );

  const [criteriaScopeChoice, setCriteriaScopeChoice] = useState<string>(
    isAdminNoPersona ? SYSTEM_SCOPE_VALUE : (manageableProjects[0]?.code ?? allProjects[0]?.code ?? SYSTEM_SCOPE_VALUE)
  );
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(() => new Set(['analysis']));
  const [editPhaseTarget, setEditPhaseTarget] = useState<ExitCriteriaPhaseGroupDto | null>(null);

  const isClientView = me?.uiMode === 'client';
  const structQ = useStructureTemplatesQuery(!isClientView);
  const docsQ = useDocumentTemplatesQuery(undefined, !isClientView);
  const selectedProjectCode =
    criteriaScopeChoice === SYSTEM_SCOPE_VALUE ? undefined : criteriaScopeChoice;
  const criteriaQ = useExitCriteriaDefaultsQuery(selectedProjectCode, !isClientView);
  const deleteStructMut = useDeleteStructureTemplateMutation();

  if (isClientView) {
    return (
      <WorkspaceLayout mode="home" activeNav="templates" title="Templates">
        <PermissionDeniedState onBack={() => navigate('/')} />
      </WorkspaceLayout>
    );
  }

  const handleDeleteStructureTemplate = () => {
    if (!deleteTarget) return;
    setDeleteErr(null);
    deleteStructMut.mutate(
      { templateId: deleteTarget.id },
      {
        onSuccess: () => {
          showToast(`Deleted template "${deleteTarget.name}".`, 'success');
          setDeleteTarget(null);
        },
        onError: (err) => setDeleteErr(err instanceof ApiError ? err.message : 'Could not delete template.'),
      }
    );
  };

  const togglePhase = (phase: string) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phase)) next.delete(phase);
      else next.add(phase);
      return next;
    });
  };

  const primaryProjectName = manageableProjects[0]?.name ?? allProjects[0]?.name ?? 'your project';

  const structureTabContent = structQ.isLoading && !structQ.data ? (
    <SkeletonCard rows={4} />
  ) : structQ.isError ? (
    structQ.error.status === 403 ? (
      <PermissionDeniedState onBack={() => navigate('/')} />
    ) : (
      <ErrorState requestId={structQ.error.requestId} onRetry={() => void structQ.refetch()} />
    )
  ) : (
    <div className="grid w-full grid-cols-1 gap-[var(--space-24)] pt-[var(--space-24)] md:grid-cols-2 xl:grid-cols-3">
      {(structQ.data?.items ?? []).map((tpl) => (
        <div
          key={tpl.id}
          className="flex flex-col justify-between gap-[var(--space-16)] rounded-card border border-solid border-border bg-page p-[var(--space-24)]"
        >
          <div className="flex flex-col gap-[var(--space-8)]">
            <div className="flex items-start justify-between gap-[var(--space-8)]">
              <h2 className="font-h3 text-ink">{tpl.name}</h2>
              {tpl.scope === 'custom' && <NeutralChip label="Custom" />}
            </div>
            <p className="font-ui-14 font-medium text-ink tabular-nums">
              {pluralize(tpl.categoryCount, 'category', 'categories')}, {pluralize(tpl.moduleCount, 'module')}
            </p>
            <p className="font-ui-14 text-secondary">{tpl.description ?? 'Reusable project structure.'}</p>
          </div>

          <div className="flex flex-wrap items-center gap-[var(--space-8)]">
            {structQ.data?.canCreateProject ? (
              <Button variant="secondary" onClick={() => setUseTemplateId(tpl.id)}>
                Use for new project
              </Button>
            ) : (
              <WithTooltip content="Only Platform Admin can create new projects.">
                <span>
                  <Button variant="secondary" disabled>
                    Use for new project
                  </Button>
                </span>
              </WithTooltip>
            )}
            {tpl.scope === 'custom' && structQ.data?.canManage && (
              <Button
                variant="ghost"
                size="s"
                aria-label={`Delete ${tpl.name}`}
                leadingIcon={<Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />}
                onClick={() => {
                  setDeleteErr(null);
                  setDeleteTarget(tpl);
                }}
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      ))}

      {structQ.data?.canManage && manageableProjects.length > 0 && (
        <button
          type="button"
          onClick={() => setSaveStructOpen(true)}
          className="flex min-h-[212px] flex-col items-center justify-center gap-[var(--space-8)] rounded-card border border-dashed border-border-input bg-page p-[var(--space-24)] text-center transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Plus size={20} strokeWidth={1.5} className="text-ink" aria-hidden="true" />
          <span className="font-ui-16 font-medium text-ink">Save current structure as template</span>
          <span className="font-ui-14 text-secondary">Reuse the {primaryProjectName} structure.</span>
        </button>
      )}
    </div>
  );

  const documentsTabContent = docsQ.isLoading && !docsQ.data ? (
    <SkeletonCard rows={5} />
  ) : docsQ.isError ? (
    docsQ.error.status === 403 ? (
      <PermissionDeniedState onBack={() => navigate('/')} />
    ) : (
      <ErrorState requestId={docsQ.error.requestId} onRetry={() => void docsQ.refetch()} />
    )
  ) : (docsQ.data?.items ?? []).length === 0 ? (
    <div className="pt-[var(--space-24)]">
      <EmptyState
        title="No document templates found."
        description="System templates will appear here once seeded."
      />
    </div>
  ) : (
    <div className="w-full pt-[var(--space-24)]">
      <div className="w-full overflow-x-auto rounded-card border border-solid border-border bg-page">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-solid border-border bg-section">
              <th className="px-[var(--space-16)] py-[12px] font-ui-12 uppercase tracking-[0.04em] text-secondary">
                Name
              </th>
              <th className="px-[var(--space-16)] py-[12px] font-ui-12 uppercase tracking-[0.04em] text-secondary">
                Version
              </th>
              <th className="px-[var(--space-16)] py-[12px] font-ui-12 uppercase tracking-[0.04em] text-secondary">
                Used for
              </th>
              <th className="px-[var(--space-16)] py-[12px] font-ui-12 uppercase tracking-[0.04em] text-secondary">
                Updated
              </th>
              <th className="px-[var(--space-16)] py-[12px] text-right font-ui-12 uppercase tracking-[0.04em] text-secondary">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {(docsQ.data?.items ?? []).map((tpl) => (
              <tr key={tpl.id} className="transition-colors hover:bg-section">
                <td className="px-[var(--space-16)] py-[14px]">
                  <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                    <span className="font-ui-14 font-medium text-ink">{tpl.name}</span>
                    {tpl.scope === 'project' && tpl.projectCode && (
                      <NeutralChip label={tpl.projectCode} />
                    )}
                  </div>
                </td>
                <td className="px-[var(--space-16)] py-[14px] font-ui-14 text-ink tabular-nums">
                  v{tpl.templateVersion}.0
                </td>
                <td className="px-[var(--space-16)] py-[14px] font-ui-14 text-ink">
                  {tpl.usedFor}
                </td>
                <td className="px-[var(--space-16)] py-[14px] font-ui-14 text-secondary tabular-nums">
                  {formatShortDate(tpl.updatedAt.slice(0, 10))}
                </td>
                <td className="px-[var(--space-16)] py-[14px]">
                  <div className="flex items-center justify-end gap-[var(--space-8)]">
                    {tpl.canClone && manageableProjects.length > 0 && (
                      <Button
                        variant="ghost"
                        size="s"
                        leadingIcon={<Copy size={14} strokeWidth={1.5} aria-hidden="true" />}
                        onClick={() => setCloneDocTarget(tpl)}
                      >
                        Clone
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      size="s"
                      leadingIcon={tpl.canEdit ? <Pencil size={14} strokeWidth={1.5} aria-hidden="true" /> : undefined}
                      onClick={() => setEditDocTarget({ tpl, readOnly: !tpl.canEdit })}
                    >
                      {tpl.canEdit ? 'Edit' : 'View'}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const canEditSelectedScope = Boolean(
    criteriaQ.data &&
      (criteriaQ.data.scope === 'system' ? criteriaQ.data.canEditSystem : criteriaQ.data.canEditProject)
  );

  const criteriaScopeOptions = [
    ...(isAdminNoPersona ? [{ value: SYSTEM_SCOPE_VALUE, label: 'System defaults (all new projects)' }] : []),
    ...manageableProjects.map((p) => ({ value: p.code, label: `${p.name} (${p.code})` })),
    ...(manageableProjects.length === 0 && !isAdminNoPersona
      ? [{ value: SYSTEM_SCOPE_VALUE, label: 'System defaults (read-only)' }]
      : []),
  ];

  const criteriaTabContent = (
    <div className="flex w-full flex-col gap-[var(--space-16)] pt-[var(--space-24)]">
      <div className="flex flex-wrap items-end justify-between gap-[var(--space-16)]">
        <div className="w-full max-w-[360px]">
          <SelectField
            label="Scope"
            value={criteriaScopeChoice}
            onValueChange={setCriteriaScopeChoice}
            options={criteriaScopeOptions}
          />
        </div>
        <div className="min-w-0 flex-1">
          <Banner
            tone="info"
            message="Changes apply only to phases created afterwards. Existing phase instances remain unchanged."
          />
        </div>
      </div>

      {criteriaQ.isLoading && !criteriaQ.data ? (
        <SkeletonCard rows={7} />
      ) : criteriaQ.isError ? (
        criteriaQ.error.status === 403 ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={criteriaQ.error.requestId} onRetry={() => void criteriaQ.refetch()} />
        )
      ) : (
        <div className="w-full overflow-hidden rounded-card border border-solid border-border bg-page divide-y divide-border">
          {(criteriaQ.data?.phases ?? []).map((ph) => {
            const expanded = expandedPhases.has(ph.phase);
            return (
              <section key={ph.phase} aria-label={ph.label}>
                <div className="flex items-center justify-between gap-[var(--space-16)] px-[var(--space-16)] py-[12px] hover:bg-section">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => togglePhase(ph.phase)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-[var(--space-16)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <div className="flex items-center gap-[var(--space-8)]">
                      <span className="font-ui-16 font-medium text-ink">{ph.label}</span>
                      {ph.hasProjectOverride && <NeutralChip label="Project override" />}
                    </div>
                    <div className="flex items-center gap-[12px]">
                      <span className="font-ui-14 text-secondary tabular-nums">
                        {pluralize(ph.items.length, 'criterion', 'criteria')}
                      </span>
                      {expanded ? (
                        <ChevronDown size={16} strokeWidth={1.5} className="text-secondary" aria-hidden="true" />
                      ) : (
                        <ChevronRight size={16} strokeWidth={1.5} className="text-secondary" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                  {canEditSelectedScope && (
                    <Button
                      variant="ghost"
                      size="s"
                      onClick={() => setEditPhaseTarget(ph)}
                    >
                      Edit
                    </Button>
                  )}
                </div>

                {expanded && (
                  <div className="border-t border-solid border-border divide-y divide-border bg-page">
                    {ph.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-[12px] px-[var(--space-24)] py-[12px]"
                      >
                        <span className="font-ui-14 text-ink">{item.title}</span>
                        <div className="flex items-center gap-[var(--space-8)]">
                          {kindBadge(item.kind)}
                          <NeutralChip label={item.required ? 'Required' : 'Optional'} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <WorkspaceLayout mode="home" activeNav="templates" title="Templates">
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-col gap-[var(--space-4)]">
          <h1 className="font-h1 text-ink">Templates</h1>
          <p className="font-ui-16 text-secondary">
            Reuse project structures, standard documents, and phase exit criteria.
          </p>
        </div>

        <UnderlineTabs
          value={tab}
          onValueChange={(v) => setTab(v as 'structure' | 'documents' | 'criteria')}
          ariaLabel="Template categories"
          tabs={[
            { value: 'structure', label: 'Structure templates', content: structureTabContent },
            { value: 'documents', label: 'Document templates', content: documentsTabContent },
            { value: 'criteria', label: 'Exit criteria defaults', content: criteriaTabContent },
          ]}
        />
      </div>

      <SaveStructureTemplateDialog
        open={saveStructOpen}
        onOpenChange={setSaveStructOpen}
        projects={manageableProjects}
      />

      <ProjectDialog
        open={Boolean(useTemplateId)}
        onOpenChange={(open) => {
          if (!open) setUseTemplateId(null);
        }}
        initialStructureTemplateId={useTemplateId}
        onSaved={(projectCode) => navigate(`/projects/${encodeURIComponent(projectCode)}`)}
      />

      <ArchiveConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null);
            setDeleteErr(null);
          }
        }}
        title={deleteTarget ? `Delete "${deleteTarget.name}"?` : 'Delete template?'}
        description="Projects created earlier from this template are unaffected because templates are copied once and never stay linked."
        confirmLabel="Delete template"
        note={null}
        pending={deleteStructMut.isPending}
        error={deleteErr}
        onConfirm={handleDeleteStructureTemplate}
      />

      <CloneDocumentTemplateDialog
        open={Boolean(cloneDocTarget)}
        onOpenChange={(open) => {
          if (!open) setCloneDocTarget(null);
        }}
        template={cloneDocTarget}
        projects={manageableProjects}
      />

      <DocumentTemplateEditorDialog
        open={Boolean(editDocTarget)}
        onOpenChange={(open) => {
          if (!open) setEditDocTarget(null);
        }}
        template={editDocTarget?.tpl ?? null}
        readOnly={editDocTarget?.readOnly ?? true}
      />

      <EditPhaseCriteriaDefaultsDialog
        open={Boolean(editPhaseTarget)}
        onOpenChange={(open) => {
          if (!open) setEditPhaseTarget(null);
        }}
        phaseGroup={editPhaseTarget}
        scope={criteriaQ.data?.scope ?? 'system'}
        projectId={criteriaQ.data?.projectId ?? null}
        projectName={criteriaQ.data?.projectName ?? null}
      />
    </WorkspaceLayout>
  );
}
