import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { ResetDemoService } from './reset.service.js';
import {
  commentActionBodySchema,
  commentMutationResponseDto,
  commentsListResponseDto,
  createCommentBodySchema,
  criterionMutationResponseDto,
  criterionToggleBodySchema,
  mentionablesQuerySchema,
  mentionablesResponseDto,
  optionalVersionQuerySchema,
  resetDemoBodySchema,
  resetDemoStatusResponseDto,
  taskMutationResponseDto,
  taskStatusBodySchema,
  updateCommentBodySchema,
} from './schemas.js';
import {
  alertAssignBodySchema,
  alertMutationResponseDto,
  alertShareBodySchema,
  alertSimpleActionBodySchema,
  alertSnoozeBodySchema,
  approvalMutationResponseDto,
  createArtifactVersionBodySchema,
  createArtifactVersionResponseDto,
  decideApprovalBodySchema,
  evaluateAlertsResponseDto,
  phaseTransitionBodySchema,
  phaseTransitionResponseDto,
  requestApprovalBodySchema,
  withdrawApprovalBodySchema,
} from './schemas7b.js';
import type { WritesService } from './service.js';
import type { Writes7bService } from './service7b.js';
import type { RequestMeta } from './tx.js';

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
 * Step 7A write & collaboration routes under /api/v1.
 * Write rate limit: 60 requests / minute / authenticated user (runs in preHandler after auth).
 * Zero Prisma imports allowed in route files.
 */
