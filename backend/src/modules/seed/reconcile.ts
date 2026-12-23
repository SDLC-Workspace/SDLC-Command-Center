import type { PrismaClient } from '@prisma/client';
import {
  calcCategoryProgress,
  calcMaintenanceHealth,
  calcModuleProgress,
  calcPhaseWiseProgress,
  calcProjectProgress,
  isModuleAtRisk,
  isPhaseDelayed,
  isTaskOverdue,
  round1,
  type ModuleCalcInput,
} from '../progress/calc.js';
import type { WorkStatus } from './normalize.js';

export interface ReconcileCheckRow {
  check: string;
  expected: string;
  actual: string;
  pass: boolean;
}

export interface ReconcileOptions {
  mode?: 'seed' | 'reset';
  expectedUsersCount?: number;
  expectedLinkedPeopleCount?: number;
}

export interface ReconcileResult {
  totalChecks: number;
  passed: number;
  failed: number;
  invitedExtras: {
    people: number;
    projectMembers: number;
    invitations: number;
  };
  atRiskModules: string[];
  ftsTop5: Array<{ heading_path: string; rank: number }>;
  visibilityBreakdown: Array<{ tbl: string; visibility: string; cnt: number }>;
  checks: ReconcileCheckRow[];
}

/**
 * Reusable 92-check reconciliation suite (Step 4 + Step 5C milestones + Step 7A Reset mode).
 * In 'reset' mode, verifies preserved users and linked people.auth_user_id counts instead of expecting 0.
 */
