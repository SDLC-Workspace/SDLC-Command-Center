import { z } from 'zod';
import {
  commentItemDto,
  criterionItemDto,
  phaseCommentsResponseDto,
  roleNameSchema,
  taskItemDto,
  visibilitySchema,
  workStatusSchema,
} from '../reads/schemas.js';

export const taskStatusBodySchema = z.object({
  status: workStatusSchema,
  version: z.number().int().positive(),
  note: z.string().trim().max(2000).optional(),
  blocker: z.string().trim().max(2000).optional(),
  holdReason: z.string().trim().max(2000).optional(),
  reason: z.string().trim().max(2000).optional(),
  confirmOverlap: z.boolean().optional(),
});
export type TaskStatusBody = z.infer<typeof taskStatusBodySchema>;
export const taskMutationResponseDto = taskItemDto;

export const criterionToggleBodySchema = z.object({
  isMet: z.boolean(),
  version: z.number().int().positive(),
  note: z.string().trim().max(2000).optional(),
});
export type CriterionToggleBody = z.infer<typeof criterionToggleBodySchema>;
export const criterionMutationResponseDto = criterionItemDto;

export const createCommentBodySchema = z.object({
  body: z.string().trim().min(1, 'Comment body cannot be empty.').max(4000),
  visibility: visibilitySchema.optional(),
  parentId: z.string().uuid().optional().nullable(),
});
export type CreateCommentBody = z.infer<typeof createCommentBodySchema>;

export const updateCommentBodySchema = z.object({
  body: z.string().trim().min(1, 'Comment body cannot be empty.').max(4000),
  version: z.number().int().positive(),
});
export type UpdateCommentBody = z.infer<typeof updateCommentBodySchema>;

export const optionalVersionQuerySchema = z.object({
  version: z.coerce.number().int().positive().optional(),
});

export const commentActionBodySchema = z.object({
  version: z.number().int().positive().optional(),
});

export const commentMutationResponseDto = commentItemDto;
export const commentsListResponseDto = phaseCommentsResponseDto;

export const mentionablesQuerySchema = z.object({
  targetType: z.enum(['phase_instance', 'artifact', 'alert']),
  targetId: z.string().min(1),
  visibility: visibilitySchema.default('shared'),
});

export const mentionablesResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      role: roleNameSchema,
      roleLabel: z.string().nullable(),
      email: z.string().nullable(),
    })
  ),
});

export const resetDemoBodySchema = z.object({
  confirmation: z.literal('RESET'),
});

export const resetDemoStatusResponseDto = z.object({
  jobId: z.string().nullable(),
  status: z.enum(['idle', 'running', 'succeeded', 'failed']),
  startedAt: z.string().nullable(),
  finishedAt: z.string().nullable(),
  error: z.string().nullable(),
  reconciliation: z
    .object({
      totalChecks: z.number().int(),
      passed: z.number().int(),
      failed: z.number().int(),
    })
    .nullable(),
  businessChecksum: z.string().nullable(),
});
