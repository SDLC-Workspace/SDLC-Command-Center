import { z } from 'zod';

// Shared strict literal unions matching DB CHECK constraints & D-46 / D-20 / §19.2
export const workStatusSchema = z.enum([
  'not_started',
  'to_do',
  'in_progress',
  'under_review',
  'blocked',
  'completed',
  'on_hold',
]);
export const phaseNameSchema = z.enum([
  'planning',
  'analysis',
  'design',
  'development',
  'testing',
  'deployment',
  'maintenance',
]);
export const visibilitySchema = z.enum(['internal', 'shared']);
export const severitySchema = z.enum(['low', 'medium', 'high']);
export const alertStatusSchema = z.enum(['open', 'acknowledged', 'snoozed', 'resolved']);
export const healthSchema = z.enum(['Healthy', 'Attention', 'Critical']);
export const emptyReasonSchema = z.enum(['no_data', 'no_shared_items']).nullable();
export const roleNameSchema = z.enum([
  'platform_admin',
  'project_manager',
  'developer',
  'tester',
  'designer',
  'client_approver',
  'client_viewer',
]);
export const projectStatusSchema = z.enum(['planning', 'active', 'on_hold', 'delivered', 'archived']);
export const milestoneStatusSchema = z.enum(['open', 'done', 'missed']);
export const artifactTypeSchema = z.enum([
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
]);
export const approvalKindSchema = z.enum(['approval', 'acknowledgment', 'internal_review']);
export const approvalStatusSchema = z.enum([
  'pending',
  'approved',
  'acknowledged',
  'rejected',
  'invalidated',
  'withdrawn',
]);
export const coverageStatusSchema = z.enum(['Covered', 'Gap', 'Not due yet', 'N/A']);

export const idParamSchema = z.object({ id: z.string().min(1) });
export const artifactVersionParamSchema = z.object({
  id: z.string().min(1),
  n: z.coerce.number().int().positive(),
});

export const paginationQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  cursor: z.string().optional(),
});

export const includeArchivedQuerySchema = z.object({
  includeArchived: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const phaseArtifactsQuerySchema = paginationQuerySchema.extend({
  type: z.string().min(1).optional(),
});

export const libraryDocumentTypeSchema = z.enum(['document', 'file', 'link', 'design_file']);

export const libraryQuerySchema = paginationQuerySchema.extend({
  type: libraryDocumentTypeSchema.optional(),
  phase: z.string().min(1).optional(),
  module: z.string().min(1).optional(),
  status: z.string().min(1).optional(),
  visibility: visibilitySchema.optional(),
  origin: z.enum(['manual', 'uploaded', 'generated', 'integration']).optional(),
});

export const alertsQuerySchema = paginationQuerySchema.extend({
  severity: severitySchema.optional(),
  status: alertStatusSchema.optional(),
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

const jsonValueMapSchema = z.record(z.string(), z.unknown());

// Shared sub-DTOs
export const tasksByStatusSchema = z.object({
  not_started: z.number().int(),
  to_do: z.number().int(),
  in_progress: z.number().int(),
  under_review: z.number().int(),
  blocked: z.number().int(),
  completed: z.number().int(),
  on_hold: z.number().int(),
});

export const phaseSummaryDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  phase: phaseNameSchema,
  phaseNo: z.number().int(),
  status: workStatusSchema,
  progress: z.number().nullable(),
  health: healthSchema.nullable(),
  criteriaMet: z.number().int(),
  criteriaTotal: z.number().int(),
  tasksDone: z.number().int(),
  tasksTotal: z.number().int(),
  plannedStart: z.string().nullable(),
  plannedEnd: z.string().nullable(),
  actualStart: z.string().nullable(),
  actualEnd: z.string().nullable(),
  delayed: z.boolean(),
  atRisk: z.boolean(),
});

export const moduleSummaryDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  name: z.string(),
  categoryId: z.string().nullable(),
  categoryCode: z.string().nullable(),
  categoryName: z.string().nullable(),
  priority: z.string().nullable(),
  targetReleaseCode: z.string().nullable(),
  ownerName: z.string().nullable(),
  progress: z.number(),
  health: healthSchema.nullable(),
  currentPhase: phaseNameSchema,
  statusRollup: workStatusSchema,
  delayed: z.boolean(),
  atRisk: z.boolean(),
  blocked: z.boolean(),
  openAlertCount: z.number().int(),
  phases: z.array(phaseSummaryDto),
});

