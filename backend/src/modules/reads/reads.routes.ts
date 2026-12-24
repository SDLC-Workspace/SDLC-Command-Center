import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import type { ReadsRepository } from './repository.js';
import {
  alertDetailResponseDto,
  alertsQuerySchema,
  artifactDetailResponseDto,
  artifactVersionParamSchema,
  artifactVersionResponseDto,
  categoryDashboardResponseDto,
  clientDashboardResponseDto,
  clientsListResponseDto,
  homeResponseDto,
  idParamSchema,
  includeArchivedQuerySchema,
  includeRemovedQuerySchema,
  libraryQuerySchema,
  moduleCoverageResponseDto,
  moduleOverviewResponseDto,
  modulePhasesResponseDto,
  paginationQuerySchema,
  phaseApprovalsResponseDto,
  phaseArtifactsQuerySchema,
  phaseArtifactsResponseDto,
  phaseCommentsResponseDto,
  phaseCriteriaResponseDto,
  phaseDetailResponseDto,
  phaseDocumentsResponseDto,
  phaseEnvironmentsResponseDto,
  phaseHistoryResponseDto,
  phaseMilestonesResponseDto,
  phaseMonitoringResponseDto,
  phaseTasksResponseDto,
  projectAlertsResponseDto,
  projectBudgetResponseDto,
  projectDashboardResponseDto,
  projectLibraryResponseDto,
  projectMeetingsResponseDto,
  projectMembersResponseDto,
  projectRisksResponseDto,
  projectStructureResponseDto,
  projectWorkspaceResponseDto,
} from './schemas.js';

/**
 * All 30 read-only endpoints under /api/v1 (29 from Step 5B + project meetings from Step 5C).
 * Every route declares a strict Zod success DTO serialized by fastify-type-provider-zod (strips unknown fields).
 * Handlers also parse through the same DTO so TypeScript stays strictly typed with zero `as` casts.
 * Zero Prisma imports allowed in route files.
 */
