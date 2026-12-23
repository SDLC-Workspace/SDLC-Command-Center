import { z } from 'zod';
import { projectStatusSchema } from '../reads/schemas.js';

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format.');
const uuidSchema = z.string().uuid();

export const clientStatusSchema = z.enum(['active', 'inactive', 'archived']);
export const modulePrioritySchema = z.enum(['Critical', 'High', 'Medium', 'Low']);

// Clients
export const createClientBodySchema = z.object({
  name: z.string().trim().min(1, 'Client name is required.').max(120),
  industry: z.string().trim().max(120).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
  relationshipOwnerId: uuidSchema.optional().nullable(),
  status: z.enum(['active', 'inactive']).optional(),
});
export type CreateClientBody = z.infer<typeof createClientBodySchema>;

export const updateClientBodySchema = z.object({
  name: z.string().trim().min(1, 'Client name is required.').max(120).optional(),
  industry: z.string().trim().max(120).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
  relationshipOwnerId: uuidSchema.optional().nullable(),
  status: clientStatusSchema.optional(),
  archived: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateClientBody = z.infer<typeof updateClientBodySchema>;

export const clientMutationResponseDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  name: z.string(),
  slug: z.string(),
  industry: z.string().nullable(),
  notes: z.string().nullable(),
  status: clientStatusSchema,
  isStub: z.boolean(),
  isArchived: z.boolean(),
  relationshipOwnerId: z.string().nullable(),
  relationshipOwnerName: z.string().nullable(),
  version: z.number().int(),
});

// Projects
export const createProjectBodySchema = z.object({
  name: z.string().trim().min(1, 'Project name is required.').max(160),
  description: z.string().trim().max(2000).optional().nullable(),
  startDate: isoDateSchema.optional().nullable(),
  targetEndDate: isoDateSchema.optional().nullable(),
  status: z.enum(['planning', 'active', 'on_hold', 'delivered']).optional(),
  pmPersonId: uuidSchema.optional().nullable(),
  structureTemplateId: uuidSchema.optional().nullable(),
});
export type CreateProjectBody = z.infer<typeof createProjectBodySchema>;

export const updateProjectBodySchema = z.object({
  name: z.string().trim().min(1, 'Project name is required.').max(160).optional(),
  description: z.string().trim().max(2000).optional().nullable(),
  startDate: isoDateSchema.optional().nullable(),
  targetEndDate: isoDateSchema.optional().nullable(),
  status: projectStatusSchema.optional(),
  pmPersonId: uuidSchema.optional().nullable(),
  archived: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateProjectBody = z.infer<typeof updateProjectBodySchema>;

export const projectMutationResponseDto = z.object({
  id: z.string(),
  clientId: z.string(),
  clientCode: z.string().nullable(),
  clientName: z.string(),
  code: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  status: projectStatusSchema,
  startDate: z.string().nullable(),
  targetEndDate: z.string().nullable(),
  pmPersonId: z.string().nullable(),
  pmName: z.string().nullable(),
  isStub: z.boolean(),
  isArchived: z.boolean(),
  version: z.number().int(),
});

// Categories
export const createCategoryBodySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required.').max(120),
  description: z.string().trim().max(1000).optional().nullable(),
});
export type CreateCategoryBody = z.infer<typeof createCategoryBodySchema>;

export const updateCategoryBodySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required.').max(120).optional(),
  description: z.string().trim().max(1000).optional().nullable(),
  archived: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateCategoryBody = z.infer<typeof updateCategoryBodySchema>;

export const categoryMutationResponseDto = z.object({
  id: z.string(),
  projectId: z.string(),
  projectCode: z.string(),
  code: z.string().nullable(),
  name: z.string(),
  description: z.string().nullable(),
  sortOrder: z.number().int(),
  isArchived: z.boolean(),
  version: z.number().int(),
});

// Modules
export const createModuleBodySchema = z.object({
  name: z.string().trim().min(1, 'Module name is required.').max(120),
  description: z.string().trim().max(2000).optional().nullable(),
  categoryId: uuidSchema.optional().nullable(),
  ownerId: uuidSchema.optional().nullable(),
  plannedStart: isoDateSchema.optional().nullable(),
  plannedEnd: isoDateSchema.optional().nullable(),
  priority: modulePrioritySchema.optional().nullable(),
  targetReleaseCode: z.string().trim().max(40).optional().nullable(),
});
export type CreateModuleBody = z.infer<typeof createModuleBodySchema>;

export const updateModuleBodySchema = z.object({
  name: z.string().trim().min(1, 'Module name is required.').max(120).optional(),
  description: z.string().trim().max(2000).optional().nullable(),
  categoryId: uuidSchema.optional().nullable(),
  ownerId: uuidSchema.optional().nullable(),
  plannedStart: isoDateSchema.optional().nullable(),
  plannedEnd: isoDateSchema.optional().nullable(),
  priority: modulePrioritySchema.optional().nullable(),
  targetReleaseCode: z.string().trim().max(40).optional().nullable(),
  archived: z.boolean().optional(),
  version: z.number().int().positive(),
});
export type UpdateModuleBody = z.infer<typeof updateModuleBodySchema>;

export const moduleMutationResponseDto = z.object({
  id: z.string(),
  projectId: z.string(),
  projectCode: z.string(),
  categoryId: z.string().nullable(),
  categoryName: z.string().nullable(),
  code: z.string().nullable(),
  name: z.string(),
  description: z.string().nullable(),
  ownerId: z.string().nullable(),
  ownerName: z.string().nullable(),
  plannedStart: z.string().nullable(),
  plannedEnd: z.string().nullable(),
  priority: z.string().nullable(),
  targetReleaseCode: z.string().nullable(),
  sortOrder: z.number().int(),
  phaseCount: z.number().int(),
  criteriaCount: z.number().int(),
  isArchived: z.boolean(),
  version: z.number().int(),
});

// Reorder
export const reorderStructureBodySchema = z.object({
  categoryIds: z.array(uuidSchema).optional(),
  moduleGroups: z
    .array(
      z.object({
        categoryId: uuidSchema.nullable(),
        moduleIds: z.array(uuidSchema),
      })
    )
    .optional(),
});
export type ReorderStructureBody = z.infer<typeof reorderStructureBodySchema>;

export const reorderStructureResponseDto = z.object({
  projectId: z.string(),
  categoriesUpdated: z.number().int(),
  modulesUpdated: z.number().int(),
});

// Dependencies
export const createModuleDependencyBodySchema = z.object({
  dependsOnModuleId: z.string().trim().min(1, 'Select a target module.'),
  note: z.string().trim().max(500).optional().nullable(),
});
export type CreateModuleDependencyBody = z.infer<typeof createModuleDependencyBodySchema>;

export const deleteModuleDependencyQuerySchema = z.object({
  dependsOnModuleId: z.string().trim().min(1),
});

export const moduleDependencyMutationResponseDto = z.object({
  id: z.string(),
  projectId: z.string(),
  fromModuleId: z.string(),
  toModuleId: z.string(),
  toModuleCode: z.string().nullable(),
  toModuleName: z.string(),
  kind: z.literal('depends_on'),
  note: z.string().nullable(),
});

export const deleteModuleDependencyResponseDto = z.object({
  deleted: z.literal(true),
  fromModuleId: z.string(),
  toModuleId: z.string(),
});

// Admin people directory (feeds Create Project PM picker)
export const adminPeopleListResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      jobTitle: z.string().nullable(),
      side: z.enum(['vendor', 'client']),
    })
  ),
});
