import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../auth/AuthProvider';
import { ApiError, apiFetch } from '../lib/api';
import type {
  AcceptInvitationRequest,
  AcceptInvitationResponse,
  AdminPeopleResponse,
  AlertCommentsResponse,
  AlertDetailResponse,
  AlertAssignRequest,
  AlertShareRequest,
  AlertSimpleActionRequest,
  AlertSnoozeRequest,
  ApprovalMutationResponse,
  ArtifactCommentsResponse,
  ArtifactDetailResponse,
  ArtifactOptionsResponse,
  ArtifactVersionResponse,
  AuditListResponse,
  CategoryDashboardResponse,
  CategoryMutationResponse,
  ClientDashboardResponse,
  ClientMutationResponse,
  ClientsListResponse,
  CommentItemDto,
  CreateArtifactVersionRequest,
  CreateArtifactVersionResponse,
  CreateCategoryRequest,
  CreateClientRequest,
  CreateCommentRequest,
  CreateCommentResponse,
  CreateCriterionRequest,
  CreateInvitationRequest,
  CreateInvitationResponse,
  CreateMilestoneRequest,
  CreateModuleDependencyRequest,
  CreateModuleDependencyResponse,
  CreateModuleRequest,
  CreateProjectRequest,
  CreateRequirementRequest,
  CreateTaskRequest,
  CriterionMutation9b2Response,
  CriterionToggleRequest,
  CriterionToggleResponse,
  DecideApprovalRequest,
  DeleteCriterionResponse,
  DeleteModuleDependencyResponse,
  EvaluateAlertsResponse,
  HomeResponse,
  LookupInvitationResponse,
  MarkAllReadResponse,
  MarkReadResponse,
  MentionablesResponse,
  MilestoneMutationResponse,
  ModuleCoverageResponse,
  ModuleMutationResponse,
  ModuleOverviewResponse,
  NotificationPreferencesResponse,
  NotificationsListResponse,
  PhaseApprovalsResponse,
  PhaseArtifactsResponse,
  PhaseCommentsResponse,
  PhaseCriteriaResponse,
  PhaseDetailResponse,
  PhaseDocumentsResponse,
  PhaseEnvironmentsResponse,
  PhaseHistoryResponse,
  PhaseMilestonesResponse,
  PhaseMonitoringResponse,
  PhaseTasksResponse,
  PhaseTransitionRequest,
  ProjectAlertsResponse,
  ProjectBudgetResponse,
  ProjectDashboardResponse,
  ProjectInvitationsResponse,
  ProjectLibraryResponse,
  ProjectMeetingsResponse,
  ProjectMembersResponse,
  ProjectMutationResponse,
  ProjectStructureResponse,
  ProjectWorkspaceResponse,
  ReorderCriteriaRequest,
  ReorderCriteriaResponse,
  ReorderStructureRequest,
  ReorderStructureResponse,
  RequestApprovalRequest,
  RequirementMutationResponse,
  ResendInvitationResponse,
  ResetDemoStartResponse,
  ResetDemoStatusResponse,
  RevokeInvitationResponse,
  SearchResponse,
  TaskMutation9b2Response,
  TaskStatusRequest,
  TaskStatusResponse,
  UnreadCountResponse,
  UpdateCategoryRequest,
  UpdateClientRequest,
  UpdateCommentRequest,
  UpdateCommentResponse,
  UpdateCriterionRequest,
  UpdateMilestoneRequest,
  UpdateModuleRequest,
  UpdateNotificationPreferencesRequest,
  UpdateNotificationPreferencesResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
  UpdateProjectRequest,
  UpdateRequirementRequest,
  UpdateTaskRequest,
  CloneDocumentTemplateRequest,
  DeleteStructureTemplateResponse,
  DocumentTemplateDto,
  DocumentTemplatesListResponse,
  ExitCriteriaDefaultsResponse,
  SaveProjectAsTemplateRequest,
  StructureTemplateDto,
  StructureTemplatesListResponse,
  UpdateDocumentTemplateRequest,
  UpsertExitCriteriaDefaultsRequest,
  UpsertExitCriteriaDefaultsResponse,
  ReactivateMemberRequest,
  ReactivateMemberResponse,
  RemoveMemberResponse,
  UpdateMemberRequest,
  UpdateMemberResponse,
} from './types';

const POLL_MS = 15_000;

function useToken() {
  const { session, me } = useAuth();
  return {
    token: session?.access_token ?? null,
    scopeKey: `${session?.user?.id ?? 'anon'}:${me?.persona?.code ?? 'admin'}`,
  };
}

export function useHomeQuery() {
  const { token, scopeKey } = useToken();
  return useQuery<HomeResponse, ApiError>({
    queryKey: ['home', scopeKey],
    enabled: Boolean(token),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<HomeResponse>('/home', { token }),
  });
}

export function useProjectStructureQuery(projectId: string | undefined, includeArchived = false) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectStructureResponse, ApiError>({
    queryKey: ['project-structure', scopeKey, projectId, includeArchived],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<ProjectStructureResponse>(
        `/projects/${encodeURIComponent(projectId!)}/structure${includeArchived ? '?includeArchived=true' : ''}`,
        { token }
      ),
  });
}

export function useProjectDashboardQuery(projectId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectDashboardResponse, ApiError>({
    queryKey: ['project-dashboard', scopeKey, projectId],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<ProjectDashboardResponse>(`/projects/${encodeURIComponent(projectId!)}/dashboard`, { token }),
  });
}