export const alertDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  severity: severitySchema,
  status: alertStatusSchema,
  moduleCode: z.string().nullable(),
  moduleName: z.string().nullable(),
  phase: phaseNameSchema.nullable(),
  raisedDate: z.string().nullable(),
  snoozedUntil: z.string().nullable(),
  sharedWithClient: z.boolean(),
  clientText: z.string().nullable(),
  title: z.string(),
  ruleKey: z.string().nullable(),
  detail: jsonValueMapSchema.nullable(),
  recommendedAction: z.string().nullable(),
  aiText: z.string().nullable(),
  assigneeName: z.string().nullable(),
  version: z.number().int(),
});

export const activityEventDto = z.object({
  id: z.string(),
  eventDate: z.string().nullable(),
  verb: z.string(),
  targetRef: z.string().nullable(),
  summary: z.string(),
  actorName: z.string().nullable(),
  visibility: visibilitySchema,
});

export const documentItemDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  key: z.string(),
  title: z.string(),
  status: z.string().nullable(),
  visibility: visibilitySchema,
  currentVersionId: z.string().nullable(),
  updatedAt: z.string().nullable(),
});

// 1. HomeResponse
export const homeResponseDto = z.object({
  demoDate: z.string(),
  stats: z.object({
    approvalsWaiting: z.number().int(),
    openAlerts: z.number().int().nullable(),
    dueIn14Days: z.number().int(),
    modulesBlocked: z.number().int(),
  }),
  attention: z.array(
    z.object({
      kind: z.enum(['pending_approval', 'alert', 'overdue_task']),
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      moduleName: z.string().nullable(),
      severity: severitySchema,
    })
  ),
  projects: z.array(
    z.object({
      id: z.string(),
      code: z.string(),
      name: z.string(),
      clientName: z.string(),
      status: projectStatusSchema,
      isStub: z.boolean(),
      progress: z.number().nullable(),
      moduleCount: z.number().int(),
      delayedCount: z.number().int(),
      blockedCount: z.number().int(),
      atRiskCount: z.number().int(),
      myRole: roleNameSchema.nullable(),
    })
  ),
  upcomingDeadlines: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      dueDate: z.string(),
      kind: z.literal('task'),
      moduleName: z.string().nullable(),
    })
  ),
  recentActivity: z.array(activityEventDto),
});

// 2. ProjectStructureResponse
export const projectStructureResponseDto = z.object({
  project: z.object({
    id: z.string(),
    code: z.string(),
    name: z.string(),
    clientName: z.string(),
    status: projectStatusSchema,
    version: z.number().int().optional(),
    isArchived: z.boolean().optional(),
  }),
  categories: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      description: z.string().nullable().optional(),
      progress: z.number(),
      sortOrder: z.number().int().optional(),
      version: z.number().int().optional(),
      isArchived: z.boolean().optional(),
      modules: z.array(
        z.object({
          id: z.string(),
          code: z.string().nullable(),
          name: z.string(),
          progress: z.number(),
          statusRollup: workStatusSchema,
          currentPhase: phaseNameSchema,
          alertCount: z.number().int(),
          delayed: z.boolean(),
          atRisk: z.boolean(),
          sortOrder: z.number().int().optional(),
          version: z.number().int().optional(),
          isArchived: z.boolean().optional(),
        })
      ),
    })
  ),
  uncategorizedModules: z
    .array(
      z.object({
        id: z.string(),
        code: z.string().nullable(),
        name: z.string(),
        progress: z.number(),
        statusRollup: workStatusSchema,
        currentPhase: phaseNameSchema,
        alertCount: z.number().int(),
        delayed: z.boolean(),
        atRisk: z.boolean(),
        sortOrder: z.number().int().optional(),
        version: z.number().int().optional(),
        isArchived: z.boolean().optional(),
      })
    )
    .optional(),
});

