/**
 * API response types derived strictly from generated OpenAPI types (frontend/src/api/schema.d.ts).
 * Never hand-duplicate backend DTO shapes here.
 */
import type { paths } from './schema';

type Json200<P extends keyof paths> = paths[P] extends {
  get: { responses: { 200: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

export type HomeResponse = Json200<'/api/v1/home'>;
export type ProjectStructureResponse = Json200<'/api/v1/projects/{id}/structure'>;
export type ProjectDashboardResponse = Json200<'/api/v1/projects/{id}/dashboard'>;
export type ProjectWorkspaceResponse = Json200<'/api/v1/projects/{id}/workspace'>;
export type CategoryDashboardResponse = Json200<'/api/v1/categories/{id}/dashboard'>;
export type ClientsListResponse = Json200<'/api/v1/clients'>;
export type ClientDashboardResponse = Json200<'/api/v1/clients/{id}/dashboard'>;
export type ProjectMembersResponse = Json200<'/api/v1/projects/{id}/members'>;
export type ModuleOverviewResponse = Json200<'/api/v1/modules/{id}/overview'>;
export type ModulePhasesResponse = Json200<'/api/v1/modules/{id}/phases'>;
export type PhaseDetailResponse = Json200<'/api/v1/phases/{id}'>;
export type PhaseTasksResponse = Json200<'/api/v1/phases/{id}/tasks'>;
export type PhaseCriteriaResponse = Json200<'/api/v1/phases/{id}/criteria'>;
export type PhaseMilestonesResponse = Json200<'/api/v1/phases/{id}/milestones'>;
export type PhaseDocumentsResponse = Json200<'/api/v1/phases/{id}/documents'>;
export type PhaseApprovalsResponse = Json200<'/api/v1/phases/{id}/approvals'>;
export type PhaseCommentsResponse = Json200<'/api/v1/phases/{id}/comments'>;
export type PhaseHistoryResponse = Json200<'/api/v1/phases/{id}/history'>;
export type PhaseEnvironmentsResponse = Json200<'/api/v1/phases/{id}/environments'>;
export type PhaseMonitoringResponse = Json200<'/api/v1/phases/{id}/monitoring'>;
export type PhaseArtifactsResponse = Json200<'/api/v1/phases/{id}/artifacts'>;
export type ModuleCoverageResponse = Json200<'/api/v1/modules/{id}/coverage'>;
export type ProjectRisksResponse = Json200<'/api/v1/projects/{id}/risks'>;
export type ProjectBudgetResponse = Json200<'/api/v1/projects/{id}/budget'>;
export type ProjectMeetingsResponse = Json200<'/api/v1/projects/{id}/meetings'>;
export type ArtifactDetailResponse = Json200<'/api/v1/artifacts/{id}'>;
export type ArtifactVersionResponse = Json200<'/api/v1/artifacts/{id}/versions/{n}'>;
export type ProjectLibraryResponse = Json200<'/api/v1/projects/{id}/library'>;
export type ProjectAlertsResponse = Json200<'/api/v1/projects/{id}/alerts'>;
export type AlertDetailResponse = Json200<'/api/v1/alerts/{id}'>;

