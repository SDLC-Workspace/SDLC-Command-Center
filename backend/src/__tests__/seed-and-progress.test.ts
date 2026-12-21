import { describe, expect, it } from 'vitest';
import { computeAlertFingerprint } from '../modules/alerts/fingerprint.js';
import {
  calcCategoryProgress,
  calcMaintenanceHealth,
  calcModuleProgress,
  calcPhaseProgress,
  calcProjectProgress,
  isModuleAtRisk,
  isPhaseDelayed,
  isTaskOverdue,
} from '../modules/progress/calc.js';
import {
  dateToUtcStartIso,
  normalizeAlertState,
  normalizePhaseFromOneIndexed,
  normalizePhaseFromZeroIndexed,
  normalizeStatus,
  normalizeTaskCode,
  normalizeVisibility,
} from '../modules/seed/normalize.js';

describe('seed normalization helpers', () => {
  it('normalizes 0-indexed and 1-indexed phase numbers accurately', () => {
    expect(normalizePhaseFromZeroIndexed(0)).toEqual({ phaseNo: 1, phase: 'planning' });
    expect(normalizePhaseFromZeroIndexed(4)).toEqual({ phaseNo: 5, phase: 'testing' });
    expect(normalizePhaseFromZeroIndexed(6)).toEqual({ phaseNo: 7, phase: 'maintenance' });
    expect(() => normalizePhaseFromZeroIndexed(7)).toThrow();
    expect(() => normalizePhaseFromZeroIndexed(-1)).toThrow();

    expect(normalizePhaseFromOneIndexed(1)).toEqual({ phaseNo: 1, phase: 'planning' });
    expect(normalizePhaseFromOneIndexed(7)).toEqual({ phaseNo: 7, phase: 'maintenance' });
    expect(() => normalizePhaseFromOneIndexed(0)).toThrow();
    expect(() => normalizePhaseFromOneIndexed(8)).toThrow();
  });

  it('normalizes task codes to PCW-T###', () => {
    expect(normalizeTaskCode('T070')).toBe('PCW-T070');
    expect(normalizeTaskCode('pcw-t080')).toBe('PCW-T080');
    expect(() => normalizeTaskCode('BAD-1')).toThrow();
  });

  it('maps exact D-46 statuses and fails loudly on unknown strings', () => {
    expect(normalizeStatus('Not Started')).toBe('not_started');
    expect(normalizeStatus('To Do')).toBe('to_do');
    expect(normalizeStatus('In Progress')).toBe('in_progress');
    expect(normalizeStatus('Under Review')).toBe('under_review');
    expect(normalizeStatus('In review')).toBe('under_review');
    expect(normalizeStatus('Blocked')).toBe('blocked');
    expect(normalizeStatus('Completed')).toBe('completed');
    expect(normalizeStatus('On Hold')).toBe('on_hold');
    expect(() => normalizeStatus('Done')).toThrow();
    expect(() => normalizeStatus('Banana')).toThrow();
  });

  it('maps visibility, alert state, and UTC midnight dates', () => {
    expect(normalizeVisibility('Client-visible')).toBe('shared');
    expect(normalizeVisibility('Internal')).toBe('internal');
    expect(() => normalizeVisibility('public')).toThrow();
    expect(normalizeAlertState('Assigned')).toBe('open');
    expect(normalizeAlertState('Snoozed')).toBe('snoozed');
    expect(dateToUtcStartIso('2026-12-11')).toBe('2026-12-11T00:00:00.000Z');
  });
});

describe('alert fingerprint', () => {
  it('is deterministic and order-independent', () => {
    const a = computeAlertFingerprint('REQUIREMENT_WITHOUT_TEST', ['FR-NEWS-05', 'FR-HOME-01']);
    const b = computeAlertFingerprint('requirement_without_test', ['fr-home-01', 'FR-NEWS-05', 'FR-NEWS-05']);
    expect(a).toBe(b);
    expect(a).toHaveLength(64);
  });

  it('differs across rule keys and throws on empty inputs', () => {
    const a = computeAlertFingerprint('PR_IDLE', ['PROD-P4']);
    const b = computeAlertFingerprint('PHASE_BEHIND_PLAN', ['PROD-P4']);
    expect(a).not.toBe(b);
    expect(() => computeAlertFingerprint('', ['A'])).toThrow();
    expect(() => computeAlertFingerprint('PR_IDLE', [])).toThrow();
  });
});

