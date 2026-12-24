import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import type { RequestMeta } from '../writes/tx.js';
import {
  memberMutationDto,
  memberParamsSchema,
  reactivateMemberBodySchema,
  removeMemberQuerySchema,
  removeMemberResponseDto,
  updateMemberBodySchema,
} from './schemas.js';
import type { MembersService } from './service.js';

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
 * Step 9F Part 1: Member role change, module access restriction, soft removal, and reactivation.
 * Zero Prisma imports allowed in route files.
 */
export async function registerMembersRoutes(
  rawApp: FastifyInstance,
  deps: {
    members: MembersService;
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

  app.patch(
    '/api/v1/projects/:id/members/:memberId',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Members'],
        summary: 'Change member role or module access restrictions (Admin or PM; self/last-PM protected)',
        params: memberParamsSchema,
        body: updateMemberBodySchema,
        response: { 200: memberMutationDto },
      },
      preHandler: auth,
    },
    async (req) =>
      memberMutationDto.parse(
        await deps.members.updateMember(
          req.effectiveIdentity!,
          req.params.id,
          req.params.memberId,
          req.body,
          requestMeta(req)
        )
      )
  );

  app.delete(
    '/api/v1/projects/:id/members/:memberId',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Members'],
        summary: 'Soft-remove a project member (keeps history/allow-list; lists open tasks & pending approvals)',
        params: memberParamsSchema,
        querystring: removeMemberQuerySchema,
        response: { 200: removeMemberResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      removeMemberResponseDto.parse(
        await deps.members.removeMember(
          req.effectiveIdentity!,
          req.params.id,
          req.params.memberId,
          req.query.version,
          requestMeta(req)
        )
      )
  );

  app.post(
    '/api/v1/projects/:id/members/:memberId/reactivate',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Members'],
        summary: 'Reactivate a former project member (Admin or PM)',
        params: memberParamsSchema,
        body: reactivateMemberBodySchema,
        response: { 200: memberMutationDto },
      },
      preHandler: auth,
    },
    async (req) =>
      memberMutationDto.parse(
        await deps.members.reactivateMember(
          req.effectiveIdentity!,
          req.params.id,
          req.params.memberId,
          req.body,
          requestMeta(req)
        )
      )
  );
}
