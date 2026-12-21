import { z } from 'zod';

export const idParamSchema = z.object({ id: z.string().min(1) });
export const artifactVersionParamSchema = z.object({
  id: z.string().min(1),
  n: z.coerce.number().int().positive(),
});

export const paginationQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  cursor: z.string().optional(),
});

export const phaseArtifactsQuerySchema = paginationQuerySchema.extend({
  type: z.string().min(1).optional(),
});

export const libraryQuerySchema = paginationQuerySchema.extend({
  type: z.string().min(1).optional(),
  phase: z.string().min(1).optional(),
  module: z.string().min(1).optional(),
  status: z.string().min(1).optional(),
  visibility: z.enum(['internal', 'shared']).optional(),
});

export const alertsQuerySchema = paginationQuerySchema.extend({
  severity: z.enum(['low', 'medium', 'high']).optional(),
  status: z.enum(['open', 'acknowledged', 'snoozed', 'resolved']).optional(),
  module: z.string().min(1).optional(),
  rule: z.string().min(1).optional(),
  assignedToMe: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const resourcePermissionsSchema = z.object({
  canEdit: z.boolean(),
  canApprove: z.boolean(),
  canComment: z.boolean(),
  canCommentInternal: z.boolean(),
  canShare: z.boolean(),
  canViewInternal: z.boolean(),
});

export const genericOkSchema = z.record(z.unknown());
