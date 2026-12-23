import { z } from 'zod';

export const projectRoleSchema = z.enum([
  'project_manager',
  'developer',
  'tester',
  'designer',
  'client_approver',
  'client_viewer',
]);

export const invitationStatusSchema = z.enum(['pending', 'expired', 'accepted', 'revoked']);

export const createInvitationBodySchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').transform((v) => v.toLowerCase()),
  inviteeName: z.string().trim().min(1, 'Name cannot be empty.').max(120, 'Name must be 120 characters or fewer.').optional(),
  role: projectRoleSchema,
  personId: z.string().uuid().nullable().optional(),
  moduleIds: z.array(z.string().uuid()).max(100).optional(),
});
export type CreateInvitationBody = z.infer<typeof createInvitationBodySchema>;

export const invitationItemDto = z.object({
  id: z.string(),
  projectId: z.string(),
  email: z.string(),
  inviteeName: z.string().nullable(),
  role: projectRoleSchema,
  status: invitationStatusSchema,
  moduleIds: z.array(z.string()),
  moduleNames: z.array(z.string()),
  restricted: z.boolean(),
  personId: z.string().nullable(),
  invitedByName: z.string().nullable(),
  expiresAt: z.string(),
  acceptedAt: z.string().nullable(),
  revokedAt: z.string().nullable(),
  createdAt: z.string(),
  version: z.number().int(),
});
export type InvitationItemDto = z.infer<typeof invitationItemDto>;

export const invitationsListResponseDto = z.object({
  items: z.array(invitationItemDto),
});

export const invitationWithLinkResponseDto = z.object({
  invitation: invitationItemDto,
  inviteUrl: z.string(),
});

export const revokeInvitationResponseDto = z.object({
  invitation: invitationItemDto,
});

export const lookupInvitationQuerySchema = z.object({
  token: z.string().trim().min(1, 'Invitation token is required.').max(200),
});

export const lookupInvitationResponseDto = z.object({
  state: z.enum(['valid', 'expired', 'revoked', 'used', 'invalid']),
  projectName: z.string().nullable(),
  projectCode: z.string().nullable(),
  role: projectRoleSchema.nullable(),
  invitedByName: z.string().nullable(),
  expiresAt: z.string().nullable(),
  maskedEmail: z.string().nullable(),
  inviteeName: z.string().nullable(),
});
export type LookupInvitationResponseDto = z.infer<typeof lookupInvitationResponseDto>;

export const acceptInvitationBodySchema = z.object({
  token: z.string().trim().min(1, 'Invitation token is required.').max(200),
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters.')
    .max(200, 'Password is too long.'),
});
export type AcceptInvitationBody = z.infer<typeof acceptInvitationBodySchema>;

export const acceptInvitationResponseDto = z.object({
  accepted: z.literal(true),
  email: z.string(),
  projectCode: z.string(),
  role: projectRoleSchema,
  message: z.string(),
});
