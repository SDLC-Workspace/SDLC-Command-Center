import { describe, expect, it } from 'vitest';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, INTERNAL_ONLY_TABS, type PhaseName, type ProjectRole } from './policy.js';

function makeIdentity(role: 'platform_admin' | ProjectRole): EffectiveIdentity {
  if (role === 'platform_admin') {
    return {
      userId: 'u-admin',
      persona: null,
      isPlatformAdmin: true,
      actingAs: false,
      uiMode: 'team',
    };
  }
  const client = role === 'client_approver' || role === 'client_viewer';
  return {
    userId: `u-${role}`,
    persona: {
      id: `p-${role}`,
      code: role.toUpperCase(),
      displayName: role,
      organisationName: client ? 'PepsiCo' : 'IBM',
      jobTitle: role,
      platformSide: client ? 'client' : 'vendor',
      defaultRoleLabel: role,
    },
    isPlatformAdmin: false,
    actingAs: false,
    uiMode: client ? 'client' : 'team',
  };
}

const ALL_ROLES: Array<'platform_admin' | ProjectRole> = [
  'platform_admin',
  'project_manager',
  'developer',
  'tester',
  'designer',
  'client_approver',
  'client_viewer',
];

const ALL_PHASES: PhaseName[] = [
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
];

describe('POLICY MATRIX (ARCHITECTURE §19.2)', () => {
  const resFor = (role: 'platform_admin' | ProjectRole, extra = {}) => ({
    projectRole: role === 'platform_admin' ? null : role,
    ...extra,
  });

  it('clients.manage: Admin only', () => {
    for (const r of ALL_ROLES) {
      expect(can(makeIdentity(r), 'clients.manage', resFor(r)), r).toBe(r === 'platform_admin');
    }
  });

  it('structure.edit, criteria.customize, approval.request: Admin and PM only', () => {
    for (const action of ['structure.edit', 'criteria.customize', 'approval.request'] as const) {
      for (const r of ALL_ROLES) {
        expect(can(makeIdentity(r), action, resFor(r)), `${action}:${r}`).toBe(
          r === 'platform_admin' || r === 'project_manager'
        );
      }
    }
  });

  it('project.view and module.view: all 7 roles (denied if moduleRestricted & not allowed)', () => {
    for (const r of ALL_ROLES) {
      expect(can(makeIdentity(r), 'project.view', resFor(r)), `project.view:${r}`).toBe(true);
      expect(can(makeIdentity(r), 'module.view', resFor(r, { moduleRestricted: true, moduleAllowed: true })), `allowed:${r}`).toBe(true);
      expect(can(makeIdentity(r), 'module.view', resFor(r, { moduleRestricted: true, moduleAllowed: false })), `blocked:${r}`).toBe(
        r === 'platform_admin'
      );
    }
  });

  it('internal.view, alert.lifecycle, document.generate, members.view: team only (never clients)', () => {
    for (const action of ['internal.view', 'alert.lifecycle', 'document.generate', 'members.view'] as const) {
      for (const r of ALL_ROLES) {
        const expected = r !== 'client_approver' && r !== 'client_viewer';
        expect(can(makeIdentity(r), action, resFor(r)), `${action}:${r}`).toBe(expected);
      }
    }
  });

  it('alert.share: Admin and PM only', () => {
    for (const r of ALL_ROLES) {
      expect(can(makeIdentity(r), 'alert.share', resFor(r)), r).toBe(
        r === 'platform_admin' || r === 'project_manager'
      );
    }
  });

  it('audit.view: Admin and PM only', () => {
    for (const r of ALL_ROLES) {
      expect(can(makeIdentity(r), 'audit.view', resFor(r)), r).toBe(
        r === 'platform_admin' || r === 'project_manager'
      );
    }
  });

  it('task.update & criterion.toggle: every role × every phase', () => {
    for (const action of ['task.update', 'criterion.toggle'] as const) {
      for (const r of ALL_ROLES) {
        for (const phase of ALL_PHASES) {
          const expected =
            r === 'platform_admin' ||
            r === 'project_manager' ||
            (r === 'developer' && phase === 'development') ||
            (r === 'tester' && phase === 'testing') ||
            (r === 'designer' && phase === 'design');
          expect(can(makeIdentity(r), action, resFor(r, { phase })), `${action}:${r}:${phase}`).toBe(expected);
        }
      }
    }
  });

  it('approval.decide: strictly per §19.2 (Admin -, PM planning/deployment, Client Approver 5 phases)', () => {
    for (const r of ALL_ROLES) {
      for (const phase of ALL_PHASES) {
        let expected = false;
        if (r === 'project_manager') expected = phase === 'planning' || phase === 'deployment';
        if (r === 'client_approver') {
          expected =
            phase === 'planning' ||
            phase === 'analysis' ||
            phase === 'design' ||
            phase === 'testing' ||
            phase === 'deployment';
        }
        expect(can(makeIdentity(r), 'approval.decide', resFor(r, { phase })), `approve:${r}:${phase}`).toBe(expected);
      }
    }
  });

  it('comment.create: shared allowed for all; internal denied for clients', () => {
    for (const r of ALL_ROLES) {
      expect(can(makeIdentity(r), 'comment.create', resFor(r, { visibility: 'shared' })), `shared:${r}`).toBe(true);
      const expectedInternal = r !== 'client_approver' && r !== 'client_viewer';
      expect(can(makeIdentity(r), 'comment.create', resFor(r, { visibility: 'internal' })), `internal:${r}`).toBe(
        expectedInternal
      );
    }
  });

  it('document.view & phase.tab.view: clients see only shared items and non-internal tabs', () => {
    for (const r of ALL_ROLES) {
      const client = r === 'client_approver' || r === 'client_viewer';
      expect(can(makeIdentity(r), 'document.view', resFor(r, { visibility: 'shared' })), `docShared:${r}`).toBe(true);
      expect(can(makeIdentity(r), 'document.view', resFor(r, { visibility: 'internal' })), `docInt:${r}`).toBe(!client);
      expect(can(makeIdentity(r), 'phase.tab.view', resFor(r, { tabKey: 'overview' })), `tabOverview:${r}`).toBe(true);
      for (const tab of INTERNAL_ONLY_TABS) {
        expect(can(makeIdentity(r), 'phase.tab.view', resFor(r, { tabKey: tab })), `tab:${tab}:${r}`).toBe(!client);
      }
    }
  });
});
