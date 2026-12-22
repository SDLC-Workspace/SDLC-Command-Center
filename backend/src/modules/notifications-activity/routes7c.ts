import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { idParamSchema } from '../reads/schemas.js';
import type { RequestMeta } from '../writes/tx.js';
import {
  auditListResponseDto,
  auditQuerySchema,
  markAllReadResponseDto,
  markReadResponseDto,
  notificationPreferencesResponseDto,
  notificationsListResponseDto,
  notificationsQuerySchema,
  searchQuerySchema,
  searchResponseDto,
  unreadCountResponseDto,
  updateNotificationPreferencesBodySchema,
  updateProfileBodySchema,
  updateProfileResponseDto,
} from './schemas7c.js';
import type { AuditService, NotificationsService, ProfileService, SearchService } from './service7c.js';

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
 * Step 7C routes: Notifications, Preferences, Postgres FTS Search, Audit log, Profile settings.
 * Zero Prisma imports allowed in route files.
 */
export async function register7cRoutes(
  rawApp: FastifyInstance,
  deps: {
    notifications: NotificationsService;
    search: SearchService;
    audit: AuditService;
    profile: ProfileService;
    authenticate: (req: FastifyRequest) => Promise<void>;
    searchRateLimitMax?: number;
  }
) {
  const app = rawApp.withTypeProvider<ZodTypeProvider>();
  const auth = async (req: FastifyRequest) => {
    await deps.authenticate(req);
  };
  const searchRateLimit = {
    hook: 'preHandler' as const,
    max: deps.searchRateLimitMax ?? 30,
    timeWindow: '1 minute',
    keyGenerator: (req: FastifyRequest) => req.realIdentity?.userId ?? req.effectiveIdentity?.userId ?? req.ip,
  };

  app.get(
    '/api/v1/notifications',
    {
      schema: {
        tags: ['Notifications'],
        summary: 'List notifications for current effective persona',
        querystring: notificationsQuerySchema,
        response: { 200: notificationsListResponseDto },
      },
      preHandler: auth,
    },
    async (req) => notificationsListResponseDto.parse(await deps.notifications.list(req.effectiveIdentity!, req.query))
  );

  app.get(
    '/api/v1/notifications/unread-count',
    {
      schema: {
        tags: ['Notifications'],
        summary: 'Get unread notification count for current effective persona',
        response: { 200: unreadCountResponseDto },
      },
      preHandler: auth,
    },
    async (req) => unreadCountResponseDto.parse(await deps.notifications.unreadCount(req.effectiveIdentity!))
  );

  app.post(
    '/api/v1/notifications/:id/read',
    {
      schema: {
        tags: ['Notifications'],
        summary: 'Mark one notification read (own persona only)',
        params: idParamSchema,
        response: { 200: markReadResponseDto },
      },
      preHandler: auth,
    },
    async (req) => markReadResponseDto.parse(await deps.notifications.markRead(req.effectiveIdentity!, req.params.id))
  );

  app.post(
    '/api/v1/notifications/read-all',
    {
      schema: {
        tags: ['Notifications'],
        summary: 'Mark all notifications read for current effective persona',
        response: { 200: markAllReadResponseDto },
      },
      preHandler: auth,
    },
    async (req) => markAllReadResponseDto.parse(await deps.notifications.markAllRead(req.effectiveIdentity!))
  );

  app.get(
    '/api/v1/me/notification-preferences',
    {
      schema: {
        tags: ['Settings'],
        summary: 'Get the five notification preference toggles',
        response: { 200: notificationPreferencesResponseDto },
      },
      preHandler: auth,
    },
    async (req) => notificationPreferencesResponseDto.parse(await deps.notifications.getPreferences(req.effectiveIdentity!))
  );

  app.put(
    '/api/v1/me/notification-preferences',
    {
      schema: {
        tags: ['Settings'],
        summary: 'Update the five notification preference toggles across active projects',
        body: updateNotificationPreferencesBodySchema,
        response: { 200: notificationPreferencesResponseDto },
      },
      preHandler: auth,
    },
    async (req) =>
      notificationPreferencesResponseDto.parse(
        await deps.notifications.updatePreferences(req.effectiveIdentity!, req.body.preferences, requestMeta(req))
      )
  );

  app.get(
    '/api/v1/search',
    {
      config: { rateLimit: searchRateLimit },
      schema: {
        tags: ['Search'],
        summary: 'Scoped Postgres full-text search using websearch_to_tsquery',
        querystring: searchQuerySchema,
        response: { 200: searchResponseDto },
      },
      preHandler: auth,
    },
    async (req) => searchResponseDto.parse(await deps.search.search(req.effectiveIdentity!, req.query.q, req.query.limit))
  );

  app.get(
    '/api/v1/audit',
    {
      schema: {
        tags: ['Audit'],
        summary: 'Append-only audit log (Platform Admin all projects; PM own projects; others 403)',
        querystring: auditQuerySchema,
        response: { 200: auditListResponseDto },
      },
      preHandler: auth,
    },
    async (req) => auditListResponseDto.parse(await deps.audit.list(req.effectiveIdentity!, req.query))
  );

  app.patch(
    '/api/v1/me/profile',
    {
      schema: {
        tags: ['Settings'],
        summary: 'Update signed-in user displayName and timeZone (audited; leaves KB persona names untouched)',
        body: updateProfileBodySchema,
        response: { 200: updateProfileResponseDto },
      },
      preHandler: auth,
    },
    async (req) => updateProfileResponseDto.parse(await deps.profile.updateProfile(req.effectiveIdentity!, req.body, requestMeta(req)))
  );
}
