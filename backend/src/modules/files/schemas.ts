import { z } from 'zod';
import { artifactTypeSchema, visibilitySchema } from '../reads/schemas.js';

export const uploadArtifactTypeSchema = z.enum(['document', 'file', 'design_file']);

export const signUploadBodySchema = z
  .object({
    phaseId: z.string().min(1).optional(),
    artifactId: z.string().min(1).optional(),
    title: z.string().trim().max(200).optional(),
    fileName: z.string().trim().min(1, 'File name is required.').max(255),
    mime: z.string().trim().min(1, 'Content type is required.').max(160),
    size: z.number().int().positive('File size must be positive.'),
    visibility: visibilitySchema.optional(),
    artifactType: uploadArtifactTypeSchema.optional(),
  })
  .refine((v) => Boolean(v.phaseId) !== Boolean(v.artifactId), {
    message: 'Provide exactly one of phaseId or artifactId.',
  });
export type SignUploadBody = z.infer<typeof signUploadBodySchema>;

export const signUploadResponseDto = z.object({
  storageKey: z.string(),
  signedUrl: z.string(),
  token: z.string(),
  expiresIn: z.number().int(),
  sanitizedFileName: z.string(),
  normalizedMime: z.string(),
  maxBytes: z.number().int(),
});

export const completeUploadBodySchema = z
  .object({
    storageKey: z.string().trim().min(1).max(400),
    phaseId: z.string().min(1).optional(),
    artifactId: z.string().min(1).optional(),
    title: z.string().trim().max(200).optional(),
    fileName: z.string().trim().min(1).max(255),
    mime: z.string().trim().min(1).max(160),
    size: z.number().int().positive(),
    changeNote: z.string().trim().max(1000).optional(),
    visibility: visibilitySchema.optional(),
    artifactType: uploadArtifactTypeSchema.optional(),
    version: z.number().int().positive().optional(),
  })
  .refine((v) => Boolean(v.phaseId) !== Boolean(v.artifactId), {
    message: 'Provide exactly one of phaseId or artifactId.',
  });
export type CompleteUploadBody = z.infer<typeof completeUploadBodySchema>;

export const completeUploadResponseDto = z.object({
  artifactId: z.string(),
  artifactCode: z.string().nullable(),
  artifactKey: z.string(),
  artifactType: artifactTypeSchema,
  title: z.string(),
  versionId: z.string(),
  versionNo: z.number().int(),
  versionLabel: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number().int(),
  checksum: z.string(),
  fileName: z.string(),
  visibility: visibilitySchema,
  invalidatedApprovals: z.array(
    z.object({ id: z.string(), code: z.string().nullable(), reason: z.string() })
  ),
  phaseMovedToUnderReview: z.boolean(),
});

export const fileVersionIdParamSchema = z.object({
  versionId: z.string().uuid(),
});

export const signedDownloadUrlResponseDto = z.object({
  url: z.string(),
  expiresIn: z.number().int(),
  fileName: z.string(),
  mimeType: z.string(),
  disposition: z.enum(['inline', 'attachment']),
});

export const restoreVersionParamSchema = z.object({
  id: z.string().min(1),
  versionNo: z.coerce.number().int().positive(),
});

export const restoreVersionBodySchema = z.object({
  changeNote: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});
export type RestoreVersionBody = z.infer<typeof restoreVersionBodySchema>;

export const restoreVersionResponseDto = z.object({
  artifactId: z.string(),
  artifactCode: z.string().nullable(),
  versionId: z.string(),
  versionNo: z.number().int(),
  versionLabel: z.string(),
  restoredFromVersionNo: z.number().int(),
  kind: z.string(),
  invalidatedApprovals: z.array(
    z.object({ id: z.string(), code: z.string().nullable(), reason: z.string() })
  ),
  phaseMovedToUnderReview: z.boolean(),
});

export const createFigmaLinkBodySchema = z.object({
  artifactId: z.string().min(1).optional(),
  title: z.string().trim().min(1, 'Title is required.').max(200),
  url: z.string().trim().min(1, 'Figma URL is required.').max(2000),
  changeNote: z.string().trim().max(1000).optional(),
  visibility: visibilitySchema.optional(),
  version: z.number().int().positive().optional(),
});
export type CreateFigmaLinkBody = z.infer<typeof createFigmaLinkBodySchema>;

export const figmaLinkResponseDto = z.object({
  artifactId: z.string(),
  artifactCode: z.string().nullable(),
  artifactKey: z.string(),
  title: z.string(),
  url: z.string(),
  embedUrl: z.string(),
  versionId: z.string(),
  versionNo: z.number().int(),
  versionLabel: z.string(),
  visibility: visibilitySchema,
  invalidatedApprovals: z.array(
    z.object({ id: z.string(), code: z.string().nullable(), reason: z.string() })
  ),
  phaseMovedToUnderReview: z.boolean(),
});

export const upsertEnvironmentBodySchema = z.object({
  kind: z.enum(['dev', 'staging', 'prod']),
  url: z.string().trim().min(1, 'Environment URL is required.').max(1000),
  notes: z.string().trim().max(1000).optional().nullable(),
});
export type UpsertEnvironmentBody = z.infer<typeof upsertEnvironmentBodySchema>;

export const environmentMutationResponseDto = z.object({
  id: z.string(),
  projectId: z.string(),
  moduleId: z.string().nullable(),
  kind: z.enum(['dev', 'staging', 'prod']),
  url: z.string(),
  notes: z.string().nullable(),
  embeddable: z.boolean().nullable(),
});

export const deleteEnvironmentResponseDto = z.object({
  deletedId: z.string(),
});
