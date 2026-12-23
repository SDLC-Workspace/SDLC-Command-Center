import type { ReactNode } from 'react';
import { useHomeQuery, useProjectStructureQuery } from '../../api/queries';
import { useAuth } from '../../auth/AuthProvider';
import { LABELS } from '../../config/labels';
import { getInitials } from '../../lib/api';
import { formatDemoDateLabel, getRoleLabel } from '../../lib/format';
import { AppShell } from './AppShell';
import type { BreadcrumbItem } from './Breadcrumb';
import type { SidebarCategoryGroup, SidebarProjectItem } from './Sidebar';

interface WorkspaceLayoutProps {
  mode: 'home' | 'project';
  projectId?: string;
  activeNav?: 'home' | 'clients' | 'audit' | 'templates' | 'project-dashboard' | 'project-workspace' | 'members' | 'library' | 'settings' | 'category' | 'module';
  activeCategoryId?: string;
  activeModuleId?: string;
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  alertCountOverride?: number;
  children: ReactNode;
}

export function WorkspaceLayout({
  mode,
  projectId,
  activeNav = 'home',
  activeCategoryId,
  activeModuleId,
  title = LABELS.homeTitle,
  breadcrumbs,
  alertCountOverride,
  children,
}: WorkspaceLayoutProps) {
  const { me, switchPersona } = useAuth();
  const homeQuery = useHomeQuery();
  const structureQuery = useProjectStructureQuery(mode === 'project' ? projectId : undefined);

  if (!me) return null;

  const isClientView = me.uiMode === 'client';
  const displayName = me.persona?.name ?? me.user.displayName;
  const roleLabel = me.persona?.roleLabel ?? getRoleLabel(me.memberships[0]?.role ?? 'platform_admin');
  const uiModeLabel = isClientView ? LABELS.clientView : LABELS.teamView;

  const actingBanner =
    me.actingAs && me.persona
      ? {
          message: `Viewing as ${me.persona.name}, ${roleLabel}.`,
          onReturn: () => {
            void switchPersona(null);
          },
        }
      : null;

  const projects: SidebarProjectItem[] = (homeQuery.data?.projects ?? []).map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    clientName: p.clientName,
    to: `/projects/${encodeURIComponent(p.code)}`,
    active: mode === 'project' && (p.id === projectId || p.code === projectId),
  }));

  const struct = structureQuery.data;
  const activeProject = struct
    ? { code: struct.project.code, name: struct.project.name, clientName: struct.project.clientName }
    : undefined;

  const categories: SidebarCategoryGroup[] = (struct?.categories ?? []).map((cat) => {
    const isCatActive =
      activeNav === 'category' && (cat.id === activeCategoryId || cat.code === activeCategoryId);
    return {
      id: cat.id,
      code: cat.code,
      name: cat.name,
      description: cat.description ?? null,
      version: cat.version,
      to: `/projects/${encodeURIComponent(struct!.project.code)}/categories/${encodeURIComponent(cat.code ?? cat.id)}`,
      active: isCatActive,
      modules: cat.modules.map((m) => ({
        id: m.id,
        code: m.code,
        name: m.name,
        to: `/projects/${encodeURIComponent(struct!.project.code)}/modules/${encodeURIComponent(m.code ?? m.id)}`,
        alertCount: m.alertCount,
        status: m.statusRollup,
        active: activeNav === 'module' && (m.id === activeModuleId || m.code === activeModuleId),
      })),
    };
  });

  const computedAlertCount =
    alertCountOverride ??
    (mode === 'home'
      ? homeQuery.data?.stats.openAlerts ?? 0
      : (struct?.categories ?? []).reduce(
          (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.alertCount, 0),
          0
        ));

  return (
    <AppShell
      mode={mode}
      title={title}
      breadcrumbs={breadcrumbs}
      projects={projects}
      activeProject={activeProject}
      categories={categories}
      activeNav={activeNav}
      user={{
        name: displayName,
        roleLabel,
        initials: getInitials(displayName),
      }}
      uiModeLabel={uiModeLabel}
      isClientView={isClientView}
      showClientsLink={Boolean(me.isPlatformAdmin && !me.actingAs)}
      showAuditLink={Boolean((me.isPlatformAdmin && !me.actingAs) || me.memberships.some((m) => m.role === 'project_manager'))}
      canEditStructure={
        mode === 'project' &&
        !isClientView &&
        ((Boolean(me.isPlatformAdmin) && !me.actingAs) ||
          me.memberships.some(
            (m) => (m.projectCode === projectId || m.projectId === projectId) && m.role === 'project_manager'
          ))
      }
      demoDateLabel={formatDemoDateLabel(homeQuery.data?.demoDate ?? me.demoDate)}
      alertCount={isClientView ? 0 : computedAlertCount}
      actingBanner={actingBanner}
    >
      {children}
    </AppShell>
  );
}
