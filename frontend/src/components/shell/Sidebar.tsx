import { Link } from 'react-router-dom';
import { Avatar } from './Avatar';
import { CountBadge } from './CountBadge';

export type SidebarStatusDot = 'in-progress' | 'in-review' | 'completed' | 'not-started';

export interface SidebarProjectItem {
  id: string;
  name: string;
  clientName: string;
  to: string;
  active?: boolean;
}

export interface SidebarModuleItem {
  id: string;
  name: string;
  to: string;
  alertCount?: number;
  statusDot?: SidebarStatusDot;
  active?: boolean;
}

export interface SidebarCategoryGroup {
  id: string;
  name: string;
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
  activeProject?: { name: string; clientName: string };
  categories?: SidebarCategoryGroup[];
  activeNav?: 'home' | 'project-dashboard' | 'project-workspace' | 'library' | 'settings';
  user: SidebarUser;
  onUserMenuClick?: () => void;
  onProjectSwitchClick?: () => void;
}

const DOT_ICON_MAP: Record<SidebarStatusDot, string> = {
  'in-progress': '/assets/icons/dot-in-progress.svg',
  'in-review': '/assets/icons/dot-in-review.svg',
  completed: '/assets/icons/dot-completed.svg',
  'not-started': '/assets/icons/dot-not-started.svg',
};

/**
 * Exact Figma component: Sidebar (nodes 56:1285 Project view & 56:1428 Home view)
 * Hierarchy: Platform -> Clients -> Projects -> Categories -> Modules
 * The 7 SDLC phases are NEVER the sidebar.
 */