describe('progress and flag calculations (D-57)', () => {
  const demoDate = '2026-12-11';

  it('computes phase, module, category, project progress and maintenance health', () => {
    expect(calcPhaseProgress(3)).toBe(75);
    expect(calcModuleProgress([
      { phaseNo: 1, status: 'completed', plannedEnd: '2026-06-01', criteriaMet: 4 },
      { phaseNo: 2, status: 'completed', plannedEnd: '2026-07-01', criteriaMet: 4 },
      { phaseNo: 3, status: 'completed', plannedEnd: '2026-08-01', criteriaMet: 4 },
      { phaseNo: 4, status: 'in_progress', plannedEnd: '2027-01-01', criteriaMet: 2 },
      { phaseNo: 5, status: 'not_started', plannedEnd: '2027-02-01', criteriaMet: 0 },
      { phaseNo: 6, status: 'not_started', plannedEnd: '2027-03-01', criteriaMet: 0 },
      { phaseNo: 7, status: 'not_started', plannedEnd: null, criteriaMet: 0 },
    ])).toBeCloseTo((14 / 24) * 100, 5);
    expect(calcCategoryProgress([100, 50])).toBe(75);
    expect(calcProjectProgress([100, 50, 75])).toBe(75);
    expect(calcMaintenanceHealth(4)).toBe('Healthy');
    expect(calcMaintenanceHealth(3)).toBe('Attention');
    expect(calcMaintenanceHealth(2)).toBe('Critical');
  });

  it('computes Delayed, Overdue, and At Risk flags against explicit demo date', () => {
    expect(isPhaseDelayed({ phaseNo: 4, status: 'in_progress', plannedEnd: '2026-12-10', criteriaMet: 2 }, demoDate)).toBe(true);
    expect(isPhaseDelayed({ phaseNo: 4, status: 'completed', plannedEnd: '2026-12-10', criteriaMet: 4 }, demoDate)).toBe(false);
    expect(isPhaseDelayed({ phaseNo: 7, status: 'in_progress', plannedEnd: '2026-12-01', criteriaMet: 3 }, demoDate)).toBe(false);

    expect(isTaskOverdue({ code: 'PCW-T070', moduleCode: 'NEWS', status: 'in_progress', dueDate: '2026-12-10' }, demoDate)).toBe(true);
    expect(isTaskOverdue({ code: 'PCW-T071', moduleCode: 'NEWS', status: 'on_hold', dueDate: '2026-12-01' }, demoDate)).toBe(false);
    expect(isTaskOverdue({ code: 'PCW-T072', moduleCode: 'NEWS', status: 'completed', dueDate: '2026-12-01' }, demoDate)).toBe(false);

    // Delayed module is NOT also flagged At Risk
    expect(isModuleAtRisk({
      code: 'SUST',
      categoryCode: 'CAT-01',
      phases: [{ phaseNo: 4, status: 'in_progress', plannedEnd: '2026-12-01', criteriaMet: 1 }],
      tasks: [{ code: 'T1', moduleCode: 'SUST', status: 'blocked', dueDate: '2026-12-01' }],
      alerts: [{ moduleCode: 'SUST', severity: 'high', status: 'open' }],
    }, demoDate)).toBe(false);

    // Non-delayed module with open High alert IS At Risk
    expect(isModuleAtRisk({
      code: 'NEWS',
      categoryCode: 'CAT-02',
      phases: [{ phaseNo: 5, status: 'in_progress', plannedEnd: '2027-01-01', criteriaMet: 2 }],
      tasks: [],
      alerts: [{ moduleCode: 'NEWS', severity: 'high', status: 'open' }],
    }, demoDate)).toBe(true);
  });
});
