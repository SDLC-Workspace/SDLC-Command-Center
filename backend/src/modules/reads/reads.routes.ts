import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import type { ReadsRepository } from './repository.js';
import {
  alertsQuerySchema,
  artifactVersionParamSchema,
  genericOkSchema,
  idParamSchema,
  libraryQuerySchema,
  paginationQuerySchema,
  phaseArtifactsQuerySchema,
} from './schemas.js';

/**
 * All 29 read-only endpoints under /api/v1 (Step 5B §5).
 * Strictly delegates every query to ReadsRepository (zero Prisma imports allowed here).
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

  // 1. Home
  app.get(
    '/api/v1/home',
    {
      schema: {
        tags: ['Home'],
        summary: 'Home dashboard across accessible projects',
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getHome(req.effectiveIdentity!)
  );

  // 2. Project structure (sidebar tree)
  app.get(
    '/api/v1/projects/:id/structure',
    {
      schema: {
        tags: ['Structure'],
        summary: 'Project sidebar tree (categories and modules)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectStructure(req.effectiveIdentity!, req.params.id)
  );

  // 3. Project dashboard
  app.get(
    '/api/v1/projects/:id/dashboard',
    {
      schema: {
        tags: ['Dashboards'],
        summary: 'Project aggregate dashboard, grid, category roll-ups, alerts, activity',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectDashboard(req.effectiveIdentity!, req.params.id)
  );

  // 4. Project workspace
  app.get(
    '/api/v1/projects/:id/workspace',
    {
      schema: {
        tags: ['Dashboards'],
        summary: 'Project-level Planning workspace, shared docs, releases',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectWorkspace(req.effectiveIdentity!, req.params.id)
  );

  // 5. Category dashboard
  app.get(
    '/api/v1/categories/:id/dashboard',
    {
      schema: {
        tags: ['Dashboards'],
        summary: 'Category aggregate dashboard',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getCategoryDashboard(req.effectiveIdentity!, req.params.id)
  );

  // 6. Clients list (admin only)
  app.get(
    '/api/v1/clients',
    {
      schema: {
        tags: ['Clients'],
        summary: 'List clients (Platform Admin only)',
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getClients(req.effectiveIdentity!)
  );

  // 7. Client dashboard (admin only)
  app.get(
    '/api/v1/clients/:id/dashboard',
    {
      schema: {
        tags: ['Clients'],
        summary: 'Client dashboard (Platform Admin only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getClientDashboard(req.effectiveIdentity!, req.params.id)
  );

  // 8. Project members (team only)
  app.get(
    '/api/v1/projects/:id/members',
    {
      schema: {
        tags: ['Structure'],
        summary: 'Project members directory (internal team only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectMembers(req.effectiveIdentity!, req.params.id)
  );

  // 9. Module overview
  app.get(
    '/api/v1/modules/:id/overview',
    {
      schema: {
        tags: ['Modules'],
        summary: 'Module overview with phases, alerts, docs, dependencies',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getModuleOverview(req.effectiveIdentity!, req.params.id)
  );

  // 10. Module phases list
  app.get(
    '/api/v1/modules/:id/phases',
    {
      schema: {
        tags: ['Modules'],
        summary: 'Module 7 SDLC phases summary',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getModulePhases(req.effectiveIdentity!, req.params.id)
  );

  // 11. Phase header/detail
  app.get(
    '/api/v1/phases/:id',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Phase workspace header, criteria count, approval banner, visible tabs, permissions',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseDetail(req.effectiveIdentity!, req.params.id)
  );

  // 12. Phase tasks
  app.get(
    '/api/v1/phases/:id/tasks',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Tasks for a phase (cursor paginated)',
        params: idParamSchema,
        querystring: paginationQuerySchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseTasks(req.effectiveIdentity!, req.params.id, req.query.limit, req.query.cursor)
  );

  // 13. Phase exit criteria
  app.get(
    '/api/v1/phases/:id/criteria',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Exit criteria for a phase',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseCriteria(req.effectiveIdentity!, req.params.id)
  );

  // 14. Phase milestones
  app.get(
    '/api/v1/phases/:id/milestones',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Milestones for a phase',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseMilestones(req.effectiveIdentity!, req.params.id)
  );

  // 15. Phase documents
  app.get(
    '/api/v1/phases/:id/documents',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Documents attached to a phase',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseDocuments(req.effectiveIdentity!, req.params.id)
  );

  // 16. Phase approvals
  app.get(
    '/api/v1/phases/:id/approvals',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Approval requests and decisions for a phase',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseApprovals(req.effectiveIdentity!, req.params.id)
  );

  // 17. Phase comments
  app.get(
    '/api/v1/phases/:id/comments',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Threaded comments for a phase/module',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseComments(req.effectiveIdentity!, req.params.id)
  );

  // 18. Phase history
  app.get(
    '/api/v1/phases/:id/history',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Phase status event history (internal team only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseHistory(req.effectiveIdentity!, req.params.id)
  );

  // 19. Phase environments
  app.get(
    '/api/v1/phases/:id/environments',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Environment URLs for a phase/module',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseEnvironments(req.effectiveIdentity!, req.params.id)
  );

  // 20. Phase monitoring (SLO measures)
  app.get(
    '/api/v1/phases/:id/monitoring',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Maintenance SLO monitoring measures (internal team only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getPhaseMonitoring(req.effectiveIdentity!, req.params.id)
  );

  // 21. Phase artifacts by type
  app.get(
    '/api/v1/phases/:id/artifacts',
    {
      schema: {
        tags: ['Phases'],
        summary: 'Artifacts for a phase filtered by type (cursor paginated)',
        params: idParamSchema,
        querystring: phaseArtifactsQuerySchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) =>
      deps.repo.getPhaseArtifacts(req.effectiveIdentity!, req.params.id, req.query.type, req.query.limit, req.query.cursor)
  );

  // 22. Module requirement test coverage
  app.get(
    '/api/v1/modules/:id/coverage',
    {
      schema: {
        tags: ['Modules'],
        summary: 'Module requirements coverage matrix',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getModuleCoverage(req.effectiveIdentity!, req.params.id)
  );

  // 23. Project risks (internal team only)
  app.get(
    '/api/v1/projects/:id/risks',
    {
      schema: {
        tags: ['Governance'],
        summary: 'Project risk register (internal team only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectRisks(req.effectiveIdentity!, req.params.id)
  );

  // 24. Project budget (internal team only)
  app.get(
    '/api/v1/projects/:id/budget',
    {
      schema: {
        tags: ['Governance'],
        summary: 'Project budget lines (internal team only)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectBudget(req.effectiveIdentity!, req.params.id)
  );

  // 25. Artifact detail
  app.get(
    '/api/v1/artifacts/:id',
    {
      schema: {
        tags: ['Artifacts'],
        summary: 'Artifact detail with links, versions, comment count, permissions',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getArtifactDetail(req.effectiveIdentity!, req.params.id)
  );

  // 26. Artifact version content
  app.get(
    '/api/v1/artifacts/:id/versions/:n',
    {
      schema: {
        tags: ['Artifacts'],
        summary: 'Artifact version Markdown content',
        params: artifactVersionParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getArtifactVersion(req.effectiveIdentity!, req.params.id, req.params.n)
  );

  // 27. Project document / artifact library
  app.get(
    '/api/v1/projects/:id/library',
    {
      schema: {
        tags: ['Artifacts'],
        summary: 'Project document and artifact library with filters',
        params: idParamSchema,
        querystring: libraryQuerySchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectLibrary(req.effectiveIdentity!, req.params.id, req.query)
  );

  // 28. Project alerts
  app.get(
    '/api/v1/projects/:id/alerts',
    {
      schema: {
        tags: ['Alerts'],
        summary: 'Project alerts (clients see shared redacted alerts only)',
        params: idParamSchema,
        querystring: alertsQuerySchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getProjectAlerts(req.effectiveIdentity!, req.params.id, req.query)
  );

  // 29. Alert detail
  app.get(
    '/api/v1/alerts/:id',
    {
      schema: {
        tags: ['Alerts'],
        summary: 'Alert detail (clients get 404 on unshared alerts)',
        params: idParamSchema,
        response: { 200: genericOkSchema },
      },
      preHandler: auth,
    },
    async (req) => deps.repo.getAlertDetail(req.effectiveIdentity!, req.params.id)
  );

  // Suppress unused import lint warning if z is kept for route expansions
  void z;
}
