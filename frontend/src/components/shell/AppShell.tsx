import type { ReactNode } from 'react';
import { Sidebar, type SidebarCategoryGroup, type SidebarProjectItem, type SidebarUser } from './Sidebar';
import { TopBar } from './TopBar';
import type { BreadcrumbItem } from './Breadcrumb';

interface AppShellProps {
  mode: 'home' | 'project';
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  projects?: SidebarProjectItem[];
  activeProject?: { name: string; clientName: string };
  categories?: SidebarCategoryGroup[];
  activeNav?: 'home' | 'project-dashboard' | 'project-workspace' | 'library' | 'settings';
  user: SidebarUser;
  demoDateLabel?: string;
  alertCount?: number;
  hasUnreadNotifications?: boolean;
  children: ReactNode;
}

/**
 * Exact Figma shell frame: S-shell / 1440 (68:107) & S-shell / Home / 1440 (68:266)
 */
export function AppShell({
  mode,
  title,
  breadcrumbs,
  projects,
  activeProject,
  categories,
  activeNav,
  user,
  demoDateLabel,
  alertCount,
  hasUnreadNotifications,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen w-full items-start bg-page">
      <Sidebar
        mode={mode}
        projects={projects}
        activeProject={activeProject}
        categories={categories}
        activeNav={activeNav}
        user={user}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col items-start">
        <TopBar
          mode={mode}
          title={title}
          breadcrumbs={breadcrumbs}
          demoDateLabel={demoDateLabel}
          alertCount={alertCount}
          hasUnreadNotifications={hasUnreadNotifications}
        />
        <main className="flex w-full flex-1 flex-col items-start gap-[var(--space-24)] p-[var(--space-48)]">
          <div className="flex w-full flex-1 flex-col items-start">{children}</div>
          <footer className="flex w-full shrink-0 items-center justify-between font-ui-14 text-secondary">
            <span>SDLC Command Center</span>
            <span>Concept · Sample data</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
