import {
  calcCategoryProgress,
  calcMaintenanceHealth,
  calcModuleProgress,
  calcPhaseProgress,
  calcPhaseWiseProgress,
  calcProjectProgress,
  isModuleAtRisk,
  isPhaseDelayed,
  isTaskOverdue,
  round1,
  type ModuleCalcInput,
} from './calc.js';
import type { WorkStatus } from '../seed/normalize.js';

export interface RawPhaseRow {
  id: string;
  code: string | null;
  moduleId: string | null;
  phase: string;
  phaseNo: number;
  status: string;
  plannedStart: Date | null;
  plannedEnd: Date | null;
  actualStart: Date | null;
  actualEnd: Date | null;
  criteriaMet: number;
  criteriaTotal: number;
}

export interface RawModuleRow {
  id: string;
  code: string | null;
  name: string;
  categoryId: string | null;
  categoryCode: string | null;
  categoryName: string | null;
  priority: string | null;
  targetReleaseCode: string | null;
  ownerName: string | null;
  sortOrder: number;
}

export interface RawTaskRow {
  id: string;
  code: string | null;
  moduleId: string | null;
  phaseInstanceId: string;
  status: string;
  dueDate: Date | null;
}

export interface RawAlertRow {
  id: string;
  moduleId: string | null;
  severity: string;
  status: string;
}

export interface ComputedPhaseSummary {
  id: string;
  code: string | null;
  phase: string;
  phaseNo: number;
  status: string;
  progress: number | null; // null for Maintenance (health instead)
  health: 'Healthy' | 'Attention' | 'Critical' | null;
  criteriaMet: number;
  criteriaTotal: number;
  tasksDone: number;
  tasksTotal: number;
  plannedStart: string | null;
  plannedEnd: string | null;
  actualStart: string | null;
  actualEnd: string | null;
  delayed: boolean;
  atRisk: boolean;
}

export interface ComputedModuleSummary {
  id: string;
  code: string | null;
  name: string;
  categoryId: string | null;
  categoryCode: string | null;
  categoryName: string | null;
  priority: string | null;
  targetReleaseCode: string | null;
  ownerName: string | null;
  progress: number;
  health: 'Healthy' | 'Attention' | 'Critical' | null;
  currentPhase: string;
  statusRollup: string;
  delayed: boolean;
  atRisk: boolean;
  blocked: boolean;
  openAlertCount: number;
  phases: ComputedPhaseSummary[];
}

export interface ComputedProjectRollup {
  projectProgress: number;
  projectProgressExact: number;
  phaseWiseProgress: Array<{ phase: string; phaseNo: number; progress: number }>;
  categoryRollups: Array<{ id: string; code: string | null; name: string; progress: number; moduleCount: number }>;
  modules: ComputedModuleSummary[];
  delayedPhases: Array<{ moduleId: string; moduleName: string; phaseId: string; phase: string }>;
  overdueTaskCodes: string[];
  blockedTaskCodes: string[];
  atRiskModuleCodes: string[];
  tasksByStatus: Record<string, number>;
}

const PHASE_ORDER = ['planning', 'analysis', 'design', 'development', 'testing', 'deployment'];

function toIsoDate(d: Date | null): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function pickCurrentPhase(phases: ComputedPhaseSummary[]): string {
  const blocked = phases.find((p) => p.status === 'blocked');
  if (blocked) return blocked.phase;
  const active = phases.find((p) => p.phaseNo <= 6 && (p.status === 'in_progress' || p.status === 'under_review'));
  if (active) return active.phase;
  const nextOpen = phases.find((p) => p.phaseNo <= 6 && p.status !== 'completed');
  if (nextOpen) return nextOpen.phase;
  return 'maintenance';
}

function pickStatusRollup(phases: ComputedPhaseSummary[]): string {
  if (phases.some((p) => p.status === 'blocked')) return 'blocked';
  if (phases.every((p) => p.phaseNo > 6 || p.status === 'completed')) return 'completed';
  if (phases.some((p) => p.phaseNo <= 6 && p.status === 'under_review')) return 'under_review';
  if (phases.some((p) => p.phaseNo <= 6 && p.status === 'in_progress')) return 'in_progress';
  if (phases.some((p) => p.phaseNo <= 6 && p.status === 'on_hold')) return 'on_hold';
  if (phases.some((p) => p.phaseNo <= 6 && p.status === 'to_do')) return 'to_do';
  return 'not_started';
}