// 3. ProjectDashboardResponse
export const projectDashboardResponseDto = z.object({
  demoDate: z.string(),
  project: z.object({
    id: z.string(),
    code: z.string(),
    name: z.string(),
    clientName: z.string(),
    status: projectStatusSchema,
    startDate: z.string().nullable(),
    targetEndDate: z.string().nullable(),
  }),
  stats: z.object({
    projectProgress: z.number(),
    projectProgressExact: z.number(),
    moduleCount: z.number().int(),
    openAlerts: z.number().int(),
    pendingApprovals: z.number().int(),
    delayedPhaseCount: z.number().int(),
    overdueTaskCount: z.number().int(),
    blockedTaskCount: z.number().int(),
    tasksByStatus: tasksByStatusSchema,
    overdueTaskCodes: z.array(z.string()),
    blockedTaskCodes: z.array(z.string()),
    atRiskModuleCodes: z.array(z.string()),
  }),
  phaseWiseProgress: z.array(
    z.object({
      phase: phaseNameSchema,
      phaseNo: z.number().int(),
      progress: z.number(),
    })
  ),
  categoryRollups: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      progress: z.number(),
      moduleCount: z.number().int(),
    })
  ),
  delayedPhases: z.array(
    z.object({
      moduleId: z.string(),
      moduleName: z.string(),
      phaseId: z.string(),
      phase: phaseNameSchema,
    })
  ),
  grid: z.array(
    z.object({
      moduleId: z.string(),
      moduleCode: z.string().nullable(),
      moduleName: z.string(),
      categoryName: z.string().nullable(),
      progress: z.number(),
      health: healthSchema.nullable(),
      delayed: z.boolean(),
      atRisk: z.boolean(),
      phases: z.array(
        z.object({
          phaseId: z.string(),
          phaseCode: z.string().nullable(),
          phase: phaseNameSchema,
          phaseNo: z.number().int(),
          status: workStatusSchema,
          progress: z.number().nullable(),
          health: healthSchema.nullable(),
          delayed: z.boolean(),
        })
      ),
    })
  ),
  topAlerts: z.array(alertDto),
  deadlines: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      dueDate: z.string().nullable(),
      status: workStatusSchema,
      moduleName: z.string().nullable(),
    })
  ),
  recentActivity: z.array(activityEventDto),
  permissions: resourcePermissionsSchema,
});

// 4. ProjectWorkspaceResponse
export const projectWorkspaceResponseDto = z.object({
  project: z.object({ id: z.string(), code: z.string(), name: z.string() }),
  planningPhase: z
    .object({
      id: z.string(),
      code: z.string().nullable(),
      phase: phaseNameSchema,
      phaseNo: z.number().int(),
      status: workStatusSchema,
      plannedStart: z.string().nullable(),
      plannedEnd: z.string().nullable(),
      note: z.string().nullable(),
    })
    .nullable(),
  documents: z.array(documentItemDto),
  releases: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      key: z.string(),
      title: z.string(),
      status: z.string().nullable(),
      visibility: visibilitySchema,
      data: jsonValueMapSchema,
    })
  ),
  permissions: resourcePermissionsSchema,
  isClientView: z.boolean(),
});

// 5. CategoryDashboardResponse
export const categoryDashboardResponseDto = z.object({
  category: z.object({
    id: z.string(),
    code: z.string().nullable(),
    name: z.string(),
    description: z.string().nullable(),
    version: z.number().int().optional(),
    isArchived: z.boolean().optional(),
  }),
  project: z.object({ id: z.string(), code: z.string(), name: z.string() }),
  progress: z.number(),
  moduleCount: z.number().int(),
  modules: z.array(moduleSummaryDto),
});

// 6. ClientsListResponse
export const clientsListResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      slug: z.string(),
      industry: z.string().nullable(),
      notes: z.string().nullable().optional(),
      status: z.enum(['active', 'inactive', 'archived']),
      isStub: z.boolean(),
      isArchived: z.boolean().optional(),
      version: z.number().int().optional(),
      relationshipOwnerName: z.string().nullable(),
      projectCount: z.number().int(),
      projects: z.array(
        z.object({
          id: z.string(),
          code: z.string(),
          name: z.string(),
          status: projectStatusSchema,
          isStub: z.boolean(),
          isArchived: z.boolean().optional(),
          version: z.number().int().optional(),
        })
      ),
    })
  ),
});

