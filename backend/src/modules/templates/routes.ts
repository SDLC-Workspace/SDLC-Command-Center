import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  cloneDocumentTemplateBodySchema,
  deleteStructureTemplateResponseDto,
  documentTemplateDto,
  documentTemplatesListResponseDto,
  documentTemplatesQuerySchema,
  exitCriteriaDefaultsQuerySchema,
  exitCriteriaDefaultsResponseDto,
  saveProjectAsTemplateBodySchema,
  structureTemplateDto,
  structureTemplatesListResponseDto,
  updateDocumentTemplateBodySchema,
  upsertExitCriteriaDefaultsBodySchema,
  upsertExitCriteriaDefaultsResponseDto,
} from './schemas.js';
import type { TemplatesService } from './service.js';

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
 * Step 9E Part 2: Templates screen (S26) routes.
 * Zero Prisma imports allowed in route files.
 */
export async function registerTemplatesRoutes(
  rawApp: FastifyInstance,
  deps: {
    templates: TemplatesService;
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
    '/api/v1/templates/structure',
    {
      schema: {
        tags: ['Templates'],
        summary: 'List system and custom structure templates (team-only)',
        response: { 200: structureTemplatesListResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      structureTemplatesListResponseDto.parse(
        await deps.templates.listStructureTemplates(req.effectiveIdentity!)
      )
  );

  app.post(
    '/api/v1/projects/:id/save-as-template',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Templates'],
        summary: 'Save a project structure as a reusable custom template (Admin or PM)',
        params: idParamSchema,
        body: saveProjectAsTemplateBodySchema,
        response: { 201: structureTemplateDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = structureTemplateDto.parse(
        await deps.templates.saveProjectAsTemplate(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.delete(
    '/api/v1/templates/structure/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Templates'],
        summary: 'Delete a custom structure template (Admin or PM; system templates locked)',
        params: idParamSchema,
        response: { 200: deleteStructureTemplateResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      deleteStructureTemplateResponseDto.parse(
        await deps.templates.deleteStructureTemplate(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );

  app.get(
    '/api/v1/templates/documents',
    {
      schema: {
        tags: ['Templates'],
        summary: 'List system and accessible project document templates (team-only)',
        querystring: documentTemplatesQuerySchema,
        response: { 200: documentTemplatesListResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      documentTemplatesListResponseDto.parse(
        await deps.templates.listDocumentTemplates(req.effectiveIdentity!, req.query.projectId)
      )
  );

  app.post(
    '/api/v1/templates/documents/:id/clone',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Templates'],
        summary: 'Clone a document template to a project (Admin or PM)',
        params: idParamSchema,
        body: cloneDocumentTemplateBodySchema,
        response: { 201: documentTemplateDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = documentTemplateDto.parse(
        await deps.templates.cloneDocumentTemplate(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/templates/documents/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Templates'],
        summary: 'Edit a document template Markdown structure and bump templateVersion',
        params: idParamSchema,
        body: updateDocumentTemplateBodySchema,
        response: { 200: documentTemplateDto },
      },
      preHandler: auth,
    },
    async (req) =>
      documentTemplateDto.parse(
        await deps.templates.updateDocumentTemplate(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.get(
    '/api/v1/templates/exit-criteria',
    {
      schema: {
        tags: ['Templates'],
        summary: 'List default exit criteria across the 7 phases (system or project override)',
        querystring: exitCriteriaDefaultsQuerySchema,
        response: { 200: exitCriteriaDefaultsResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      exitCriteriaDefaultsResponseDto.parse(
        await deps.templates.getExitCriteriaDefaults(req.effectiveIdentity!, req.query.projectId)
      )
  );

  app.put(
    '/api/v1/templates/exit-criteria',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Templates'],
        summary: 'Replace default exit criteria for one phase (Admin: system; PM: project only)',
        body: upsertExitCriteriaDefaultsBodySchema,
        response: { 200: upsertExitCriteriaDefaultsResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      upsertExitCriteriaDefaultsResponseDto.parse(
        await deps.templates.upsertExitCriteriaDefaults(req.effectiveIdentity!, req.body, requestMeta(req))
      )
  );
}
