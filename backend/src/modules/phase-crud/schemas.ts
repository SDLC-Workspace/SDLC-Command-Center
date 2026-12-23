import { z } from 'zod';
import {
  artifactDetailResponseDto,
  artifactTypeSchema,
  criterionItemDto,
  milestoneStatusSchema,
  phaseCriteriaResponseDto,
  taskItemDto,
  visibilitySchema,
} from '../reads/schemas.js';

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format.');
const uuidSchema = z.string().uuid();

export const taskPrioritySchema = z.enum(['Critical', 'High', 'Medium', 'Low']);
export const requirementPrioritySchema = z.enum(['Must', 'Should', 'Could', 'High', 'Medium', 'Low']);
export const requirementStatusSchema = z.enum(['Active', 'Draft', 'Proposed', 'Approved', 'Deferred', 'Deprecated']);

// Tasks
export const createTaskBodySchema = z.object({
  title: z.string().trim().min(1, 'Task title is required.').max(200),
  description: z.string().trim().max(4000).optional().nullable(),
  assigneeId: uuidSchema.optional().nullable(),
  reviewerId: uuidSchema.optional().nullable(),
  priority: taskPrioritySchema.optional().nullable(),
  startDate: isoDateSchema.optional().nullable(),
  dueDate: isoDateSchema.optional().nullable(),
  estHours: z.number().finite().min(0).max(10000).optional().nullable(),
  visibility: visibilitySchema.optional(),
});
export type CreateTaskBody = z.infer<typeof createTaskBodySchema>;

export const updateTaskBodySchema = z.object({
  title: z.string().trim().min(1, 'Task title is required.').max(200).optional(),
  description: z.string().trim().max(4000).optional().nullable(),
  assigneeId: uuidSchema.optional().nullable(),
  reviewerId: uuidSchema.optional().nullable(),
  priority: taskPrioritySchema.optional().nullable(),
  startDate: isoDateSchema.optional().nullable(),
  dueDate: isoDateSchema.optional().nullable(),
  estHours: z.number().finite().min(0).max(10000).optional().nullable(),
  visibility: visibilitySchema.optional(),
  archived: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateTaskBody = z.infer<typeof updateTaskBodySchema>;

export const taskMutationResponse9b2Dto = taskItemDto.extend({
  isArchived: z.boolean(),
});

// Exit criteria
export const createCriterionBodySchema = z.object({
  text: z.string().trim().min(1, 'Criterion text is required.').max(500),
  required: z.boolean().optional(),
});
export type CreateCriterionBody = z.infer<typeof createCriterionBodySchema>;

export const updateCriterionBodySchema = z.object({
  text: z.string().trim().min(1, 'Criterion text is required.').max(500).optional(),
  required: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateCriterionBody = z.infer<typeof updateCriterionBodySchema>;

export const reorderCriteriaBodySchema = z.object({
  criterionIds: z.array(uuidSchema).min(1),
});
export type ReorderCriteriaBody = z.infer<typeof reorderCriteriaBodySchema>;

export const deleteCriterionResponseDto = z.object({
  deletedId: z.string(),
  phaseInstanceId: z.string(),
  criteriaMet: z.number().int(),
  criteriaTotal: z.number().int(),
});

export const criterionMutationResponse9b2Dto = criterionItemDto;
export const reorderCriteriaResponseDto = phaseCriteriaResponseDto;

// Requirements (artifact type = 'requirement')
export const createRequirementBodySchema = z.object({
  title: z.string().trim().min(1, 'Requirement title is required.').max(200),
  description: z.string().trim().max(4000).optional().nullable(),
  priority: requirementPrioritySchema.optional().nullable(),
  acceptanceCriteria: z.string().trim().max(4000).optional().nullable(),
  source: z.string().trim().max(500).optional().nullable(),
  status: requirementStatusSchema.optional().nullable(),
  visibility: visibilitySchema.optional(),
  designElementIds: z.array(uuidSchema).max(50).optional(),
  testCaseIds: z.array(uuidSchema).max(50).optional(),
});
export type CreateRequirementBody = z.infer<typeof createRequirementBodySchema>;

export const updateRequirementBodySchema = z.object({
  title: z.string().trim().min(1, 'Requirement title is required.').max(200).optional(),
  description: z.string().trim().max(4000).optional().nullable(),
  priority: requirementPrioritySchema.optional().nullable(),
  acceptanceCriteria: z.string().trim().max(4000).optional().nullable(),
  source: z.string().trim().max(500).optional().nullable(),
  status: requirementStatusSchema.optional().nullable(),
  visibility: visibilitySchema.optional(),
  designElementIds: z.array(uuidSchema).max(50).optional(),
  testCaseIds: z.array(uuidSchema).max(50).optional(),
  version: z.number().int().positive(),
});
export type UpdateRequirementBody = z.infer<typeof updateRequirementBodySchema>;

export const requirementMutationResponseDto = artifactDetailResponseDto;

export const artifactOptionsQuerySchema = z.object({
  types: z.string().optional(),
});

export const artifactOptionsResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      key: z.string(),
      type: artifactTypeSchema,
      title: z.string(),
      visibility: visibilitySchema,
      moduleId: z.string().nullable(),
      moduleName: z.string().nullable(),
    })
  ),
});

// Milestones
export const createMilestoneBodySchema = z.object({
  title: z.string().trim().min(1, 'Milestone title is required.').max(200),
  dueDate: isoDateSchema,
  phaseInstanceId: uuidSchema.optional().nullable(),
  status: milestoneStatusSchema.optional(),
  visibility: visibilitySchema.optional(),
});
export type CreateMilestoneBody = z.infer<typeof createMilestoneBodySchema>;

export const updateMilestoneBodySchema = z.object({
  title: z.string().trim().min(1, 'Milestone title is required.').max(200).optional(),
  dueDate: isoDateSchema.optional(),
  phaseInstanceId: uuidSchema.optional().nullable(),
  status: milestoneStatusSchema.optional(),
  visibility: visibilitySchema.optional(),
  version: z.number().int().positive(),
});
export type UpdateMilestoneBody = z.infer<typeof updateMilestoneBodySchema>;

export const milestoneMutationResponseDto = z.object({
  id: z.string(),
  projectId: z.string(),
  phaseInstanceId: z.string().nullable(),
  code: z.string().nullable(),
  title: z.string(),
  dueDate: z.string(),
  status: milestoneStatusSchema,
  visibility: visibilitySchema,
  scope: z.enum(['phase', 'project']),
  version: z.number().int(),
});
