import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { isClientRole, type PhaseName, type ProjectRole } from './policy.js';

export interface MembershipScopeRecord {
  projectId: string;
  role: string;
  moduleRestricted: boolean;
  phaseRights: unknown;
  moduleAccess: Array<{ moduleId: string }>;
}

export interface ScopeLookupDb {
  projectMember: {
    findMany: (args: {
      where: { personId: string; status: string };
      select: {
        projectId: true;
        role: true;
        moduleRestricted: true;
        phaseRights: true;
        moduleAccess: { select: { moduleId: true } };
      };
    }) => Promise<MembershipScopeRecord[]>;
  };
}

export interface ProjectAccessInfo {
  role: ProjectRole;
  isClient: boolean;
  moduleRestricted: boolean;
  allowedModuleIds: Set<string> | null;
  extraOwnPhases: PhaseName[];
}

export interface AccessScope {
  identity: EffectiveIdentity;
  isAdminNoPersona: boolean;
  memberships: Map<string, ProjectAccessInfo>;
  accessibleProjectIds: () => string[] | null; // null = all projects (admin no persona)
  hasProject: (projectId: string) => boolean;
  assertProject: (projectId: string) => ProjectAccessInfo | null; // throws 403 if denied
  roleFor: (projectId: string) => ProjectRole | null;
  isClientFor: (projectId: string) => boolean;
  allowedModulesFor: (projectId: string) => Set<string> | null; // null = all modules
  canViewModule: (projectId: string, moduleId: string | null) => boolean;
  visibilityFilter: (projectId: string) => { visibility?: 'shared' };
  alertVisibilityFilter: (projectId: string) => { sharedWithClient?: true };
  extraOwnPhasesFor: (projectId: string) => PhaseName[];
}

const VALID_PHASES = new Set<PhaseName>([
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
]);

function parseExtraOwnPhases(raw: unknown): PhaseName[] {
  if (!raw || typeof raw !== 'object') return [];
  const obj = raw as Record<string, unknown>;
  const list = Array.isArray(obj.ownPhases) ? obj.ownPhases : [];
  return list.filter((p): p is PhaseName => typeof p === 'string' && VALID_PHASES.has(p as PhaseName));
}

/**
 * Single centralized scoping & visibility layer (Step 5B §3).
 * Every repository MUST resolve AccessScope once per request and apply its filters.
 */
export async function resolveAccessScope(
  db: ScopeLookupDb,
  identity: EffectiveIdentity
): Promise<AccessScope> {
  const isAdminNoPersona = identity.isPlatformAdmin && !identity.actingAs && !identity.persona;
  const memberships = new Map<string, ProjectAccessInfo>();

  if (!isAdminNoPersona && identity.persona) {
    const rows = await db.projectMember.findMany({
      where: { personId: identity.persona.id, status: 'active' },
      select: {
        projectId: true,
        role: true,
        moduleRestricted: true,
        phaseRights: true,
        moduleAccess: { select: { moduleId: true } },
      },
    });
    for (const r of rows) {
      const role = r.role as ProjectRole;
      memberships.set(r.projectId, {
        role,
        isClient: isClientRole(role),
        moduleRestricted: r.moduleRestricted,
        allowedModuleIds: r.moduleRestricted ? new Set(r.moduleAccess.map((m) => m.moduleId)) : null,
        extraOwnPhases: parseExtraOwnPhases(r.phaseRights),
      });
    }
  }

  const hasProject = (projectId: string) => isAdminNoPersona || memberships.has(projectId);

  const assertProject = (projectId: string): ProjectAccessInfo | null => {
    if (isAdminNoPersona) return null;
    const info = memberships.get(projectId);
    if (!info) {
      throw new AppError(404, 'not_found', 'Resource not found.');
    }
    return info;
  };

  const isClientFor = (projectId: string): boolean => {
    if (isAdminNoPersona) return false;
    return memberships.get(projectId)?.isClient ?? true;
  };

  const allowedModulesFor = (projectId: string): Set<string> | null => {
    if (isAdminNoPersona) return null;
    return memberships.get(projectId)?.allowedModuleIds ?? null;
  };

  const canViewModule = (projectId: string, moduleId: string | null): boolean => {
    if (isAdminNoPersona) return true;
    const info = memberships.get(projectId);
    if (!info) return false;
    if (!info.moduleRestricted) return true;
    if (!moduleId) return false;
    return info.allowedModuleIds?.has(moduleId) ?? false;
  };

  return {
    identity,
    isAdminNoPersona,
    memberships,
    accessibleProjectIds: () => (isAdminNoPersona ? null : [...memberships.keys()]),
    hasProject,
    assertProject,
    roleFor: (projectId: string) => (isAdminNoPersona ? null : (memberships.get(projectId)?.role ?? null)),
    isClientFor,
    allowedModulesFor,
    canViewModule,
    visibilityFilter: (projectId: string) => (isClientFor(projectId) ? { visibility: 'shared' } : {}),
    alertVisibilityFilter: (projectId: string) => (isClientFor(projectId) ? { sharedWithClient: true } : {}),
    extraOwnPhasesFor: (projectId: string) =>
      isAdminNoPersona ? [] : (memberships.get(projectId)?.extraOwnPhases ?? []),
  };
}

export function assertFoundOrNotFound<T>(item: T | null | undefined, message = 'Resource not found.'): T {
  if (item === null || item === undefined) {
    throw new AppError(404, 'not_found', message);
  }
  return item;
}
