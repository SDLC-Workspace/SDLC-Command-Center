import { z } from 'zod';

const uuidSchema = z.string().uuid();

export const phaseNameSchema = z.enum([
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
]);

export const documentTypeSchema = z.enum([
  'feasibility_report',
  'srs',
  'design_summary',
  'test_plan',
  'release_notes',
  'custom',
]);

export const criterionKindSchema = z.enum(['manual', 'approval', 'derived']);

// Structure templates
export const structureTemplateModuleSchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional(),
  priority: z.enum(['Critical', 'High', 'Medium', 'Low']).nullable().optional(),
});

export const structureTemplateCategorySchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional(),
  modules: z.array(structureTemplateModuleSchema),
});

export const structureTemplateDto = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  scope: z.enum(['system', 'custom']),
  categoryCount: z.number().int(),
  moduleCount: z.number().int(),
  categories: z.array(structureTemplateCategorySchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const structureTemplatesListResponseDto = z.object({
  canManage: z.boolean(),
  canCreateProject: z.boolean(),
  items: z.array(structureTemplateDto),
});

export const saveProjectAsTemplateBodySchema = z.object({
  name: z.string().trim().min(2, 'Template name must be at least 2 characters.').max(120),
  description: z.string().trim().max(500).optional().nullable(),
});
export type SaveProjectAsTemplateBody = z.infer<typeof saveProjectAsTemplateBodySchema>;

export const deleteStructureTemplateResponseDto = z.object({
  id: z.string(),
  deleted: z.literal(true),
});

// Document templates
export const documentTemplateDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  projectId: z.string().nullable(),
  projectCode: z.string().nullable(),
  projectName: z.string().nullable(),
  docType: documentTypeSchema,
  name: z.string(),
  scope: z.enum(['system', 'project']),
  usedFor: z.string(),
  description: z.string(),
  markdown: z.string(),
  templateVersion: z.number().int(),
  updatedAt: z.string(),
  version: z.number().int(),
  canEdit: z.boolean(),
  canClone: z.boolean(),
});

export const documentTemplatesQuerySchema = z.object({
  projectId: z.string().trim().optional(),
});

export const documentTemplatesListResponseDto = z.object({
  canManage: z.boolean(),
  items: z.array(documentTemplateDto),
});

export const cloneDocumentTemplateBodySchema = z.object({
  projectId: z.string().trim().min(1, 'Select a target project.'),
  name: z.string().trim().min(2).max(160).optional(),
});
export type CloneDocumentTemplateBody = z.infer<typeof cloneDocumentTemplateBodySchema>;

export const updateDocumentTemplateBodySchema = z.object({
  name: z.string().trim().min(2, 'Template name must be at least 2 characters.').max(160).optional(),
  description: z.string().trim().max(500).optional(),
  usedFor: z.string().trim().max(200).optional(),
  markdown: z.string().min(1, 'Markdown structure cannot be empty.').max(50_000).optional(),
  version: z.number().int().positive(),
});
export type UpdateDocumentTemplateBody = z.infer<typeof updateDocumentTemplateBodySchema>;

// Exit criteria defaults
export const exitCriteriaDefaultItemSchema = z.object({
  id: z.string(),
  phase: phaseNameSchema,
  title: z.string(),
  description: z.string().nullable(),
  kind: criterionKindSchema,
  required: z.boolean(),
  sortOrder: z.number().int(),
});

export const exitCriteriaPhaseGroupSchema = z.object({
  phase: phaseNameSchema,
  phaseNo: z.number().int(),
  label: z.string(),
  effectiveSource: z.enum(['system', 'project']),
  hasProjectOverride: z.boolean(),
  items: z.array(exitCriteriaDefaultItemSchema),
  systemItems: z.array(exitCriteriaDefaultItemSchema),
});

export const exitCriteriaDefaultsQuerySchema = z.object({
  projectId: z.string().trim().optional(),
});

export const exitCriteriaDefaultsResponseDto = z.object({
  scope: z.enum(['system', 'project']),
  projectId: z.string().nullable(),
  projectCode: z.string().nullable(),
  projectName: z.string().nullable(),
  canEditSystem: z.boolean(),
  canEditProject: z.boolean(),
  phases: z.array(exitCriteriaPhaseGroupSchema),
});

export const upsertExitCriteriaItemSchema = z.object({
  title: z.string().trim().min(2, 'Criterion text is required.').max(200),
  description: z.string().trim().max(500).optional().nullable(),
  kind: criterionKindSchema.default('manual'),
  required: z.boolean().default(true),
});

export const upsertExitCriteriaDefaultsBodySchema = z.object({
  scope: z.enum(['system', 'project']),
  projectId: uuidSchema.optional().nullable(),
  phase: phaseNameSchema,
  resetToSystem: z.boolean().optional(),
  items: z.array(upsertExitCriteriaItemSchema).max(20).optional(),
});
export type UpsertExitCriteriaDefaultsBody = z.infer<typeof upsertExitCriteriaDefaultsBodySchema>;

export const upsertExitCriteriaDefaultsResponseDto = z.object({
  scope: z.enum(['system', 'project']),
  projectId: z.string().nullable(),
  phase: phaseNameSchema,
  effectiveSource: z.enum(['system', 'project']),
  itemCount: z.number().int(),
  items: z.array(exitCriteriaDefaultItemSchema),
});
