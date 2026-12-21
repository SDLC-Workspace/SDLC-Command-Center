import type { WorkStatus } from '../seed/normalize.js';

/**
 * Pure calculation module matching D-57 demo formulas and HELIUM_STEP_04_SEED_PIPELINE §4.
 * No database calls, no real system clock (always accepts explicit demoDate YYYY-MM-DD).
 */

export type MaintenanceHealth = 'Healthy' | 'Attention' | 'Critical';

export interface PhaseCalcInput {
  phaseNo: number; // 1..7
  status: WorkStatus;
  plannedEnd: string | null; // YYYY-MM-DD
  criteriaMet: number;
  criteriaTotal?: number; // default 4
}

export interface TaskCalcInput {
  code: string;
  moduleCode: string | null;
  status: WorkStatus;
  dueDate: string | null; // YYYY-MM-DD
}

export interface AlertCalcInput {
  moduleCode: string | null;
  severity: 'low' | 'medium' | 'high';
  status: 'open' | 'acknowledged' | 'snoozed' | 'resolved';
}

export interface ModuleCalcInput {
  code: string;
  categoryCode: string | null;
  phases: PhaseCalcInput[]; // 7 phases
  tasks: TaskCalcInput[];
  alerts: AlertCalcInput[];
}

export function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

/** Phase progress for phases 1..6 = criteria met / 4 (as 0..100). */
export function calcPhaseProgress(criteriaMet: number, criteriaTotal = 4): number {
  if (criteriaTotal <= 0) return 0;
  return (criteriaMet / criteriaTotal) * 100;
}

/** Module progress = total criteria met over phases 1..6 divided by 24 (as 0..100). */
export function calcModuleProgress(phases: PhaseCalcInput[]): number {
  const buildPhases = phases.filter((p) => p.phaseNo >= 1 && p.phaseNo <= 6);
  const metSum = buildPhases.reduce((acc, p) => acc + p.criteriaMet, 0);
  const totalSum = buildPhases.reduce((acc, p) => acc + (p.criteriaTotal ?? 4), 0);
  if (totalSum === 0) return 0;
  return (metSum / totalSum) * 100;
}

/** Maintenance health from 4 checks: 4 = Healthy, 3 = Attention, <=2 = Critical. */
export function calcMaintenanceHealth(criteriaMet: number): MaintenanceHealth {
  if (criteriaMet >= 4) return 'Healthy';
  if (criteriaMet === 3) return 'Attention';
  return 'Critical';
}

/** Category progress = simple mean of its modules' progress. */
export function calcCategoryProgress(moduleProgressValues: number[]): number {
  if (moduleProgressValues.length === 0) return 0;
  return moduleProgressValues.reduce((a, b) => a + b, 0) / moduleProgressValues.length;
}

/** Project progress = simple mean of all non-archived modules' progress. */
export function calcProjectProgress(moduleProgressValues: number[]): number {
  if (moduleProgressValues.length === 0) return 0;
  return moduleProgressValues.reduce((a, b) => a + b, 0) / moduleProgressValues.length;
}

/** Phase 1..6 with planned_end < demoDate and status != completed. */
export function isPhaseDelayed(phase: PhaseCalcInput, demoDate: string): boolean {
  if (phase.phaseNo < 1 || phase.phaseNo > 6) return false;
  if (phase.status === 'completed') return false;
  if (!phase.plannedEnd) return false;
  return phase.plannedEnd < demoDate;
}

/** Task due < demoDate and status not completed or on_hold. */
export function isTaskOverdue(task: TaskCalcInput, demoDate: string): boolean {
  if (task.status === 'completed' || task.status === 'on_hold') return false;
  if (!task.dueDate) return false;
  return task.dueDate < demoDate;
}

/**
 * Module At Risk = NOT delayed (no delayed phase 1..6) AND
 * (any phase/task blocked OR any overdue open task OR any open High alert on module).
 */
export function isModuleAtRisk(mod: ModuleCalcInput, demoDate: string): boolean {
  const anyPhaseDelayed = mod.phases.some((p) => isPhaseDelayed(p, demoDate));
  if (anyPhaseDelayed) return false;

  const anyBlockedPhase = mod.phases.some((p) => p.status === 'blocked');
  const anyBlockedTask = mod.tasks.some((t) => t.status === 'blocked');
  const anyOverdueTask = mod.tasks.some((t) => isTaskOverdue(t, demoDate));
  const anyOpenHighAlert = mod.alerts.some(
    (a) => a.status !== 'resolved' && a.severity === 'high'
  );
  return anyBlockedPhase || anyBlockedTask || anyOverdueTask || anyOpenHighAlert;
}

/** Phase-wise progress across all modules: average progress for each phase 1..6. */
export function calcPhaseWiseProgress(modules: ModuleCalcInput[]): number[] {
  const out: number[] = [];
  for (let ph = 1; ph <= 6; ph++) {
    const vals: number[] = [];
    for (const m of modules) {
      const p = m.phases.find((x) => x.phaseNo === ph);
      if (p) vals.push(calcPhaseProgress(p.criteriaMet, p.criteriaTotal ?? 4));
    }
    out.push(vals.length === 0 ? 0 : vals.reduce((a, b) => a + b, 0) / vals.length);
  }
  return out;
}
