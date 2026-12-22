import { z } from 'zod';

export const notificationFilterSchema = z.enum(['all', 'unread', 'mentions']).default('all');

export const notificationsQuerySchema = z.object({
  filter: notificationFilterSchema,
  limit: z.coerce.number().int().min(1).max(100).default(30),
  cursor: z.string().optional(),
});

export const notificationItemDto = z.object({
  id: z.string(),
  projectId: z.string(),
  type: z.string(),
  title: z.string(),
  deepLink: z.string().nullable(),
  readAt: z.string().nullable(),
  createdAt: z.string(),
  eventDate: z.string(),
  isUnread: z.boolean(),
});

export const notificationsListResponseDto = z.object({
  demoDate: z.string(),
  hasPersona: z.boolean(),
  items: z.array(notificationItemDto),
  unreadCount: z.number().int(),
  nextCursor: z.string().nullable(),
});

export const unreadCountResponseDto = z.object({
  hasPersona: z.boolean(),
  unreadCount: z.number().int(),
  hasUnread: z.boolean(),
});

export const markReadResponseDto = z.object({
  id: z.string(),
  readAt: z.string(),
  unreadCount: z.number().int(),
});

export const markAllReadResponseDto = z.object({
  updatedCount: z.number().int(),
  unreadCount: z.number().int(),
});

export const prefCategorySchema = z.enum(['approvals', 'mentions', 'assigned_tasks', 'alerts', 'replies']);

export const notificationPreferencesResponseDto = z.object({
  hasPersona: z.boolean(),
  items: z.array(
    z.object({
      category: prefCategorySchema,
      label: z.string(),
      description: z.string(),
      enabled: z.boolean(),
    })
  ),
});

export const updateNotificationPreferencesBodySchema = z.object({
  preferences: z.object({
    approvals: z.boolean(),
    mentions: z.boolean(),
    assigned_tasks: z.boolean(),
    alerts: z.boolean(),
    replies: z.boolean(),
  }),
});

export const searchQuerySchema = z.object({
  q: z.string().trim().min(2, 'Type at least 2 characters to search.').max(120),
  limit: z.coerce.number().int().min(1).max(5).default(5),
});

export const searchResultItemDto = z.object({
  id: z.string(),
  title: z.string(),
  code: z.string().nullable(),
  moduleName: z.string().nullable(),
  projectCode: z.string(),
  deepLink: z.string(),
  /** Plain-text snippet with [[HL]]...[[/HL]] highlight markers (HTML stripped/escaped; zero raw HTML). */
  excerpt: z.string().nullable(),
  rank: z.number(),
});

export const searchResponseDto = z.object({
  query: z.string(),
  totalCount: z.number().int(),
  groups: z.object({
    requirements: z.array(searchResultItemDto),
    tasks: z.array(searchResultItemDto),
    documents: z.array(searchResultItemDto),
    comments: z.array(searchResultItemDto),
  }),
});

export const auditQuerySchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
  actor: z.string().optional(),
  projectId: z.string().optional(),
  action: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(40),
  cursor: z.string().optional(),
});

export const auditEntryDto = z.object({
  id: z.string(),
  createdAt: z.string(),
  projectId: z.string().nullable(),
  projectCode: z.string().nullable(),
  projectName: z.string().nullable(),
  actorLabel: z.string(),
  actorMaskedEmail: z.string().nullable(),
  actingAsName: z.string().nullable(),
  isSystem: z.boolean(),
  action: z.string(),
  actionLabel: z.string(),
  entityType: z.string(),
  entityId: z.string().nullable(),
  itemLabel: z.string(),
  reason: z.string().nullable(),
  before: z.record(z.string(), z.unknown()).nullable(),
  after: z.record(z.string(), z.unknown()).nullable(),
  requestId: z.string().nullable(),
  ip: z.string().nullable(),
  userAgent: z.string().nullable(),
});

export const auditListResponseDto = z.object({
  isAdminView: z.boolean(),
  items: z.array(auditEntryDto),
  nextCursor: z.string().nullable(),
  filters: z.object({
    projects: z.array(z.object({ id: z.string(), code: z.string(), name: z.string() })),
    actions: z.array(z.object({ value: z.string(), label: z.string() })),
    actors: z.array(z.object({ value: z.string(), label: z.string() })),
  }),
});

export const updateProfileBodySchema = z.object({
  displayName: z.string().trim().min(2, 'Display name must be 2–80 characters.').max(80),
  timeZone: z.string().trim().min(1).max(64),
});

export const updateProfileResponseDto = z.object({
  displayName: z.string(),
  timeZone: z.string(),
});
