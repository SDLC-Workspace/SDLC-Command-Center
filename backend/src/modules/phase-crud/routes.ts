import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  artifactOptionsQuerySchema,
  artifactOptionsResponseDto,
  createCriterionBodySchema,
  createMilestoneBodySchema,
  createRequirementBodySchema,
  createTaskBodySchema,
  criterionMutationResponse9b2Dto,
  deleteCriterionResponseDto,
  milestoneMutationResponseDto,
  reorderCriteriaBodySchema,
  reorderCriteriaResponseDto,
  requirementMutationResponseDto,
  taskMutationResponse9b2Dto,
  updateCriterionBodySchema,
  updateMilestoneBodySchema,
  updateRequirementBodySchema,
  updateTaskBodySchema,
} from './schemas.js';
import type { PhaseCrudService } from './service.js';

function requestMeta(req: FastifyRequest): RequestMeta {
  const reasonHeader = req.headers['x-audit-reason'];
  return {
    requestId: String(req.id),
    ip: req.ip ?? null,
    userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : null,
    reason: typeof reasonHeader === 'string' && reasonHeader.trim() ? reasonHeader.trim().slice(0, 500) : null,
  };
}

/**
 * Step 9B Part 2: Phase-tab CRUD routes (tasks, exit criteria, requirements, milestones).
 * Zero Prisma imports allowed in route files.
 */
export async function registerPhaseCrudRoutes(
  rawApp: FastifyInstance,
  deps: {
    phaseCrud: PhaseCrudService;
    authenticate: (req: FastifyRequest) => Promise<void>;
    writeRateLimitMax?: number;
  }
) {
  const app = rawApp.withTypeProvider<ZodTypeProvider>();
  const auth = async (req: FastifyRequest) => {
    await deps.authenticate(req);
  };
  const writeRateLimit = {
    hook: 'preHandler' as const,
    max: deps.writeRateLimitMax ?? 60,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.realIdentity?.userId ?? req.effectiveIdentity?.userId ?? req.ip,
  };

  // Tasks
  app.post(
    '/api/v1/phases/:id/tasks',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Create a task in a phase (status starts at to_do; visibility defaults internal)',
        params: idParamSchema,
        body: createTaskBodySchema,
        response: { 201: taskMutationResponse9b2Dto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = taskMutationResponse9b2Dto.parse(
        await deps.phaseCrud.createTask(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/tasks/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Edit or archive a task (status changes stay in PATCH /tasks/:id/status)',
        params: idParamSchema,
        body: updateTaskBodySchema,
        response: { 200: taskMutationResponse9b2Dto },
      },
      preHandler: auth,
    },
    async (req) =>
      taskMutationResponse9b2Dto.parse(
        await deps.phaseCrud.updateTask(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  // Exit criteria
  app.post(
    '/api/v1/phases/:id/criteria',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Add an exit criterion to a phase (Admin or PM only; templates untouched)',
        params: idParamSchema,
        body: createCriterionBodySchema,
        response: { 201: criterionMutationResponse9b2Dto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = criterionMutationResponse9b2Dto.parse(
        await deps.phaseCrud.createCriterion(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/criteria/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Update exit criterion text or required flag (Admin or PM only)',
        params: idParamSchema,
        body: updateCriterionBodySchema,
        response: { 200: criterionMutationResponse9b2Dto },
      },
      preHandler: auth,
    },
    async (req) =>
      criterionMutationResponse9b2Dto.parse(
        await deps.phaseCrud.updateCriterion(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.put(
    '/api/v1/phases/:id/criteria/order',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Reorder exit criteria on a phase (Admin or PM only)',
        params: idParamSchema,
        body: reorderCriteriaBodySchema,
        response: { 200: reorderCriteriaResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      reorderCriteriaResponseDto.parse(
        await deps.phaseCrud.reorderCriteria(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.delete(
    '/api/v1/criteria/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Remove an exit criterion from a phase (Admin or PM only; templates untouched)',
        params: idParamSchema,
        response: { 200: deleteCriterionResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      deleteCriterionResponseDto.parse(
        await deps.phaseCrud.deleteCriterion(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );

  // Requirements + link options
  app.get(
    '/api/v1/projects/:id/artifacts/options',
    {
      schema: {
        tags: ['Phase CRUD'],
        summary: 'List scoped design elements and test cases for requirement linking',
        params: idParamSchema,
        querystring: artifactOptionsQuerySchema,
        response: { 200: artifactOptionsResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      artifactOptionsResponseDto.parse(
        await deps.phaseCrud.listArtifactOptions(req.effectiveIdentity!, req.params.id, req.query.types)
      )
  );

  app.post(
    '/api/v1/phases/:id/requirements',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Create a requirement artifact with auto REQ-n key and optional links',
        params: idParamSchema,
        body: createRequirementBodySchema,
        response: { 201: requirementMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = requirementMutationResponseDto.parse(
        await deps.phaseCrud.createRequirement(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/artifacts/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Update a requirement artifact and its design element / test case links',
        params: idParamSchema,
        body: updateRequirementBodySchema,
        response: { 200: requirementMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      requirementMutationResponseDto.parse(
        await deps.phaseCrud.updateRequirement(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  // Milestones
  app.post(
    '/api/v1/projects/:id/milestones',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Add a milestone (project-level or linked to a phase)',
        params: idParamSchema,
        body: createMilestoneBodySchema,
        response: { 201: milestoneMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = milestoneMutationResponseDto.parse(
        await deps.phaseCrud.createMilestone(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/milestones/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Phase CRUD'],
        summary: 'Edit a milestone (title, due date, optional phase, status, visibility)',
        params: idParamSchema,
        body: updateMilestoneBodySchema,
        response: { 200: milestoneMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      milestoneMutationResponseDto.parse(
        await deps.phaseCrud.updateMilestone(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );
}
