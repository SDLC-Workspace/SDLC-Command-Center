import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  adminPeopleListResponseDto,
  categoryMutationResponseDto,
  clientMutationResponseDto,
  createCategoryBodySchema,
  createClientBodySchema,
  createModuleBodySchema,
  createModuleDependencyBodySchema,
  createProjectBodySchema,
  deleteModuleDependencyQuerySchema,
  deleteModuleDependencyResponseDto,
  moduleDependencyMutationResponseDto,
  moduleMutationResponseDto,
  projectMutationResponseDto,
  reorderStructureBodySchema,
  reorderStructureResponseDto,
  updateCategoryBodySchema,
  updateClientBodySchema,
  updateModuleBodySchema,
  updateProjectBodySchema,
} from './schemas.js';
import type { OrgStructureService } from './service.js';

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
 * Step 9B Part 1: Organisation and structure CRUD routes.
 * Zero Prisma imports allowed in route files.
 */
export async function registerOrgStructureRoutes(
  rawApp: FastifyInstance,
  deps: {
    org: OrgStructureService;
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

  app.get(
    '/api/v1/admin/people',
    {
      schema: {
        tags: ['Org Structure'],
        summary: 'List active people for project PM assignment (Platform Admin only)',
        response: { 200: adminPeopleListResponseDto },
      },
      preHandler: auth,
    },
    async (req) => adminPeopleListResponseDto.parse(await deps.org.listAdminPeople(req.effectiveIdentity!))
  );

  app.post(
    '/api/v1/clients',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Create a client (Platform Admin only)',
        body: createClientBodySchema,
        response: { 201: clientMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = clientMutationResponseDto.parse(
        await deps.org.createClient(req.effectiveIdentity!, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/clients/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Update, archive, or restore a client (Platform Admin only)',
        params: idParamSchema,
        body: updateClientBodySchema,
        response: { 200: clientMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      clientMutationResponseDto.parse(
        await deps.org.updateClient(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/clients/:id/projects',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Create a project with Planning phase and 5 default alert rule configs (Platform Admin only)',
        params: idParamSchema,
        body: createProjectBodySchema,
        response: { 201: projectMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = projectMutationResponseDto.parse(
        await deps.org.createProject(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/projects/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Update, archive, or restore a project (Platform Admin only)',
        params: idParamSchema,
        body: updateProjectBodySchema,
        response: { 200: projectMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      projectMutationResponseDto.parse(
        await deps.org.updateProject(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/projects/:id/categories',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Create a category in a project (Admin or PM)',
        params: idParamSchema,
        body: createCategoryBodySchema,
        response: { 201: categoryMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = categoryMutationResponseDto.parse(
        await deps.org.createCategory(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/categories/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Update, archive, or restore a category (Admin or PM)',
        params: idParamSchema,
        body: updateCategoryBodySchema,
        response: { 200: categoryMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      categoryMutationResponseDto.parse(
        await deps.org.updateCategory(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/projects/:id/modules',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Create a module with 7 phases and 4 default exit criteria per phase (Admin or PM)',
        params: idParamSchema,
        body: createModuleBodySchema,
        response: { 201: moduleMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = moduleMutationResponseDto.parse(
        await deps.org.createModule(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/modules/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Update, move, archive, or restore a module (Admin or PM)',
        params: idParamSchema,
        body: updateModuleBodySchema,
        response: { 200: moduleMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      moduleMutationResponseDto.parse(
        await deps.org.updateModule(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.put(
    '/api/v1/projects/:id/structure/order',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Reorder categories and modules in one atomic call (Admin or PM)',
        params: idParamSchema,
        body: reorderStructureBodySchema,
        response: { 200: reorderStructureResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      reorderStructureResponseDto.parse(
        await deps.org.reorderStructure(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/modules/:id/dependencies',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Add a module dependency with self/duplicate/cycle checks (Admin or PM)',
        params: idParamSchema,
        body: createModuleDependencyBodySchema,
        response: { 201: moduleDependencyMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = moduleDependencyMutationResponseDto.parse(
        await deps.org.addModuleDependency(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.delete(
    '/api/v1/modules/:id/dependencies',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Org Structure'],
        summary: 'Remove a module dependency (Admin or PM)',
        params: idParamSchema,
        querystring: deleteModuleDependencyQuerySchema,
        response: { 200: deleteModuleDependencyResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      deleteModuleDependencyResponseDto.parse(
        await deps.org.deleteModuleDependency(
          req.effectiveIdentity!,
          req.params.id,
          req.query.dependsOnModuleId,
          requestMeta(req)
        )
      )
  );
}
