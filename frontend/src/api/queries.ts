import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useAuth } from '../auth/AuthProvider';
import { ApiError, apiFetch } from '../lib/api';
import type {
  CategoryDashboardResponse,
  HomeResponse,
  ModuleOverviewResponse,
  PhaseDetailResponse,
  PhaseMilestonesResponse,
  PhaseTasksResponse,
  ProjectDashboardResponse,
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

export function usePhaseTasksQuery(phaseId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseTasksResponse, ApiError>({
    queryKey: ['phase-tasks', scopeKey, phaseId],
    enabled: Boolean(token && phaseId),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseTasksResponse>(`/phases/${encodeURIComponent(phaseId!)}/tasks`, { token }),
  });
}

export function usePhaseMilestonesQuery(phaseId: string | undefined) {
  const { token, scopeKey } = useToken();
  return useQuery<PhaseMilestonesResponse, ApiError>({
    queryKey: ['phase-milestones', scopeKey, phaseId],
    enabled: Boolean(token && phaseId),
    placeholderData: keepPreviousData,
    queryFn: () => apiFetch<PhaseMilestonesResponse>(`/phases/${encodeURIComponent(phaseId!)}/milestones`, { token }),
  });
}