/**
 * Pure batched rollup builder using calc.ts (D-57) and demoDate (D-50).
 * Always computes strictly from the rows passed in (already scoped/visibility-filtered!).
 */
export function buildProjectRollup(args: {
  demoDate: string;
  categories: Array<{ id: string; code: string | null; name: string }>;
  modules: RawModuleRow[];
  phases: RawPhaseRow[];
  tasks: RawTaskRow[];
  alerts: RawAlertRow[];
  includeAlertAtRisk: boolean;
}): ComputedProjectRollup {
  const { demoDate, categories, modules, phases, tasks, alerts, includeAlertAtRisk } = args;

  const phasesByModule = new Map<string, RawPhaseRow[]>();
  for (const ph of phases) {
    if (!ph.moduleId) continue;
    const arr = phasesByModule.get(ph.moduleId) ?? [];
    arr.push(ph);
    phasesByModule.set(ph.moduleId, arr);
  }
  const tasksByModule = new Map<string, RawTaskRow[]>();
  const tasksByPhase = new Map<string, RawTaskRow[]>();
  const tasksByStatus: Record<string, number> = {
    not_started: 0,
    to_do: 0,
    in_progress: 0,
    under_review: 0,
    blocked: 0,
    completed: 0,
    on_hold: 0,
  };
  const overdueTaskCodes: string[] = [];
  const blockedTaskCodes: string[] = [];

  for (const t of tasks) {
    tasksByStatus[t.status] = (tasksByStatus[t.status] ?? 0) + 1;
    if (t.status === 'blocked' && t.code) blockedTaskCodes.push(t.code);
    if (isTaskOverdue({ code: t.code ?? '', moduleCode: null, status: t.status as WorkStatus, dueDate: toIsoDate(t.dueDate) }, demoDate) && t.code) {
      overdueTaskCodes.push(t.code);
    }
    if (t.moduleId) {
      const mArr = tasksByModule.get(t.moduleId) ?? [];
      mArr.push(t);
      tasksByModule.set(t.moduleId, mArr);
    }
    const pArr = tasksByPhase.get(t.phaseInstanceId) ?? [];
    pArr.push(t);
    tasksByPhase.set(t.phaseInstanceId, pArr);
  }

  const alertsByModule = new Map<string, RawAlertRow[]>();
  for (const a of alerts) {
    if (!a.moduleId) continue;
    const arr = alertsByModule.get(a.moduleId) ?? [];
    arr.push(a);
    alertsByModule.set(a.moduleId, arr);
  }

  const modCalcInputs: ModuleCalcInput[] = [];
  const computedModules: ComputedModuleSummary[] = [];
  const delayedPhases: ComputedProjectRollup['delayedPhases'] = [];
  const atRiskModuleCodes: string[] = [];

  for (const m of modules) {
    const mPhasesRaw = (phasesByModule.get(m.id) ?? []).sort((a, b) => a.phaseNo - b.phaseNo);
    const mTasksRaw = tasksByModule.get(m.id) ?? [];
    const mAlertsRaw = alertsByModule.get(m.id) ?? [];

    const calcInput: ModuleCalcInput = {
      code: m.code ?? m.id,
      categoryCode: m.categoryCode,
      phases: mPhasesRaw.map((p) => ({
        phaseNo: p.phaseNo,
        status: p.status as WorkStatus,
        plannedEnd: toIsoDate(p.plannedEnd),
        criteriaMet: p.criteriaMet,
        criteriaTotal: p.criteriaTotal,
      })),
      tasks: mTasksRaw.map((t) => ({
        code: t.code ?? '',
        moduleCode: m.code,
        status: t.status as WorkStatus,
        dueDate: toIsoDate(t.dueDate),
      })),
      alerts: includeAlertAtRisk
        ? mAlertsRaw.map((a) => ({
            moduleCode: m.code,
            severity: a.severity as 'low' | 'medium' | 'high',
            status: a.status as 'open' | 'acknowledged' | 'snoozed' | 'resolved',
          }))
        : [],
    };
    modCalcInputs.push(calcInput);

    const modProgExact = calcModuleProgress(calcInput.phases);
    const modAtRisk = isModuleAtRisk(calcInput, demoDate);
    if (modAtRisk && m.code) atRiskModuleCodes.push(m.code);

    const phaseSummaries: ComputedPhaseSummary[] = mPhasesRaw.map((p) => {
      const pTasks = tasksByPhase.get(p.id) ?? [];
      const pCalc = {
        phaseNo: p.phaseNo,
        status: p.status as WorkStatus,
        plannedEnd: toIsoDate(p.plannedEnd),
        criteriaMet: p.criteriaMet,
        criteriaTotal: p.criteriaTotal,
      };
      const delayed = isPhaseDelayed(pCalc, demoDate);
      if (delayed) {
        delayedPhases.push({ moduleId: m.id, moduleName: m.name, phaseId: p.id, phase: p.phase });
      }
      const isMaint = p.phaseNo === 7;
      return {
        id: p.id,
        code: p.code,
        phase: p.phase,
        phaseNo: p.phaseNo,
        status: p.status,
        progress: isMaint ? null : round1(calcPhaseProgress(p.criteriaMet, p.criteriaTotal)),
        health: isMaint ? calcMaintenanceHealth(p.criteriaMet) : null,
        criteriaMet: p.criteriaMet,
        criteriaTotal: p.criteriaTotal,
        tasksDone: pTasks.filter((t) => t.status === 'completed').length,
        tasksTotal: pTasks.length,
        plannedStart: toIsoDate(p.plannedStart),
        plannedEnd: toIsoDate(p.plannedEnd),
        actualStart: toIsoDate(p.actualStart),
        actualEnd: toIsoDate(p.actualEnd),
        delayed,
        atRisk: !delayed && modAtRisk && (p.status === 'blocked' || pTasks.some((t) => isTaskOverdue({ code: t.code ?? '', moduleCode: m.code, status: t.status as WorkStatus, dueDate: toIsoDate(t.dueDate) }, demoDate))),
      };
    });

    const maint = phaseSummaries.find((p) => p.phaseNo === 7);
    const modHealth = maint?.health ?? null;
    const modDelayed = phaseSummaries.some((p) => p.delayed);
    const modBlocked = phaseSummaries.some((p) => p.status === 'blocked') || mTasksRaw.some((t) => t.status === 'blocked');

    computedModules.push({
      id: m.id,
      code: m.code,
      name: m.name,
      categoryId: m.categoryId,
      categoryCode: m.categoryCode,
      categoryName: m.categoryName,
      priority: m.priority,
      targetReleaseCode: m.targetReleaseCode,
      ownerName: m.ownerName,
      progress: round1(modProgExact),
      health: modHealth,
      currentPhase: pickCurrentPhase(phaseSummaries),
      statusRollup: pickStatusRollup(phaseSummaries),
      delayed: modDelayed,
      atRisk: modAtRisk,
      blocked: modBlocked,
      openAlertCount: mAlertsRaw.filter((a) => a.status !== 'resolved').length,
      phases: phaseSummaries,
    });
  }

  const exactModProgs = modCalcInputs.map((mi) => calcModuleProgress(mi.phases));
  const projectProgressExact = calcProjectProgress(exactModProgs);
  const phWise = calcPhaseWiseProgress(modCalcInputs);

  const categoryRollups = categories.map((c) => {
    const catExact = modCalcInputs
      .filter((mi) => mi.categoryCode === c.code)
      .map((mi) => calcModuleProgress(mi.phases));
    return {
      id: c.id,
      code: c.code,
      name: c.name,
      progress: round1(calcCategoryProgress(catExact)),
      moduleCount: catExact.length,
    };
  });

  return {
    projectProgress: round1(projectProgressExact),
    projectProgressExact: Number(projectProgressExact.toFixed(2)),
    phaseWiseProgress: PHASE_ORDER.map((phase, idx) => ({
      phase,
      phaseNo: idx + 1,
      progress: round1(phWise[idx]),
    })),
    categoryRollups,
    modules: computedModules,
    delayedPhases,
    overdueTaskCodes: overdueTaskCodes.sort(),
    blockedTaskCodes: blockedTaskCodes.sort(),
    atRiskModuleCodes: atRiskModuleCodes.sort(),
    tasksByStatus,
  };
}
