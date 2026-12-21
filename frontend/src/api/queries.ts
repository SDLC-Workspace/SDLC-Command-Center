import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useAuth } from '../auth/AuthProvider';
import { ApiError, apiFetch } from '../lib/api';
import type {
  ArtifactDetailResponse,
  ArtifactVersionResponse,
  CategoryDashboardResponse,
  HomeResponse,
  ModuleCoverageResponse,
  ModuleOverviewResponse,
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
  ProjectBudgetResponse,
  ProjectDashboardResponse,
  ProjectMeetingsResponse,
  ProjectMembersResponse,
  ProjectStructureResponse,
} from './types';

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
    queryFn: () => apiFetch<HomeResponse>('/home', { token }),
  });
}

export function useProjectStructureQuery(projectId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectStructureResponse, ApiError>({
    queryKey: ['project-structure', scopeKey, projectId],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ProjectStructureResponse>(`/projects/${encodeURIComponent(projectId!)}/structure`, { token }),
  });
}

export function useProjectDashboardQuery(projectId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectDashboardResponse, ApiError>({
    queryKey: ['project-dashboard', scopeKey, projectId],
    enabled: Boolean(token && projectId),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ProjectDashboardResponse>(`/projects/${encodeURIComponent(projectId!)}/dashboard`, { token }),
  });
}

export function useCategoryDashboardQuery(categoryId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<CategoryDashboardResponse, ApiError>({
    queryKey: ['category-dashboard', scopeKey, categoryId],
    enabled: Boolean(token && categoryId),
    placeholderData: keepPreviousData,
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
    queryFn: () => apiFetch<ModuleOverviewResponse>(`/modules/${encodeURIComponent(moduleId!)}/overview`, { token }),
  });
}

export function usePhaseDetailQuery(phaseId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseDetailResponse, ApiError>({
    queryKey: ['phase-detail', scopeKey, phaseId],
    enabled: Boolean(token && phaseId),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseDetailResponse>(`/phases/${encodeURIComponent(phaseId!)}`, { token }),
  });
}

export function usePhaseTasksQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseTasksResponse, ApiError>({
    queryKey: ['phase-tasks', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseTasksResponse>(`/phases/${encodeURIComponent(phaseId!)}/tasks?limit=200`, { token }),
  });
}

export function usePhaseCriteriaQuery(phaseId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseCriteriaResponse, ApiError>({
    queryKey: ['phase-criteria', scopeKey, phaseId],
    enabled: Boolean(token && phaseId && enabled),
    placeholderData: keepPreviousData,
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

export function useProjectMembersQuery(projectId: string | undefined, enabled = true) {
  const { token, scopeKey } = useToken();
  return useQuery<ProjectMembersResponse, ApiError>({
    queryKey: ['project-members', scopeKey, projectId],
    enabled: Boolean(token && projectId && enabled),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<ProjectMembersResponse>(`/projects/${encodeURIComponent(projectId!)}/members`, { token }),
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