export function useCategoryDashboardQuery(categoryId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<CategoryDashboardResponse, ApiError>({
    queryKey: ['category-dashboard', scopeKey, categoryId],
    enabled: Boolean(token && categoryId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<CategoryDashboardResponse>(`/categories/${encodeURIComponent(categoryId!)}/dashboard`, { token }),
  });
}

export function useModuleOverviewQuery(moduleId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<ModuleOverviewResponse, ApiError>({
    queryKey: ['module-overview', scopeKey, moduleId],
    enabled: Boolean(token && moduleId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<ModuleOverviewResponse>(`/modules/${encodeURIComponent(moduleId!)}/overview`, { token }),
  });
}

export function usePhaseDetailQuery(phaseId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseDetailResponse, ApiError>({
    queryKey: ['phase-detail', scopeKey, phaseId],
    enabled: Boolean(token && phaseId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<PhaseDetailResponse>(`/phases/${encodeURIComponent(phaseId!)}`, { token }),
  });
}

export function usePhaseTasksQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseTasksResponse, ApiError>({
    queryKey: ['phase-tasks', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<PhaseTasksResponse>(`/phases/${encodeURIComponent(phaseId!)}/tasks?limit=200`, { token }),
  });
}

export function usePhaseCriteriaQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseCriteriaResponse, ApiError>({
    queryKey: ['phase-criteria', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<PhaseCriteriaResponse>(`/phases/${encodeURIComponent(phaseId!)}/criteria`, { token }),
  });
}

export function usePhaseMilestonesQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseMilestonesResponse, ApiError>({
    queryKey: ['phase-milestones', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseMilestonesResponse>(`/phases/${encodeURIComponent(phaseId!)}/milestones`, { token }),
  });
}

export function usePhaseDocumentsQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseDocumentsResponse, ApiError>({
    queryKey: ['phase-documents', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseDocumentsResponse>(`/phases/${encodeURIComponent(phaseId!)}/documents`, { token }),
  });
}

export function usePhaseApprovalsQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseApprovalsResponse, ApiError>({
    queryKey: ['phase-approvals', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseApprovalsResponse>(`/phases/${encodeURIComponent(phaseId!)}/approvals`, { token }),
  });
}

export function usePhaseCommentsQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseCommentsResponse, ApiError>({
    queryKey: ['phase-comments', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<PhaseCommentsResponse>(`/phases/${encodeURIComponent(phaseId!)}/comments`, { token }),
  });
}

export function usePhaseHistoryQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseHistoryResponse, ApiError>({
    queryKey: ['phase-history', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseHistoryResponse>(`/phases/${encodeURIComponent(phaseId!)}/history`, { token }),
  });
}

export function usePhaseEnvironmentsQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseEnvironmentsResponse, ApiError>({
    queryKey: ['phase-environments', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseEnvironmentsResponse>(`/phases/${encodeURIComponent(phaseId!)}/environments`, { token }),
  });
}

export function usePhaseMonitoringQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseMonitoringResponse, ApiError>({
    queryKey: ['phase-monitoring', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseMonitoringResponse>(`/phases/${encodeURIComponent(phaseId!)}/monitoring`, { token }),
  });
}

export function usePhaseArtifactsQuery(phaseId: string | undefined, type: string, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseArtifactsResponse, ApiError>({
    queryKey: ['phase-artifacts', scopeKey, phaseId, type],
    enabled: Boolean(token && phaseId && type && enabled),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<PhaseArtifactsResponse>(
        `/phases/${encodeURIComponent(phaseId!)}/artifacts?type=${encodeURIComponent(type)}&limit=200`,
        { token }
      ),
  });
}

export function useModuleCoverageQuery(moduleId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ModuleCoverageResponse, ApiError>({
    queryKey: ['module-coverage', scopeKey, moduleId],
    enabled: Boolean(token && moduleId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ModuleCoverageResponse>(`/modules/${encodeURIComponent(moduleId!)}/coverage`, { token }),
  });
}

export function useProjectMeetingsQuery(projectId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectMeetingsResponse, ApiError>({
    queryKey: ['project-meetings', scopeKey, projectId],
    enabled: Boolean(token && projectId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ProjectMeetingsResponse>(`/projects/${encodeURIComponent(projectId!)}/meetings`, { token }),
  });
}

export function useProjectBudgetQuery(projectId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectBudgetResponse, ApiError>({
    queryKey: ['project-budget', scopeKey, projectId],
    enabled: Boolean(token && projectId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ProjectBudgetResponse>(`/projects/${encodeURIComponent(projectId!)}/budget`, { token }),
  });
}

export function useProjectMembersQuery(projectId: string | undefined, enabled = true, includeRemoved = false) {
  const { token, scopeKey } = useToken();
  const qs = includeRemoved ? '?includeRemoved=true' : '';
  return useQuery<ProjectMembersResponse, ApiError>({
    queryKey: ['project-members', scopeKey, projectId, includeRemoved ? 'all' : 'active'],
    enabled: Boolean(token && projectId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ProjectMembersResponse>(`/projects/${encodeURIComponent(projectId!)}/members${qs}`, { token }),
  });
}

export function useArtifactDetailQuery(artifactId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ArtifactDetailResponse, ApiError>({
    queryKey: ['artifact-detail', scopeKey, artifactId],
    enabled: Boolean(token && artifactId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ArtifactDetailResponse>(`/artifacts/${encodeURIComponent(artifactId!)}`, { token }),
  });
}

export function useArtifactVersionQuery(
  artifactId: string | undefined,
  versionNo: number | undefined,
  enabled = true
) {
  const { token, scopeKey } = useToken();
  return useQuery<ArtifactVersionResponse, ApiError>({
    queryKey: ['artifact-version', scopeKey, artifactId, versionNo],
    enabled: Boolean(token && artifactId && versionNo && enabled),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ArtifactVersionResponse>(
        `/artifacts/${encodeURIComponent(artifactId!)}/versions/${versionNo}`,
        { token }
      ),
  });
}

export function useProjectWorkspaceQuery(projectId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectWorkspaceResponse, ApiError>({
    queryKey: ['project-workspace', scopeKey, projectId],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ProjectWorkspaceResponse>(`/projects/${encodeURIComponent(projectId!)}/workspace`, { token }),
  });
}

export function useProjectAlertsQuery(
  projectId: string | undefined,
  filters: { severity?: string; status?: string; module?: string; rule?: string; assignedToMe?: boolean } = {}
) {
  const { token, scopeKey } = useToken();
  const params = new URLSearchParams();
  params.set('limit', '200');
  if (filters.severity) params.set('severity', filters.severity);
  if (filters.status) params.set('status', filters.status);
  if (filters.module) params.set('module', filters.module);
  if (filters.rule) params.set('rule', filters.rule);
  if (filters.assignedToMe) params.set('assignedToMe', 'true');
  const qs = params.toString();

  return useQuery<ProjectAlertsResponse, ApiError>({
    queryKey: ['project-alerts', scopeKey, projectId, qs],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<ProjectAlertsResponse>(`/projects/${encodeURIComponent(projectId!)}/alerts?${qs}`, { token }),
  });
}

export function useAlertDetailQuery(alertId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<AlertDetailResponse, ApiError>({
    queryKey: ['alert-detail', scopeKey, alertId],
    enabled: Boolean(token && alertId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<AlertDetailResponse>(`/alerts/${encodeURIComponent(alertId!)}`, { token }),
  });
}

export function useProjectLibraryQuery(
  projectId: string | undefined,
  filters: {
    type?: string;
    phase?: string;
    module?: string;
    status?: string;
    visibility?: string;
    origin?: string;
    limit?: number;
  } = {}
) {
  const { token, scopeKey } = useToken();
  const params = new URLSearchParams();
  params.set('limit', String(filters.limit ?? 200));
  if (filters.type) params.set('type', filters.type);
  if (filters.phase) params.set('phase', filters.phase);
  if (filters.module) params.set('module', filters.module);
  if (filters.status) params.set('status', filters.status);
  if (filters.visibility) params.set('visibility', filters.visibility);
  if (filters.origin) params.set('origin', filters.origin);
  const qs = params.toString();

  return useQuery<ProjectLibraryResponse, ApiError>({
    queryKey: ['project-library', scopeKey, projectId, qs],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<ProjectLibraryResponse>(`/projects/${encodeURIComponent(projectId!)}/library?${qs}`, { token }),
  });
}

export function useClientsQuery(enabled = true, includeArchived = false) {
  const { token, scopeKey } = useToken();
  return useQuery<ClientsListResponse, ApiError>({
    queryKey: ['clients', scopeKey, includeArchived],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ClientsListResponse>(`/clients${includeArchived ? '?includeArchived=true' : ''}`, { token }),
  });
}

export function useClientDashboardQuery(
  clientId: string | undefined,
  enabled = true,
  includeArchived = false
) {
  const { token, scopeKey } = useToken();
  return useQuery<ClientDashboardResponse, ApiError>({
    queryKey: ['client-dashboard', scopeKey, clientId, includeArchived],
    enabled: Boolean(token && clientId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () =>
      apiFetch<ClientDashboardResponse>(
        `/clients/${encodeURIComponent(clientId!)}/dashboard${includeArchived ? '?includeArchived=true' : ''}`,
        { token }
      ),
  });
}

// Step 7A: comments for artifacts/alerts, mentionables, reset status & mutations

export function useArtifactCommentsQuery(artifactId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ArtifactCommentsResponse, ApiError>({
    queryKey: ['artifact-comments', scopeKey, artifactId],
    enabled: Boolean(token && artifactId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<ArtifactCommentsResponse>(`/artifacts/${encodeURIComponent(artifactId!)}/comments`, { token }),
  });
}

export function useAlertCommentsQuery(alertId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<AlertCommentsResponse, ApiError>({
    queryKey: ['alert-comments', scopeKey, alertId],
    enabled: Boolean(token && alertId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<AlertCommentsResponse>(`/alerts/${encodeURIComponent(alertId!)}/comments`, { token }),
  });
}

export function useMentionablesQuery(
  targetType: 'phase_instance' | 'artifact' | 'alert',
  targetId: string | undefined,
  visibility: 'internal' | 'shared',
  enabled = true
) {
  const { token, scopeKey } = useToken();
  return useQuery<MentionablesResponse, ApiError>({
    queryKey: ['mentionables', scopeKey, targetType, targetId, visibility],
    enabled: Boolean(token && targetId && enabled),
    queryFn: () =>
      apiFetch<MentionablesResponse>(
        `/mentionables?targetType=${encodeURIComponent(targetType)}&targetId=${encodeURIComponent(targetId!)}&visibility=${encodeURIComponent(visibility)}`,
        { token }
      ),
  });
}

export function useResetDemoStatusQuery(enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ResetDemoStatusResponse, ApiError>({
    queryKey: ['reset-demo-status', scopeKey],
    enabled: Boolean(token && enabled),
    refetchInterval: (q) => (q.state.data?.status === 'running' ? 1500 : false),
    queryFn: () => apiFetch<ResetDemoStatusResponse>('/admin/reset-demo/status', { token }),
  });
}

function invalidateRollups(qc: ReturnType<typeof useQueryClient>) {
  void qc.invalidateQueries({ queryKey: ['home'] });
  void qc.invalidateQueries({ queryKey: ['project-structure'] });
  void qc.invalidateQueries({ queryKey: ['project-dashboard'] });
  void qc.invalidateQueries({ queryKey: ['category-dashboard'] });
  void qc.invalidateQueries({ queryKey: ['module-overview'] });
  void qc.invalidateQueries({ queryKey: ['phase-detail'] });
}

export function useUpdateTaskStatusMutation(phaseId: string) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<TaskStatusResponse, ApiError, { taskId: string; body: TaskStatusRequest }>({
    mutationFn: ({ taskId, body }) =>
      apiFetch<TaskStatusResponse>(`/tasks/${encodeURIComponent(taskId)}/status`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['phase-tasks'] });
      void qc.invalidateQueries({ queryKey: ['phase-detail'] });
      void qc.invalidateQueries({ queryKey: ['phase-history'] });
      invalidateRollups(qc);
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: ['phase-tasks', undefined, phaseId] });
    },
  });
}

export function useToggleCriterionMutation(phaseId: string) {
  const { token, scopeKey } = useToken();
  const qc = useQueryClient();
  const key = ['phase-criteria', scopeKey, phaseId];
  return useMutation<
    CriterionToggleResponse,
    ApiError,
    { criterionId: string; body: CriterionToggleRequest },
    { prev?: PhaseCriteriaResponse }
  >({
    mutationFn: ({ criterionId, body }) =>
      apiFetch<CriterionToggleResponse>(`/criteria/${encodeURIComponent(criterionId)}/toggle`, {
        method: 'POST',
        token,
        body,
      }),
    onMutate: async ({ criterionId, body }) => {
      await qc.cancelQueries({ queryKey: key });
      const prev = qc.getQueryData<PhaseCriteriaResponse>(key);
      if (prev) {
        qc.setQueryData<PhaseCriteriaResponse>(key, {
          ...prev,
          items: prev.items.map((c) => (c.id === criterionId ? { ...c, isMet: body.isMet } : c)),
        });
      }
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) {
        qc.setQueryData<PhaseCriteriaResponse>(key, ctx.prev);
      }
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: ['phase-criteria'] });
      void qc.invalidateQueries({ queryKey: ['phase-history'] });
      invalidateRollups(qc);
    },
  });
}

export function useCreateCommentMutation(
  targetType: 'phase_instance' | 'artifact' | 'alert',
  targetId: string
) {
  const { token } = useToken();
  const qc = useQueryClient();
  const path =
    targetType === 'phase_instance'
      ? `/phases/${encodeURIComponent(targetId)}/comments`
      : targetType === 'artifact'
      ? `/artifacts/${encodeURIComponent(targetId)}/comments`
      : `/alerts/${encodeURIComponent(targetId)}/comments`;
  return useMutation<CreateCommentResponse, ApiError, CreateCommentRequest>({
    mutationFn: (body) =>
      apiFetch<CreateCommentResponse>(path, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['phase-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-detail'] });
      void qc.invalidateQueries({ queryKey: ['alert-comments'] });
      invalidateRollups(qc);
    },
  });
}

export function useUpdateCommentMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<UpdateCommentResponse, ApiError, { commentId: string; body: UpdateCommentRequest }>({
    mutationFn: ({ commentId, body }) =>
      apiFetch<UpdateCommentResponse>(`/comments/${encodeURIComponent(commentId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['phase-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-comments'] });
      void qc.invalidateQueries({ queryKey: ['alert-comments'] });
    },
  });
}

export function useDeleteCommentMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CommentItemDto, ApiError, { commentId: string; version?: number }>({
    mutationFn: ({ commentId, version }) =>
      apiFetch<CommentItemDto>(
        `/comments/${encodeURIComponent(commentId)}${version !== undefined ? `?version=${version}` : ''}`,
        { method: 'DELETE', token }
      ),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['phase-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-detail'] });
      void qc.invalidateQueries({ queryKey: ['alert-comments'] });
    },
  });
}

export function useResolveCommentMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CommentItemDto, ApiError, { commentId: string; resolved: boolean; version?: number }>({
    mutationFn: ({ commentId, resolved, version }) =>
      apiFetch<CommentItemDto>(
        `/comments/${encodeURIComponent(commentId)}/${resolved ? 'resolve' : 'unresolve'}`,
        { method: 'POST', token, body: version !== undefined ? { version } : {} }
      ),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['phase-comments'] });
      void qc.invalidateQueries({ queryKey: ['artifact-comments'] });
      void qc.invalidateQueries({ queryKey: ['alert-comments'] });
    },
  });
}

export function useStartResetDemoMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ResetDemoStartResponse, ApiError, { confirmation: 'RESET' }>({
    mutationFn: (body) =>
      apiFetch<ResetDemoStartResponse>('/admin/reset-demo', {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: (data) => {
      qc.setQueriesData<ResetDemoStatusResponse>({ queryKey: ['reset-demo-status'] }, data);
    },
  });
}

// Step 7B mutations

function invalidatePhaseAndAlerts(qc: ReturnType<typeof useQueryClient>) {
  invalidateRollups(qc);
  void qc.invalidateQueries({ queryKey: ['phase-criteria'] });
  void qc.invalidateQueries({ queryKey: ['phase-approvals'] });
  void qc.invalidateQueries({ queryKey: ['phase-history'] });
  void qc.invalidateQueries({ queryKey: ['phase-documents'] });
  void qc.invalidateQueries({ queryKey: ['project-alerts'] });
  void qc.invalidateQueries({ queryKey: ['alert-detail'] });
}

export function useTransitionPhaseMutation(phaseId: string) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<PhaseDetailResponse, ApiError, PhaseTransitionRequest>({
    mutationFn: (body) =>
      apiFetch<PhaseDetailResponse>(`/phases/${encodeURIComponent(phaseId)}/transition`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseAndAlerts(qc),
  });
}

export function useRequestApprovalMutation(phaseId: string) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ApprovalMutationResponse, ApiError, RequestApprovalRequest>({
    mutationFn: (body) =>
      apiFetch<ApprovalMutationResponse>(`/phases/${encodeURIComponent(phaseId)}/approvals`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseAndAlerts(qc),
  });
}

export function useDecideApprovalMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ApprovalMutationResponse, ApiError, { approvalId: string; body: DecideApprovalRequest }>({
    mutationFn: ({ approvalId, body }) =>
      apiFetch<ApprovalMutationResponse>(`/approvals/${encodeURIComponent(approvalId)}/decision`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseAndAlerts(qc),
  });
}

export function useWithdrawApprovalMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ApprovalMutationResponse, ApiError, { approvalId: string; version?: number; reason?: string }>({
    mutationFn: ({ approvalId, version, reason }) =>
      apiFetch<ApprovalMutationResponse>(`/approvals/${encodeURIComponent(approvalId)}/withdraw`, {
        method: 'POST',
        token,
        body: { version, reason },
      }),
    onSuccess: () => invalidatePhaseAndAlerts(qc),
  });
}

export function useCreateArtifactVersionMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CreateArtifactVersionResponse, ApiError, { artifactId: string; body: CreateArtifactVersionRequest }>({
    mutationFn: ({ artifactId, body }) =>
      apiFetch<CreateArtifactVersionResponse>(`/artifacts/${encodeURIComponent(artifactId)}/versions`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      invalidatePhaseAndAlerts(qc);
      void qc.invalidateQueries({ queryKey: ['artifact-detail'] });
      void qc.invalidateQueries({ queryKey: ['artifact-version'] });
      void qc.invalidateQueries({ queryKey: ['project-library'] });
    },
  });
}

export function useAlertActionMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<
    AlertDetailResponse,
    ApiError,
    | { alertId: string; action: 'acknowledge' | 'resolve' | 'reopen' | 'unshare'; body: AlertSimpleActionRequest }
    | { alertId: string; action: 'snooze'; body: AlertSnoozeRequest }
    | { alertId: string; action: 'assign'; body: AlertAssignRequest }
    | { alertId: string; action: 'share'; body: AlertShareRequest }
  >({
    mutationFn: ({ alertId, action, body }) =>
      apiFetch<AlertDetailResponse>(`/alerts/${encodeURIComponent(alertId)}/${action}`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-alerts'] });
      void qc.invalidateQueries({ queryKey: ['alert-detail'] });
      invalidateRollups(qc);
    },
  });
}

export function useEvaluateAlertsMutation(projectId: string | undefined) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<EvaluateAlertsResponse, ApiError, void>({
    mutationFn: () =>
      apiFetch<EvaluateAlertsResponse>(`/projects/${encodeURIComponent(projectId!)}/alerts/evaluate`, {
        method: 'POST',
        token,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-alerts'] });
      void qc.invalidateQueries({ queryKey: ['alert-detail'] });
      invalidateRollups(qc);
    },
  });
}

// Step 7C: Notifications, Preferences, Search, Audit, Profile

export function useUnreadCountQuery(enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<UnreadCountResponse, ApiError>({
    queryKey: ['notifications-unread', scopeKey],
    enabled: Boolean(token && enabled),
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    queryFn: () => apiFetch<UnreadCountResponse>('/notifications/unread-count', { token }),
  });
}

export function useNotificationsQuery(
  filter: 'all' | 'unread' | 'mentions' = 'all',
  limit = 30,
  cursor?: string,
  enabled = true
) {
  const { token, scopeKey } = useToken();
  const params = new URLSearchParams();
  params.set('filter', filter);
  params.set('limit', String(limit));
  if (cursor) params.set('cursor', cursor);
  const qs = params.toString();
  return useQuery<NotificationsListResponse, ApiError>({
    queryKey: ['notifications', scopeKey, qs],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    queryFn: () => apiFetch<NotificationsListResponse>(`/notifications?${qs}`, { token }),
  });
}

export function useMarkNotificationReadMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<MarkReadResponse, ApiError, string>({
    mutationFn: (id) =>
      apiFetch<MarkReadResponse>(`/notifications/${encodeURIComponent(id)}/read`, { method: 'POST', token }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['notifications'] });
      void qc.invalidateQueries({ queryKey: ['notifications-unread'] });
    },
  });
}

export function useMarkAllReadMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<MarkAllReadResponse, ApiError, void>({
    mutationFn: () => apiFetch<MarkAllReadResponse>('/notifications/read-all', { method: 'POST', token }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['notifications'] });
      void qc.invalidateQueries({ queryKey: ['notifications-unread'] });
    },
  });
}

export function useNotificationPreferencesQuery(enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<NotificationPreferencesResponse, ApiError>({
    queryKey: ['notification-preferences', scopeKey],
    enabled: Boolean(token && enabled),
    queryFn: () => apiFetch<NotificationPreferencesResponse>('/me/notification-preferences', { token }),
  });
}

export function useUpdateNotificationPreferencesMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<UpdateNotificationPreferencesResponse, ApiError, UpdateNotificationPreferencesRequest>({
    mutationFn: (body) =>
      apiFetch<UpdateNotificationPreferencesResponse>('/me/notification-preferences', {
        method: 'PUT',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['notification-preferences'] });
    },
  });
}

export function useSearchQuery(q: string, enabled = true) {
  const { token, scopeKey } = useToken();
  const trimmed = q.trim();
  return useQuery<SearchResponse, ApiError>({
    queryKey: ['search', scopeKey, trimmed],
    enabled: Boolean(token && enabled && trimmed.length >= 2),
    placeholderData: keepPreviousData,
    staleTime: 10_000,
    queryFn: () =>
      apiFetch<SearchResponse>(`/search?q=${encodeURIComponent(trimmed)}&limit=5`, { token }),
  });
}

export function useAuditLogQuery(
  filters: { from?: string; to?: string; actor?: string; projectId?: string; action?: string; cursor?: string; limit?: number } = {},
  enabled = true
) {
  const { token, scopeKey } = useToken();
  const params = new URLSearchParams();
  params.set('limit', String(filters.limit ?? 40));
  if (filters.from) params.set('from', filters.from);
  if (filters.to) params.set('to', filters.to);
  if (filters.actor) params.set('actor', filters.actor);
  if (filters.projectId) params.set('projectId', filters.projectId);
  if (filters.action) params.set('action', filters.action);
  if (filters.cursor) params.set('cursor', filters.cursor);
  const qs = params.toString();
  return useQuery<AuditListResponse, ApiError>({
    queryKey: ['audit-log', scopeKey, qs],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<AuditListResponse>(`/audit?${qs}`, { token }),
  });
}

export function useUpdateProfileMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<UpdateProfileResponse, ApiError, UpdateProfileRequest>({
    mutationFn: (body) =>
      apiFetch<UpdateProfileResponse>('/me/profile', {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['me'] });
    },
  });
}

// Step 9A: Invitations
export function useProjectInvitationsQuery(projectId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectInvitationsResponse, ApiError>({
    queryKey: ['project-invitations', scopeKey, projectId],
    enabled: Boolean(token && projectId && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () =>
      apiFetch<ProjectInvitationsResponse>(`/projects/${encodeURIComponent(projectId!)}/invitations`, { token }),
  });
}

export function useCreateInvitationMutation(projectId: string | undefined) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CreateInvitationResponse, ApiError, CreateInvitationRequest>({
    mutationFn: (body) =>
      apiFetch<CreateInvitationResponse>(`/projects/${encodeURIComponent(projectId!)}/invitations`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-invitations'] });
      void qc.invalidateQueries({ queryKey: ['audit-log'] });
    },
  });
}

export function useResendInvitationMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ResendInvitationResponse, ApiError, { invitationId: string }>({
    mutationFn: ({ invitationId }) =>
      apiFetch<ResendInvitationResponse>(`/invitations/${encodeURIComponent(invitationId)}/resend`, {
        method: 'POST',
        token,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-invitations'] });
      void qc.invalidateQueries({ queryKey: ['audit-log'] });
    },
  });
}

export function useRevokeInvitationMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<RevokeInvitationResponse, ApiError, { invitationId: string }>({
    mutationFn: ({ invitationId }) =>
      apiFetch<RevokeInvitationResponse>(`/invitations/${encodeURIComponent(invitationId)}/revoke`, {
        method: 'POST',
        token,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-invitations'] });
      void qc.invalidateQueries({ queryKey: ['project-members'] });
      void qc.invalidateQueries({ queryKey: ['audit-log'] });
    },
  });
}

export function useLookupInvitationQuery(token: string) {
  return useQuery<LookupInvitationResponse, ApiError>({
    queryKey: ['invitation-lookup', token],
    enabled: Boolean(token.trim()),
    retry: false,
    staleTime: 0,
    queryFn: () =>
      apiFetch<LookupInvitationResponse>(`/invitations/lookup?token=${encodeURIComponent(token.trim())}`),
  });
}

export function useAcceptInvitationMutation() {
  return useMutation<AcceptInvitationResponse, ApiError, AcceptInvitationRequest>({
    mutationFn: (body) =>
      apiFetch<AcceptInvitationResponse>('/invitations/accept', {
        method: 'POST',
        body,
      }),
  });
}

// Step 9B Part 1: Organisation & structure CRUD
function invalidateStructure(qc: ReturnType<typeof useQueryClient>) {
  void qc.invalidateQueries({ queryKey: ['clients'] });
  void qc.invalidateQueries({ queryKey: ['client-dashboard'] });
  void qc.invalidateQueries({ queryKey: ['audit-log'] });
  invalidateRollups(qc);
}

export function useAdminPeopleQuery(enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<AdminPeopleResponse, ApiError>({
    queryKey: ['admin-people', scopeKey],
    enabled: Boolean(token && enabled),
    queryFn: () => apiFetch<AdminPeopleResponse>('/admin/people', { token }),
  });
}

export function useCreateClientMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ClientMutationResponse, ApiError, CreateClientRequest>({
    mutationFn: (body) => apiFetch<ClientMutationResponse>('/clients', { method: 'POST', token, body }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useUpdateClientMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ClientMutationResponse, ApiError, { id: string; body: UpdateClientRequest }>({
    mutationFn: ({ id, body }) =>
      apiFetch<ClientMutationResponse>(`/clients/${encodeURIComponent(id)}`, { method: 'PATCH', token, body }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useCreateProjectMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ProjectMutationResponse, ApiError, { clientId: string; body: CreateProjectRequest }>({
    mutationFn: ({ clientId, body }) =>
      apiFetch<ProjectMutationResponse>(`/clients/${encodeURIComponent(clientId)}/projects`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useUpdateProjectMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ProjectMutationResponse, ApiError, { id: string; body: UpdateProjectRequest }>({
    mutationFn: ({ id, body }) =>
      apiFetch<ProjectMutationResponse>(`/projects/${encodeURIComponent(id)}`, { method: 'PATCH', token, body }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useCreateCategoryMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CategoryMutationResponse, ApiError, { projectId: string; body: CreateCategoryRequest }>({
    mutationFn: ({ projectId, body }) =>
      apiFetch<CategoryMutationResponse>(`/projects/${encodeURIComponent(projectId)}/categories`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useUpdateCategoryMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CategoryMutationResponse, ApiError, { id: string; body: UpdateCategoryRequest }>({
    mutationFn: ({ id, body }) =>
      apiFetch<CategoryMutationResponse>(`/categories/${encodeURIComponent(id)}`, { method: 'PATCH', token, body }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useCreateModuleMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ModuleMutationResponse, ApiError, { projectId: string; body: CreateModuleRequest }>({
    mutationFn: ({ projectId, body }) =>
      apiFetch<ModuleMutationResponse>(`/projects/${encodeURIComponent(projectId)}/modules`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useUpdateModuleMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ModuleMutationResponse, ApiError, { id: string; body: UpdateModuleRequest }>({
    mutationFn: ({ id, body }) =>
      apiFetch<ModuleMutationResponse>(`/modules/${encodeURIComponent(id)}`, { method: 'PATCH', token, body }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useReorderStructureMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ReorderStructureResponse, ApiError, { projectId: string; body: ReorderStructureRequest }>({
    mutationFn: ({ projectId, body }) =>
      apiFetch<ReorderStructureResponse>(`/projects/${encodeURIComponent(projectId)}/structure/order`, {
        method: 'PUT',
        token,
        body,
      }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useAddModuleDependencyMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CreateModuleDependencyResponse, ApiError, { moduleId: string; body: CreateModuleDependencyRequest }>({
    mutationFn: ({ moduleId, body }) =>
      apiFetch<CreateModuleDependencyResponse>(`/modules/${encodeURIComponent(moduleId)}/dependencies`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidateStructure(qc),
  });
}

export function useDeleteModuleDependencyMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<DeleteModuleDependencyResponse, ApiError, { moduleId: string; dependsOnModuleId: string }>({
    mutationFn: ({ moduleId, dependsOnModuleId }) =>
      apiFetch<DeleteModuleDependencyResponse>(
        `/modules/${encodeURIComponent(moduleId)}/dependencies?dependsOnModuleId=${encodeURIComponent(dependsOnModuleId)}`,
        { method: 'DELETE', token }
      ),
    onSuccess: () => invalidateStructure(qc),
  });
}

// Step 9B Part 2: Phase-tab CRUD
function invalidatePhaseCrud(qc: ReturnType<typeof useQueryClient>) {
  invalidatePhaseAndAlerts(qc);
  void qc.invalidateQueries({ queryKey: ['phase-milestones'] });
  void qc.invalidateQueries({ queryKey: ['phase-artifacts'] });
  void qc.invalidateQueries({ queryKey: ['artifact-detail'] });
  void qc.invalidateQueries({ queryKey: ['artifact-options'] });
  void qc.invalidateQueries({ queryKey: ['module-coverage'] });
  void qc.invalidateQueries({ queryKey: ['audit-log'] });
}

export function useCreateTaskMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<TaskMutation9b2Response, ApiError, { phaseId: string; body: CreateTaskRequest }>({
    mutationFn: ({ phaseId, body }) =>
      apiFetch<TaskMutation9b2Response>(`/phases/${encodeURIComponent(phaseId)}/tasks`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useUpdateTaskMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<TaskMutation9b2Response, ApiError, { taskId: string; body: UpdateTaskRequest }>({
    mutationFn: ({ taskId, body }) =>
      apiFetch<TaskMutation9b2Response>(`/tasks/${encodeURIComponent(taskId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useCreateCriterionMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CriterionMutation9b2Response, ApiError, { phaseId: string; body: CreateCriterionRequest }>({
    mutationFn: ({ phaseId, body }) =>
      apiFetch<CriterionMutation9b2Response>(`/phases/${encodeURIComponent(phaseId)}/criteria`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useUpdateCriterionMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<CriterionMutation9b2Response, ApiError, { criterionId: string; body: UpdateCriterionRequest }>({
    mutationFn: ({ criterionId, body }) =>
      apiFetch<CriterionMutation9b2Response>(`/criteria/${encodeURIComponent(criterionId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useReorderCriteriaMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ReorderCriteriaResponse, ApiError, { phaseId: string; body: ReorderCriteriaRequest }>({
    mutationFn: ({ phaseId, body }) =>
      apiFetch<ReorderCriteriaResponse>(`/phases/${encodeURIComponent(phaseId)}/criteria/order`, {
        method: 'PUT',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useDeleteCriterionMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<DeleteCriterionResponse, ApiError, { criterionId: string }>({
    mutationFn: ({ criterionId }) =>
      apiFetch<DeleteCriterionResponse>(`/criteria/${encodeURIComponent(criterionId)}`, {
        method: 'DELETE',
        token,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useArtifactOptionsQuery(
  projectId: string | undefined,
  types = 'design_element,test_case',
  enabled = true
) {
  const { token, scopeKey } = useToken();
  return useQuery<ArtifactOptionsResponse, ApiError>({
    queryKey: ['artifact-options', scopeKey, projectId, types],
    enabled: Boolean(token && projectId && enabled),
    queryFn: () =>
      apiFetch<ArtifactOptionsResponse>(
        `/projects/${encodeURIComponent(projectId!)}/artifacts/options?types=${encodeURIComponent(types)}`,
        { token }
      ),
  });
}

export function useCreateRequirementMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<RequirementMutationResponse, ApiError, { phaseId: string; body: CreateRequirementRequest }>({
    mutationFn: ({ phaseId, body }) =>
      apiFetch<RequirementMutationResponse>(`/phases/${encodeURIComponent(phaseId)}/requirements`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useUpdateRequirementMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<RequirementMutationResponse, ApiError, { artifactId: string; body: UpdateRequirementRequest }>({
    mutationFn: ({ artifactId, body }) =>
      apiFetch<RequirementMutationResponse>(`/artifacts/${encodeURIComponent(artifactId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useCreateMilestoneMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<MilestoneMutationResponse, ApiError, { projectId: string; body: CreateMilestoneRequest }>({
    mutationFn: ({ projectId, body }) =>
      apiFetch<MilestoneMutationResponse>(`/projects/${encodeURIComponent(projectId)}/milestones`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

export function useUpdateMilestoneMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<MilestoneMutationResponse, ApiError, { milestoneId: string; body: UpdateMilestoneRequest }>({
    mutationFn: ({ milestoneId, body }) =>
      apiFetch<MilestoneMutationResponse>(`/milestones/${encodeURIComponent(milestoneId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => invalidatePhaseCrud(qc),
  });
}

// ---------- Step 9E: Templates (S26) ----------

export function useStructureTemplatesQuery(enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<StructureTemplatesListResponse, ApiError>({
    queryKey: ['templates-structure', scopeKey],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<StructureTemplatesListResponse>('/templates/structure', { token }),
  });
}

export function useSaveProjectAsTemplateMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<StructureTemplateDto, ApiError, { projectId: string; body: SaveProjectAsTemplateRequest }>({
    mutationFn: ({ projectId, body }) =>
      apiFetch<StructureTemplateDto>(`/projects/${encodeURIComponent(projectId)}/save-as-template`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['templates-structure'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useDeleteStructureTemplateMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<DeleteStructureTemplateResponse, ApiError, { templateId: string }>({
    mutationFn: ({ templateId }) =>
      apiFetch<DeleteStructureTemplateResponse>(`/templates/structure/${encodeURIComponent(templateId)}`, {
        method: 'DELETE',
        token,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['templates-structure'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useDocumentTemplatesQuery(projectId?: string, enabled = true) {
  const { token, scopeKey } = useToken();
  const qs = projectId ? `?projectId=${encodeURIComponent(projectId)}` : '';
  return useQuery<DocumentTemplatesListResponse, ApiError>({
    queryKey: ['templates-documents', scopeKey, projectId ?? 'all'],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<DocumentTemplatesListResponse>(`/templates/documents${qs}`, { token }),
  });
}

export function useCloneDocumentTemplateMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<DocumentTemplateDto, ApiError, { templateId: string; body: CloneDocumentTemplateRequest }>({
    mutationFn: ({ templateId, body }) =>
      apiFetch<DocumentTemplateDto>(`/templates/documents/${encodeURIComponent(templateId)}/clone`, {
        method: 'POST',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['templates-documents'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useUpdateDocumentTemplateMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<DocumentTemplateDto, ApiError, { templateId: string; body: UpdateDocumentTemplateRequest }>({
    mutationFn: ({ templateId, body }) =>
      apiFetch<DocumentTemplateDto>(`/templates/documents/${encodeURIComponent(templateId)}`, {
        method: 'PATCH',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['templates-documents'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useExitCriteriaDefaultsQuery(projectId?: string, enabled = true) {
  const { token, scopeKey } = useToken();
  const qs = projectId ? `?projectId=${encodeURIComponent(projectId)}` : '';
  return useQuery<ExitCriteriaDefaultsResponse, ApiError>({
    queryKey: ['templates-exit-criteria', scopeKey, projectId ?? 'system'],
    enabled: Boolean(token && enabled),
    placeholderData: keepPreviousData,
    refetchInterval: POLL_MS,
    queryFn: () => apiFetch<ExitCriteriaDefaultsResponse>(`/templates/exit-criteria${qs}`, { token }),
  });
}

export function useUpsertExitCriteriaDefaultsMutation() {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<UpsertExitCriteriaDefaultsResponse, ApiError, UpsertExitCriteriaDefaultsRequest>({
    mutationFn: (body) =>
      apiFetch<UpsertExitCriteriaDefaultsResponse>('/templates/exit-criteria', {
        method: 'PUT',
        token,
        body,
      }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['templates-exit-criteria'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

// ---------- Step 9F: Member management (S25) ----------

export function useUpdateMemberMutation(projectId: string | undefined) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<UpdateMemberResponse, ApiError, { memberId: string; body: UpdateMemberRequest }>({
    mutationFn: ({ memberId, body }) =>
      apiFetch<UpdateMemberResponse>(
        `/projects/${encodeURIComponent(projectId!)}/members/${encodeURIComponent(memberId)}`,
        { method: 'PATCH', token, body }
      ),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-members'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useRemoveMemberMutation(projectId: string | undefined) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<RemoveMemberResponse, ApiError, { memberId: string; version: number }>({
    mutationFn: ({ memberId, version }) =>
      apiFetch<RemoveMemberResponse>(
        `/projects/${encodeURIComponent(projectId!)}/members/${encodeURIComponent(memberId)}?version=${version}`,
        { method: 'DELETE', token }
      ),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-members'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export function useReactivateMemberMutation(projectId: string | undefined) {
  const { token } = useToken();
  const qc = useQueryClient();
  return useMutation<ReactivateMemberResponse, ApiError, { memberId: string; body: ReactivateMemberRequest }>({
    mutationFn: ({ memberId, body }) =>
      apiFetch<ReactivateMemberResponse>(
        `/projects/${encodeURIComponent(projectId!)}/members/${encodeURIComponent(memberId)}/reactivate`,
        { method: 'POST', token, body }
      ),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['project-members'] });
      void qc.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}