// 7. ClientDashboardResponse
export const clientDashboardResponseDto = z.object({
  client: z.object({
    id: z.string(),
    code: z.string().nullable(),
    name: z.string(),
    industry: z.string().nullable(),
    notes: z.string().nullable().optional(),
    status: z.enum(['active', 'inactive', 'archived']),
    isStub: z.boolean(),
    isArchived: z.boolean().optional(),
    version: z.number().int().optional(),
  }),
  projects: z.array(
    z.object({
      id: z.string(),
      code: z.string(),
      name: z.string(),
      description: z.string().nullable().optional(),
      status: projectStatusSchema,
      isStub: z.boolean(),
      isArchived: z.boolean().optional(),
      version: z.number().int().optional(),
      startDate: z.string().nullable().optional(),
      targetEndDate: z.string().nullable().optional(),
      pmPersonId: z.string().nullable().optional(),
      pmName: z.string().nullable().optional(),
      progress: z.number().nullable(),
      moduleCount: z.number().int(),
    })
  ),
});

// 8. ProjectMembersResponse
export const includeRemovedQuerySchema = z.object({
  includeRemoved: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const projectMembersResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      personId: z.string(),
      personCode: z.string().nullable(),
      name: z.string(),
      email: z.string(),
      organisation: z.string().nullable(),
      jobTitle: z.string().nullable(),
      side: z.enum(['vendor', 'client']),
      role: z.enum(['project_manager', 'developer', 'tester', 'designer', 'client_approver', 'client_viewer']),
      moduleRestricted: z.boolean(),
      allowedModuleIds: z.array(z.string()).default([]),
      status: z.enum(['active', 'removed']).default('active'),
      removedAt: z.string().nullable().default(null),
      isFormerMember: z.boolean().default(false),
      version: z.number().int().default(1),
    })
  ),
});

// 9. ModuleOverviewResponse
export const moduleOverviewResponseDto = z.object({
  demoDate: z.string(),
  isArchived: z.boolean(),
  version: z.number().int().optional(),
  description: z.string().nullable().optional(),
  ownerId: z.string().nullable().optional(),
  plannedStart: z.string().nullable().optional(),
  plannedEnd: z.string().nullable().optional(),
  project: z.object({ id: z.string(), code: z.string(), name: z.string() }),
  category: z.object({ id: z.string(), code: z.string().nullable(), name: z.string() }).nullable(),
  module: moduleSummaryDto,
  dependencies: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      kind: z.string(),
    })
  ),
  alerts: z.array(alertDto),
  documents: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      key: z.string(),
      title: z.string(),
      status: z.string().nullable(),
      visibility: visibilitySchema,
    })
  ),
  members: z.array(
    z.object({
      id: z.string(),
      personCode: z.string().nullable(),
      name: z.string(),
      email: z.string().nullable(),
      jobTitle: z.string().nullable(),
      side: z.enum(['vendor', 'client']),
      role: z.enum(['project_manager', 'developer', 'tester', 'designer', 'client_approver', 'client_viewer']),
      phases: z.array(phaseNameSchema),
    })
  ),
  recentActivity: z.array(activityEventDto),
  permissions: resourcePermissionsSchema,
});

// 10. ModulePhasesResponse
export const modulePhasesResponseDto = z.object({
  moduleId: z.string(),
  moduleCode: z.string().nullable(),
  phases: z.array(phaseSummaryDto),
});

