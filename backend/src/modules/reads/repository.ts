import type { PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, getResourcePermissions, INTERNAL_ONLY_TABS, type PhaseName } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope, type AccessScope } from '../identity-access/scoped.js';
import { buildProjectRollup, type ComputedProjectRollup, type RawModuleRow, type RawPhaseRow } from '../progress/service.js';

export const REDACTED_CLIENT_ALERT_TEXT = 'Shared delivery notice — contact your project manager for details.';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function encodeCursor(offset: number): string {
  return Buffer.from(String(offset), 'utf8').toString('base64url');
}

function decodeCursor(cursor?: string): number {
  if (!cursor) return 0;
  try {
    const n = Number(Buffer.from(cursor, 'base64url').toString('utf8'));
    return Number.isInteger(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

export function paginate<T>(rows: T[], limit: number, cursor?: string): { items: T[]; nextCursor: string | null } {
  const offset = decodeCursor(cursor);
  const slice = rows.slice(offset, offset + limit);
  const nextOffset = offset + slice.length;
  return {
    items: slice,
    nextCursor: nextOffset < rows.length ? encodeCursor(nextOffset) : null,
  };
}

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function toIsoDateTime(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null;
}

function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const PHASE_TABS: Record<string, string[]> = {
  planning: ['overview', 'scope', 'timeline', 'budget', 'feasibility', 'resources', 'deliverables', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  analysis: ['overview', 'stakeholder_inputs', 'requirements', 'srs', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  design: ['overview', 'design_gallery', 'architecture', 'design_elements', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  development: ['overview', 'implementation', 'code_and_builds', 'environments', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  testing: ['overview', 'test_cases', 'test_runs', 'defects', 'coverage', 'uat', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  deployment: ['overview', 'releases', 'checklist', 'environments', 'release_notes', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
  maintenance: ['overview', 'incidents', 'change_requests', 'monitoring', 'release_history', 'tasks', 'criteria', 'discussion', 'approvals', 'history'],
};

const INTERNAL_ARTIFACT_TYPES = new Set(['defect', 'pull_request', 'test_case', 'change_request', 'incident']);
export const LIBRARY_DOCUMENT_TYPES = ['document', 'file', 'link', 'design_file'] as const;

export class ReadsRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async getDemoDate(): Promise<string> {
    const rows = await this.prisma.$queryRaw<Array<{ demo_date: string }>>`
      SELECT public.app_demo_date()::text AS demo_date
    `;
    return rows[0]?.demo_date ?? '2026-12-11';
  }

  async resolveScope(identity: EffectiveIdentity): Promise<AccessScope> {
    return resolveAccessScope(this.prisma, identity);
  }

  private async findProject(idOrCode: string) {
    const rows = await this.prisma.$queryRaw<
      Array<{
        id: string;
        code: string;
        name: string;
        status: string;
        start_date: Date | null;
        target_end_date: Date | null;
        budget_total_usd: unknown;
        version: number;
        archived_at: Date | null;
        client_id: string;
        client_code: string | null;
        client_name: string;
      }>
    >`
      SELECT p.id, p.code, p.name, p.status, p.start_date, p.target_end_date, p.budget_total_usd,
             p.version, p.archived_at,
             c.id AS client_id, c.code AS client_code, c.name AS client_name
      FROM public.projects p
      JOIN public.clients c ON c.id = p.client_id
      WHERE p.archived_at IS NULL
        AND c.archived_at IS NULL
        AND (${UUID_RE.test(idOrCode)} AND p.id::text = ${idOrCode} OR p.code = ${idOrCode})
      LIMIT 1
    `;
    const r = rows[0];
    if (!r) return null;
    return {
      id: r.id,
      code: r.code,
      name: r.name,
      status: r.status,
      startDate: r.start_date,
      targetEndDate: r.target_end_date,
      budgetTotalUsd: r.budget_total_usd as number | null,
      version: r.version,
      isArchived: Boolean(r.archived_at),
      client: { id: r.client_id, code: r.client_code, name: r.client_name },
    };
  }

  private async findClient(idOrCode: string, includeArchived = false) {
    return this.prisma.client.findFirst({
      where: UUID_RE.test(idOrCode)
        ? includeArchived
          ? { id: idOrCode }
          : { id: idOrCode, archivedAt: null }
        : includeArchived
          ? { code: idOrCode }
          : { code: idOrCode, archivedAt: null },
    });
  }

  private async loadProjectRollup(
    scope: AccessScope,
    projectId: string,
    demoDate: string
  ): Promise<{
    rollup: ComputedProjectRollup;
    isClient: boolean;
    allowedModIds: Set<string> | null;
    rawTasksFull: Array<{
      id: string;
      code: string | null;
      title: string;
      moduleId: string | null;
      moduleName: string | null;
      phaseInstanceId: string;
      status: string;
      dueDate: Date | null;
    }>;
    rawAlertsFull: Array<{
      id: string;
      code: string | null;
      ruleKey: string;
      severity: string;
      status: string;
      title: string;
      detail: unknown;
      recommendedAction: string | null;
      sharedWithClient: boolean;
      clientText: string | null;
      aiText: string | null;
      raisedDate: Date | null;
      snoozedUntil: Date | null;
      version: number;
      moduleId: string | null;
      phaseInstanceId: string | null;
      module: { code: string | null; name: string } | null;
      phaseInstance: { code: string | null; phase: string } | null;
      assignee: { displayName: string } | null;
    }>;
  }> {
    const isClient = scope.isClientFor(projectId);
    const allowedModIds = scope.allowedModulesFor(projectId);
    const allowedArr = allowedModIds ? [...allowedModIds] : null;

    // 4 flat batched SQL queries (zero Prisma nested relation fan-out!)
    const [categories, modulesSql, phasesSql, tasksSql, alertsSql] = await Promise.all([
      this.prisma.category.findMany({
        where: { projectId, archivedAt: null },
        orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
        select: { id: true, code: true, name: true },
      }),
      this.prisma.$queryRaw<
        Array<{
          id: string;
          code: string | null;
          name: string;
          category_id: string | null;
          category_code: string | null;
          category_name: string | null;
          priority: string | null;
          target_release_code: string | null;
          owner_name: string | null;
          sort_order: number;
        }>
      >`
        SELECT m.id, m.code, m.name, m.category_id, c.code AS category_code, c.name AS category_name,
               m.priority, m.target_release_code, p.display_name AS owner_name, m.sort_order
        FROM public.modules m
        LEFT JOIN public.categories c ON c.id = m.category_id
        LEFT JOIN public.people p ON p.id = m.owner_id
        WHERE m.project_id = ${projectId}::uuid
          AND m.archived_at IS NULL
          AND (${allowedArr}::uuid[] IS NULL OR m.id = ANY(${allowedArr}::uuid[]))
        ORDER BY m.sort_order ASC, m.code ASC
      `,
      this.prisma.$queryRaw<
        Array<{
          id: string;
          code: string | null;
          module_id: string | null;
          phase: string;
          phase_no: number;
          status: string;
          planned_start: Date | null;
          planned_end: Date | null;
          actual_start: Date | null;
          actual_end: Date | null;
          criteria_met: number;
          criteria_total: number;
        }>
      >`
        SELECT ph.id, ph.code, ph.module_id, ph.phase, ph.phase_no::int AS phase_no, ph.status,
               ph.planned_start, ph.planned_end, ph.actual_start, ph.actual_end,
               COUNT(ec.id) FILTER (WHERE ec.is_met)::int AS criteria_met,
               COUNT(ec.id)::int AS criteria_total
        FROM public.phase_instances ph
        LEFT JOIN public.exit_criteria ec ON ec.phase_instance_id = ph.id
        WHERE ph.project_id = ${projectId}::uuid
          AND ph.module_id IS NOT NULL
          AND (${allowedArr}::uuid[] IS NULL OR ph.module_id = ANY(${allowedArr}::uuid[]))
        GROUP BY ph.id
        ORDER BY ph.phase_no ASC
      `,
      this.prisma.$queryRaw<
        Array<{
          id: string;
          code: string | null;
          title: string;
          module_id: string | null;
          module_name: string | null;
          phase_instance_id: string;
          status: string;
          due_date: Date | null;
        }>
      >`
        SELECT t.id, t.code, t.title, t.module_id, m.name AS module_name,
               t.phase_instance_id, t.status, t.due_date
        FROM public.tasks t
        LEFT JOIN public.modules m ON m.id = t.module_id
        WHERE t.project_id = ${projectId}::uuid
          AND t.archived_at IS NULL
          AND (${!isClient} OR t.visibility = 'shared')
          AND (${allowedArr}::uuid[] IS NULL OR t.module_id = ANY(${allowedArr}::uuid[]))
        ORDER BY t.due_date ASC NULLS LAST, t.code ASC
      `,
      this.prisma.$queryRaw<
        Array<{
          id: string;
          code: string | null;
          rule_key: string;
          severity: string;
          status: string;
          title: string;
          detail: unknown;
          recommended_action: string | null;
          shared_with_client: boolean;
          client_text: string | null;
          ai_text: string | null;
          raised_date: Date | null;
          snoozed_until: Date | null;
          version: number;
          module_id: string | null;
          phase_instance_id: string | null;
          module_code: string | null;
          module_name: string | null;
          phase_code: string | null;
          phase_name: string | null;
          assignee_name: string | null;
        }>
      >`
        SELECT a.id, a.code, a.rule_key, a.severity, a.status, a.title, a.detail,
               a.recommended_action, a.shared_with_client, a.client_text, a.ai_text,
               a.raised_date, a.snoozed_until, a.version, a.module_id, a.phase_instance_id,
               m.code AS module_code, m.name AS module_name,
               ph.code AS phase_code, ph.phase AS phase_name,
               p.display_name AS assignee_name
        FROM public.alerts a
        LEFT JOIN public.modules m ON m.id = a.module_id
        LEFT JOIN public.phase_instances ph ON ph.id = a.phase_instance_id
        LEFT JOIN public.people p ON p.id = a.assigned_to
        WHERE a.project_id = ${projectId}::uuid
          AND (${!isClient} OR a.shared_with_client = true)
          AND (${allowedArr}::uuid[] IS NULL OR a.module_id = ANY(${allowedArr}::uuid[]))
        ORDER BY a.severity ASC, a.raised_date DESC
      `,
    ]);

    const mappedModules: RawModuleRow[] = modulesSql.map((m) => ({
      id: m.id,
      code: m.code,
      name: m.name,
      categoryId: m.category_id,
      categoryCode: m.category_code,
      categoryName: m.category_name,
      priority: m.priority,
      targetReleaseCode: m.target_release_code,
      ownerName: m.owner_name,
      sortOrder: m.sort_order,
    }));

    const mappedPhases: RawPhaseRow[] = phasesSql.map((p) => ({
      id: p.id,
      code: p.code,
      moduleId: p.module_id,
      phase: p.phase,
      phaseNo: p.phase_no,
      status: p.status,
      plannedStart: p.planned_start,
      plannedEnd: p.planned_end,
      actualStart: p.actual_start,
      actualEnd: p.actual_end,
      criteriaMet: p.criteria_met,
      criteriaTotal: p.criteria_total,
    }));

    const rawTasksFull = tasksSql.map((t) => ({
      id: t.id,
      code: t.code,
      title: t.title,
      moduleId: t.module_id,
      moduleName: t.module_name,
      phaseInstanceId: t.phase_instance_id,
      status: t.status,
      dueDate: t.due_date,
    }));

    const rawAlertsFull = alertsSql.map((a) => ({
      id: a.id,
      code: a.code,
      ruleKey: a.rule_key,
      severity: a.severity,
      status: a.status,
      title: a.title,
      detail: a.detail,
      recommendedAction: a.recommended_action,
      sharedWithClient: a.shared_with_client,
      clientText: a.client_text,
      aiText: a.ai_text,
      raisedDate: a.raised_date,
      snoozedUntil: a.snoozed_until,
      version: a.version,
      moduleId: a.module_id,
      phaseInstanceId: a.phase_instance_id,
      module: a.module_name ? { code: a.module_code, name: a.module_name } : null,
      phaseInstance: a.phase_name ? { code: a.phase_code, phase: a.phase_name } : null,
      assignee: a.assignee_name ? { displayName: a.assignee_name } : null,
    }));

    const visibleCategoryIds = new Set(mappedModules.map((m) => m.categoryId).filter(Boolean));
    const visibleCategories = allowedModIds ? categories.filter((c) => visibleCategoryIds.has(c.id)) : categories;

    const rollup = buildProjectRollup({
      demoDate,
      categories: visibleCategories,
      modules: mappedModules,
      phases: mappedPhases,
      tasks: rawTasksFull,
      alerts: rawAlertsFull,
      includeAlertAtRisk: !isClient,
    });

    return { rollup, isClient, allowedModIds, rawTasksFull, rawAlertsFull };
  }

  private shapeAlert(
    a: {
      id: string;
      code: string | null;
      ruleKey: string;
      severity: string;
      status: string;
      title: string;
      detail: unknown;
      recommendedAction: string | null;
      sharedWithClient: boolean;
      clientText: string | null;
      aiText: string | null;
      raisedDate: Date | null;
      snoozedUntil: Date | null;
      version: number;
      moduleId: string | null;
      phaseInstanceId: string | null;
      module: { code: string | null; name: string } | null;
      phaseInstance: { code: string | null; phase: string } | null;
      assignee: { displayName: string } | null;
    },
    isClient: boolean
  ) {
    if (isClient) {
      return {
        id: a.id,
        code: a.code,
        severity: a.severity,
        status: a.status,
        moduleCode: a.module?.code ?? null,
        moduleName: a.module?.name ?? null,
        phase: a.phaseInstance?.phase ?? null,
        raisedDate: toIsoDate(a.raisedDate),
        snoozedUntil: null,
        sharedWithClient: true,
        clientText: a.clientText && a.clientText.trim().length > 0 ? a.clientText : REDACTED_CLIENT_ALERT_TEXT,
        title: a.clientText && a.clientText.trim().length > 0 ? a.clientText : REDACTED_CLIENT_ALERT_TEXT,
        ruleKey: null,
        detail: null,
        recommendedAction: null,
        aiText: null,
        assigneeName: null,
        version: a.version,
      };
    }
    return {
      id: a.id,
      code: a.code,
      severity: a.severity,
      status: a.status,
      moduleCode: a.module?.code ?? null,
      moduleName: a.module?.name ?? null,
      phase: a.phaseInstance?.phase ?? null,
      raisedDate: toIsoDate(a.raisedDate),
      snoozedUntil: toIsoDate(a.snoozedUntil),
      sharedWithClient: a.sharedWithClient,
      clientText: a.clientText,
      title: a.title,
      ruleKey: a.ruleKey,
      detail: a.detail,
      recommendedAction: a.recommendedAction,
      aiText: a.aiText,
      assigneeName: a.assignee?.displayName ?? null,
      version: a.version,
    };
  }

  // 1. GET /api/v1/home
  async getHome(identity: EffectiveIdentity) {
    const scope = await this.resolveScope(identity);
    const demoDate = await this.getDemoDate();
    const dueLimit = addDaysIso(demoDate, 14);
    const allowedProjIds = scope.accessibleProjectIds();

    const projectsSql = await this.prisma.$queryRaw<
      Array<{ id: string; code: string; name: string; status: string; is_stub: boolean; client_name: string }>
    >`
      SELECT p.id, p.code, p.name, p.status, p.is_stub, c.name AS client_name
      FROM public.projects p
      JOIN public.clients c ON c.id = p.client_id
      WHERE p.archived_at IS NULL
        AND c.archived_at IS NULL
        AND (${allowedProjIds}::uuid[] IS NULL OR p.id = ANY(${allowedProjIds}::uuid[]))
      ORDER BY p.is_stub ASC, p.code ASC
    `;
    const projects = projectsSql.map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      status: p.status,
      isStub: p.is_stub,
      client: { name: p.client_name },
    }));

    // Detailed projects only for full rollups (stub projects have 0 modules)
    const primaryProject = projects.find((p) => !p.isStub) ?? null;
    const isClientPrimary = primaryProject ? scope.isClientFor(primaryProject.id) : false;

    const projectCards: Array<{
      id: string;
      code: string;
      name: string;
      clientName: string;
      status: string;
      isStub: boolean;
      progress: number | null;
      moduleCount: number;
      delayedCount: number;
      blockedCount: number;
      atRiskCount: number;
      myRole: string | null;
    }> = [];

    let approvalsWaiting = 0;
    let openAlertsCount: number | null = isClientPrimary ? null : 0;
    let dueIn14Days = 0;
    let modulesBlocked = 0;
    const attention: Array<{ kind: string; id: string; code: string | null; title: string; moduleName: string | null; severity: string }> = [];
    const upcomingDeadlines: Array<{ id: string; code: string | null; title: string; dueDate: string; kind: string; moduleName: string | null }> = [];
    let recentActivity: Array<{ id: string; eventDate: string | null; verb: string; targetRef: string | null; summary: string; actorName: string | null; visibility: string }> = [];

    if (primaryProject) {
      const { rollup, isClient, allowedModIds, rawTasksFull, rawAlertsFull } = await this.loadProjectRollup(scope, primaryProject.id, demoDate);
      const allowedArr = allowedModIds ? [...allowedModIds] : null;

      const [pendingApprovals, activityRows] = await Promise.all([
        this.prisma.$queryRaw<
          Array<{ id: string; code: string | null; approval_type_label: string | null; phase: string; module_name: string | null }>
        >`
          SELECT ap.id, ap.code, ap.approval_type_label, ph.phase, m.name AS module_name
          FROM public.approval_requests ap
          JOIN public.phase_instances ph ON ph.id = ap.phase_instance_id
          LEFT JOIN public.modules m ON m.id = ph.module_id
          WHERE ap.project_id = ${primaryProject.id}::uuid
            AND ap.status = 'pending'
            AND (${!isClient} OR ap.visibility = 'shared')
            AND (${allowedArr}::uuid[] IS NULL OR ph.module_id = ANY(${allowedArr}::uuid[]))
          ORDER BY ap.requested_date ASC
          LIMIT 20
        `,
        this.prisma.$queryRaw<
          Array<{ id: string; event_date: Date | null; verb: string; target_ref: string | null; summary: string; visibility: string; actor_name: string | null }>
        >`
          SELECT e.id, e.event_date, e.verb, e.target_ref, e.summary, e.visibility, p.display_name AS actor_name
          FROM public.activity_events e
          LEFT JOIN public.people p ON p.id = e.actor_id
          WHERE e.project_id = ${primaryProject.id}::uuid
            AND (${!isClient} OR e.visibility = 'shared')
            AND (${allowedArr}::uuid[] IS NULL OR e.module_id = ANY(${allowedArr}::uuid[]))
          ORDER BY e.event_date DESC, e.created_at DESC
          LIMIT 15
        `,
      ]);

      const openAlerts = isClient ? [] : rawAlertsFull.filter((a) => a.status !== 'resolved').slice(0, 5);
      const upcomingTasks = rawTasksFull
        .filter((t) => {
          if (t.status === 'completed' || t.status === 'on_hold' || !t.dueDate) return false;
          const ds = toIsoDate(t.dueDate)!;
          return ds >= demoDate && ds <= dueLimit;
        })
        .slice(0, 15);

      approvalsWaiting = pendingApprovals.length;
      openAlertsCount = isClient ? null : rollup.modules.reduce((acc, m) => acc + m.openAlertCount, 0);
      dueIn14Days = upcomingTasks.length;
      modulesBlocked = rollup.modules.filter((m) => m.blocked).length;

      for (const ap of pendingApprovals.slice(0, 5)) {
        attention.push({
          kind: 'pending_approval',
          id: ap.id,
          code: ap.code,
          title: ap.approval_type_label ?? `Approval pending (${ap.phase})`,
          moduleName: ap.module_name,
          severity: 'medium',
        });
      }
      if (!isClient) {
        for (const al of openAlerts) {
          attention.push({
            kind: 'alert',
            id: al.id,
            code: al.code,
            title: al.title,
            moduleName: al.module?.name ?? null,
            severity: al.severity,
          });
        }
        for (const code of rollup.overdueTaskCodes.slice(0, 5)) {
          attention.push({
            kind: 'overdue_task',
            id: code,
            code,
            title: `Overdue task ${code}`,
            moduleName: null,
            severity: 'high',
          });
        }
      }

      for (const t of upcomingTasks) {
        if (t.dueDate) {
          upcomingDeadlines.push({
            id: t.id,
            code: t.code,
            title: t.title,
            dueDate: toIsoDate(t.dueDate)!,
            kind: 'task',
            moduleName: t.moduleName,
          });
        }
      }

      recentActivity = activityRows.map((e) => ({
        id: e.id,
        eventDate: toIsoDate(e.event_date),
        verb: e.verb,
        targetRef: e.target_ref,
        summary: e.summary,
        actorName: e.actor_name,
        visibility: e.visibility,
      }));

      projectCards.push({
        id: primaryProject.id,
        code: primaryProject.code,
        name: primaryProject.name,
        clientName: primaryProject.client.name,
        status: primaryProject.status,
        isStub: false,
        progress: rollup.projectProgress,
        moduleCount: rollup.modules.length,
        delayedCount: rollup.modules.filter((m) => m.delayed).length,
        blockedCount: modulesBlocked,
        atRiskCount: rollup.modules.filter((m) => m.atRisk).length,
        myRole: scope.isAdminNoPersona ? 'platform_admin' : scope.roleFor(primaryProject.id),
      });
    }

    for (const p of projects) {
      if (primaryProject && p.id === primaryProject.id) continue;
      projectCards.push({
        id: p.id,
        code: p.code,
        name: p.name,
        clientName: p.client.name,
        status: p.status,
        isStub: p.isStub,
        progress: null,
        moduleCount: 0,
        delayedCount: 0,
        blockedCount: 0,
        atRiskCount: 0,
        myRole: scope.isAdminNoPersona ? 'platform_admin' : scope.roleFor(p.id),
      });
    }

    return {
      demoDate,
      stats: {
        approvalsWaiting,
        openAlerts: openAlertsCount,
        dueIn14Days,
        modulesBlocked,
      },
      attention: attention.slice(0, 10),
      projects: projectCards,
      upcomingDeadlines,
      recentActivity,
    };
  }

  // 2. GET /api/v1/projects/:id/structure
  async getProjectStructure(identity: EffectiveIdentity, projectIdOrCode: string, includeArchived = false) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const demoDate = await this.getDemoDate();
    const { rollup, isClient } = await this.loadProjectRollup(scope, project.id, demoDate);
    const wantArchived = Boolean(includeArchived) && !isClient;

    const [catMetaRows, modMetaRows, archivedCats, archivedMods] = await Promise.all([
      this.prisma.category.findMany({
        where: { projectId: project.id, archivedAt: null },
        select: { id: true, description: true, sortOrder: true, version: true },
      }),
      this.prisma.module.findMany({
        where: { projectId: project.id, archivedAt: null },
        select: { id: true, sortOrder: true, version: true },
      }),
      wantArchived
        ? this.prisma.category.findMany({
            where: { projectId: project.id, archivedAt: { not: null } },
            orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
            select: { id: true, code: true, name: true, description: true, sortOrder: true, version: true },
          })
        : Promise.resolve([]),
      wantArchived
        ? this.prisma.module.findMany({
            where: { projectId: project.id, archivedAt: { not: null } },
            orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
            select: { id: true, code: true, name: true, categoryId: true, sortOrder: true, version: true },
          })
        : Promise.resolve([]),
    ]);

    const catMeta = new Map(catMetaRows.map((c) => [c.id, c]));
    const modMeta = new Map(modMetaRows.map((m) => [m.id, m]));

    const categories = rollup.categoryRollups.map((c) => {
      const cm = catMeta.get(c.id);
      const activeMods = rollup.modules
        .filter((m) => m.categoryId === c.id)
        .map((m) => {
          const mm = modMeta.get(m.id);
          return {
            id: m.id,
            code: m.code,
            name: m.name,
            progress: m.progress,
            statusRollup: m.statusRollup,
            currentPhase: m.currentPhase,
            alertCount: isClient ? 0 : m.openAlertCount,
            delayed: m.delayed,
            atRisk: m.atRisk,
            sortOrder: mm?.sortOrder ?? 0,
            version: mm?.version ?? 1,
            isArchived: false,
          };
        });
      const archModsHere = archivedMods
        .filter((m) => m.categoryId === c.id)
        .map((m) => ({
          id: m.id,
          code: m.code,
          name: m.name,
          progress: 0,
          statusRollup: 'not_started' as const,
          currentPhase: 'planning' as const,
          alertCount: 0,
          delayed: false,
          atRisk: false,
          sortOrder: m.sortOrder,
          version: m.version,
          isArchived: true,
        }));
      return {
        id: c.id,
        code: c.code,
        name: c.name,
        description: cm?.description ?? null,
        progress: c.progress,
        sortOrder: cm?.sortOrder ?? 0,
        version: cm?.version ?? 1,
        isArchived: false,
        modules: [...activeMods, ...archModsHere],
      };
    });

    for (const ac of archivedCats) {
      const archModsHere = archivedMods
        .filter((m) => m.categoryId === ac.id)
        .map((m) => ({
          id: m.id,
          code: m.code,
          name: m.name,
          progress: 0,
          statusRollup: 'not_started' as const,
          currentPhase: 'planning' as const,
          alertCount: 0,
          delayed: false,
          atRisk: false,
          sortOrder: m.sortOrder,
          version: m.version,
          isArchived: true,
        }));
      categories.push({
        id: ac.id,
        code: ac.code,
        name: ac.name,
        description: ac.description ?? null,
        progress: 0,
        sortOrder: ac.sortOrder,
        version: ac.version,
        isArchived: true,
        modules: archModsHere,
      });
    }

    const uncategorizedActive = rollup.modules
      .filter((m) => m.categoryId === null)
      .map((m) => {
        const mm = modMeta.get(m.id);
        return {
          id: m.id,
          code: m.code,
          name: m.name,
          progress: m.progress,
          statusRollup: m.statusRollup,
          currentPhase: m.currentPhase,
          alertCount: isClient ? 0 : m.openAlertCount,
          delayed: m.delayed,
          atRisk: m.atRisk,
          sortOrder: mm?.sortOrder ?? 0,
          version: mm?.version ?? 1,
          isArchived: false,
        };
      });
    const uncategorizedArch = archivedMods
      .filter((m) => m.categoryId === null)
      .map((m) => ({
        id: m.id,
        code: m.code,
        name: m.name,
        progress: 0,
        statusRollup: 'not_started' as const,
        currentPhase: 'planning' as const,
        alertCount: 0,
        delayed: false,
        atRisk: false,
        sortOrder: m.sortOrder,
        version: m.version,
        isArchived: true,
      }));

    return {
      project: {
        id: project.id,
        code: project.code,
        name: project.name,
        clientName: project.client.name,
        status: project.status,
        version: project.version,
        isArchived: project.isArchived,
      },
      categories,
      uncategorizedModules: [...uncategorizedActive, ...uncategorizedArch],
    };
  }

  // 3. GET /api/v1/projects/:id/dashboard
  async getProjectDashboard(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const demoDate = await this.getDemoDate();
    const { rollup, isClient, allowedModIds, rawTasksFull, rawAlertsFull } = await this.loadProjectRollup(scope, project.id, demoDate);
    const allowedArr = allowedModIds ? [...allowedModIds] : null;

    const [pendingApprRows, activityRows] = await Promise.all([
      this.prisma.$queryRaw<Array<{ cnt: number }>>`
        SELECT COUNT(*)::int AS cnt
        FROM public.approval_requests ap
        JOIN public.phase_instances ph ON ph.id = ap.phase_instance_id
        WHERE ap.project_id = ${project.id}::uuid
          AND ap.status = 'pending'
          AND (${!isClient} OR ap.visibility = 'shared')
          AND (${allowedArr}::uuid[] IS NULL OR ph.module_id = ANY(${allowedArr}::uuid[]))
      `,
      this.prisma.$queryRaw<
        Array<{ id: string; event_date: Date | null; verb: string; target_ref: string | null; summary: string; visibility: string; actor_name: string | null }>
      >`
        SELECT e.id, e.event_date, e.verb, e.target_ref, e.summary, e.visibility, p.display_name AS actor_name
        FROM public.activity_events e
        LEFT JOIN public.people p ON p.id = e.actor_id
        WHERE e.project_id = ${project.id}::uuid
          AND (${!isClient} OR e.visibility = 'shared')
          AND (${allowedArr}::uuid[] IS NULL OR e.module_id = ANY(${allowedArr}::uuid[]))
        ORDER BY e.event_date DESC, e.created_at DESC
        LIMIT 15
      `,
    ]);

    const topAlertsRaw = rawAlertsFull.filter((a) => a.status !== 'resolved').slice(0, 5);
    const pendingApprovalsCount = pendingApprRows[0]?.cnt ?? 0;
    const deadlineTasks = rawTasksFull
      .filter((t) => t.status !== 'completed' && t.status !== 'on_hold' && t.dueDate !== null)
      .slice(0, 10);

    return {
      demoDate,
      project: {
        id: project.id,
        code: project.code,
        name: project.name,
        clientName: project.client.name,
        status: project.status,
        startDate: toIsoDate(project.startDate),
        targetEndDate: toIsoDate(project.targetEndDate),
      },
      stats: {
        projectProgress: rollup.projectProgress,
        projectProgressExact: rollup.projectProgressExact,
        moduleCount: rollup.modules.length,
        openAlerts: rollup.modules.reduce((acc, m) => acc + m.openAlertCount, 0),
        pendingApprovals: pendingApprovalsCount,
        delayedPhaseCount: rollup.delayedPhases.length,
        overdueTaskCount: rollup.overdueTaskCodes.length,
        blockedTaskCount: rollup.blockedTaskCodes.length,
        tasksByStatus: rollup.tasksByStatus,
        overdueTaskCodes: rollup.overdueTaskCodes,
        blockedTaskCodes: rollup.blockedTaskCodes,
        atRiskModuleCodes: rollup.atRiskModuleCodes,
      },
      phaseWiseProgress: rollup.phaseWiseProgress,
      categoryRollups: rollup.categoryRollups,
      delayedPhases: rollup.delayedPhases,
      grid: rollup.modules.map((m) => ({
        moduleId: m.id,
        moduleCode: m.code,
        moduleName: m.name,
        categoryName: m.categoryName,
        progress: m.progress,
        health: m.health,
        delayed: m.delayed,
        atRisk: m.atRisk,
        phases: m.phases.map((p) => ({
          phaseId: p.id,
          phaseCode: p.code,
          phase: p.phase,
          phaseNo: p.phaseNo,
          status: p.status,
          progress: p.progress,
          health: p.health,
          delayed: p.delayed,
        })),
      })),
      topAlerts: topAlertsRaw.map((a) => this.shapeAlert(a, isClient)),
      deadlines: deadlineTasks.map((t) => ({
        id: t.id,
        code: t.code,
        title: t.title,
        dueDate: toIsoDate(t.dueDate),
        status: t.status,
        moduleName: t.moduleName,
      })),
      recentActivity: activityRows.map((e) => ({
        id: e.id,
        eventDate: toIsoDate(e.event_date),
        verb: e.verb,
        targetRef: e.target_ref,
        summary: e.summary,
        actorName: e.actor_name,
        visibility: e.visibility,
      })),
      permissions: getResourcePermissions(identity, { projectRole: scope.roleFor(project.id) }),
    };
  }

  // 4. GET /api/v1/projects/:id/workspace
  async getProjectWorkspace(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const visFilter = scope.visibilityFilter(project.id);
    const isClient = scope.isClientFor(project.id);

    const [planningPhase, documents, releases] = await Promise.all([
      this.prisma.phaseInstance.findFirst({
        where: { projectId: project.id, moduleId: null, phase: 'planning' },
        select: { id: true, code: true, phase: true, phaseNo: true, status: true, plannedStart: true, plannedEnd: true, note: true },
      }),
      this.prisma.artifact.findMany({
        where: { projectId: project.id, moduleId: null, type: 'document', archivedAt: null, ...visFilter },
        orderBy: { code: 'asc' },
        select: { id: true, code: true, key: true, title: true, status: true, visibility: true, currentVersionId: true, updatedAt: true },
      }),
      this.prisma.artifact.findMany({
        where: { projectId: project.id, type: 'release', archivedAt: null, ...visFilter },
        orderBy: { code: 'asc' },
        select: { id: true, code: true, key: true, title: true, status: true, visibility: true, data: true },
      }),
    ]);

    return {
      project: { id: project.id, code: project.code, name: project.name },
      planningPhase: planningPhase
        ? { ...planningPhase, plannedStart: toIsoDate(planningPhase.plannedStart), plannedEnd: toIsoDate(planningPhase.plannedEnd) }
        : null,
      documents: documents.map((d) => ({ ...d, updatedAt: toIsoDateTime(d.updatedAt) })),
      releases,
      permissions: getResourcePermissions(identity, { projectRole: scope.roleFor(project.id) }),
      isClientView: isClient,
    };
  }

  // 5. GET /api/v1/categories/:id/dashboard
  async getCategoryDashboard(identity: EffectiveIdentity, categoryIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const cat = assertFoundOrNotFound(
      await this.prisma.category.findFirst({
        where: UUID_RE.test(categoryIdOrCode) ? { id: categoryIdOrCode, archivedAt: null } : { code: categoryIdOrCode, archivedAt: null },
        include: { project: { select: { id: true, code: true, name: true } } },
      }),
      'Category not found.'
    );
    scope.assertProject(cat.projectId);
    const demoDate = await this.getDemoDate();
    const { rollup } = await this.loadProjectRollup(scope, cat.projectId, demoDate);
    const catModules = rollup.modules.filter((m) => m.categoryId === cat.id);
    if (catModules.length === 0 && scope.allowedModulesFor(cat.projectId)) {
      throw new AppError(404, 'not_found', 'Category not found.');
    }
    const catRollup = rollup.categoryRollups.find((c) => c.id === cat.id);

    return {
      category: {
        id: cat.id,
        code: cat.code,
        name: cat.name,
        description: cat.description,
        version: cat.version,
        isArchived: Boolean(cat.archivedAt),
      },
      project: cat.project,
      progress: catRollup?.progress ?? 0,
      moduleCount: catModules.length,
      modules: catModules,
    };
  }

  // 6. GET /api/v1/clients (admin only -> 403)
  async getClients(identity: EffectiveIdentity, includeArchived = false) {
    const scope = await this.resolveScope(identity);
    if (!can(identity, 'clients.manage', { projectRole: null }) || !scope.isAdminNoPersona) {
      throw new AppError(403, 'forbidden', 'Admin access required.');
    }
    const clients = await this.prisma.client.findMany({
      where: includeArchived ? {} : { archivedAt: null },
      orderBy: [{ archivedAt: { sort: 'asc', nulls: 'first' } }, { code: 'asc' }],
      include: {
        relationshipOwner: { select: { displayName: true } },
        projects: {
          where: includeArchived ? {} : { archivedAt: null },
          select: { id: true, code: true, name: true, status: true, isStub: true, archivedAt: true, version: true },
        },
      },
    });
    return {
      items: clients.map((c) => ({
        id: c.id,
        code: c.code,
        name: c.name,
        slug: c.slug,
        industry: c.industry,
        notes: c.notes,
        status: c.status,
        isStub: c.isStub,
        isArchived: Boolean(c.archivedAt),
        version: c.version,
        relationshipOwnerName: c.relationshipOwner?.displayName ?? null,
        projectCount: c.projects.length,
        projects: c.projects.map((p) => ({
          id: p.id,
          code: p.code,
          name: p.name,
          status: p.status,
          isStub: p.isStub,
          isArchived: Boolean(p.archivedAt),
          version: p.version,
        })),
      })),
    };
  }

  // 7. GET /api/v1/clients/:id/dashboard (admin only -> 403)
  async getClientDashboard(identity: EffectiveIdentity, clientIdOrCode: string, includeArchived = false) {
    const scope = await this.resolveScope(identity);
    if (!can(identity, 'clients.manage', { projectRole: null }) || !scope.isAdminNoPersona) {
      throw new AppError(403, 'forbidden', 'Admin access required.');
    }
    const client = assertFoundOrNotFound(await this.findClient(clientIdOrCode, includeArchived), 'Client not found.');
    const demoDate = await this.getDemoDate();
    const projects = await this.prisma.project.findMany({
      where: includeArchived ? { clientId: client.id } : { clientId: client.id, archivedAt: null },
      orderBy: [{ archivedAt: { sort: 'asc', nulls: 'first' } }, { code: 'asc' }],
      include: { projectManager: { select: { displayName: true } } },
    });

    const projectSummaries = [];
    for (const p of projects) {
      if (p.isStub || p.archivedAt) {
        projectSummaries.push({
          id: p.id,
          code: p.code,
          name: p.name,
          description: p.description,
          status: p.status,
          isStub: p.isStub,
          isArchived: Boolean(p.archivedAt),
          version: p.version,
          startDate: toIsoDate(p.startDate),
          targetEndDate: toIsoDate(p.targetEndDate),
          pmPersonId: p.projectManagerId,
          pmName: p.projectManager?.displayName ?? null,
          progress: null,
          moduleCount: 0,
        });
      } else {
        const { rollup } = await this.loadProjectRollup(scope, p.id, demoDate);
        projectSummaries.push({
          id: p.id,
          code: p.code,
          name: p.name,
          description: p.description,
          status: p.status,
          isStub: false,
          isArchived: false,
          version: p.version,
          startDate: toIsoDate(p.startDate),
          targetEndDate: toIsoDate(p.targetEndDate),
          pmPersonId: p.projectManagerId,
          pmName: p.projectManager?.displayName ?? null,
          progress: rollup.projectProgress,
          moduleCount: rollup.modules.length,
        });
      }
    }

    return {
      client: {
        id: client.id,
        code: client.code,
        name: client.name,
        industry: client.industry,
        notes: client.notes,
        status: client.status,
        isStub: client.isStub,
        isArchived: Boolean(client.archivedAt),
        version: client.version,
      },
      projects: projectSummaries,
    };
  }

  // 8. GET /api/v1/projects/:id/members (team only -> 403 for clients)
  async getProjectMembers(identity: EffectiveIdentity, projectIdOrCode: string, includeRemoved = false) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const role = scope.roleFor(project.id);
    if (!can(identity, 'members.view', { projectRole: role })) {
      throw new AppError(403, 'forbidden', 'Members directory is internal to the delivery team.');
    }
    const members = await this.prisma.projectMember.findMany({
      where: includeRemoved ? { projectId: project.id } : { projectId: project.id, status: 'active' },
      include: {
        person: { select: { code: true, displayName: true, email: true, organisationName: true, jobTitle: true, platformSide: true, defaultRoleLabel: true } },
        moduleAccess: { select: { moduleId: true } },
      },
      orderBy: [{ status: 'asc' }, { role: 'asc' }, { person: { code: 'asc' } }],
    });
    return {
      items: members.map((m) => ({
        id: m.id,
        personId: m.personId,
        personCode: m.person.code,
        name: m.person.displayName,
        email: m.person.email,
        organisation: m.person.organisationName,
        jobTitle: m.person.jobTitle,
        side: m.person.platformSide,
        role: m.role,
        moduleRestricted: m.moduleRestricted,
        allowedModuleIds: m.moduleAccess.map((ma) => ma.moduleId),
        status: m.status,
        removedAt: m.removedAt ? m.removedAt.toISOString() : null,
        isFormerMember: m.status === 'removed',
        version: m.version,
      })),
    };
  }

  private async findModule(idOrCode: string, allowArchived = false) {
    const rows = await this.prisma.$queryRaw<
      Array<{
        id: string;
        code: string | null;
        name: string;
        description: string | null;
        owner_id: string | null;
        planned_start: Date | null;
        planned_end: Date | null;
        priority: string | null;
        target_release_code: string | null;
        sort_order: number;
        version: number;
        project_id: string;
        archived_at: Date | null;
        project_code: string;
        project_name: string;
        cat_id: string | null;
        cat_code: string | null;
        cat_name: string | null;
        owner_name: string | null;
      }>
    >`
      SELECT m.id, m.code, m.name, m.description, m.owner_id, m.planned_start, m.planned_end,
             m.priority, m.target_release_code, m.sort_order, m.version,
             m.project_id, m.archived_at,
             p.code AS project_code, p.name AS project_name,
             c.id AS cat_id, c.code AS cat_code, c.name AS cat_name,
             o.display_name AS owner_name
      FROM public.modules m
      JOIN public.projects p ON p.id = m.project_id
      LEFT JOIN public.categories c ON c.id = m.category_id
      LEFT JOIN public.people o ON o.id = m.owner_id
      WHERE (${allowArchived} OR m.archived_at IS NULL)
        AND (${UUID_RE.test(idOrCode)} AND m.id::text = ${idOrCode} OR m.code = ${idOrCode})
      LIMIT 1
    `;
    const r = rows[0];
    if (!r) return null;
    return {
      id: r.id,
      code: r.code,
      name: r.name,
      description: r.description,
      ownerId: r.owner_id,
      ownerName: r.owner_name,
      plannedStart: r.planned_start,
      plannedEnd: r.planned_end,
      priority: r.priority,
      targetReleaseCode: r.target_release_code,
      sortOrder: r.sort_order,
      version: r.version,
      projectId: r.project_id,
      isArchived: Boolean(r.archived_at),
      project: { id: r.project_id, code: r.project_code, name: r.project_name },
      category: r.cat_id ? { id: r.cat_id, code: r.cat_code, name: r.cat_name ?? '' } : null,
    };
  }

  // 9. GET /api/v1/modules/:id/overview
  async getModuleOverview(identity: EffectiveIdentity, moduleIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const mod = assertFoundOrNotFound(await this.findModule(moduleIdOrCode, true), 'Module not found.');
    scope.assertProject(mod.projectId);
    if (!scope.canViewModule(mod.projectId, mod.id)) {
      throw new AppError(404, 'not_found', 'Module not found.');
    }
    const demoDate = await this.getDemoDate();
    const { rollup, isClient, rawAlertsFull } = await this.loadProjectRollup(scope, mod.projectId, demoDate);
    // Archived modules stay hidden from clients (404) and excluded from project rollups.
    if (mod.isArchived && isClient) {
      throw new AppError(404, 'not_found', 'Module not found.');
    }
    let modSummary = rollup.modules.find((m) => m.id === mod.id);
    if (!modSummary && mod.isArchived) {
      const archPhases = await this.prisma.phaseInstance.findMany({
        where: { moduleId: mod.id },
        orderBy: { phaseNo: 'asc' },
        include: { exitCriteria: { select: { isMet: true } } },
      });
      const singleRollup = buildProjectRollup({
        demoDate,
        categories: mod.category ? [mod.category] : [],
        modules: [
          {
            id: mod.id,
            code: mod.code,
            name: mod.name,
            categoryId: mod.category?.id ?? null,
            categoryCode: mod.category?.code ?? null,
            categoryName: mod.category?.name ?? null,
            priority: mod.priority,
            targetReleaseCode: mod.targetReleaseCode,
            ownerName: mod.ownerName,
            sortOrder: mod.sortOrder,
          },
        ],
        phases: archPhases.map((p) => ({
          id: p.id,
          code: p.code,
          moduleId: p.moduleId,
          phase: p.phase,
          phaseNo: p.phaseNo,
          status: p.status,
          plannedStart: p.plannedStart,
          plannedEnd: p.plannedEnd,
          actualStart: p.actualStart,
          actualEnd: p.actualEnd,
          criteriaMet: p.exitCriteria.filter((c) => c.isMet).length,
          criteriaTotal: p.exitCriteria.length,
        })),
        tasks: [],
        alerts: [],
        includeAlertAtRisk: false,
      });
      modSummary = singleRollup.modules[0];
    }
    modSummary = assertFoundOrNotFound(modSummary, 'Module not found.');

    const bundleRows = await this.prisma.$queryRaw<
      Array<{
        documents: Array<{
          id: string;
          code: string | null;
          key: string;
          title: string;
          status: string | null;
          visibility: 'internal' | 'shared';
        }>;
        dependencies: Array<{ id: string; code: string | null; name: string; kind: string }>;
        recent_activity: Array<{
          id: string;
          eventDate: string | null;
          verb: string;
          targetRef: string | null;
          summary: string;
          actorName: string | null;
          visibility: 'internal' | 'shared';
        }>;
        members: Array<{
          id: string;
          personCode: string | null;
          name: string;
          email: string | null;
          jobTitle: string | null;
          side: 'vendor' | 'client';
          role: 'project_manager' | 'developer' | 'tester' | 'designer' | 'client_approver' | 'client_viewer';
          phases: PhaseName[];
        }>;
      }>
    >`
      SELECT
        COALESCE(
          (SELECT json_agg(d ORDER BY d.code ASC)
           FROM (
             SELECT a.id, a.code, a.key, a.title, a.status, a.visibility
             FROM public.artifacts a
             WHERE a.project_id = ${mod.projectId}::uuid
               AND a.module_id = ${mod.id}::uuid
               AND a.type = 'document'
               AND a.archived_at IS NULL
               AND (${!isClient} OR a.visibility = 'shared')
             ORDER BY a.code ASC
             LIMIT 10
           ) d),
          '[]'::json
        ) AS documents,
        COALESCE(
          (SELECT json_agg(json_build_object('id', m2.id, 'code', m2.code, 'name', m2.name, 'kind', md.kind))
           FROM public.module_dependencies md
           JOIN public.modules m2 ON m2.id = md.to_module_id
           WHERE md.project_id = ${mod.projectId}::uuid AND md.from_module_id = ${mod.id}::uuid),
          '[]'::json
        ) AS dependencies,
        COALESCE(
          (SELECT json_agg(ev)
           FROM (
             SELECT ae.id,
                    ae.event_date::text AS "eventDate",
                    ae.verb,
                    ae.target_ref AS "targetRef",
                    ae.summary,
                    p.display_name AS "actorName",
                    ae.visibility
             FROM public.activity_events ae
             LEFT JOIN public.people p ON p.id = ae.actor_id
             WHERE ae.project_id = ${mod.projectId}::uuid
               AND ae.module_id = ${mod.id}::uuid
               AND (${!isClient} OR ae.visibility = 'shared')
             ORDER BY ae.event_date DESC, ae.created_at DESC
             LIMIT 10
           ) ev),
          '[]'::json
        ) AS recent_activity,
        COALESCE(
          (SELECT json_agg(mem ORDER BY mem."side" DESC, mem."name" ASC)
           FROM (
             SELECT pm.id,
                    p.code AS "personCode",
                    p.display_name AS "name",
                    CASE WHEN ${isClient} THEN NULL ELSE p.email END AS "email",
                    p.job_title AS "jobTitle",
                    p.platform_side AS "side",
                    pm.role,
                    CASE WHEN ${isClient} THEN '[]'::json
                    ELSE COALESCE(
                      (SELECT json_agg(tp.phase ORDER BY tp.phase_no ASC)
                       FROM (
                         SELECT DISTINCT pi.phase, pi.phase_no
                         FROM public.tasks t
                         JOIN public.phase_instances pi ON pi.id = t.phase_instance_id
                         WHERE t.project_id = ${mod.projectId}::uuid
                           AND t.module_id = ${mod.id}::uuid
                           AND (t.assignee_id = pm.person_id OR t.reviewer_id = pm.person_id)
                       ) tp),
                      '[]'::json
                    )
                    END AS "phases"
             FROM public.project_members pm
             JOIN public.people p ON p.id = pm.person_id
             WHERE pm.project_id = ${mod.projectId}::uuid
               AND pm.removed_at IS NULL
               AND pm.status = 'active'
               AND p.deleted_at IS NULL
               AND (
                 pm.module_restricted = false
                 OR EXISTS (
                   SELECT 1 FROM public.member_module_access mma
                   WHERE mma.project_member_id = pm.id AND mma.module_id = ${mod.id}::uuid
                 )
               )
           ) mem),
          '[]'::json
        ) AS members
    `;
    const bundle = bundleRows[0] ?? { documents: [], dependencies: [], recent_activity: [], members: [] };
    const alerts = rawAlertsFull.filter((a) => a.moduleId === mod.id);

    return {
      demoDate,
      isArchived: mod.isArchived,
      version: mod.version,
      description: mod.description,
      ownerId: mod.ownerId,
      plannedStart: toIsoDate(mod.plannedStart),
      plannedEnd: toIsoDate(mod.plannedEnd),
      project: mod.project,
      category: mod.category,
      module: modSummary,
      dependencies: bundle.dependencies,
      alerts: alerts.map((a) => this.shapeAlert(a, isClient)),
      documents: bundle.documents,
      members: bundle.members,
      recentActivity: bundle.recent_activity,
      permissions: getResourcePermissions(identity, { projectRole: scope.roleFor(mod.projectId) }),
    };
  }

  // 10. GET /api/v1/modules/:id/phases
  async getModulePhases(identity: EffectiveIdentity, moduleIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const mod = assertFoundOrNotFound(await this.findModule(moduleIdOrCode), 'Module not found.');
    scope.assertProject(mod.projectId);
    if (!scope.canViewModule(mod.projectId, mod.id)) {
      throw new AppError(404, 'not_found', 'Module not found.');
    }
    const demoDate = await this.getDemoDate();
    const { rollup } = await this.loadProjectRollup(scope, mod.projectId, demoDate);
    const modSummary = assertFoundOrNotFound(rollup.modules.find((m) => m.id === mod.id), 'Module not found.');
    return { moduleId: mod.id, moduleCode: mod.code, phases: modSummary.phases };
  }

  private async findScopedPhase(scope: AccessScope, phaseIdOrCode: string) {
    const ph = assertFoundOrNotFound(
      await this.prisma.phaseInstance.findFirst({
        where: UUID_RE.test(phaseIdOrCode) ? { id: phaseIdOrCode } : { code: phaseIdOrCode },
        include: { module: { select: { id: true, code: true, name: true, targetReleaseCode: true } }, project: { select: { id: true, code: true, name: true } } },
      }),
      'Phase not found.'
    );
    scope.assertProject(ph.projectId);
    if (ph.moduleId && !scope.canViewModule(ph.projectId, ph.moduleId)) {
      throw new AppError(404, 'not_found', 'Phase not found.');
    }
    if (!ph.moduleId && scope.allowedModulesFor(ph.projectId)) {
      throw new AppError(404, 'not_found', 'Phase not found.');
    }
    return ph;
  }

  // 11. GET /api/v1/phases/:id
  async getPhaseDetail(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const isClient = scope.isClientFor(ph.projectId);
    const role = scope.roleFor(ph.projectId);
    const visFilter = scope.visibilityFilter(ph.projectId);

    const [criteria, latestApproval] = await Promise.all([
      this.prisma.exitCriterion.findMany({
        where: { phaseInstanceId: ph.id },
        select: { isMet: true, required: true, kind: true, position: true, text: true },
      }),
      this.prisma.approvalRequest.findFirst({
        where: { phaseInstanceId: ph.id, ...visFilter },
        orderBy: [{ requestedDate: 'desc' }, { createdAt: 'desc' }],
        select: { id: true, code: true, status: true, kind: true, approvalTypeLabel: true, invalidatedReason: true, version: true },
      }),
    ]);

    const availableTabs = (PHASE_TABS[ph.phase] ?? ['overview', 'tasks', 'criteria', 'discussion', 'approvals', 'history']).filter((tab) =>
      isClient ? !INTERNAL_ONLY_TABS.has(tab) : true
    );

    const isApprovalCrit = (c: { kind: string; position: number; text: string }) =>
      c.kind === 'approval' || (c.position === 4 && /\b(approv|acknowledg)/i.test(c.text));

    const extraOwnPhases = scope.extraOwnPhasesFor(ph.projectId);
    return {
      id: ph.id,
      code: ph.code,
      phase: ph.phase,
      phaseNo: ph.phaseNo,
      status: ph.status,
      note: ph.note,
      blockedReason: ph.blockedReason,
      plannedStart: toIsoDate(ph.plannedStart),
      plannedEnd: toIsoDate(ph.plannedEnd),
      actualStart: toIsoDate(ph.actualStart),
      actualEnd: toIsoDate(ph.actualEnd),
      reopenedCount: ph.reopenedCount,
      upstreamReopened: ph.upstreamReopened,
      version: ph.version,
      project: ph.project,
      module: ph.module,
      criteriaMet: criteria.filter((c) => c.isMet).length,
      criteriaTotal: criteria.length,
      criteriaRequiredNonApprovalUnmet: criteria.filter((c) => c.required && !isApprovalCrit(c) && !c.isMet).length,
      approvalBanner: latestApproval,
      availableTabs,
      permissions: getResourcePermissions(identity, {
        projectRole: role,
        phase: ph.phase as PhaseName,
        extraOwnPhases,
      }),
    };
  }

  // 12. GET /api/v1/phases/:id/tasks
  async getPhaseTasks(identity: EffectiveIdentity, phaseIdOrCode: string, limit: number, cursor?: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const visFilter = scope.visibilityFilter(ph.projectId);
    const rows = await this.prisma.task.findMany({
      where: { phaseInstanceId: ph.id, archivedAt: null, ...visFilter },
      orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
      include: {
        assignee: { select: { displayName: true } },
        reviewer: { select: { displayName: true } },
        dependencies: {
          include: {
            dependsOnTask: { select: { id: true, code: true, title: true, status: true, visibility: true } },
          },
        },
      },
    });
    const isClient = scope.isClientFor(ph.projectId);
    const shaped = rows.map((t) => ({
      id: t.id,
      code: t.code,
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      visibility: t.visibility,
      assigneeId: t.assigneeId,
      reviewerId: t.reviewerId,
      assigneeName: t.assignee?.displayName ?? null,
      reviewerName: t.reviewer?.displayName ?? null,
      startDate: toIsoDate(t.startDate),
      dueDate: toIsoDate(t.dueDate),
      completedAt: toIsoDate(t.completedAt),
      reviewOn: toIsoDate(t.reviewOn),
      blockedOn: toIsoDate(t.blockedOn),
      note: t.note,
      blocker: t.blocker,
      holdReason: t.holdReason,
      estHours: t.estHours ? Number(t.estHours) : null,
      actHours: t.actHours ? Number(t.actHours) : null,
      version: t.version,
      dependencies: t.dependencies
        .filter((d) => !isClient || d.dependsOnTask.visibility === 'shared')
        .map((d) => ({
          id: d.dependsOnTask.id,
          code: d.dependsOnTask.code,
          title: d.dependsOnTask.title,
          status: d.dependsOnTask.status,
        })),
    }));
    const page = paginate(shaped, limit, cursor);
    return {
      ...page,
      reason: shaped.length === 0 ? (isClient ? 'no_shared_items' : 'no_data') : null,
    };
  }

  // 13. GET /api/v1/phases/:id/criteria
  async getPhaseCriteria(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const rows = await this.prisma.exitCriterion.findMany({
      where: { phaseInstanceId: ph.id },
      orderBy: { position: 'asc' },
      select: {
        id: true,
        code: true,
        position: true,
        text: true,
        kind: true,
        required: true,
        isMet: true,
        metSource: true,
        metByPerson: { select: { displayName: true } },
        metAt: true,
        evidenceNote: true,
        version: true,
      },
    });
    return {
      items: rows.map((c) => ({
        id: c.id,
        code: c.code,
        position: c.position,
        text: c.text,
        kind: c.kind as 'manual' | 'approval' | 'derived',
        required: c.required,
        isMet: c.isMet,
        metSource: c.metSource as 'manual' | 'approval' | 'derived' | null,
        metByName: c.metByPerson?.displayName ?? null,
        metAt: toIsoDateTime(c.metAt),
        evidenceNote: c.evidenceNote,
        version: c.version,
      })),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 14. GET /api/v1/phases/:id/milestones (union of milestones + phase planned dates + releases)
  async getPhaseMilestones(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const visFilter = scope.visibilityFilter(ph.projectId);
    const isRestricted = Boolean(scope.allowedModulesFor(ph.projectId));

    const [rows, releases] = await Promise.all([
      this.prisma.milestone.findMany({
        where: {
          projectId: ph.projectId,
          ...(isRestricted ? { phaseInstanceId: ph.id } : { OR: [{ phaseInstanceId: ph.id }, { phaseInstanceId: null }] }),
          ...visFilter,
        },
        orderBy: [{ dueDate: 'asc' }, { code: 'asc' }],
      }),
      isRestricted
        ? Promise.resolve([])
        : this.prisma.artifact.findMany({
            where: { projectId: ph.projectId, type: 'release', archivedAt: null, ...visFilter },
            orderBy: { code: 'asc' },
            select: { code: true, title: true, status: true, data: true },
          }),
    ]);

    const items = rows.map((m) => ({
      id: m.id,
      code: m.code,
      title: m.title,
      dueDate: toIsoDate(m.dueDate)!,
      status: m.status,
      visibility: m.visibility,
      scope: m.phaseInstanceId === ph.id ? ('phase' as const) : ('project' as const),
      phaseInstanceId: m.phaseInstanceId,
      version: m.version,
    }));

    const timeline: Array<{ kind: 'milestone' | 'phase_date' | 'release'; code: string | null; title: string; date: string; status: string }> = [];
    for (const m of items) {
      timeline.push({ kind: 'milestone', code: m.code, title: m.title, date: m.dueDate, status: m.status });
    }
    if (ph.plannedStart) {
      timeline.push({ kind: 'phase_date', code: ph.code, title: `${ph.phase} planned start`, date: toIsoDate(ph.plannedStart)!, status: ph.status });
    }
    if (ph.plannedEnd) {
      timeline.push({ kind: 'phase_date', code: ph.code, title: `${ph.phase} planned end`, date: toIsoDate(ph.plannedEnd)!, status: ph.status });
    }
    for (const rel of releases) {
      const dataObj = (rel.data ?? {}) as Record<string, unknown>;
      const relDate = typeof dataObj.date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dataObj.date) ? dataObj.date.slice(0, 10) : null;
      if (relDate) {
        timeline.push({ kind: 'release', code: rel.code, title: rel.title, date: relDate, status: rel.status ?? 'planned' });
      }
    }
    timeline.sort((a, b) => a.date.localeCompare(b.date) || (a.code ?? '').localeCompare(b.code ?? ''));

    return {
      items,
      timeline,
      reason: items.length === 0 && timeline.length === 0 ? 'no_data' : null,
    };
  }

  // 30. GET /api/v1/projects/:id/meetings (project-level stakeholder inputs; zero module guessing)
  async getProjectMeetings(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const visFilter = scope.visibilityFilter(project.id);
    const rows = await this.prisma.meetingRecord.findMany({
      where: { projectId: project.id, ...visFilter },
      orderBy: [{ meetingDate: 'desc' }, { code: 'asc' }],
      include: { participants: { include: { person: { select: { code: true, displayName: true } } } } },
    });
    return {
      items: rows.map((m) => ({
        id: m.id,
        code: m.code,
        title: m.title,
        meetingDate: toIsoDate(m.meetingDate),
        kind: m.kind,
        summary: m.summary,
        actions: m.actions,
        visibility: m.visibility,
        participants: m.participants.map((p) => ({ code: p.person.code, name: p.person.displayName })),
      })),
      reason: rows.length === 0 ? (scope.isClientFor(project.id) ? 'no_shared_items' : 'no_data') : null,
    };
  }

  // 15. GET /api/v1/phases/:id/documents
  async getPhaseDocuments(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const visFilter = scope.visibilityFilter(ph.projectId);
    const rows = await this.prisma.artifact.findMany({
      where: { phaseInstanceId: ph.id, type: 'document', archivedAt: null, ...visFilter },
      orderBy: { code: 'asc' },
      select: { id: true, code: true, key: true, title: true, status: true, visibility: true, currentVersionId: true, updatedAt: true },
    });
    return {
      items: rows.map((d) => ({ ...d, updatedAt: toIsoDateTime(d.updatedAt) })),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 16. GET /api/v1/phases/:id/approvals
  async getPhaseApprovals(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const visFilter = scope.visibilityFilter(ph.projectId);
    const role = scope.roleFor(ph.projectId);
    const rows = await this.prisma.approvalRequest.findMany({
      where: { phaseInstanceId: ph.id, ...visFilter },
      orderBy: [{ requestedDate: 'desc' }, { code: 'asc' }],
      include: {
        requester: { select: { displayName: true } },
        approvers: { include: { person: { select: { id: true, code: true, displayName: true } } } },
        decisions: { include: { approver: { select: { code: true, displayName: true } } } },
      },
    });
    const canApprovePhase =
      !scope.isAdminNoPersona &&
      identity.persona !== null &&
      can(identity, 'approval.decide', { projectRole: role, phase: ph.phase as PhaseName });
    const isPmOrAdmin = scope.isAdminNoPersona || role === 'project_manager';

    return {
      items: rows.map((a) => {
        const isDesignated = identity.persona !== null && a.approvers.some((x) => x.personId === identity.persona!.id);
        const alreadyDecided = identity.persona !== null && a.decisions.some((d) => d.approverId === identity.persona!.id);
        const roleOk = a.kind === 'approval' ? role === 'client_approver' : true;
        const canDecide = a.status === 'pending' && canApprovePhase && isDesignated && roleOk && !alreadyDecided;
        const canWithdraw =
          a.status === 'pending' &&
          (isPmOrAdmin || (identity.persona !== null && a.requestedBy === identity.persona.id));

        return {
          id: a.id,
          code: a.code,
          kind: a.kind,
          approvalTypeLabel: a.approvalTypeLabel,
          status: a.status,
          requiredRule: a.requiredRule as 'any_one' | 'all' | 'n_of_m',
          requiredCount: a.requiredCount,
          visibility: a.visibility,
          requestedDate: toIsoDate(a.requestedDate),
          decidedDate: toIsoDate(a.decidedDate),
          requestedByName: a.requester?.displayName ?? null,
          note: a.note,
          invalidatedReason: a.invalidatedReason,
          version: a.version,
          canDecide,
          canWithdraw,
          approvers: a.approvers.map((x) => ({
            code: x.person.code,
            name: x.person.displayName,
            isCurrentUser: identity.persona !== null && x.personId === identity.persona.id,
          })),
          decisions: a.decisions.map((d) => ({
            decision: d.decision,
            comment: d.comment,
            decidedDate: toIsoDate(d.decidedDate),
            approverName: d.approver.displayName,
          })),
        };
      }),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 17. GET /api/v1/phases/:id/comments (threaded; soft-deleted placeholders redact body)
  async getPhaseComments(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const visFilter = scope.visibilityFilter(ph.projectId);
    const targetIds = ph.moduleId ? [ph.id, ph.moduleId] : [ph.id];
    const rows = await this.prisma.comment.findMany({
      where: { projectId: ph.projectId, targetId: { in: targetIds }, ...visFilter },
      orderBy: [{ postedDate: 'asc' }, { createdAt: 'asc' }],
      include: { author: { select: { id: true, code: true, displayName: true, defaultRoleLabel: true } } },
    });
    const isClient = scope.isClientFor(ph.projectId);
    const role = scope.roleFor(ph.projectId);
    const isPmOrAdmin = scope.isAdminNoPersona || role === 'project_manager';

    // For comments posted by Platform Admin without persona (authorId === null), match creator via audit_log
    const adminCommentIds = rows.filter((c) => c.authorId === null && c.deletedAt === null).map((c) => c.id);
    const adminCreatorByComment = new Map<string, string>();
    if (adminCommentIds.length > 0 && scope.isAdminNoPersona) {
      const audits = await this.prisma.auditLog.findMany({
        where: { action: 'comment.create', entityType: 'comment', entityId: { in: adminCommentIds } },
        select: { entityId: true, actorUserId: true },
      });
      for (const a of audits) {
        if (a.entityId && a.actorUserId) adminCreatorByComment.set(a.entityId, a.actorUserId);
      }
    }

    const parentAuthorById = new Map<string, string | null>();
    for (const c of rows) parentAuthorById.set(c.id, c.authorId);

    return {
      items: rows.map((c) => {
        const isDeleted = c.deletedAt !== null;
        const isAuthor =
          c.authorId !== null
            ? identity.persona?.id === c.authorId
            : scope.isAdminNoPersona && adminCreatorByComment.get(c.id) === identity.userId;
        const isThreadAuthor = c.parentCommentId
          ? identity.persona?.id != null && parentAuthorById.get(c.parentCommentId) === identity.persona.id
          : isAuthor;
        const canResolve = !isDeleted && (isThreadAuthor || isAuthor || !isClient);
        return {
          id: c.id,
          code: c.code,
          parentCommentId: c.parentCommentId,
          body: isDeleted ? '' : c.body,
          visibility: c.visibility,
          postedDate: toIsoDate(c.postedDate),
          authorName: c.author?.displayName ?? (c.authorId === null ? 'Platform Admin' : null),
          authorCode: c.author?.code ?? null,
          authorRole: c.author?.defaultRoleLabel ?? (c.authorId === null ? 'Platform Admin' : null),
          authorIsAdmin: c.authorId === null,
          resolvedAt: toIsoDateTime(c.resolvedAt),
          editedAt: toIsoDateTime(c.editedAt),
          deletedAt: toIsoDateTime(c.deletedAt),
          isDeleted,
          version: c.version,
          canEdit: !isDeleted && isAuthor,
          canDelete: !isDeleted && (isAuthor || isPmOrAdmin),
          canResolve,
        };
      }),
      reason: rows.length === 0 ? (isClient ? 'no_shared_items' : 'no_data') : null,
    };
  }

  // 18. GET /api/v1/phases/:id/history
  async getPhaseHistory(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const isClient = scope.isClientFor(ph.projectId);
    if (isClient) {
      return { items: [], reason: 'no_shared_items' };
    }
    const rows = await this.prisma.phaseEvent.findMany({
      where: { phaseInstanceId: ph.id },
      orderBy: [{ eventDate: 'desc' }, { createdAt: 'desc' }],
      include: { actor: { select: { displayName: true } } },
    });
    return {
      items: rows.map((e) => ({
        id: e.id,
        eventDate: toIsoDate(e.eventDate),
        status: e.status,
        eventType: e.eventType,
        note: e.note,
        actorName: e.actor?.displayName ?? null,
      })),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 19. GET /api/v1/phases/:id/environments
  async getPhaseEnvironments(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const rows = await this.prisma.environment.findMany({
      where: { projectId: ph.projectId, ...(ph.moduleId ? { moduleId: ph.moduleId } : {}) },
      orderBy: { kind: 'asc' },
    });
    return {
      items: rows.map((e) => ({ id: e.id, kind: e.kind, url: e.url, notes: e.notes, embeddable: e.embeddable })),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 20. GET /api/v1/phases/:id/monitoring (SLO measures — internal team only -> 403 for clients)
  async getPhaseMonitoring(identity: EffectiveIdentity, phaseIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    if (!can(identity, 'internal.view', { projectRole: scope.roleFor(ph.projectId) })) {
      throw new AppError(403, 'forbidden', 'Monitoring data is internal to the delivery team.');
    }
    const rows = await this.prisma.sloMeasure.findMany({
      where: { projectId: ph.projectId, ...(ph.moduleId ? { moduleId: ph.moduleId } : {}) },
      orderBy: { code: 'asc' },
    });
    return {
      items: rows.map((s) => ({
        id: s.id,
        code: s.code,
        metricName: s.metricName,
        targetValue: s.targetValue,
        actualValue: s.actualValue,
        status: s.status,
        notes: s.notes,
      })),
      reason: rows.length === 0 ? 'no_data' : null,
    };
  }

  // 21. GET /api/v1/phases/:id/artifacts?type=...
  async getPhaseArtifacts(identity: EffectiveIdentity, phaseIdOrCode: string, type: string | undefined, limit: number, cursor?: string) {
    const scope = await this.resolveScope(identity);
    const ph = await this.findScopedPhase(scope, phaseIdOrCode);
    const isClient = scope.isClientFor(ph.projectId);
    const visFilter = scope.visibilityFilter(ph.projectId);

    if (isClient && type && INTERNAL_ARTIFACT_TYPES.has(type)) {
      return { items: [], nextCursor: null, reason: 'no_shared_items' };
    }

    let whereClause: Record<string, unknown> = {
      projectId: ph.projectId,
      archivedAt: null,
      ...visFilter,
      ...(type ? { type } : {}),
    };

    if (type === 'release') {
      whereClause = {
        ...whereClause,
        ...(ph.module?.targetReleaseCode ? { code: ph.module.targetReleaseCode } : {}),
      };
    } else if (type === 'change_request' && ph.moduleId) {
      whereClause = { ...whereClause, moduleId: ph.moduleId };
    } else {
      whereClause = { ...whereClause, phaseInstanceId: ph.id };
    }

    const rows = await this.prisma.artifact.findMany({
      where: whereClause,
      orderBy: [{ type: 'asc' }, { code: 'asc' }],
      select: {
        id: true,
        code: true,
        type: true,
        key: true,
        title: true,
        status: true,
        priority: true,
        severity: true,
        visibility: true,
        data: true,
        currentVersionId: true,
        currentVersion: {
          select: {
            versionNo: true,
            kind: true,
            mimeType: true,
            url: true,
          },
        },
      },
    });

    const mapped = rows.map((r) => ({
      id: r.id,
      code: r.code,
      type: r.type,
      key: r.key,
      title: r.title,
      status: r.status,
      priority: r.priority,
      severity: r.severity,
      visibility: r.visibility,
      data: r.data,
      currentVersionId: r.currentVersionId,
      currentVersionNo: r.currentVersion?.versionNo ?? null,
      currentVersionKind: r.currentVersion?.kind ?? null,
      mimeType: r.currentVersion?.mimeType ?? null,
      url: r.currentVersion?.url ?? null,
    }));
    const page = paginate(mapped, limit, cursor);
    return {
      ...page,
      reason: rows.length === 0 ? (isClient ? 'no_shared_items' : 'no_data') : null,
    };
  }

  // 22. GET /api/v1/modules/:id/coverage
  async getModuleCoverage(identity: EffectiveIdentity, moduleIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const mod = assertFoundOrNotFound(await this.findModule(moduleIdOrCode), 'Module not found.');
    scope.assertProject(mod.projectId);
    if (!scope.canViewModule(mod.projectId, mod.id)) {
      throw new AppError(404, 'not_found', 'Module not found.');
    }
    const isClient = scope.isClientFor(mod.projectId);

    const [reqs, testingPhase, testLinks, defectLinks] = await Promise.all([
      this.prisma.artifact.findMany({
        where: { projectId: mod.projectId, moduleId: mod.id, type: 'requirement', archivedAt: null, ...(isClient ? { visibility: 'shared' } : {}) },
        orderBy: { code: 'asc' },
        select: { id: true, code: true, key: true, title: true, status: true },
      }),
      this.prisma.phaseInstance.findFirst({
        where: { moduleId: mod.id, phase: 'testing' },
        select: { status: true },
      }),
      this.prisma.artifactLink.findMany({
        where: { projectId: mod.projectId, linkType: 'verifies' },
        select: { fromArtifactId: true, toArtifactId: true },
      }),
      isClient
        ? Promise.resolve([])
        : this.prisma.artifactLink.findMany({
            where: { projectId: mod.projectId, linkType: 'covers' },
            select: { fromArtifactId: true, toArtifactId: true },
          }),
    ]);

    const verifiedBy = new Map<string, number>();
    for (const l of testLinks) {
      verifiedBy.set(l.toArtifactId, (verifiedBy.get(l.toArtifactId) ?? 0) + 1);
    }
    const defectsByReq = new Map<string, number>();
    for (const l of defectLinks) {
      defectsByReq.set(l.toArtifactId, (defectsByReq.get(l.toArtifactId) ?? 0) + 1);
    }

    const testingNotDue = testingPhase?.status === 'not_started' || testingPhase?.status === 'to_do';

    return {
      moduleId: mod.id,
      moduleCode: mod.code,
      items: reqs.map((r) => {
        const testCount = isClient ? null : (verifiedBy.get(r.id) ?? 0);
        const status =
          isClient
            ? 'N/A'
            : (testCount ?? 0) > 0
              ? 'Covered'
              : testingNotDue
                ? 'Not due yet'
                : 'Gap';
        return {
          requirementId: r.id,
          code: r.code,
          key: r.key,
          title: r.title,
          coverageStatus: status,
          testCaseCount: testCount,
          linkedDefectCount: isClient ? null : (defectsByReq.get(r.id) ?? 0),
        };
      }),
      reason: reqs.length === 0 ? 'no_data' : null,
    };
  }

  // 23. GET /api/v1/projects/:id/risks (team only -> 403 for clients)
  async getProjectRisks(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    if (!can(identity, 'internal.view', { projectRole: scope.roleFor(project.id) })) {
      throw new AppError(403, 'forbidden', 'Risks register is internal to the delivery team.');
    }
    const rows = await this.prisma.risk.findMany({
      where: { projectId: project.id },
      orderBy: [{ score: 'desc' }, { code: 'asc' }],
      include: {
        owner: { select: { displayName: true } },
        modules: { include: { module: { select: { code: true, name: true } } } },
      },
    });
    return {
      items: rows.map((r) => ({
        id: r.id,
        code: r.code,
        title: r.title,
        probability: r.probability,
        impact: r.impact,
        score: r.score,
        status: r.status,
        mitigation: r.mitigation,
        raisedDate: toIsoDate(r.raisedDate),
        ownerName: r.owner?.displayName ?? null,
        modules: r.modules.map((m) => ({ code: m.module.code, name: m.module.name })),
      })),
    };
  }

  // 24. GET /api/v1/projects/:id/budget (team only -> 403 for clients)
  async getProjectBudget(identity: EffectiveIdentity, projectIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    if (!can(identity, 'internal.view', { projectRole: scope.roleFor(project.id) })) {
      throw new AppError(403, 'forbidden', 'Budget data is internal to the delivery team.');
    }
    const rows = await this.prisma.budgetLine.findMany({
      where: { projectId: project.id },
      orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
    });
    return {
      totalBudgetUsd: project.budgetTotalUsd ? Number(project.budgetTotalUsd) : null,
      items: rows.map((b) => ({
        id: b.id,
        code: b.code,
        area: b.area,
        plannedUsd: Number(b.plannedUsd),
        spentUsd: Number(b.spentUsd),
        committedUsd: Number(b.committedUsd),
        notes: b.notes,
      })),
    };
  }

  // 25. GET /api/v1/artifacts/:id (internal id requested by client -> 404!)
  async getArtifactDetail(identity: EffectiveIdentity, artifactIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const art = assertFoundOrNotFound(
      await this.prisma.artifact.findFirst({
        where: UUID_RE.test(artifactIdOrCode) ? { id: artifactIdOrCode, archivedAt: null } : { code: artifactIdOrCode, archivedAt: null },
        include: {
          owner: { select: { displayName: true } },
          module: { select: { id: true, code: true, name: true } },
          phaseInstance: { select: { id: true, code: true, phase: true } },
        },
      }),
      'Artifact not found.'
    );
    scope.assertProject(art.projectId);
    const isClient = scope.isClientFor(art.projectId);
    if (isClient && art.visibility !== 'shared') {
      throw new AppError(404, 'not_found', 'Artifact not found.');
    }
    if (art.moduleId && !scope.canViewModule(art.projectId, art.moduleId)) {
      throw new AppError(404, 'not_found', 'Artifact not found.');
    }
    if (!art.moduleId && scope.allowedModulesFor(art.projectId)) {
      throw new AppError(404, 'not_found', 'Artifact not found.');
    }

    const visFilter = scope.visibilityFilter(art.projectId);
    const [linksOut, linksIn, versions, commentCount] = await Promise.all([
      this.prisma.artifactLink.findMany({
        where: { fromArtifactId: art.id },
        include: { toArtifact: { select: { id: true, code: true, type: true, key: true, title: true, visibility: true } } },
      }),
      this.prisma.artifactLink.findMany({
        where: { toArtifactId: art.id },
        include: { fromArtifact: { select: { id: true, code: true, type: true, key: true, title: true, visibility: true } } },
      }),
      this.prisma.artifactVersion.findMany({
        where: { artifactId: art.id },
        orderBy: { versionNo: 'desc' },
        select: {
          id: true,
          versionNo: true,
          versionLabel: true,
          kind: true,
          changeNote: true,
          effectiveDate: true,
          createdAt: true,
          storageKey: true,
          note: true,
          mimeType: true,
          sizeBytes: true,
          checksum: true,
          url: true,
        },
      }),
      this.prisma.comment.count({ where: { targetId: art.id, deletedAt: null, ...visFilter } }),
    ]);

    return {
      id: art.id,
      code: art.code,
      type: art.type,
      key: art.key,
      title: art.title,
      status: art.status,
      priority: art.priority,
      severity: art.severity,
      visibility: art.visibility,
      origin: art.origin,
      data: art.data,
      ownerName: art.owner?.displayName ?? null,
      module: art.module,
      phaseInstance: art.phaseInstance,
      linksOut: linksOut
        .filter((l) => !isClient || l.toArtifact.visibility === 'shared')
        .map((l) => ({ linkType: l.linkType, artifact: { id: l.toArtifact.id, code: l.toArtifact.code, type: l.toArtifact.type, key: l.toArtifact.key, title: l.toArtifact.title } })),
      linksIn: linksIn
        .filter((l) => !isClient || l.fromArtifact.visibility === 'shared')
        .map((l) => ({ linkType: l.linkType, artifact: { id: l.fromArtifact.id, code: l.fromArtifact.code, type: l.fromArtifact.type, key: l.fromArtifact.key, title: l.fromArtifact.title } })),
      versions: versions.map((v) => ({
        id: v.id,
        versionNo: v.versionNo,
        versionLabel: v.versionLabel,
        kind: v.kind,
        changeNote: v.changeNote,
        effectiveDate: toIsoDate(v.effectiveDate),
        createdAt: toIsoDateTime(v.createdAt),
        hasFile: Boolean(v.storageKey),
        fileName: v.storageKey ? (v.note || v.storageKey.split('/').pop() || null) : null,
        mimeType: v.mimeType,
        sizeBytes: v.sizeBytes !== null && v.sizeBytes !== undefined ? Number(v.sizeBytes) : null,
        checksum: v.checksum,
        url: v.url,
      })),
      commentCount,
      version: art.version,
      permissions: getResourcePermissions(identity, {
        projectRole: scope.roleFor(art.projectId),
        phase: art.phaseInstance?.phase as PhaseName | undefined,
        visibility: art.visibility as 'internal' | 'shared',
      }),
    };
  }

  // 26. GET /api/v1/artifacts/:id/versions/:n
  async getArtifactVersion(identity: EffectiveIdentity, artifactIdOrCode: string, versionNo: number) {
    const scope = await this.resolveScope(identity);
    const art = assertFoundOrNotFound(
      await this.prisma.artifact.findFirst({
        where: UUID_RE.test(artifactIdOrCode) ? { id: artifactIdOrCode, archivedAt: null } : { code: artifactIdOrCode, archivedAt: null },
        select: { id: true, code: true, projectId: true, moduleId: true, visibility: true, title: true },
      }),
      'Artifact not found.'
    );
    scope.assertProject(art.projectId);
    if (scope.isClientFor(art.projectId) && art.visibility !== 'shared') {
      throw new AppError(404, 'not_found', 'Artifact version not found.');
    }
    if (art.moduleId && !scope.canViewModule(art.projectId, art.moduleId)) {
      throw new AppError(404, 'not_found', 'Artifact version not found.');
    }
    if (!art.moduleId && scope.allowedModulesFor(art.projectId)) {
      throw new AppError(404, 'not_found', 'Artifact version not found.');
    }

    const ver = assertFoundOrNotFound(
      await this.prisma.artifactVersion.findFirst({
        where: { artifactId: art.id, versionNo },
        select: {
          id: true,
          versionNo: true,
          versionLabel: true,
          kind: true,
          contentMarkdown: true,
          changeNote: true,
          effectiveDate: true,
          createdAt: true,
          storageKey: true,
          note: true,
          mimeType: true,
          sizeBytes: true,
          checksum: true,
          url: true,
        },
      }),
      'Artifact version not found.'
    );
    return {
      artifactId: art.id,
      artifactCode: art.code,
      title: art.title,
      id: ver.id,
      versionNo: ver.versionNo,
      versionLabel: ver.versionLabel,
      kind: ver.kind,
      contentMarkdown: ver.contentMarkdown,
      changeNote: ver.changeNote,
      effectiveDate: toIsoDate(ver.effectiveDate),
      createdAt: toIsoDateTime(ver.createdAt),
      hasFile: Boolean(ver.storageKey),
      fileName: ver.storageKey ? (ver.note || ver.storageKey.split('/').pop() || null) : null,
      mimeType: ver.mimeType,
      sizeBytes: ver.sizeBytes !== null && ver.sizeBytes !== undefined ? Number(ver.sizeBytes) : null,
      checksum: ver.checksum,
      url: ver.url,
    };
  }

  // 27. GET /api/v1/projects/:id/library
  async getProjectLibrary(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    filters: { type?: string; phase?: string; module?: string; status?: string; visibility?: string; origin?: string; limit: number; cursor?: string }
  ) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const isClient = scope.isClientFor(project.id);
    const allowedModIds = scope.allowedModulesFor(project.id);

    const where: Record<string, unknown> = {
      projectId: project.id,
      archivedAt: null,
      ...(isClient ? { visibility: 'shared' } : filters.visibility ? { visibility: filters.visibility } : {}),
      type: filters.type ? filters.type : { in: [...LIBRARY_DOCUMENT_TYPES] },
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.origin ? { origin: filters.origin } : {}),
      ...(filters.phase ? { phaseInstance: { phase: filters.phase } } : {}),
    };

    if (allowedModIds) {
      where.moduleId = { in: [...allowedModIds] };
    }
    if (filters.module) {
      const mod = await this.findModule(filters.module);
      if (!mod || mod.projectId !== project.id || !scope.canViewModule(project.id, mod.id)) {
        return { items: [], nextCursor: null, reason: 'no_data' };
      }
      where.moduleId = mod.id;
    }

    const rows = await this.prisma.artifact.findMany({
      where,
      orderBy: [{ type: 'asc' }, { code: 'asc' }],
      select: {
        id: true,
        code: true,
        type: true,
        key: true,
        title: true,
        status: true,
        visibility: true,
        origin: true,
        module: { select: { code: true, name: true } },
        phaseInstance: { select: { phase: true } },
      },
    });
    const shaped = rows.map((r) => ({
      id: r.id,
      code: r.code,
      type: r.type,
      key: r.key,
      title: r.title,
      status: r.status,
      visibility: r.visibility,
      origin: r.origin as 'manual' | 'uploaded' | 'generated' | 'integration',
      moduleCode: r.module?.code ?? null,
      moduleName: r.module?.name ?? null,
      phase: r.phaseInstance?.phase ?? null,
    }));
    const page = paginate(shaped, filters.limit, filters.cursor);
    return {
      ...page,
      reason: shaped.length === 0 ? 'no_data' : null,
    };
  }

  // 28. GET /api/v1/projects/:id/alerts
  async getProjectAlerts(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    filters: { severity?: string; status?: string; module?: string; rule?: string; assignedToMe?: boolean; limit: number; cursor?: string }
  ) {
    const scope = await this.resolveScope(identity);
    const project = assertFoundOrNotFound(await this.findProject(projectIdOrCode), 'Project not found.');
    scope.assertProject(project.id);
    const isClient = scope.isClientFor(project.id);
    const allowedModIds = scope.allowedModulesFor(project.id);

    const where: Record<string, unknown> = {
      projectId: project.id,
      ...(isClient ? { sharedWithClient: true } : {}),
      ...(filters.severity ? { severity: filters.severity } : {}),
      ...(filters.status ? { status: filters.status } : {}),
      ...(!isClient && filters.rule ? { ruleKey: filters.rule } : {}),
      ...(!isClient && filters.assignedToMe && identity.persona ? { assignedTo: identity.persona.id } : {}),
      ...(allowedModIds ? { moduleId: { in: [...allowedModIds] } } : {}),
    };

    if (filters.module) {
      const mod = await this.findModule(filters.module);
      if (!mod || mod.projectId !== project.id || !scope.canViewModule(project.id, mod.id)) {
        return { items: [], nextCursor: null, reason: 'no_data' };
      }
      where.moduleId = mod.id;
    }

    const rows = await this.prisma.alert.findMany({
      where,
      orderBy: [{ severity: 'asc' }, { raisedDate: 'desc' }, { code: 'asc' }],
      include: {
        module: { select: { code: true, name: true } },
        phaseInstance: { select: { code: true, phase: true } },
        assignee: { select: { displayName: true } },
      },
    });
    const shaped = rows.map((a) => this.shapeAlert(a, isClient));
    const page = paginate(shaped, filters.limit, filters.cursor);
    return {
      ...page,
      reason: shaped.length === 0 ? (isClient ? 'no_shared_items' : 'no_data') : null,
    };
  }

  // 29. GET /api/v1/alerts/:id (unshared alert requested by client -> 404!)
  async getAlertDetail(identity: EffectiveIdentity, alertIdOrCode: string) {
    const scope = await this.resolveScope(identity);
    const alert = assertFoundOrNotFound(
      await this.prisma.alert.findFirst({
        where: UUID_RE.test(alertIdOrCode) ? { id: alertIdOrCode } : { code: alertIdOrCode },
        include: {
          module: { select: { id: true, code: true, name: true } },
          phaseInstance: { select: { code: true, phase: true } },
          assignee: { select: { displayName: true } },
          events: { orderBy: { eventDate: 'desc' } },
        },
      }),
      'Alert not found.'
    );
    scope.assertProject(alert.projectId);
    const isClient = scope.isClientFor(alert.projectId);
    if (isClient && !alert.sharedWithClient) {
      throw new AppError(404, 'not_found', 'Alert not found.');
    }
    if (alert.moduleId && !scope.canViewModule(alert.projectId, alert.moduleId)) {
      throw new AppError(404, 'not_found', 'Alert not found.');
    }

    return {
      ...this.shapeAlert(alert, isClient),
      events: isClient
        ? []
        : alert.events.map((e) => ({
            id: e.id,
            eventDate: toIsoDate(e.eventDate),
            eventType: e.eventType,
            actorLabel: e.actorLabel,
            note: e.note,
          })),
      permissions: getResourcePermissions(identity, { projectRole: scope.roleFor(alert.projectId) }),
    };
  }
}