export async function registerWritesRoutes(
  rawApp: FastifyInstance,
  deps: {
    writes: WritesService;
    writes7b: Writes7bService;
    reset: ResetDemoService;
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
    '/api/v1/tasks/:id/status',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Tasks'],
        summary: 'Update task status with D-46 transition rules, soft dependency gate, and optimistic concurrency',
        params: idParamSchema,
        body: taskStatusBodySchema,
        response: { 200: taskMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      taskMutationResponseDto.parse(
        await deps.writes.updateTaskStatus(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/criteria/:id/toggle',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Criteria'],
        summary: 'Toggle a manual exit criterion with optimistic concurrency',
        params: idParamSchema,
        body: criterionToggleBodySchema,
        response: { 200: criterionMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      criterionMutationResponseDto.parse(
        await deps.writes.toggleCriterion(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/phases/:id/comments',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Create a threaded comment or reply on a phase',
        params: idParamSchema,
        body: createCommentBodySchema,
        response: { 201: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = commentMutationResponseDto.parse(
        await deps.writes.createComment(req.effectiveIdentity!, 'phase_instance', req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.get(
    '/api/v1/artifacts/:id/comments',
    {
      schema: {
        tags: ['Artifacts'],
        summary: 'Threaded comments for an artifact (visibility filtered)',
        params: idParamSchema,
        response: { 200: commentsListResponseDto },
      },
      preHandler: auth,
    },
    async (req) => commentsListResponseDto.parse(await deps.writes.getCommentsForTarget(req.effectiveIdentity!, 'artifact', req.params.id))
  );

  app.post(
    '/api/v1/artifacts/:id/comments',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Create a threaded comment or reply on an artifact',
        params: idParamSchema,
        body: createCommentBodySchema,
        response: { 201: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = commentMutationResponseDto.parse(
        await deps.writes.createComment(req.effectiveIdentity!, 'artifact', req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.get(
    '/api/v1/alerts/:id/comments',
    {
      schema: {
        tags: ['Alerts'],
        summary: 'Threaded comments for an alert (clients see shared alerts only)',
        params: idParamSchema,
        response: { 200: commentsListResponseDto },
      },
      preHandler: auth,
    },
    async (req) => commentsListResponseDto.parse(await deps.writes.getCommentsForTarget(req.effectiveIdentity!, 'alert', req.params.id))
  );

  app.post(
    '/api/v1/alerts/:id/comments',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Create a threaded comment or reply on an alert',
        params: idParamSchema,
        body: createCommentBodySchema,
        response: { 201: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = commentMutationResponseDto.parse(
        await deps.writes.createComment(req.effectiveIdentity!, 'alert', req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.patch(
    '/api/v1/comments/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Edit a comment (author only)',
        params: idParamSchema,
        body: updateCommentBodySchema,
        response: { 200: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      commentMutationResponseDto.parse(
        await deps.writes.updateComment(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.delete(
    '/api/v1/comments/:id',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Soft-delete a comment (author, PM, or Platform Admin)',
        params: idParamSchema,
        querystring: optionalVersionQuerySchema,
        response: { 200: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      commentMutationResponseDto.parse(
        await deps.writes.deleteComment(req.effectiveIdentity!, req.params.id, req.query.version, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/comments/:id/resolve',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Resolve a comment thread (thread author or team)',
        params: idParamSchema,
        body: commentActionBodySchema.optional(),
        response: { 200: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      commentMutationResponseDto.parse(
        await deps.writes.setCommentResolved(req.effectiveIdentity!, req.params.id, true, req.body?.version, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/comments/:id/unresolve',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Comments'],
        summary: 'Unresolve a comment thread (thread author or team)',
        params: idParamSchema,
        body: commentActionBodySchema.optional(),
        response: { 200: commentMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      commentMutationResponseDto.parse(
        await deps.writes.setCommentResolved(req.effectiveIdentity!, req.params.id, false, req.body?.version, requestMeta(req))
      )
  );

  app.get(
    '/api/v1/mentionables',
    {
      schema: {
        tags: ['Writes - Comments'],
        summary: 'List members allowed to view and be mentioned on a target thread',
        querystring: mentionablesQuerySchema,
        response: { 200: mentionablesResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      mentionablesResponseDto.parse(
        await deps.writes.getMentionables(
          req.effectiveIdentity!,
          req.query.targetType,
          req.query.targetId,
          req.query.visibility
        )
      )
  );

  app.post(
    '/api/v1/admin/reset-demo',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Admin'],
        summary: 'Reset demo business data to committed seed bundle (Platform Admin without persona only)',
        body: resetDemoBodySchema,
        response: { 202: resetDemoStatusResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const status = resetDemoStatusResponseDto.parse(deps.reset.startReset(req.effectiveIdentity!, requestMeta(req)));
      return reply.status(202).send(status);
    }
  );

  app.get(
    '/api/v1/admin/reset-demo/status',
    {
      schema: {
        tags: ['Admin'],
        summary: 'Get background demo reset job status (Platform Admin without persona only)',
        response: { 200: resetDemoStatusResponseDto },
      },
      preHandler: auth,
    },
    async (req) => resetDemoStatusResponseDto.parse(deps.reset.getStatus(req.effectiveIdentity!))
  );

  // ===== Step 7B routes: Phase transitions, Approvals, Artifact versions, Alerts lifecycle & Rules engine =====

  app.post(
    '/api/v1/phases/:id/transition',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Phases'],
        summary: 'Transition phase status (D-46 soft gating, criteria checks, PM override, reopen)',
        params: idParamSchema,
        body: phaseTransitionBodySchema,
        response: { 200: phaseTransitionResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      phaseTransitionResponseDto.parse(
        await deps.writes7b.transitionPhase(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/phases/:id/approvals',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Approvals'],
        summary: 'Request phase approval or acknowledgment (D-10)',
        params: idParamSchema,
        body: requestApprovalBodySchema,
        response: { 201: approvalMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = approvalMutationResponseDto.parse(
        await deps.writes7b.requestApproval(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.post(
    '/api/v1/approvals/:id/decision',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Approvals'],
        summary: 'Approve or reject a pending approval (designated persona only; Admin refused per D-99)',
        params: idParamSchema,
        body: decideApprovalBodySchema,
        response: { 200: approvalMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      approvalMutationResponseDto.parse(
        await deps.writes7b.decideApproval(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/approvals/:id/withdraw',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Approvals'],
        summary: 'Withdraw a pending approval request (requester or PM)',
        params: idParamSchema,
        body: withdrawApprovalBodySchema.optional(),
        response: { 200: approvalMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      approvalMutationResponseDto.parse(
        await deps.writes7b.withdrawApproval(req.effectiveIdentity!, req.params.id, req.body ?? {}, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/artifacts/:id/versions',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Artifacts'],
        summary: 'Create new Markdown document version, rebuild FTS chunks, and invalidate affected approvals (D-11)',
        params: idParamSchema,
        body: createArtifactVersionBodySchema,
        response: { 201: createArtifactVersionResponseDto },
      },
      preHandler: auth,
    },
    async (req, reply) => {
      const dto = createArtifactVersionResponseDto.parse(
        await deps.writes7b.createArtifactVersion(req.effectiveIdentity!, req.params.id, req.body, requestMeta(req))
      );
      return reply.status(201).send(dto);
    }
  );

  app.post(
    '/api/v1/alerts/:id/acknowledge',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Acknowledge an open alert (team only)',
        params: idParamSchema,
        body: alertSimpleActionBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'acknowledge', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/snooze',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Snooze an alert until a future date (team only)',
        params: idParamSchema,
        body: alertSnoozeBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'snooze', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/assign',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Assign an alert to an active team member',
        params: idParamSchema,
        body: alertAssignBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'assign', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/resolve',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Resolve an alert (team only)',
        params: idParamSchema,
        body: alertSimpleActionBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'resolve', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/reopen',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Reopen a snoozed or resolved alert (team only)',
        params: idParamSchema,
        body: alertSimpleActionBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'reopen', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/share',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Share an alert with clients using redacted clientText (PM or Admin)',
        params: idParamSchema,
        body: alertShareBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'share', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/alerts/:id/unshare',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Stop sharing an alert with clients (PM or Admin)',
        params: idParamSchema,
        body: alertSimpleActionBodySchema,
        response: { 200: alertMutationResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      alertMutationResponseDto.parse(
        await deps.writes7b.performAlertAction(req.effectiveIdentity!, req.params.id, 'unshare', req.body, requestMeta(req))
      )
  );

  app.post(
    '/api/v1/projects/:id/alerts/evaluate',
    {
      config: { rateLimit: writeRateLimit },
      schema: {
        tags: ['Writes - Alerts'],
        summary: 'Run deterministic rules engine for a project (Admin or PM only)',
        params: idParamSchema,
        response: { 200: evaluateAlertsResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      evaluateAlertsResponseDto.parse(
        await deps.writes7b.evaluateProjectNow(req.effectiveIdentity!, req.params.id, requestMeta(req))
      )
  );
}