export async function reconcileSeededData(
  prisma: PrismaClient,
  options: ReconcileOptions = {}
): Promise<ReconcileResult> {
  const mode = options.mode ?? 'seed';
  const checks: ReconcileCheckRow[] = [];
  const assertEq = (check: string, expected: string | number, actual: string | number) => {
    const e = String(expected);
    const a = String(actual);
    checks.push({ check, expected: e, actual: a, pass: e === a });
  };

  // Read frozen demo clock from Postgres (zero real system clock usage)
  const [{ demo_date: demoDate }] = await prisma.$queryRaw<Array<{ demo_date: string }>>`
    SELECT public.app_demo_date()::text AS demo_date
  `;
  assertEq('app_demo_date()', '2026-12-11', demoDate);

  const project = await prisma.project.findUniqueOrThrow({ where: { code: 'PR-001' } });
  const categories = await prisma.category.findMany({ where: { projectId: project.id }, orderBy: { code: 'asc' } });
  const modules = await prisma.module.findMany({
    where: { projectId: project.id, archivedAt: null },
    orderBy: { code: 'asc' },
    include: {
      category: true,
      phaseInstances: { include: { exitCriteria: true }, orderBy: { phaseNo: 'asc' } },
      tasks: true,
      alerts: true,
    },
  });
  const allTasks = await prisma.task.findMany({ where: { projectId: project.id } });
  const allAlerts = await prisma.alert.findMany({ where: { projectId: project.id } });
  const allApprovals = await prisma.approvalRequest.findMany({
    where: { projectId: project.id },
    include: { phaseInstance: { include: { module: true } } },
  });

  const modInputs: ModuleCalcInput[] = modules.map((m) => ({
    code: m.code ?? m.name,
    categoryCode: m.category?.code ?? null,
    phases: m.phaseInstances.map((p) => ({
      phaseNo: p.phaseNo,
      status: p.status as WorkStatus,
      plannedEnd: p.plannedEnd ? p.plannedEnd.toISOString().slice(0, 10) : null,
      criteriaMet: p.exitCriteria.filter((c) => c.isMet).length,
      criteriaTotal: p.exitCriteria.length,
    })),
    tasks: m.tasks.map((t) => ({
      code: t.code ?? '',
      moduleCode: m.code,
      status: t.status as WorkStatus,
      dueDate: t.dueDate ? t.dueDate.toISOString().slice(0, 10) : null,
    })),
    alerts: m.alerts.map((a) => ({
      moduleCode: m.code,
      severity: a.severity as 'low' | 'medium' | 'high',
      status: a.status as 'open' | 'acknowledged' | 'snoozed' | 'resolved',
    })),
  }));

  const modProgByCode = new Map<string, number>();
  const modHealthByCode = new Map<string, string>();
  const delayedPhases: string[] = [];
  const atRiskModules: string[] = [];

  for (let i = 0; i < modules.length; i++) {
    const m = modules[i];
    const mi = modInputs[i];
    const prog = calcModuleProgress(mi.phases);
    modProgByCode.set(mi.code, prog);
    const maint = mi.phases.find((p) => p.phaseNo === 7);
    if (maint) modHealthByCode.set(mi.code, calcMaintenanceHealth(maint.criteriaMet));

    for (const p of mi.phases) {
      if (isPhaseDelayed(p, demoDate)) {
        const pObj = m.phaseInstances.find((x) => x.phaseNo === p.phaseNo)!;
        const pLabel = pObj.phase.charAt(0).toUpperCase() + pObj.phase.slice(1);
        delayedPhases.push(`${m.name} ${pLabel}`);
      }
    }
    if (isModuleAtRisk(mi, demoDate)) atRiskModules.push(`${mi.code} (${m.name})`);
  }

  const projectProg = calcProjectProgress([...modProgByCode.values()]);
  assertEq('Project progress (1dp)', '73.8', round1(projectProg).toFixed(1));
  assertEq('Project progress (exact)', '73.75', projectProg.toFixed(2));

  const expectedMods: Record<string, string> = {
    HOME: '100.0',
    NAV: '100.0',
    CMS: '100.0',
    ABOUT: '87.5',
    API: '75.0',
    NEWS: '70.8',
    PROD: '58.3',
    SUST: '54.2',
    CONT: '45.8',
    SRCH: '45.8',
  };
  for (const [code, exp] of Object.entries(expectedMods)) {
    assertEq(`Module ${code} progress`, exp, round1(modProgByCode.get(code) ?? -1).toFixed(1));
  }

  const expectedCats: Record<string, string> = {
    'Corporate Information': '80.6',
    'Brands & Communication': '58.3',
    'User Experience': '72.9',
    'Platform & Infrastructure': '87.5',
  };
  for (const c of categories) {
    const cMods = modInputs.filter((mi) => mi.categoryCode === c.code).map((mi) => modProgByCode.get(mi.code) ?? 0);
    const val = calcCategoryProgress(cMods);
    assertEq(`Category ${c.name} progress`, expectedCats[c.name], round1(val).toFixed(1));
  }

  const phWise = calcPhaseWiseProgress(modInputs);
  const expectedPhases = [
    ['Planning', '100.0'],
    ['Analysis', '97.5'],
    ['Design', '97.5'],
    ['Development', '67.5'],
    ['Testing', '47.5'],
    ['Deployment', '32.5'],
  ];
  expectedPhases.forEach(([name, exp], idx) => {
    assertEq(`Phase ${name} progress`, exp, round1(phWise[idx]).toFixed(1));
  });

  const statusCounts: Record<string, number> = {};
  for (const t of allTasks) statusCounts[t.status] = (statusCounts[t.status] ?? 0) + 1;
  assertEq('Tasks total', 95, allTasks.length);
  assertEq('Tasks Not Started', 2, statusCounts['not_started'] ?? 0);
  assertEq('Tasks To Do', 5, statusCounts['to_do'] ?? 0);
  assertEq('Tasks In Progress', 10, statusCounts['in_progress'] ?? 0);
  assertEq('Tasks Under Review', 2, statusCounts['under_review'] ?? 0);
  assertEq('Tasks Blocked', 1, statusCounts['blocked'] ?? 0);
  assertEq('Tasks Completed', 74, statusCounts['completed'] ?? 0);
  assertEq('Tasks On Hold', 1, statusCounts['on_hold'] ?? 0);

  const overdue = allTasks
    .filter((t) =>
      isTaskOverdue(
        {
          code: t.code ?? '',
          moduleCode: null,
          status: t.status as WorkStatus,
          dueDate: t.dueDate ? t.dueDate.toISOString().slice(0, 10) : null,
        },
        demoDate
      )
    )
    .map((t) => t.code ?? '')
    .sort();
  assertEq('Overdue tasks', 'PCW-T070,PCW-T080', overdue.join(','));
  const blocked = allTasks
    .filter((t) => t.status === 'blocked')
    .map((t) => t.code ?? '')
    .sort();
  assertEq('Blocked tasks', 'PCW-T080', blocked.join(','));

  assertEq(
    'Delayed phases',
    ['Contact Us Analysis', 'Search Design', 'Sustainability Development'].join(','),
    [...delayedPhases].sort().join(',')
  );

  const openAlerts = allAlerts.filter((a) => a.status !== 'resolved');
  assertEq('Open alerts', 6, openAlerts.length);
  const pendingApprs = allApprovals.filter((a) => a.status === 'pending');
  assertEq('Pending approvals count', 3, pendingApprs.length);
  const pendingDesc = pendingApprs
    .map((a) => `${a.phaseInstance.module?.name ?? 'PROJECT'} ${a.phaseInstance.phase}`)
    .sort();
  assertEq(
    'Pending approvals targets',
    'Contact Us analysis,Contact Us analysis,Search design',
    pendingDesc.join(',')
  );

  assertEq('Maintenance HOME', 'Healthy', modHealthByCode.get('HOME') ?? 'MISSING');
  assertEq('Maintenance NAV', 'Healthy', modHealthByCode.get('NAV') ?? 'MISSING');
  assertEq('Maintenance CMS', 'Attention', modHealthByCode.get('CMS') ?? 'MISSING');

  const [{ cnt: badMods }] = await prisma.$queryRaw<Array<{ cnt: number }>>`
    SELECT COUNT(*)::int AS cnt FROM public.v_modules_without_seven_phases
  `;
  assertEq('v_modules_without_seven_phases', 0, badMods);

  const userCount = await prisma.user.count();
  const linkedPeopleCount = await prisma.person.count({ where: { authUserId: { not: null } } });
  if (mode === 'reset') {
    assertEq(
      'users preserved across reset',
      options.expectedUsersCount ?? userCount,
      userCount
    );
    assertEq(
      'people.auth_user_id preserved across reset',
      options.expectedLinkedPeopleCount ?? linkedPeopleCount,
      linkedPeopleCount
    );
  } else {
    assertEq('users rows (seed creates 0)', 0, userCount);
    assertEq('people with auth_user_id', 0, linkedPeopleCount);
  }

  const expectedCounts: Array<[string, number]> = [
    ['clients', 3], ['projects', 4], ['categories', 4], ['modules', 10], ['module_dependencies', 16],
    ['people', 18], ['project_members', 18], ['phase_instances', 71], ['exit_criteria', 280],
    ['exit_criteria_templates', 28], ['phase_events', 136], ['tasks', 95], ['task_dependencies', 69],
    ['task_events', 310], ['task_artifact_links', 61], ['artifact_versions', 175], ['approvals (requests)', 64],
    ['comments', 24], ['alerts', 7], ['alert_events', 17], ['alert_rule_configs', 5],
    ['risks', 10], ['risk_modules', 19], ['decisions', 11], ['budget_lines', 8],
    ['meeting_records', 11], ['meeting_participants', 58], ['slo_measures', 7],
    ['maintenance_requests', 4], ['activity_events', 587], ['milestones', 14],
  ];
  const actualCountMap: Record<string, number> = {
    clients: await prisma.client.count(),
    projects: await prisma.project.count(),
    categories: await prisma.category.count(),
    modules: await prisma.module.count(),
    module_dependencies: await prisma.moduleDependency.count(),
    people: await prisma.person.count({ where: { code: { not: null } } }),
    project_members: await prisma.projectMember.count({ where: { person: { code: { not: null } } } }),
    phase_instances: await prisma.phaseInstance.count(),
    exit_criteria: await prisma.exitCriterion.count(),
    exit_criteria_templates: await prisma.exitCriteriaTemplate.count(),
    phase_events: await prisma.phaseEvent.count(),
    tasks: await prisma.task.count(),
    task_dependencies: await prisma.taskDependency.count(),
    task_events: await prisma.taskEvent.count(),
    task_artifact_links: await prisma.taskArtifactLink.count(),
    artifact_versions: await prisma.artifactVersion.count(),
    'approvals (requests)': await prisma.approvalRequest.count(),
    comments: await prisma.comment.count(),
    alerts: await prisma.alert.count(),
    alert_events: await prisma.alertEvent.count(),
    alert_rule_configs: await prisma.alertRuleConfig.count(),
    risks: await prisma.risk.count(),
    risk_modules: await prisma.riskModule.count(),
    decisions: await prisma.decision.count(),
    budget_lines: await prisma.budgetLine.count(),
    meeting_records: await prisma.meetingRecord.count(),
    meeting_participants: await prisma.meetingParticipant.count(),
    slo_measures: await prisma.sloMeasure.count(),
    maintenance_requests: await prisma.maintenanceRequest.count(),
    activity_events: await prisma.activityEvent.count(),
    milestones: await prisma.milestone.count(),
  };
  for (const [tbl, exp] of expectedCounts) {
    assertEq(`count(${tbl})`, exp, actualCountMap[tbl]);
  }
  assertEq('milestones(done)', 8, await prisma.milestone.count({ where: { status: 'done' } }));
  assertEq('milestones(open)', 6, await prisma.milestone.count({ where: { status: 'open' } }));

  assertEq('shared budget_lines', 0, await prisma.budgetLine.count({ where: { visibility: 'shared' } }));
  assertEq('shared risks', 0, await prisma.risk.count({ where: { visibility: 'shared' } }));
  assertEq('shared defects', 0, await prisma.artifact.count({ where: { type: 'defect', visibility: 'shared' } }));

  assertEq('artifacts(document)', 71, await prisma.artifact.count({ where: { type: 'document' } }));
  assertEq('artifacts(pull_request)', 40, await prisma.artifact.count({ where: { type: 'pull_request' } }));
  assertEq('artifacts(requirement)', 62, await prisma.artifact.count({ where: { type: 'requirement' } }));
  assertEq('artifacts(business_requirement)', 8, await prisma.artifact.count({ where: { type: 'business_requirement' } }));
  assertEq('artifacts(nonfunctional_requirement)', 8, await prisma.artifact.count({ where: { type: 'nonfunctional_requirement' } }));
  assertEq('artifacts(incident)', 2, await prisma.artifact.count({ where: { type: 'incident' } }));
  assertEq('artifacts(defect)', 18, await prisma.artifact.count({ where: { type: 'defect' } }));
  assertEq('artifacts(test_case)', 50, await prisma.artifact.count({ where: { type: 'test_case' } }));
  assertEq('artifacts(design_element)', 49, await prisma.artifact.count({ where: { type: 'design_element' } }));
  assertEq('artifacts(user_story)', 33, await prisma.artifact.count({ where: { type: 'user_story' } }));
  assertEq('artifacts(release)', 5, await prisma.artifact.count({ where: { type: 'release' } }));
  assertEq('artifacts(change_request)', 5, await prisma.artifact.count({ where: { type: 'change_request' } }));

  const ftsRows = await prisma.$queryRaw<Array<{ heading_path: string; rank: number }>>`
    SELECT heading_path, ts_rank(search_vector, to_tsquery('english', 'sustainability'))::float8 AS rank
    FROM public.document_chunks
    WHERE search_vector @@ to_tsquery('english', 'sustainability')
    ORDER BY rank DESC, heading_path ASC
    LIMIT 5
  `;
  checks.push({
    check: 'FTS document_chunks("sustainability") > 0',
    expected: '>= 1',
    actual: String(ftsRows.length),
    pass: ftsRows.length > 0,
  });

  const visSummary = await prisma.$queryRaw<Array<{ tbl: string; visibility: string; cnt: number }>>`
    SELECT 'artifacts' AS tbl, visibility, count(*)::int AS cnt FROM public.artifacts GROUP BY visibility
    UNION ALL SELECT 'comments', visibility, count(*)::int FROM public.comments GROUP BY visibility
    UNION ALL SELECT 'activity_events', visibility, count(*)::int FROM public.activity_events GROUP BY visibility
    UNION ALL SELECT 'approval_requests', visibility, count(*)::int FROM public.approval_requests GROUP BY visibility
    UNION ALL SELECT 'meeting_records', visibility, count(*)::int FROM public.meeting_records GROUP BY visibility
    UNION ALL SELECT 'risks', visibility, count(*)::int FROM public.risks GROUP BY visibility
    UNION ALL SELECT 'budget_lines', visibility, count(*)::int FROM public.budget_lines GROUP BY visibility
    UNION ALL SELECT 'decisions', visibility, count(*)::int FROM public.decisions GROUP BY visibility
    ORDER BY tbl, visibility
  `;

  const [extraPeople, extraMembers, totalInvitations] = await Promise.all([
    prisma.person.count({ where: { code: null, deletedAt: null } }),
    prisma.projectMember.count({ where: { person: { code: null }, status: 'active' } }),
    prisma.invitation.count(),
  ]);

  const failed = checks.filter((c) => !c.pass);
  return {
    totalChecks: checks.length,
    passed: checks.length - failed.length,
    failed: failed.length,
    invitedExtras: {
      people: extraPeople,
      projectMembers: extraMembers,
      invitations: totalInvitations,
    },
    atRiskModules: atRiskModules.sort(),
    ftsTop5: ftsRows,
    visibilityBreakdown: visSummary,
    checks,
  };
}