// 11. PhaseDetailResponse
export const phaseDetailResponseDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  phase: phaseNameSchema,
  phaseNo: z.number().int(),
  status: workStatusSchema,
  note: z.string().nullable(),
  blockedReason: z.string().nullable(),
  plannedStart: z.string().nullable(),
  plannedEnd: z.string().nullable(),
  actualStart: z.string().nullable(),
  actualEnd: z.string().nullable(),
  reopenedCount: z.number().int(),
  upstreamReopened: z.boolean(),
  version: z.number().int(),
  project: z.object({ id: z.string(), code: z.string(), name: z.string() }),
  module: z
    .object({
      id: z.string(),
      code: z.string().nullable(),
      name: z.string(),
      targetReleaseCode: z.string().nullable(),
    })
    .nullable(),
  criteriaMet: z.number().int(),
  criteriaTotal: z.number().int(),
  criteriaRequiredNonApprovalUnmet: z.number().int(),
  approvalBanner: z
    .object({
      id: z.string(),
      code: z.string().nullable(),
      status: approvalStatusSchema,
      kind: approvalKindSchema,
      approvalTypeLabel: z.string().nullable(),
      invalidatedReason: z.string().nullable(),
      version: z.number().int(),
    })
    .nullable(),
  availableTabs: z.array(z.string()),
  permissions: resourcePermissionsSchema,
});

// 12. PhaseTasksResponse
export const taskDependencyRefDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  title: z.string(),
  status: workStatusSchema,
});

export const taskItemDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  title: z.string(),
  description: z.string().nullable().optional(),
  status: workStatusSchema,
  priority: z.string().nullable(),
  visibility: visibilitySchema,
  assigneeId: z.string().nullable().optional(),
  reviewerId: z.string().nullable().optional(),
  assigneeName: z.string().nullable(),
  reviewerName: z.string().nullable(),
  startDate: z.string().nullable(),
  dueDate: z.string().nullable(),
  completedAt: z.string().nullable(),
  reviewOn: z.string().nullable(),
  blockedOn: z.string().nullable(),
  note: z.string().nullable(),
  blocker: z.string().nullable(),
  holdReason: z.string().nullable(),
  estHours: z.number().nullable(),
  actHours: z.number().nullable(),
  version: z.number().int(),
  dependencies: z.array(taskDependencyRefDto),
});

export const phaseTasksResponseDto = z.object({
  items: z.array(taskItemDto),
  nextCursor: z.string().nullable(),
  reason: emptyReasonSchema,
});

// 13. PhaseCriteriaResponse
export const criterionItemDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  position: z.number().int(),
  text: z.string(),
  kind: z.enum(['manual', 'approval', 'derived']),
  required: z.boolean(),
  isMet: z.boolean(),
  metSource: z.enum(['manual', 'approval', 'derived']).nullable(),
  metByName: z.string().nullable(),
  metAt: z.string().nullable(),
  evidenceNote: z.string().nullable(),
  version: z.number().int(),
});

export const phaseCriteriaResponseDto = z.object({
  items: z.array(criterionItemDto),
  reason: emptyReasonSchema,
});

// 14. PhaseMilestonesResponse (union of milestones + phase planned dates + releases)
export const phaseMilestonesResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      dueDate: z.string(),
      status: milestoneStatusSchema,
      visibility: visibilitySchema,
      scope: z.enum(['phase', 'project']),
      phaseInstanceId: z.string().nullable().optional(),
      version: z.number().int().optional(),
    })
  ),
  timeline: z.array(
    z.object({
      kind: z.enum(['milestone', 'phase_date', 'release']),
      code: z.string().nullable(),
      title: z.string(),
      date: z.string(),
      status: z.string(),
    })
  ),
  reason: emptyReasonSchema,
});

// 15. PhaseDocumentsResponse
export const phaseDocumentsResponseDto = z.object({
  items: z.array(documentItemDto),
  reason: emptyReasonSchema,
});

// 16. PhaseApprovalsResponse
export const phaseApprovalsResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      kind: approvalKindSchema,
      approvalTypeLabel: z.string().nullable(),
      status: approvalStatusSchema,
      requiredRule: z.enum(['any_one', 'all', 'n_of_m']),
      requiredCount: z.number().int(),
      visibility: visibilitySchema,
      requestedDate: z.string().nullable(),
      decidedDate: z.string().nullable(),
      requestedByName: z.string().nullable(),
      note: z.string().nullable(),
      invalidatedReason: z.string().nullable(),
      version: z.number().int(),
      canDecide: z.boolean(),
      canWithdraw: z.boolean(),
      approvers: z.array(z.object({ code: z.string().nullable(), name: z.string(), isCurrentUser: z.boolean() })),
      decisions: z.array(
        z.object({
          decision: z.string(),
          comment: z.string().nullable(),
          decidedDate: z.string().nullable(),
          approverName: z.string(),
        })
      ),
    })
  ),
  reason: emptyReasonSchema,
});

