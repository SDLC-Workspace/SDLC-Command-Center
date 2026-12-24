import { z } from 'zod';

const uuidSchema = z.string().uuid();

export const projectRoleSchema = z.enum([
  'project_manager',
  'developer',
  'tester',
  'designer',
  'client_approver',
  'client_viewer',
]);

export const memberParamsSchema = z.object({
  id: z.string().min(1),
  memberId: z.string().min(1),
});

export const updateMemberBodySchema = z.object({
  role: projectRoleSchema.optional(),
  moduleRestricted: z.boolean().optional(),
  moduleIds: z.array(uuidSchema).max(100).optional(),
  version: z.number().int().positive(),
});
export type UpdateMemberBody = z.infer<typeof updateMemberBodySchema>;

export const removeMemberQuerySchema = z.object({
  version: z.coerce.number().int().positive(),
});

export const reactivateMemberBodySchema = z.object({
  role: projectRoleSchema.optional(),
  version: z.number().int().positive(),
});
export type ReactivateMemberBody = z.infer<typeof reactivateMemberBodySchema>;

export const memberMutationDto = z.object({
  id: z.string(),
  projectId: z.string(),
  projectCode: z.string(),
  personId: z.string(),
  personCode: z.string().nullable(),
  name: z.string(),
  email: z.string(),
  role: projectRoleSchema,
  status: z.enum(['active', 'removed']),
  removedAt: z.string().nullable(),
  moduleRestricted: z.boolean(),
  allowedModuleIds: z.array(z.string()),
  isFormerMember: z.boolean(),
  version: z.number().int(),
});

export const affectedTaskDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  title: z.string(),
  status: z.string(),
  moduleCode: z.string().nullable(),
  phase: z.string().nullable(),
});

export const affectedApprovalDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  phaseCode: z.string().nullable(),
  moduleCode: z.string().nullable(),
  approvalTypeLabel: z.string().nullable(),
});

export const removeMemberResponseDto = z.object({
  member: memberMutationDto,
  openTasks: z.array(affectedTaskDto),
  pendingApprovals: z.array(affectedApprovalDto),
});
