import { useEffect, useState, type ReactNode } from 'react';
import { LABELS } from '../../config/labels';
import { OfflineBanner } from '../ui/States';
import { Banner } from './Banner';
import type { BreadcrumbItem } from './Breadcrumb';
import { Sidebar, type SidebarCategoryGroup, type SidebarProjectItem, type SidebarUser } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  mode: 'home' | 'project';
  title?: string;
  breadcrumbs?: BreadcrumbItem[];
  projects?: SidebarProjectItem[];
  activeProject?: { code: string; name: string; clientName: string };
  categories?: SidebarCategoryGroup[];
  activeNav?: 'home' | 'clients' | 'audit' | 'templates' | 'project-dashboard' | 'project-workspace' | 'members' | 'library' | 'settings' | 'category' | 'module';
  user: SidebarUser;
  uiModeLabel: string;
  isClientView?: boolean;
  showClientsLink?: boolean;
  showAuditLink?: boolean;
  canEditStructure?: boolean;
  demoDateLabel?: string;
  alertCount?: number;
  actingBanner?: { message: string; onReturn: () => void } | null;
  children: ReactNode;
}

/**
 * Exact Figma shell frame: S-shell / 1440, 1280, 1024 (68:107, 68:266, 70:332, 70:2182).
 * Wires live browser online/offline banner (S29 / States).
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
  uiModeLabel,
  isClientView = false,
  showClientsLink = false,
  showAuditLink = false,
  canEditStructure = false,
  demoDateLabel,
  alertCount,
  actingBanner,
  children,
}: AppShellProps) {
  const [isOffline, setIsOffline] = useState(() => (typeof navigator !== 'undefined' ? !navigator.onLine : false));

  useEffect(() => {
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full items-start bg-page">
      <Sidebar
        mode={mode}
        projects={projects}
        activeProject={activeProject}
        categories={categories}
        activeNav={activeNav}
        showAlerts={!isClientView}
        showClientsLink={showClientsLink}
        showMembersLink={!isClientView}
        showTemplatesLink={!isClientView}
        showAuditLink={showAuditLink}
        canEditStructure={canEditStructure}
        user={user}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col items-start">
        <TopBar
          mode={mode}
          title={title}
          breadcrumbs={breadcrumbs}
          uiModeLabel={uiModeLabel}
          demoDateLabel={demoDateLabel}
          isClientView={isClientView}
          projectCode={activeProject?.code}
          alertCount={alertCount}
        />
        {isOffline && (
          <div className="w-full px-[var(--space-24)] pt-[var(--space-16)] xl:px-[var(--space-48)]">
            <OfflineBanner onRetry={() => window.location.reload()} />
          </div>
        )}
        {actingBanner && (
          <div className="w-full px-[var(--space-24)] pt-[var(--space-16)] xl:px-[var(--space-48)]">
            <Banner
              tone="info"
              message={actingBanner.message}
              actionLabel={LABELS.returnToAccount}
              onAction={actingBanner.onReturn}
            />
          </div>
        )}
        <main className="flex w-full flex-1 flex-col items-start gap-[var(--space-24)] px-[var(--space-24)] py-[var(--space-32)] xl:p-[var(--space-48)]">
          <div className="flex w-full flex-1 flex-col items-start">{children}</div>
          <footer className="flex w-full shrink-0 items-center justify-between font-ui-14 text-secondary">
            <span>{LABELS.appName}</span>
            <span>{LABELS.footerRight}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