// 17. PhaseCommentsResponse (reused for artifact and alert comments)
export const commentItemDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  parentCommentId: z.string().nullable(),
  body: z.string(),
  visibility: visibilitySchema,
  postedDate: z.string().nullable(),
  authorName: z.string().nullable(),
  authorCode: z.string().nullable(),
  authorRole: z.string().nullable(),
  authorIsAdmin: z.boolean(),
  resolvedAt: z.string().nullable(),
  editedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  isDeleted: z.boolean(),
  version: z.number().int(),
  canEdit: z.boolean(),
  canDelete: z.boolean(),
  canResolve: z.boolean(),
});

export const phaseCommentsResponseDto = z.object({
  items: z.array(commentItemDto),
  reason: emptyReasonSchema,
});

// 18. PhaseHistoryResponse
export const phaseHistoryResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      eventDate: z.string().nullable(),
      status: z.string().nullable(),
      eventType: z.string(),
      note: z.string().nullable(),
      actorName: z.string().nullable(),
    })
  ),
  reason: emptyReasonSchema,
});

// 19. PhaseEnvironmentsResponse
export const phaseEnvironmentsResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      kind: z.enum(['dev', 'staging', 'prod']),
      url: z.string(),
      notes: z.string().nullable(),
      embeddable: z.boolean().nullable(),
    })
  ),
  reason: emptyReasonSchema,
});

// 20. PhaseMonitoringResponse
export const phaseMonitoringResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      metricName: z.string(),
      targetValue: z.string(),
      actualValue: z.string().nullable(),
      status: z.string().nullable(),
      notes: z.string().nullable(),
    })
  ),
  reason: emptyReasonSchema,
});

// 21. PhaseArtifactsResponse
export const phaseArtifactsResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      type: artifactTypeSchema,
      key: z.string(),
      title: z.string(),
      status: z.string().nullable(),
      priority: z.string().nullable(),
      severity: z.string().nullable(),
      visibility: visibilitySchema,
      data: jsonValueMapSchema,
      currentVersionId: z.string().nullable().optional(),
      currentVersionNo: z.number().int().nullable().optional(),
      currentVersionKind: z.string().nullable().optional(),
      mimeType: z.string().nullable().optional(),
      url: z.string().nullable().optional(),
    })
  ),
  nextCursor: z.string().nullable(),
  reason: emptyReasonSchema,
});

// 22. ModuleCoverageResponse
export const moduleCoverageResponseDto = z.object({
  moduleId: z.string(),
  moduleCode: z.string().nullable(),
  items: z.array(
    z.object({
      requirementId: z.string(),
      code: z.string().nullable(),
      key: z.string(),
      title: z.string(),
      coverageStatus: coverageStatusSchema,
      testCaseCount: z.number().int().nullable(),
      linkedDefectCount: z.number().int().nullable(),
    })
  ),
  reason: emptyReasonSchema,
});

// 23. ProjectRisksResponse
export const projectRisksResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      probability: z.enum(['Low', 'Medium', 'High']),
      impact: z.enum(['Low', 'Medium', 'High']),
      score: z.number().int(),
      status: z.string(),
      mitigation: z.string().nullable(),
      raisedDate: z.string().nullable(),
      ownerName: z.string().nullable(),
      modules: z.array(z.object({ code: z.string().nullable(), name: z.string() })),
    })
  ),
});

// 24. ProjectBudgetResponse
export const projectBudgetResponseDto = z.object({
  totalBudgetUsd: z.number().nullable(),
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      area: z.string(),
      plannedUsd: z.number(),
      spentUsd: z.number(),
      committedUsd: z.number(),
      notes: z.string().nullable(),
    })
  ),
});

