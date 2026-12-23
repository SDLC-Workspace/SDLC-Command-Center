import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  ChevronDown,
  Files,
  Folder,
  Home,
  LayoutDashboard,
  LayoutTemplate,
  MoreHorizontal,
  ScrollText,
  Settings,
  Users,
} from 'lucide-react';
import { useReorderStructureMutation, useUpdateCategoryMutation } from '../../api/queries';
import { LABELS } from '../../config/labels';
import { ApiError } from '../../lib/api';
import type { WorkStatus } from '../../lib/format';
import {
  ArchiveConfirmDialog,
  CategoryDialog,
  ModuleDialog,
  type CategoryDialogTarget,
} from '../structure/StructureDialogs';
import { WithTooltip } from '../ui/Button';
import { StatusDot } from '../ui/Chips';
import { useToast } from '../ui/Toast';
import { Avatar } from './Avatar';
import { CountBadge } from './CountBadge';
import { PersonaSwitcherMenu } from './PersonaSwitcherMenu';

export interface SidebarProjectItem {
  id: string;
  code: string;
  name: string;
  clientName: string;
  to: string;
  active?: boolean;
}

export interface SidebarModuleItem {
  id: string;
  code: string | null;
  name: string;
  to: string;
  alertCount?: number;
  status: WorkStatus;
  active?: boolean;
}

export interface SidebarCategoryGroup {
  id: string;
  code: string | null;
  name: string;
  description?: string | null;
  version?: number;
  to: string;
  active?: boolean;
  modules: SidebarModuleItem[];
}

export interface SidebarUser {
  name: string;
  roleLabel: string;
  initials: string;
}

interface SidebarProps {
  mode: 'home' | 'project';
  projects?: SidebarProjectItem[];
  activeProject?: { code: string; name: string; clientName: string };
  categories?: SidebarCategoryGroup[];
  activeNav?: 'home' | 'clients' | 'audit' | 'templates' | 'project-dashboard' | 'project-workspace' | 'members' | 'library' | 'settings' | 'category' | 'module';
  showAlerts?: boolean;
  showClientsLink?: boolean;
  showMembersLink?: boolean;
  showAuditLink?: boolean;
  showTemplatesLink?: boolean;
  canEditStructure?: boolean;
  user: SidebarUser;
}

/**
 * Exact Figma component: Sidebar (56:1476 & S-shell / 1024 collapsed 72px variant).
 * Hierarchy: Platform -> Clients -> Projects -> Categories -> Modules.
 * The 7 SDLC phases are NEVER the sidebar.
 */
