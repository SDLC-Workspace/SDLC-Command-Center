import type { EffectiveIdentity } from '../../plugins/auth.js';

export type RoleName =
  | 'platform_admin'
  | 'project_manager'
  | 'developer'
  | 'tester'
  | 'designer'
  | 'client_approver'
  | 'client_viewer';

export type ProjectRole = Exclude<RoleName, 'platform_admin'>;

export type PhaseName =
  | 'planning'
  | 'analysis'
  | 'design'
  | 'development'
  | 'testing'
  | 'deployment'
  | 'maintenance';

export type PolicyAction =
  | 'project.view'
  | 'module.view'
  | 'phase.tab.view'
  | 'internal.view'
  | 'task.update'
  | 'criterion.toggle'
  | 'approval.request'
  | 'approval.decide'
  | 'comment.create'
  | 'alert.lifecycle'
  | 'alert.share'
  | 'audit.view'
  | 'members.view'
  | 'invitations.manage'
  | 'document.view'
  | 'clients.manage'
  | 'structure.edit'
  | 'criteria.customize'
  | 'document.generate';

export interface PolicyResource {
  projectRole?: ProjectRole | null;
  phase?: PhaseName;
  tabKey?: string;
  visibility?: 'internal' | 'shared';
  moduleRestricted?: boolean;
  moduleAllowed?: boolean;
  extraOwnPhases?: PhaseName[];
  sharedWithClient?: boolean;
}

export interface ResourcePermissions {
  canEdit: boolean;
  canApprove: boolean;
  canComment: boolean;
  canCommentInternal: boolean;
  canShare: boolean;
  canViewInternal: boolean;
}

export const INTERNAL_ONLY_TABS = new Set([
  'budget',
  'defects',
  'risks',
  'alerts',
  'code_and_builds',
  'internal_discussion',
  'monitoring',
  'incidents',
  'change_requests',
]);

const DEFAULT_OWN_PHASES: Partial<Record<ProjectRole, PhaseName[]>> = {
  developer: ['development'],
  tester: ['testing'],
  designer: ['design'],
};

const CLIENT_APPROVAL_PHASES = new Set<PhaseName>([
  'planning',
  'analysis',
  'design',
  'testing',
  'deployment',
]);

const PM_APPROVAL_PHASES = new Set<PhaseName>(['planning', 'deployment']);

export function isClientRole(role: RoleName | null | undefined): boolean {
  return role === 'client_approver' || role === 'client_viewer';
}

export function effectiveRoleForProject(
  identity: EffectiveIdentity,
  projectRole?: ProjectRole | null
): RoleName | null {
  if (identity.isPlatformAdmin && !identity.actingAs && !identity.persona) {
    return 'platform_admin';
  }
  return projectRole ?? null;
}

function isOwnPhase(role: RoleName, phase?: PhaseName, extraOwnPhases: PhaseName[] = []): boolean {
  if (!phase) return false;
  if (extraOwnPhases.includes(phase)) return true;
  const defaults = DEFAULT_OWN_PHASES[role as ProjectRole];
  return defaults ? defaults.includes(phase) : false;
}

/**
 * Pure RBAC policy function matching ARCHITECTURE.md §19.2 strictly.
 * Note: Platform Admin (no persona) has full management access, and per §19.2 row 6
 * does NOT approve/acknowledge phases directly (must switch to PM or Client Approver persona).
 */
export function can(
  identity: EffectiveIdentity,
  action: PolicyAction,
  resource: PolicyResource = {}
): boolean {
  const role = effectiveRoleForProject(identity, resource.projectRole);
  if (!role) return false;

  // Enforce module restriction when checking module-scoped resources
  if (role !== 'platform_admin' && resource.moduleRestricted && resource.moduleAllowed === false) {
    return false;
  }

  const client = isClientRole(role);

  switch (action) {
    case 'clients.manage':
      return role === 'platform_admin';

    case 'structure.edit':
    case 'criteria.customize':
    case 'approval.request':
    case 'invitations.manage':
      return role === 'platform_admin' || role === 'project_manager';

    case 'project.view':
    case 'module.view':
      return true;

    case 'internal.view':
      return !client;

    case 'phase.tab.view': {
      if (client && resource.tabKey && INTERNAL_ONLY_TABS.has(resource.tabKey)) {
        return false;
      }
      return true;
    }

    case 'task.update':
    case 'criterion.toggle': {
      if (role === 'platform_admin' || role === 'project_manager') return true;
      if (role === 'developer' || role === 'tester' || role === 'designer') {
        return isOwnPhase(role, resource.phase, resource.extraOwnPhases);
      }
      return false;
    }

    case 'approval.decide': {
      // Strictly follows ARCHITECTURE.md §19.2 row 6:
      // Platform Admin = '-' (must act as PM / Client Approver), PM = Planning & Deployment,
      // Client Approver = Analysis, Design, Testing, Planning (ack), Deployment (ack).
      if (!resource.phase) return false;
      if (role === 'project_manager') {
        return PM_APPROVAL_PHASES.has(resource.phase);
      }
      if (role === 'client_approver') {
        return CLIENT_APPROVAL_PHASES.has(resource.phase);
      }
      return false;
    }

    case 'comment.create': {
      const vis = resource.visibility ?? 'internal';
      if (vis === 'shared') return true;
      return !client;
    }

    case 'alert.lifecycle':
      return !client;

    case 'alert.share':
      return role === 'platform_admin' || role === 'project_manager';

    case 'document.generate':
      return !client;

    case 'audit.view':
      return role === 'platform_admin' || role === 'project_manager';

    case 'members.view':
      return !client;

    case 'document.view': {
      if (client) {
        return resource.visibility === 'shared' || resource.sharedWithClient === true;
      }
      return true;
    }
  }
}

export function getResourcePermissions(
  identity: EffectiveIdentity,
  resource: PolicyResource
): ResourcePermissions {
  return {
    canEdit: can(identity, 'task.update', resource),
    canApprove: can(identity, 'approval.decide', resource),
    canComment: can(identity, 'comment.create', { ...resource, visibility: 'shared' }),
    canCommentInternal: can(identity, 'comment.create', { ...resource, visibility: 'internal' }),
    canShare: can(identity, 'alert.share', resource),
    canViewInternal: can(identity, 'internal.view', resource),
  };
}