// 25. ArtifactDetailResponse
const linkedArtifactRefDto = z.object({
  linkType: z.string(),
  artifact: z.object({
    id: z.string(),
    code: z.string().nullable(),
    type: artifactTypeSchema,
    key: z.string(),
    title: z.string(),
  }),
});

export const artifactDetailResponseDto = z.object({
  id: z.string(),
  code: z.string().nullable(),
  type: artifactTypeSchema,
  key: z.string(),
  title: z.string(),
  status: z.string().nullable(),
  priority: z.string().nullable(),
  severity: z.string().nullable(),
  visibility: visibilitySchema,
  origin: z.enum(['manual', 'uploaded', 'generated', 'integration']),
  data: jsonValueMapSchema,
  ownerName: z.string().nullable(),
  module: z.object({ id: z.string(), code: z.string().nullable(), name: z.string() }).nullable(),
  phaseInstance: z.object({ id: z.string(), code: z.string().nullable(), phase: phaseNameSchema }).nullable(),
  linksOut: z.array(linkedArtifactRefDto),
  linksIn: z.array(linkedArtifactRefDto),
  versions: z.array(
    z.object({
      id: z.string(),
      versionNo: z.number().int(),
      versionLabel: z.string().nullable(),
      kind: z.string(),
      changeNote: z.string().nullable(),
      effectiveDate: z.string().nullable(),
      createdAt: z.string().nullable(),
      hasFile: z.boolean().optional(),
      fileName: z.string().nullable().optional(),
      mimeType: z.string().nullable().optional(),
      sizeBytes: z.number().int().nullable().optional(),
      checksum: z.string().nullable().optional(),
      url: z.string().nullable().optional(),
    })
  ),
  commentCount: z.number().int(),
  version: z.number().int(),
  permissions: resourcePermissionsSchema,
});

// 26. ArtifactVersionResponse
export const artifactVersionResponseDto = z.object({
  artifactId: z.string(),
  artifactCode: z.string().nullable(),
  title: z.string(),
  id: z.string(),
  versionNo: z.number().int(),
  versionLabel: z.string().nullable(),
  kind: z.string(),
  contentMarkdown: z.string().nullable(),
  changeNote: z.string().nullable(),
  effectiveDate: z.string().nullable(),
  createdAt: z.string().nullable(),
  hasFile: z.boolean().optional(),
  fileName: z.string().nullable().optional(),
  mimeType: z.string().nullable().optional(),
  sizeBytes: z.number().int().nullable().optional(),
  checksum: z.string().nullable().optional(),
  url: z.string().nullable().optional(),
});

// 27. ProjectLibraryResponse
export const projectLibraryResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      type: artifactTypeSchema,
      key: z.string(),
      title: z.string(),
      status: z.string().nullable(),
      visibility: visibilitySchema,
      origin: z.enum(['manual', 'uploaded', 'generated', 'integration']),
      moduleCode: z.string().nullable(),
      moduleName: z.string().nullable(),
      phase: phaseNameSchema.nullable(),
    })
  ),
  nextCursor: z.string().nullable(),
  reason: emptyReasonSchema,
});

// 28. ProjectAlertsResponse
export const projectAlertsResponseDto = z.object({
  items: z.array(alertDto),
  nextCursor: z.string().nullable(),
  reason: emptyReasonSchema,
});

// 29. AlertDetailResponse
export const alertDetailResponseDto = alertDto.extend({
  events: z.array(
    z.object({
      id: z.string(),
      eventDate: z.string().nullable(),
      eventType: z.string(),
      actorLabel: z.string().nullable(),
      note: z.string().nullable(),
    })
  ),
  permissions: resourcePermissionsSchema,
});

// 30. ProjectMeetingsResponse (Step 5C Part 3 — project-level only, no module guessing)
export const projectMeetingsResponseDto = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      code: z.string().nullable(),
      title: z.string(),
      meetingDate: z.string().nullable(),
      kind: z.string().nullable(),
      summary: z.string().nullable(),
      actions: z.string().nullable(),
      visibility: visibilitySchema,
      participants: z.array(z.object({ code: z.string().nullable(), name: z.string() })),
    })
  ),
  reason: emptyReasonSchema,
});