export function Sidebar({
  mode,
  projects = [],
  activeProject,
  categories = [],
  activeNav = 'home',
  user,
  onUserMenuClick,
  onProjectSwitchClick,
}: SidebarProps) {
  return (
    <aside className="flex min-h-screen w-[240px] shrink-0 flex-col justify-between border-r border-solid border-border bg-page px-[var(--space-24)] py-[var(--space-16)]">
      <div className="flex w-full flex-col items-start gap-[var(--space-8)] overflow-hidden">
        {/* Brand (node 56:1288 / 56:1431) */}
        <Link to="/" className="flex w-full flex-col items-start gap-[var(--space-4)]">
          <span className="font-title-24 w-full text-success-text">
            SDLC Command Center
          </span>
          <span className="font-ui-12 w-full text-secondary">
            PROJECT WORKSPACE
          </span>
        </Link>

        {mode === 'home' ? (
          <>
            {/* Home link (node 56:1434) */}
            <Link
              to="/"
              className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
                activeNav === 'home' ? 'bg-hover' : 'hover:bg-hover'
              }`}
            >
              <img
                src="/assets/icons/lucide-house.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0"
              />
              <span
                className={`font-ui text-[14px] leading-[20px] text-ink ${
                  activeNav === 'home' ? 'font-medium' : 'font-normal'
                }`}
              >
                Home
              </span>
            </Link>

            {/* Projects group (node 56:1438) */}
            <div className="flex w-full flex-col items-start gap-[var(--space-4)]">
              <div className="flex h-[20px] w-full items-start pt-[var(--space-4)]">
                <span className="font-ui-12 whitespace-nowrap tracking-[0.04em] text-secondary">
                  PROJECTS
                </span>
              </div>
              {projects.length === 0 ? (
                <p className="font-ui-12 px-[var(--space-8)] py-[var(--space-8)] text-secondary">
                  No projects loaded yet
                </p>
              ) : (
                projects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={proj.to}
                    className={`flex w-full flex-col items-start rounded-control p-[var(--space-8)] transition-colors ${
                      proj.active ? 'bg-hover' : 'hover:bg-hover'
                    }`}
                  >
                    <span className="font-ui w-full text-[14px] font-medium leading-[20px] text-ink">
                      {proj.name}
                    </span>
                    <span className="font-ui-12 w-full text-secondary">
                      {proj.clientName}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </>
        ) : (
          <>
            {/* Project switcher (node 56:1291) */}
            <button
              type="button"
              onClick={onProjectSwitchClick}
              className="flex h-[56px] w-full items-center gap-[var(--space-4)] rounded-control border border-solid border-border bg-page px-[var(--space-8)] text-left transition-colors hover:bg-hover"
            >
              <span className="flex min-w-0 flex-1 flex-col items-start">
                <span className="font-ui w-full truncate text-[14px] font-medium leading-[20px] text-ink">
                  {activeProject?.name ?? 'Select project'}
                </span>
                <span className="font-ui-12 w-full truncate text-secondary">
                  {activeProject?.clientName ?? ''}
                </span>
              </span>
              <img
                src="/assets/icons/lucide-chevron-down.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </button>

            {/* Project navigation (node 56:1297) */}
            <div className="flex w-full flex-col items-start">
              <Link
                to="/"
                className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
                  activeNav === 'project-dashboard' ? 'bg-hover' : 'hover:bg-hover'
                }`}
              >
                <img
                  src="/assets/icons/lucide-layout-dashboard.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
                <span
                  className={`font-ui text-[14px] leading-[20px] text-ink ${
                    activeNav === 'project-dashboard' ? 'font-medium' : 'font-normal'
                  }`}
                >
                  Project dashboard
                </span>
              </Link>
              <Link
                to="/"
                className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
                  activeNav === 'project-workspace' ? 'bg-hover' : 'hover:bg-hover'
                }`}
              >
                <img
                  src="/assets/icons/lucide-folder.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
                <span
                  className={`font-ui text-[14px] leading-[20px] text-ink ${
                    activeNav === 'project-workspace' ? 'font-medium' : 'font-normal'
                  }`}
                >
                  Project workspace
                </span>
              </Link>
            </div>

            {/* Category -> Module tree (node 56:1309) */}
            <div className="flex w-full flex-col items-start gap-[var(--space-4)]">
              {categories.map((cat) => (
                <div key={cat.id} className="flex w-full flex-col items-start">
                  <div className="flex h-[20px] w-full items-start pt-[var(--space-4)]">
                    <span className="font-ui-12 whitespace-nowrap tracking-[0.04em] text-secondary uppercase">
                      {cat.name}
                    </span>
                  </div>
                  {cat.modules.map((mod) => (
                    <Link
                      key={mod.id}
                      to={mod.to}
                      className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
                        mod.active ? 'bg-hover' : 'hover:bg-hover'
                      }`}
                    >
                      <span
                        className={`min-w-0 flex-1 truncate font-ui text-[14px] leading-[20px] text-ink ${
                          mod.active ? 'font-medium' : 'font-normal'
                        }`}
                      >
                        {mod.name}
                      </span>
                      {mod.alertCount && mod.alertCount > 0 ? (
                        <CountBadge count={mod.alertCount} />
                      ) : null}
                      {mod.statusDot ? (
                        <img
                          src={DOT_ICON_MAP[mod.statusDot]}
                          alt=""
                          width={8}
                          height={8}
                          className="shrink-0"
                        />
                      ) : null}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Pinned utilities (node 56:1409 / 56:1457) */}
      <div className="flex w-full flex-col items-start gap-[var(--space-8)]">
        <div className="flex w-full flex-col items-start">
          <Link
            to="/library"
            className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
              activeNav === 'library' ? 'bg-hover' : 'hover:bg-hover'
            }`}
          >
            <img
              src="/assets/icons/lucide-files.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <span className="font-ui text-[14px] font-normal leading-[20px] text-ink">
              Document library
            </span>
          </Link>
          <Link
            to="/settings"
            className={`flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control px-[var(--space-8)] transition-colors ${
              activeNav === 'settings' ? 'bg-hover' : 'hover:bg-hover'
            }`}
          >
            <img
              src="/assets/icons/lucide-settings.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <span className="font-ui text-[14px] font-normal leading-[20px] text-ink">
              Settings
            </span>
          </Link>
        </div>

        <div className="h-px w-full bg-border" />

        <button
          type="button"
          onClick={onUserMenuClick}
          className="flex h-[40px] w-full items-center gap-[var(--space-8)] rounded-control text-left transition-colors hover:bg-hover"
        >
          <Avatar initials={user.initials} />
          <span className="flex min-w-0 flex-1 flex-col items-start">
            <span className="font-ui w-full truncate text-[14px] font-medium leading-[20px] text-ink">
              {user.name}
            </span>
            <span className="font-ui-12 w-full truncate text-secondary">
              {user.roleLabel}
            </span>
          </span>
          <img
            src="/assets/icons/lucide-chevron-down.svg"
            alt=""
            width={16}
            height={16}
            className="shrink-0"
          />
        </button>
      </div>
    </aside>
  );
}
