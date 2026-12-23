import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  acceptInvitationBodySchema,
  acceptInvitationResponseDto,
  createInvitationBodySchema,
  invitationsListResponseDto,
  invitationWithLinkResponseDto,
  lookupInvitationQuerySchema,
  lookupInvitationResponseDto,
  revokeInvitationResponseDto,
} from './schemas.js';
import type { InvitationsService } from './service.js';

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
 * Step 9A routes: Invitations (copyable link, no email).
 * Zero Prisma imports allowed in route files.
 */
export async function registerInvitationRoutes(
  rawApp: FastifyInstance,
  deps: {
    invitations: InvitationsService;
    authenticate: (req: FastifyRequest) => Promise<void>;
    writeRateLimitMax?: number;
    lookupRateLimitMax?: number;
    acceptRateLimitMax?: number;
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
  const lookupRateLimit = {
    max: deps.lookupRateLimitMax ?? 20,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.ip,
  };
  const acceptRateLimit = {
    max: deps.acceptRateLimitMax ?? 10,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.ip,
  };

  // Public: lookup invitation token (rate-limited 20/min/IP, zero enumeration)
  app.get(
    '/api/v1/invitations/lookup',
    {
      config: { rateLimit: lookupRateLimit },
      schema: {
        tags: ['Invitations'],
        summary: 'Look up invitation status and masked summary by token (public, 20/min/IP)',
        querystring: lookupInvitationQuerySchema,
        response: { 200: lookupInvitationResponseDto },
      },
    },
    async (req) => lookupInvitationResponseDto.parse(await deps.invitations.lookupInvitation(req.query.token))
  );

  // Public: accept invitation with password (rate-limited 10/min/IP)
  app.post(
    '/api/v1/invitations/accept',
    {
      config: { rateLimit: acceptRateLimit },
      schema: {
        tags: ['Invitations'],
        summary: 'Accept invitation and set password (public, 10/min/IP)',
        body: acceptInvitationBodySchema,
        response: { 200: acceptInvitationResponseDto },
      },
    },
    async (req) =>
      acceptInvitationResponseDto.parse(
        await deps.invitations.acceptWithPassword(req.body.token, req.body.password, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/projects/:id/invitations',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Invitations'],
        summary: 'Create a project invitation and return its one-time copyable link (Admin or PM)',
        params: idParamSchema,
        body: createInvitationBodySchema,
        response: { 201: invitationWithLinkResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = invitationWithLinkResponseDto.parse(
        await deps.invitations.createInvitation(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.get(
    '/api/v1/projects/:id/invitations',
    {
      schema: {
        tags: ['Invitations'],
        summary: 'List invitations for a project (Admin or PM)',
        params: idParamSchema,
        response: { 200: invitationsListResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      invitationsListResponseDto.parse(
        await deps.invitations.listInvitations(req.effectiveIdentity!, req.params.id)
      )
  );

  app.post(
    '/api/v1/invitations/:id/resend',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Invitations'],
        summary: 'Rotate invitation token and expiry, returning a new one-time copyable link (Admin or PM)',
        params: idParamSchema,
        response: { 200: invitationWithLinkResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      invitationWithLinkResponseDto.parse(
        await deps.invitations.resendInvitation(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/invitations/:id/revoke',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Invitations'],
        summary: 'Revoke an unaccepted invitation and invalidate its token (Admin or PM)',
        params: idParamSchema,
        response: { 200: revokeInvitationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      revokeInvitationResponseDto.parse(
        await deps.invitations.revokeInvitation(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );
}
