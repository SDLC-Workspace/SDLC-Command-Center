import { z } from 'zod';
import {
  alertDetailResponseDto,
  approvalKindSchema,
  approvalStatusSchema,
  phaseDetailResponseDto,
} from '../reads/schemas.js';

export const phaseTransitionBodySchema = z.object({
  to: z.enum(['not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold']),
  version: z.number().int().positive(),
  reason: z.string().trim().max(2000).optional(),
  confirmOverlap: z.boolean().optional(),
  override: z.boolean().optional(),
});
export type PhaseTransitionBody = z.infer<typeof phaseTransitionBodySchema>;
export const phaseTransitionResponseDto = phaseDetailResponseDto;

export const requestApprovalBodySchema = z.object({
  note: z.string().trim().max(2000).optional(),
  requiredRule: z.enum(['any_one', 'all', 'n_of_m']).optional(),
  requiredCount: z.number().int().min(1).max(10).optional(),
});
export type RequestApprovalBody = z.infer<typeof requestApprovalBodySchema>;

export const decideApprovalBodySchema = z.object({
  decision: z.enum(['approve', 'reject']),
  comment: z.string().trim().max(2000).optional(),
  version: z.number().int().positive(),
});
export type DecideApprovalBody = z.infer<typeof decideApprovalBodySchema>;

export const withdrawApprovalBodySchema = z.object({
  version: z.number().int().positive().optional(),
  reason: z.string().trim().max(2000).optional(),
});
export type WithdrawApprovalBody = z.infer<typeof withdrawApprovalBodySchema>;

export const approvalMutationResponseDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  phaseInstanceId: z.string(),
  phaseStatus: z.enum(['not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold']),
  kind: approvalKindSchema,
  approvalTypeLabel: z.string().nullable(),
  status: approvalStatusSchema,
  requiredRule: z.enum(['any_one', 'all', 'n_of_m']),
  requiredCount: z.number().int(),
  artifactVersionId: z.string().nullable(),
  invalidatedReason: z.string().nullable(),
  version: z.number().int(),
  approvers: z.array(z.object({ code: z.string().nullable(), name: z.string() })),
  decisions: z.array(
    z.object({
      decision: z.string(),
      comment: z.string().nullable(),
      decidedDate: z.string().nullable(),
      approverName: z.string(),
    })
  ),
});

export const createArtifactVersionBodySchema = z.object({
  contentMarkdown: z.string().min(1, 'Document content cannot be empty.').max(200_000),
  changeNote: z.string().trim().min(1, 'Change note is required.').max(2000),
  version: z.number().int().positive(),
});
export type CreateArtifactVersionBody = z.infer<typeof createArtifactVersionBodySchema>;

export const createArtifactVersionResponseDto = z.object({
  artifactId: z.string(),
  artifactCode: z.string().nullable(),
  artifactVersion: z.number().int(),
  versionId: z.string(),
  versionNo: z.number().int(),
  versionLabel: z.string(),
  chunksCreated: z.number().int(),
  invalidatedApprovals: z.array(z.object({ id: z.string(), code: z.string().nullable(), reason: z.string() })),
  phaseMovedToUnderReview: z.boolean(),
});

export const alertSnoozeBodySchema = z.object({
  snoozedUntil: z.string().min(10, 'Choose a future date.'),
  note: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});

export const alertAssignBodySchema = z.object({
  assigneeId: z.string().uuid('Select a valid team member.'),
  note: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});

export const alertShareBodySchema = z.object({
  clientText: z.string().trim().min(1, 'Client-facing summary text is required.').max(1000),
  version: z.number().int().positive(),
});

export const alertSimpleActionBodySchema = z.object({
  note: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});

export const alertMutationResponseDto = alertDetailResponseDto;

export const evaluateAlertsResponseDto = z.object({
  projectId: z.string(),
  demoDate: z.string(),
  created: z.number().int(),
  reopened: z.number().int(),
  autoResolved: z.number().int(),
  evaluatedRuleKeys: z.array(z.string()),
  candidatesFound: z.number().int(),
  skipped: z.boolean().default(false),
  message: z.string().optional(),
});
