import { z } from 'zod';
import { PHASE_NAMES, VALID_STATUSES } from '../modules/seed/normalize.js';

const visSchema = z.enum(['internal', 'shared']);
const statusSchema = z.enum(VALID_STATUSES);
const phaseSchema = z.enum(PHASE_NAMES);
const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const isoSchema = z.string().datetime();

export const seedBundleSchema = z.object({
  bundleVersion: z.literal('1.0'),
  demoDate: dateSchema,
  people: z.array(
    z.object({
      code: z.string().min(1),
      displayName: z.string().min(1),
      email: z.string().email().endsWith('example.com'),
      organisationName: z.string().min(1),
      jobTitle: z.string().min(1),
      defaultRoleLabel: z.string().min(1),
      platformSide: z.enum(['vendor', 'client']),
    })
  ),
  clients: z.array(
    z.object({
      code: z.string().min(1),
      name: z.string().min(1),
      slug: z.string().min(1),
      industry: z.string().nullable(),
      status: z.enum(['active', 'inactive', 'archived']),
      relationshipOwnerName: z.string().nullable(),
      notes: z.string().nullable(),
      isStub: z.boolean(),
    })
  ),
  projects: z.array(
    z.object({
      code: z.string().min(1),
      clientCode: z.string().min(1),
      name: z.string().min(1),
      vendorName: z.string().nullable(),
      status: z.enum(['planning', 'active', 'on_hold', 'delivered', 'archived']),
      startDate: dateSchema.nullable(),
      targetEndDate: dateSchema.nullable(),
      hypercareEndDate: dateSchema.nullable(),
      closureReportDate: dateSchema.nullable(),
      vendorSponsorName: z.string().nullable(),
      clientSponsorName: z.string().nullable(),
      projectManagerName: z.string().nullable(),
      contractSummary: z.string().nullable(),
      budgetTotalUsd: z.number().nullable(),
      isStub: z.boolean(),
      settings: z.record(z.unknown()),
    })
  ),
  projectMembers: z.array(
    z.object({
      projectCode: z.string().min(1),
      personCode: z.string().min(1),
      role: z.enum(['project_manager', 'developer', 'tester', 'designer', 'client_approver', 'client_viewer']),
    })
  ),
  categories: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      name: z.string().min(1),
      sortOrder: z.number().int(),
    })
  ),
  modules: z.array(
    z.object({
      projectCode: z.string().min(1),
      categoryCode: z.string().min(1),
      code: z.string().min(1),
      name: z.string().min(1),
      priority: z.string().nullable(),
      targetReleaseCode: z.string().nullable(),
      ownerName: z.string().nullable(),
      health: z.enum(['Healthy', 'Attention', 'Critical', 'Unknown']).nullable(),
      approverNames: z.array(z.string()),
      sortOrder: z.number().int(),
    })
  ),
  moduleDependencies: z.array(
    z.object({
      projectCode: z.string().min(1),
      fromModuleCode: z.string().min(1),
      toModuleCode: z.string().min(1),
    })
  ),
  exitCriteriaTemplates: z.array(
    z.object({
      phase: phaseSchema,
      title: z.string().min(1),
      sortOrder: z.number().int().min(1),
      required: z.boolean(),
    })
  ),
  phaseInstances: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      code: z.string().min(1),
      phase: phaseSchema,
      phaseNo: z.number().int().min(1).max(7),
      iteration: z.number().int().min(1),
      status: statusSchema,
      plannedStart: dateSchema.nullable(),
      plannedEnd: dateSchema.nullable(),
      actualStart: dateSchema.nullable(),
      actualEnd: dateSchema.nullable(),
      note: z.string().nullable(),
    })
  ),
  exitCriteria: z.array(
    z.object({
      projectCode: z.string().min(1),
      phaseCode: z.string().min(1),
      code: z.string().min(1),
      position: z.number().int().min(1),
      text: z.string().min(1),
      isMet: z.boolean(),
      metSource: z.enum(['manual', 'approval', 'derived']).nullable(),
      metAtIso: isoSchema.nullable(),
    })
  ),
  phaseEvents: z.array(
    z.object({
      projectCode: z.string().min(1),
      phaseCode: z.string().min(1),
      eventDate: dateSchema,
      status: z.string().nullable(),
      note: z.string().nullable(),
    })
  ),
  tasks: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      phaseCode: z.string().min(1),
      code: z.string().min(1),
      title: z.string().min(1),
      description: z.string().nullable(),
      assigneeName: z.string().nullable(),
      reviewerName: z.string().nullable(),
      priority: z.string().nullable(),
      status: statusSchema,
      startDate: dateSchema.nullable(),
      dueDate: dateSchema.nullable(),
      completedAt: dateSchema.nullable(),
      estHours: z.number().nullable(),
      actHours: z.number().nullable(),
      acceptance: z.string().nullable(),
      deliverables: z.string().nullable(),
      note: z.string().nullable(),
      createdAtIso: isoSchema,
      updatedAtIso: isoSchema,
      visibility: visSchema,
      sortOrder: z.number().int(),
    })
  ),
  taskDependencies: z.array(
    z.object({
      projectCode: z.string().min(1),
      taskCode: z.string().min(1),
      dependsOnTaskCode: z.string().min(1),
    })
  ),
  taskEvents: z.array(
    z.object({
      projectCode: z.string().min(1),
      taskCode: z.string().min(1),
      eventDate: dateSchema,
      eventType: z.string().min(1),
      actorName: z.string().nullable(),
      note: z.string().nullable(),
    })
  ),
  taskArtifactLinks: z.array(
    z.object({
      projectCode: z.string().min(1),
      taskCode: z.string().min(1),
      artifactCode: z.string().min(1),
      linkType: z.enum(['covers', 'implements', 'documents', 'verifies']),
    })
  ),
  artifacts: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      phaseCode: z.string().nullable(),
      code: z.string().min(1),
      type: z.enum([
        'business_requirement',
        'nonfunctional_requirement',
        'requirement',
        'user_story',
        'stakeholder_input',
        'design_element',
        'implementation_item',
        'test_case',
        'test_run',
        'defect',
        'build',
        'pull_request',
        'release',
        'incident',
        'change_request',
        'document',
        'file',
        'link',
        'design_file',
      ]),
      key: z.string().min(1),
      title: z.string().min(1),
      status: z.string().nullable(),
      priority: z.string().nullable(),
      severity: z.string().nullable(),
      ownerName: z.string().nullable(),
      visibility: visSchema,
      origin: z.enum(['manual', 'uploaded', 'generated', 'integration']),
      data: z.record(z.unknown()),
    })
  ),
  artifactVersions: z.array(
    z.object({
      projectCode: z.string().min(1),
      artifactCode: z.string().min(1),
      versionNo: z.number().int().min(1),
      versionLabel: z.string().min(1),
      kind: z.enum(['markdown_doc', 'editor_doc', 'uploaded_file', 'external_link', 'figma_link', 'environment_url']),
      contentMarkdown: z.string().nullable(),
      changeNote: z.string().nullable(),
      effectiveDate: dateSchema.nullable(),
      createdByName: z.string().nullable(),
      isCurrent: z.boolean(),
    })
  ),
  artifactLinks: z.array(
    z.object({
      projectCode: z.string().min(1),
      fromArtifactCode: z.string().min(1),
      toArtifactCode: z.string().min(1),
      linkType: z.enum([
        'derived_from',
        'satisfied_by',
        'implemented_by',
        'verifies',
        'executed_in',
        'raised_by',
        'fixes',
        'released_in',
        'caused_by',
        'blocks',
        'depends_on',
        'documents',
        'covers',
        'included_in',
      ]),
    })
  ),
  documentChunks: z.array(
    z.object({
      projectCode: z.string().min(1),
      artifactCode: z.string().min(1),
      versionNo: z.number().int().min(1),
      moduleCode: z.string().nullable(),
      headingPath: z.string(),
      chunkIndex: z.number().int().min(0),
      text: z.string().min(1),
      visibility: visSchema,
    })
  ),
  approvals: z.array(
    z.object({
      projectCode: z.string().min(1),
      phaseCode: z.string().min(1),
      code: z.string().min(1),
      kind: z.enum(['approval', 'acknowledgment', 'internal_review']),
      approvalTypeLabel: z.string().min(1),
      approverName: z.string().min(1),
      status: z.enum(['pending', 'approved', 'acknowledged', 'rejected', 'invalidated', 'withdrawn']),
      requestedDate: dateSchema.nullable(),
      decidedDate: dateSchema.nullable(),
      note: z.string().nullable(),
      visibility: visSchema,
    })
  ),
  comments: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      ref: z.string().min(1),
      parentCode: z.string().nullable(),
      authorName: z.string().min(1),
      body: z.string().min(1),
      visibility: visSchema,
      postedDate: dateSchema,
    })
  ),
  alerts: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      phaseCode: z.string().nullable(),
      code: z.string().min(1),
      ruleKey: z.string().min(1),
      fingerprint: z.string().length(64),
      subjectRef: z.string().min(1),
      severity: z.enum(['low', 'medium', 'high']),
      status: z.enum(['open', 'acknowledged', 'snoozed', 'resolved']),
      kbState: z.string().min(1),
      title: z.string().min(1),
      recommendedAction: z.string().nullable(),
      assigneeName: z.string().nullable(),
      sharedWithClient: z.boolean(),
      aiText: z.string().nullable(),
      raisedDate: dateSchema,
      events: z.array(
        z.object({
          eventDate: dateSchema,
          eventType: z.string().min(1),
          actorLabel: z.string().min(1),
        })
      ),
    })
  ),
  alertRuleConfigs: z.array(
    z.object({
      projectCode: z.string().min(1),
      ruleKey: z.string().min(1),
      enabled: z.boolean(),
      params: z.record(z.unknown()),
    })
  ),
  risks: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      title: z.string().min(1),
      probability: z.enum(['Low', 'Medium', 'High']),
      impact: z.enum(['Low', 'Medium', 'High']),
      score: z.number().int().min(1).max(9),
      ownerName: z.string().nullable(),
      mitigation: z.string().nullable(),
      status: z.string().min(1),
      raisedDate: dateSchema.nullable(),
      moduleCodes: z.array(z.string()),
      visibility: z.literal('internal'),
    })
  ),
  decisions: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      decisionDate: dateSchema.nullable(),
      topic: z.string().min(1),
      decision: z.string().min(1),
      rationale: z.string().nullable(),
      decidedByName: z.string().nullable(),
      status: z.string().min(1),
      visibility: z.literal('internal'),
    })
  ),
  budgetLines: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      area: z.string().min(1),
      plannedUsd: z.number(),
      spentUsd: z.number(),
      committedUsd: z.number(),
      notes: z.string().nullable(),
      sortOrder: z.number().int(),
      visibility: z.literal('internal'),
    })
  ),
  meetings: z.array(
    z.object({
      projectCode: z.string().min(1),
      code: z.string().min(1),
      title: z.string().min(1),
      meetingDate: dateSchema.nullable(),
      kind: z.string().nullable(),
      summary: z.string().nullable(),
      actions: z.string().nullable(),
      participantNames: z.array(z.string()),
      visibility: visSchema,
    })
  ),
  sloMeasures: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      code: z.string().min(1),
      metricName: z.string().min(1),
      targetValue: z.string().min(1),
      actualValue: z.string().nullable(),
      status: z.string().nullable(),
      notes: z.string().nullable(),
      visibility: z.literal('internal'),
    })
  ),
  maintenanceRequests: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      code: z.string().min(1),
      title: z.string().min(1),
      status: z.string().min(1),
      requestedByName: z.string().nullable(),
      requestedDate: dateSchema.nullable(),
      resolvedDate: dateSchema.nullable(),
      description: z.string().nullable(),
      visibility: z.literal('internal'),
    })
  ),
  activityEvents: z.array(
    z.object({
      projectCode: z.string().min(1),
      moduleCode: z.string().nullable(),
      eventDate: dateSchema,
      actorName: z.string().nullable(),
      verb: z.string().min(1),
      targetType: z.string().min(1),
      targetRef: z.string().nullable(),
      summary: z.string().min(1),
      visibility: visSchema,
    })
  ),
  milestones: z.array(
    z.object({
      projectCode: z.string().min(1),
      phaseCode: z.string().nullable(),
      code: z.string().min(1),
      title: z.string().min(1),
      dueDate: dateSchema,
      status: z.enum(['open', 'done', 'missed']),
      visibility: visSchema,
    })
  ),
});

export type SeedBundle = z.infer<typeof seedBundleSchema>;