export function Sidebar({
  mode,
  projects = [],
  activeProject,
  categories = [],
  activeNav = 'home',
  showAlerts = true,
  showClientsLink = false,
  showMembersLink = false,
  showAuditLink = false,
  showTemplatesLink = false,
  canEditStructure = false,
  user,
}: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [openCatMenuId, setOpenCatMenuId] = useState<string | null>(null);
  const [catAddModId, setCatAddModId] = useState<string | null>(null);
  const [catEditTarget, setCatEditTarget] = useState<CategoryDialogTarget | null>(null);
  const [catArchiveTarget, setCatArchiveTarget] = useState<{ id: string; name: string; version: number } | null>(null);
  const [catArchiveErr, setCatArchiveErr] = useState<string | null>(null);

  const updateCatMut = useUpdateCategoryMutation();
  const reorderMut = useReorderStructureMutation();
  const { showToast } = useToast();

  const handleMoveCategory = (idx: number, dir: -1 | 1) => {
    if (!activeProject) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= categories.length) return;
    const ordered = [...categories];
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(nextIdx, 0, moved);
    setOpenCatMenuId(null);
    reorderMut.mutate(
      { projectId: activeProject.code, body: { categoryIds: ordered.map((c) => c.id) } },
      {
        onSuccess: () => showToast('Category order updated.', 'success'),
        onError: (err) => showToast(err instanceof ApiError ? err.message : 'Could not reorder categories.', 'error'),
      }
    );
  };

  const handleArchiveCategory = () => {
    if (!catArchiveTarget) return;
    setCatArchiveErr(null);
    updateCatMut.mutate(
      { id: catArchiveTarget.id, body: { archived: true, version: catArchiveTarget.version } },
      {
        onSuccess: () => {
          setCatArchiveTarget(null);
          showToast('Category archived.', 'success');
        },
        onError: (err) => setCatArchiveErr(err instanceof ApiError ? err.message : 'Could not archive category.'),
      }
    );
  };

  const projectBase = activeProject ? `/projects/${encodeURIComponent(activeProject.code)}` : '/';

  return (
    <aside className="flex min-h-screen w-[72px] shrink-0 flex-col justify-between self-stretch border-r border-solid border-border bg-page px-[12px] py-[var(--space-16)] xl:w-[240px] xl:px-[var(--space-24)]">
      <div className="flex w-full flex-col items-center gap-[var(--space-8)] xl:items-start">
        {/* Wordmark */}
        <Link to="/" className="flex w-full flex-col items-center gap-[var(--space-4)] xl:items-start">
          <span className="font-title-24 text-success-text xl:hidden" aria-hidden="true">S</span>
          <span className="sr-only xl:hidden">{LABELS.appName}</span>
          <span className="hidden font-title-24 text-success-text xl:block">{LABELS.appName}</span>
          <span className="hidden font-ui-12 tracking-[0.04em] text-secondary xl:block">{LABELS.appSubtitle}</span>
        </Link>

        {mode === 'home' ? (
          <>
            <WithTooltip content={LABELS.homeTitle}>
              <Link
                to="/"
                aria-current={activeNav === 'home' ? 'page' : undefined}
                className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                  activeNav === 'home' ? 'bg-hover font-medium' : 'hover:bg-hover'
                }`}
              >
                <Home size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                <span className="sr-only xl:hidden">{LABELS.homeTitle}</span>
                <span className="hidden truncate font-ui-14 text-ink xl:inline">{LABELS.homeTitle}</span>
              </Link>
            </WithTooltip>

            {showClientsLink && (
              <WithTooltip content="Clients">
                <Link
                  to="/clients"
                  aria-current={activeNav === 'clients' ? 'page' : undefined}
                  className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                    activeNav === 'clients' ? 'bg-hover font-medium' : 'hover:bg-hover'
                  }`}
                >
                  <Building2 size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                  <span className="sr-only xl:hidden">Clients</span>
                  <span className="hidden truncate font-ui-14 text-ink xl:inline">Clients</span>
                </Link>
              </WithTooltip>
            )}

            <div className="flex w-full flex-col items-center gap-[var(--space-4)] xl:items-start">
              <div className="hidden h-[24px] w-full items-center pt-[var(--space-8)] xl:flex">
                <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">PROJECTS</span>
              </div>
              <div className="my-[var(--space-4)] h-px w-[32px] bg-border xl:hidden" />
              {projects.length === 0 ? (
                <p className="hidden px-[var(--space-8)] py-[var(--space-8)] font-ui-12 text-secondary xl:block">
                  No projects available
                </p>
              ) : (
                projects.map((proj) => (
                  <WithTooltip key={proj.id} content={proj.name}>
                    <Link
                      to={proj.to}
                      className={`flex w-[40px] shrink-0 items-center justify-center rounded-control transition-colors xl:w-full xl:flex-col xl:items-start xl:p-[var(--space-8)] ${
                        proj.active ? 'bg-hover' : 'hover:bg-hover'
                      }`}
                    >
                      <span aria-hidden="true" className="flex size-[40px] items-center justify-center rounded-full border border-solid border-border font-ui-14 font-medium text-ink xl:hidden">
                        {proj.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="sr-only xl:hidden">{proj.name}</span>
                      <span className="hidden w-full truncate font-ui-14 font-medium text-ink xl:block">
                        {proj.name}
                      </span>
                      <span className="hidden w-full truncate font-ui-12 text-secondary xl:block">
                        {proj.clientName}
                      </span>
                    </Link>
                  </WithTooltip>
                ))
              )}
            </div>
          </>
        ) : (
          <>
            {/* Project Switcher (Popover) */}
            <PopoverPrimitive.Root open={switcherOpen} onOpenChange={setSwitcherOpen}>
              <PopoverPrimitive.Trigger asChild>
                <button
                  type="button"
                  className="flex h-[40px] w-[40px] shrink-0 items-center justify-center gap-[var(--space-4)] rounded-control border border-solid border-border bg-page text-left transition-colors hover:bg-hover xl:h-[56px] xl:w-full xl:px-[var(--space-8)]"
                >
                  <span aria-hidden="true" className="font-ui-14 font-medium text-ink xl:hidden">
                    {activeProject?.name.charAt(0).toUpperCase() ?? 'P'}
                  </span>
                  <span className="sr-only xl:hidden">
                    {activeProject ? `Switch project: ${activeProject.name}` : 'Select project'}
                  </span>
                  <span className="hidden min-w-0 flex-1 flex-col items-start xl:flex">
                    <span className="w-full truncate font-ui-14 font-medium text-ink">
                      {activeProject?.name ?? 'Select project'}
                    </span>
                    <span className="w-full truncate font-ui-12 text-secondary">
                      {activeProject?.clientName ?? ''}
                    </span>
                  </span>
                  <ChevronDown size={16} strokeWidth={1.5} className="hidden shrink-0 text-secondary xl:block" aria-hidden="true" />
                </button>
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal>
                <PopoverPrimitive.Content
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  className="z-50 flex w-[248px] flex-col gap-[var(--space-4)] rounded-card border border-solid border-border bg-page p-[var(--space-8)]"
                >
                  <Link
                    to="/"
                    onClick={() => setSwitcherOpen(false)}
                    className="flex h-[36px] items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] font-ui-14 text-ink hover:bg-hover"
                  >
                    <Home size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>All projects ({LABELS.homeTitle})</span>
                  </Link>
                  <div className="my-[var(--space-4)] h-px w-full bg-border" />
                  {projects.map((p) => (
                    <Link
                      key={p.id}
                      to={p.to}
                      onClick={() => setSwitcherOpen(false)}
                      className={`flex flex-col rounded-control px-[var(--space-8)] py-[6px] transition-colors hover:bg-hover ${
                        p.code === activeProject?.code ? 'bg-hover' : ''
                      }`}
                    >
                      <span className="truncate font-ui-14 font-medium text-ink">{p.name}</span>
                      <span className="truncate font-ui-12 text-secondary">{p.clientName}</span>
                    </Link>
                  ))}
                </PopoverPrimitive.Content>
              </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>

            {/* Project-level rows */}
            <div className="flex w-full flex-col items-center gap-[2px] xl:items-start">
              <WithTooltip content={LABELS.projectDashboard}>
                <Link
                  to={projectBase}
                  aria-current={activeNav === 'project-dashboard' ? 'page' : undefined}
                  className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                    activeNav === 'project-dashboard' ? 'bg-hover font-medium' : 'hover:bg-hover'
                  }`}
                >
                  <LayoutDashboard size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                  <span className="sr-only xl:hidden">{LABELS.projectDashboard}</span>
                  <span className="hidden truncate font-ui-14 text-ink xl:inline">{LABELS.projectDashboard}</span>
                </Link>
              </WithTooltip>
              <WithTooltip content={LABELS.projectWorkspace}>
                <Link
                  to={`${projectBase}/workspace`}
                  aria-current={activeNav === 'project-workspace' ? 'page' : undefined}
                  className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                    activeNav === 'project-workspace' ? 'bg-hover font-medium' : 'hover:bg-hover'
                  }`}
                >
                  <Folder size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                  <span className="sr-only xl:hidden">{LABELS.projectWorkspace}</span>
                  <span className="hidden truncate font-ui-14 text-ink xl:inline">{LABELS.projectWorkspace}</span>
                </Link>
              </WithTooltip>
              {showMembersLink && (
                <WithTooltip content="Members">
                  <Link
                    to={`${projectBase}/members`}
                    aria-current={activeNav === 'members' ? 'page' : undefined}
                    className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                      activeNav === 'members' ? 'bg-hover font-medium' : 'hover:bg-hover'
                    }`}
                  >
                    <Users size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                    <span className="sr-only xl:hidden">Members</span>
                    <span className="hidden truncate font-ui-14 text-ink xl:inline">Members</span>
                  </Link>
                </WithTooltip>
              )}
            </div>

            {/* Categories & modules */}
            <nav aria-label="Project categories and modules" className="flex w-full flex-col items-center gap-[var(--space-8)] xl:items-start">
              {categories.map((cat, catIdx) => (
                <div key={cat.id} className="flex w-full flex-col items-center gap-[2px] xl:items-start">
                  <div className="my-[var(--space-4)] h-px w-[32px] bg-border xl:hidden" />
                  <div className="hidden h-[24px] w-full items-center justify-between gap-[4px] pt-[var(--space-4)] xl:flex">
                    <Link
                      to={cat.to}
                      aria-current={cat.active ? 'page' : undefined}
                      className={`min-w-0 truncate font-ui-12 uppercase tracking-[0.04em] transition-colors hover:text-ink ${
                        cat.active ? 'text-ink' : 'text-secondary'
                      }`}
                    >
                      {cat.name}
                    </Link>
                    {canEditStructure && activeProject && (
                      <PopoverPrimitive.Root
                        open={openCatMenuId === cat.id}
                        onOpenChange={(open) => setOpenCatMenuId(open ? cat.id : null)}
                      >
                        <PopoverPrimitive.Trigger asChild>
                          <button
                            type="button"
                            aria-label={`${cat.name} options`}
                            className="flex size-[20px] shrink-0 items-center justify-center rounded-[4px] text-secondary transition-colors hover:bg-hover hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                          >
                            <MoreHorizontal size={14} strokeWidth={1.5} aria-hidden="true" />
                          </button>
                        </PopoverPrimitive.Trigger>
                        <PopoverPrimitive.Portal>
                          <PopoverPrimitive.Content
                            side="right"
                            align="start"
                            sideOffset={6}
                            className="z-50 flex w-[180px] flex-col gap-[2px] rounded-card border border-solid border-border bg-page p-[var(--space-4)]"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setOpenCatMenuId(null);
                                setCatAddModId(cat.id);
                              }}
                              className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover"
                            >
                              Add module
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenCatMenuId(null);
                                setCatEditTarget({
                                  id: cat.id,
                                  name: cat.name,
                                  description: cat.description ?? null,
                                  version: cat.version ?? 1,
                                });
                              }}
                              className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover"
                            >
                              Rename
                            </button>
                            <button
                              type="button"
                              disabled={catIdx === 0 || reorderMut.isPending}
                              onClick={() => handleMoveCategory(catIdx, -1)}
                              className="flex h-[32px] w-full items-center gap-[6px] rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover disabled:text-disabled"
                            >
                              <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
                              Move up
                            </button>
                            <button
                              type="button"
                              disabled={catIdx === categories.length - 1 || reorderMut.isPending}
                              onClick={() => handleMoveCategory(catIdx, 1)}
                              className="flex h-[32px] w-full items-center gap-[6px] rounded-control px-[var(--space-8)] text-left font-ui-14 text-ink hover:bg-hover disabled:text-disabled"
                            >
                              <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
                              Move down
                            </button>
                            <div className="my-[2px] h-px w-full bg-border" />
                            <button
                              type="button"
                              onClick={() => {
                                setOpenCatMenuId(null);
                                setCatArchiveErr(null);
                                setCatArchiveTarget({ id: cat.id, name: cat.name, version: cat.version ?? 1 });
                              }}
                              className="flex h-[32px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui-14 text-danger-text hover:bg-danger-tint"
                            >
                              Archive
                            </button>
                          </PopoverPrimitive.Content>
                        </PopoverPrimitive.Portal>
                      </PopoverPrimitive.Root>
                    )}
                  </div>
                  {cat.modules.map((mod) => {
                    const alertBadge = showAlerts && mod.alertCount && mod.alertCount > 0 ? mod.alertCount : 0;
                    return (
                      <WithTooltip key={mod.id} content={mod.name}>
                        <Link
                          to={mod.to}
                          aria-current={mod.active ? 'page' : undefined}
                          className={`relative flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                            mod.active ? 'bg-hover font-medium' : 'hover:bg-hover'
                          }`}
                        >
                          {/* Collapsed monogram circle matching S06/1024 & S09/1024 */}
                          <span aria-hidden="true" className="relative flex size-[36px] shrink-0 items-center justify-center rounded-full border border-solid border-border bg-page font-ui-14 font-medium text-ink xl:hidden">
                            {mod.name.charAt(0).toUpperCase()}
                            {alertBadge > 0 && (
                              <span className="absolute -right-[4px] -top-[4px]">
                                <CountBadge count={alertBadge} />
                              </span>
                            )}
                            <span className="absolute -bottom-[1px] -right-[1px]">
                              <StatusDot status={mod.status} />
                            </span>
                          </span>
                          <span className="sr-only xl:hidden">{mod.name}</span>

                          {/* Expanded row */}
                          <span className="hidden min-w-0 flex-1 truncate font-ui-14 text-ink xl:inline">
                            {mod.name}
                          </span>
                          {alertBadge > 0 && (
                            <span className="hidden xl:inline-flex">
                              <CountBadge count={alertBadge} />
                            </span>
                          )}
                          <span className="hidden xl:inline-flex">
                            <StatusDot status={mod.status} />
                          </span>
                        </Link>
                      </WithTooltip>
                    );
                  })}
                </div>
              ))}
            </nav>
          </>
        )}
      </div>

      {/* Pinned utilities */}
      <div className="flex w-full shrink-0 flex-col items-center gap-[var(--space-8)] pt-[var(--space-8)] xl:items-start">
        <div className="flex w-full flex-col items-center gap-[2px] xl:items-start">
          <WithTooltip content={LABELS.documentLibrary}>
            <Link
              to={mode === 'project' && activeProject ? `${projectBase}/library` : '/library'}
              className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                activeNav === 'library' ? 'bg-hover font-medium' : 'hover:bg-hover'
              }`}
            >
              <Files size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
              <span className="sr-only xl:hidden">{LABELS.documentLibrary}</span>
              <span className="hidden truncate font-ui-14 text-ink xl:inline">{LABELS.documentLibrary}</span>
            </Link>
          </WithTooltip>
          {showTemplatesLink && (
            <WithTooltip content="Templates">
              <Link
                to="/templates"
                aria-current={activeNav === 'templates' ? 'page' : undefined}
                className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                  activeNav === 'templates' ? 'bg-hover font-medium' : 'hover:bg-hover'
                }`}
              >
                <LayoutTemplate size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                <span className="sr-only xl:hidden">Templates</span>
                <span className="hidden truncate font-ui-14 text-ink xl:inline">Templates</span>
              </Link>
            </WithTooltip>
          )}
          {showAuditLink && (
            <WithTooltip content="Audit log">
              <Link
                to="/audit"
                aria-current={activeNav === 'audit' ? 'page' : undefined}
                className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                  activeNav === 'audit' ? 'bg-hover font-medium' : 'hover:bg-hover'
                }`}
              >
                <ScrollText size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                <span className="sr-only xl:hidden">Audit log</span>
                <span className="hidden truncate font-ui-14 text-ink xl:inline">Audit log</span>
              </Link>
            </WithTooltip>
          )}
          <WithTooltip content={LABELS.settings}>
            <Link
              to="/settings"
              className={`flex h-[40px] w-[40px] items-center justify-center gap-[var(--space-8)] rounded-control transition-colors xl:w-full xl:justify-start xl:px-[var(--space-8)] ${
                activeNav === 'settings' ? 'bg-hover font-medium' : 'hover:bg-hover'
              }`}
            >
              <Settings size={20} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
              <span className="sr-only xl:hidden">{LABELS.settings}</span>
              <span className="hidden truncate font-ui-14 text-ink xl:inline">{LABELS.settings}</span>
            </Link>
          </WithTooltip>
        </div>

        <div className="h-px w-full bg-border" />

        <div className="relative w-full">
          {menuOpen && <PersonaSwitcherMenu onClose={() => setMenuOpen(false)} />}
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-[40px] w-full items-center justify-center gap-[var(--space-8)] rounded-control text-left transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink xl:justify-start"
          >
            <Avatar initials={user.initials} />
            <span className="sr-only xl:hidden">{user.name}</span>
            <span className="hidden min-w-0 flex-1 flex-col items-start xl:flex">
              <span className="w-full truncate font-ui-14 font-medium text-ink">{user.name}</span>
              <span className="w-full truncate font-ui-12 text-secondary">{user.roleLabel}</span>
            </span>
            <ChevronDown size={16} strokeWidth={1.5} className="hidden shrink-0 text-secondary xl:block" aria-hidden="true" />
          </button>
        </div>
      </div>

      {canEditStructure && activeProject && (
        <>
          <ModuleDialog
            open={Boolean(catAddModId)}
            onOpenChange={(open) => {
              if (!open) setCatAddModId(null);
            }}
            projectId={activeProject.code}
            defaultCategoryId={catAddModId}
          />
          <CategoryDialog
            open={Boolean(catEditTarget)}
            onOpenChange={(open) => {
              if (!open) setCatEditTarget(null);
            }}
            projectId={activeProject.code}
            target={catEditTarget}
          />
          <ArchiveConfirmDialog
            open={Boolean(catArchiveTarget)}
            onOpenChange={(open) => {
              if (!open) {
                setCatArchiveTarget(null);
                setCatArchiveErr(null);
              }
            }}
            title={catArchiveTarget ? `Archive "${catArchiveTarget.name}"?` : 'Archive category?'}
            description="Only empty categories (with no active modules) can be archived."
            pending={updateCatMut.isPending}
            error={catArchiveErr}
            onConfirm={handleArchiveCategory}
          />
        </>
      )}
    </aside>
  );
}
