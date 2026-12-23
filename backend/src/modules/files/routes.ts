import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  completeUploadBodySchema,
  completeUploadResponseDto,
  createFigmaLinkBodySchema,
  deleteEnvironmentResponseDto,
  environmentMutationResponseDto,
  figmaLinkResponseDto,
  fileVersionIdParamSchema,
  restoreVersionBodySchema,
  restoreVersionParamSchema,
  restoreVersionResponseDto,
  signedDownloadUrlResponseDto,
  signUploadBodySchema,
  signUploadResponseDto,
  upsertEnvironmentBodySchema,
} from './schemas.js';
import type { FilesService } from './service.js';

function requestMeta(req: FastifyRequest): RequestMeta {
  const reasonHeader = req.headers['x-audit-reason'];
  return {
    requestId: String(req.id),
    ip: req.ip ?? null,
    userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : null,
    reason: typeof reasonHeader === 'string' && reasonHeader.trim() ? reasonHeader.trim().slice(0, 500) : null,
  };
}

const fileUrlQuerySchema = z.object({
  download: z.enum(['true', 'false', '1', '0']).optional(),
});

/**
 * Step 9C: Signed uploads, private downloads, version restore, Figma links, and environment URLs.
 * Zero Prisma imports allowed in route files.
 */
export async function registerFilesRoutes(
  rawApp: FastifyInstance,
  deps: {
    files: FilesService;
    authenticate: (req: FastifyRequest) => Promise<void>;
    uploadRateLimitMax?: number;
    writeRateLimitMax?: number;
  }
) {
  const app = rawApp.withTypeProvider<ZodTypeProvider>();
  const auth = async (req: FastifyRequest) => {
    await deps.authenticate(req);
  };

  const uploadRateLimit = {
    hook: 'preHandler' as const,
    max: deps.uploadRateLimitMax ?? 20,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.realIdentity?.userId ?? req.effectiveIdentity?.userId ?? req.ip,
  };
  const writeRateLimit = {
    hook: 'preHandler' as const,
    max: deps.writeRateLimitMax ?? 60,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.realIdentity?.userId ?? req.effectiveIdentity?.userId ?? req.ip,
  };

  app.post(
    '/api/v1/uploads/sign',
    {
      config: { rateLimit: uploadRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Validate upload request and return a short-lived signed Storage upload URL',
        body: signUploadBodySchema,
        response: { 200: signUploadResponseDto },
      },
      preHandler: auth,
    },
    async (req) => signUploadResponseDto.parse(await deps.files.signUpload(req.effectiveIdentity!, req.body))
  );

  app.post(
    '/api/v1/uploads/complete',
    {
      config: { rateLimit: uploadRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Verify uploaded bytes/SHA-256, create immutable artifact version, and run invalidation',
        body: completeUploadBodySchema,
        response: { 201: completeUploadResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = completeUploadResponseDto.parse(
        await deps.files.completeUpload(req.effectiveIdentity!, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.get(
    '/api/v1/files/:versionId/url',
    {
      schema: {
        tags: ['Files'],
        summary: 'Return a 60-second signed download URL after RBAC/visibility check (DOCX/ZIP forced attachment)',
        params: fileVersionIdParamSchema,
        querystring: fileUrlQuerySchema,
        response: { 200: signedDownloadUrlResponseDto },
      },
      preHandler: auth,
    },
    async (req) => {
      const download = req.query.download === 'true' || req.query.download === '1';
      return signedDownloadUrlResponseDto.parse(
        await deps.files.getSignedFileUrl(req.effectiveIdentity!, req.params.versionId, download)
      );
    }
  );

  app.post(
    '/api/v1/artifacts/:id/versions/:versionNo/restore',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Restore a previous artifact version by creating a new immutable version (+ D-11 invalidation)',
        params: restoreVersionParamSchema,
        body: restoreVersionBodySchema,
        response: { 201: restoreVersionResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = restoreVersionResponseDto.parse(
        await deps.files.restoreArtifactVersion(
          req.effectiveIdentity!,
          req.params.id,
          req.params.versionNo,
          req.body,
          requestMeta(req)
        )
      );
      return reply.status(201).send(dto);
    }
  );

  app.post(
    '/api/v1/phases/:id/links/figma',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Save or version a validated figma.com share link as a design_file artifact',
        params: idParamSchema,
        body: createFigmaLinkBodySchema,
        response: { 201: figmaLinkResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = figmaLinkResponseDto.parse(
        await deps.files.saveFigmaLink(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.put(
    '/api/v1/phases/:id/environments',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Create or update an HTTPS environment URL (Admin, PM, Developer)',
        params: idParamSchema,
        body: upsertEnvironmentBodySchema,
        response: { 200: environmentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      environmentMutationResponseDto.parse(
        await deps.files.upsertEnvironment(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.delete(
    '/api/v1/environments/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Files'],
        summary: 'Delete an environment URL (Admin, PM, Developer)',
        params: idParamSchema,
        response: { 200: deleteEnvironmentResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      deleteEnvironmentResponseDto.parse(
        await deps.files.deleteEnvironment(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );
}