export async function registerReadsRoutes(
  rawApp: FastifyInstance,
  deps: {
    repo: ReadsRepository;
    authenticate: (req: FastifyRequest) => Promise<void>;
  }
) {
  const app = rawApp.withTypeProvider<ZodTypeProvider>();
  const auth = async (req: FastifyRequest) => {
    await deps.authenticate(req);
  };

  app.get(
    '/api/v1/home',
    { schema: { tags: ['Home'], summary: 'Home dashboard across accessible projects', response: { 200: homeResponseDto } }, preHandler: auth },
    async (req) => homeResponseDto.parse(await deps.repo.getHome(req.effectiveIdentity!))
  );

  app.get(
    '/api/v1/projects/:id/structure',
    { schema: { tags: ['Structure'], summary: 'Project sidebar tree (categories and modules)', params: idParamSchema, querystring: includeArchivedQuerySchema, response: { 200: projectStructureResponseDto } }, preHandler: auth },
    async (req) => projectStructureResponseDto.parse(await deps.repo.getProjectStructure(req.effectiveIdentity!, req.params.id, req.query.includeArchived))
  );

  app.get(
    '/api/v1/projects/:id/dashboard',
    { schema: { tags: ['Dashboards'], summary: 'Project aggregate dashboard, grid, category roll-ups, alerts, activity', params: idParamSchema, response: { 200: projectDashboardResponseDto } }, preHandler: auth },
    async (req) => projectDashboardResponseDto.parse(await deps.repo.getProjectDashboard(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/projects/:id/workspace',
    { schema: { tags: ['Dashboards'], summary: 'Project-level Planning workspace, shared docs, releases', params: idParamSchema, response: { 200: projectWorkspaceResponseDto } }, preHandler: auth },
    async (req) => projectWorkspaceResponseDto.parse(await deps.repo.getProjectWorkspace(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/categories/:id/dashboard',
    { schema: { tags: ['Dashboards'], summary: 'Category aggregate dashboard', params: idParamSchema, response: { 200: categoryDashboardResponseDto } }, preHandler: auth },
    async (req) => categoryDashboardResponseDto.parse(await deps.repo.getCategoryDashboard(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/clients',
    { schema: { tags: ['Clients'], summary: 'List clients (Platform Admin only)', querystring: includeArchivedQuerySchema, response: { 200: clientsListResponseDto } }, preHandler: auth },
    async (req) => clientsListResponseDto.parse(await deps.repo.getClients(req.effectiveIdentity!, req.query.includeArchived))
  );

  app.get(
    '/api/v1/clients/:id/dashboard',
    { schema: { tags: ['Clients'], summary: 'Client dashboard (Platform Admin only)', params: idParamSchema, querystring: includeArchivedQuerySchema, response: { 200: clientDashboardResponseDto } }, preHandler: auth },
    async (req) => clientDashboardResponseDto.parse(await deps.repo.getClientDashboard(req.effectiveIdentity!, req.params.id, req.query.includeArchived))
  );

  app.get(
    '/api/v1/projects/:id/members',
    {
      schema: {
        tags: ['Structure'],
        summary: 'Project members directory (internal team only)',
        params: idParamSchema,
        querystring: includeRemovedQuerySchema,
        response: { 200: projectMembersResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      projectMembersResponseDto.parse(
        await deps.repo.getProjectMembers(req.effectiveIdentity!, req.params.id, Boolean(req.query.includeRemoved))
      )
  );

  app.get(
    '/api/v1/modules/:id/overview',
    { schema: { tags: ['Modules'], summary: 'Module overview with phases, alerts, docs, dependencies', params: idParamSchema, response: { 200: moduleOverviewResponseDto } }, preHandler: auth },
    async (req) => moduleOverviewResponseDto.parse(await deps.repo.getModuleOverview(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/modules/:id/phases',
    { schema: { tags: ['Modules'], summary: 'Module 7 SDLC phases summary', params: idParamSchema, response: { 200: modulePhasesResponseDto } }, preHandler: auth },
    async (req) => modulePhasesResponseDto.parse(await deps.repo.getModulePhases(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id',
    { schema: { tags: ['Phases'], summary: 'Phase workspace header, criteria count, approval banner, visible tabs, permissions', params: idParamSchema, response: { 200: phaseDetailResponseDto } }, preHandler: auth },
    async (req) => phaseDetailResponseDto.parse(await deps.repo.getPhaseDetail(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/tasks',
    { schema: { tags: ['Phases'], summary: 'Tasks for a phase (cursor paginated)', params: idParamSchema, querystring: paginationQuerySchema, response: { 200: phaseTasksResponseDto } }, preHandler: auth },
    async (req) => phaseTasksResponseDto.parse(await deps.repo.getPhaseTasks(req.effectiveIdentity!, req.params.id, req.query.limit, req.query.cursor))
  );

  app.get(
    '/api/v1/phases/:id/criteria',
    { schema: { tags: ['Phases'], summary: 'Exit criteria for a phase', params: idParamSchema, response: { 200: phaseCriteriaResponseDto } }, preHandler: auth },
    async (req) => phaseCriteriaResponseDto.parse(await deps.repo.getPhaseCriteria(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/milestones',
    { schema: { tags: ['Phases'], summary: 'Milestones and computed timeline union for a phase', params: idParamSchema, response: { 200: phaseMilestonesResponseDto } }, preHandler: auth },
    async (req) => phaseMilestonesResponseDto.parse(await deps.repo.getPhaseMilestones(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/documents',
    { schema: { tags: ['Phases'], summary: 'Documents attached to a phase', params: idParamSchema, response: { 200: phaseDocumentsResponseDto } }, preHandler: auth },
    async (req) => phaseDocumentsResponseDto.parse(await deps.repo.getPhaseDocuments(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/approvals',
    { schema: { tags: ['Phases'], summary: 'Approval requests and decisions for a phase', params: idParamSchema, response: { 200: phaseApprovalsResponseDto } }, preHandler: auth },
    async (req) => phaseApprovalsResponseDto.parse(await deps.repo.getPhaseApprovals(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/comments',
    { schema: { tags: ['Phases'], summary: 'Threaded comments for a phase/module', params: idParamSchema, response: { 200: phaseCommentsResponseDto } }, preHandler: auth },
    async (req) => phaseCommentsResponseDto.parse(await deps.repo.getPhaseComments(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/history',
    { schema: { tags: ['Phases'], summary: 'Phase status event history (internal team only)', params: idParamSchema, response: { 200: phaseHistoryResponseDto } }, preHandler: auth },
    async (req) => phaseHistoryResponseDto.parse(await deps.repo.getPhaseHistory(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/environments',
    { schema: { tags: ['Phases'], summary: 'Environment URLs for a phase/module', params: idParamSchema, response: { 200: phaseEnvironmentsResponseDto } }, preHandler: auth },
    async (req) => phaseEnvironmentsResponseDto.parse(await deps.repo.getPhaseEnvironments(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/monitoring',
    { schema: { tags: ['Phases'], summary: 'Maintenance SLO monitoring measures (internal team only)', params: idParamSchema, response: { 200: phaseMonitoringResponseDto } }, preHandler: auth },
    async (req) => phaseMonitoringResponseDto.parse(await deps.repo.getPhaseMonitoring(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/phases/:id/artifacts',
    { schema: { tags: ['Phases'], summary: 'Artifacts for a phase filtered by type (cursor paginated)', params: idParamSchema, querystring: phaseArtifactsQuerySchema, response: { 200: phaseArtifactsResponseDto } }, preHandler: auth },
    async (req) =>
      phaseArtifactsResponseDto.parse(
        await deps.repo.getPhaseArtifacts(req.effectiveIdentity!, req.params.id, req.query.type, req.query.limit, req.query.cursor)
      )
  );

  app.get(
    '/api/v1/modules/:id/coverage',
    { schema: { tags: ['Modules'], summary: 'Module requirements coverage matrix', params: idParamSchema, response: { 200: moduleCoverageResponseDto } }, preHandler: auth },
    async (req) => moduleCoverageResponseDto.parse(await deps.repo.getModuleCoverage(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/projects/:id/risks',
    { schema: { tags: ['Governance'], summary: 'Project risk register (internal team only)', params: idParamSchema, response: { 200: projectRisksResponseDto } }, preHandler: auth },
    async (req) => projectRisksResponseDto.parse(await deps.repo.getProjectRisks(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/projects/:id/budget',
    { schema: { tags: ['Governance'], summary: 'Project budget lines (internal team only)', params: idParamSchema, response: { 200: projectBudgetResponseDto } }, preHandler: auth },
    async (req) => projectBudgetResponseDto.parse(await deps.repo.getProjectBudget(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/projects/:id/meetings',
    { schema: { tags: ['Governance'], summary: 'Project-level stakeholder meetings & records (visibility filtered)', params: idParamSchema, response: { 200: projectMeetingsResponseDto } }, preHandler: auth },
    async (req) => projectMeetingsResponseDto.parse(await deps.repo.getProjectMeetings(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/artifacts/:id',
    { schema: { tags: ['Artifacts'], summary: 'Artifact detail with links, versions, comment count, permissions', params: idParamSchema, response: { 200: artifactDetailResponseDto } }, preHandler: auth },
    async (req) => artifactDetailResponseDto.parse(await deps.repo.getArtifactDetail(req.effectiveIdentity!, req.params.id))
  );

  app.get(
    '/api/v1/artifacts/:id/versions/:n',
    { schema: { tags: ['Artifacts'], summary: 'Artifact version Markdown content', params: artifactVersionParamSchema, response: { 200: artifactVersionResponseDto } }, preHandler: auth },
    async (req) => artifactVersionResponseDto.parse(await deps.repo.getArtifactVersion(req.effectiveIdentity!, req.params.id, req.params.n))
  );

  app.get(
    '/api/v1/projects/:id/library',
    { schema: { tags: ['Artifacts'], summary: 'Project document and artifact library with filters', params: idParamSchema, querystring: libraryQuerySchema, response: { 200: projectLibraryResponseDto } }, preHandler: auth },
    async (req) => projectLibraryResponseDto.parse(await deps.repo.getProjectLibrary(req.effectiveIdentity!, req.params.id, req.query))
  );

  app.get(
    '/api/v1/projects/:id/alerts',
    { schema: { tags: ['Alerts'], summary: 'Project alerts (clients see shared redacted alerts only)', params: idParamSchema, querystring: alertsQuerySchema, response: { 200: projectAlertsResponseDto } }, preHandler: auth },
    async (req) => projectAlertsResponseDto.parse(await deps.repo.getProjectAlerts(req.effectiveIdentity!, req.params.id, req.query))
  );

  app.get(
    '/api/v1/alerts/:id',
    { schema: { tags: ['Alerts'], summary: 'Alert detail (clients get 404 on unshared alerts)', params: idParamSchema, response: { 200: alertDetailResponseDto } }, preHandler: auth },
    async (req) => alertDetailResponseDto.parse(await deps.repo.getAlertDetail(req.effectiveIdentity!, req.params.id))
  );
}
