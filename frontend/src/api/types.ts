/**
 * API request & response types derived strictly from generated OpenAPI types (frontend/src/api/schema.d.ts).
 * Never hand-duplicate backend DTO shapes here.
 */
import type { paths } from './schema';

type Json200<P extends keyof paths> = paths[P] extends {
  get: { responses: { 200: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type PostJsonBody<P extends keyof paths> = paths[P] extends {
  post: { requestBody?: { content: { 'application/json': infer T } } };
}
  ? T
  : never;

type PutJsonBody<P extends keyof paths> = paths[P] extends {
  put: { requestBody?: { content: { 'application/json': infer T } } };
}
  ? T
  : never;

type Put200<P extends keyof paths> = paths[P] extends {
  put: { responses: { 200: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type PatchJsonBody<P extends keyof paths> = paths[P] extends {
  patch: { requestBody: { content: { 'application/json': infer T } } };
}
  ? T
  : never;

type Post200<P extends keyof paths> = paths[P] extends {
  post: { responses: { 200: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type Post201<P extends keyof paths> = paths[P] extends {
  post: { responses: { 201: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type Post202<P extends keyof paths> = paths[P] extends {
  post: { responses: { 202: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type Patch200<P extends keyof paths> = paths[P] extends {
  patch: { responses: { 200: { content: { 'application/json': infer T } } } };
}
  ? T
  : never;

type Delete200<P extends keyof paths> = paths[P] extends {
  delete: { responses: { 200: { content: { 'application/json': infer T } } } };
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
export type ArtifactCommentsResponse = Json200<'/api/v1/artifacts/{id}/comments'>;
export type ProjectLibraryResponse = Json200<'/api/v1/projects/{id}/library'>;
export type ProjectAlertsResponse = Json200<'/api/v1/projects/{id}/alerts'>;
export type AlertDetailResponse = Json200<'/api/v1/alerts/{id}'>;
export type AlertCommentsResponse = Json200<'/api/v1/alerts/{id}/comments'>;
export type MentionablesResponse = Json200<'/api/v1/mentionables'>;
export type ResetDemoStatusResponse = Json200<'/api/v1/admin/reset-demo/status'>;

// Derived item & mutation types
export type TaskItem = PhaseTasksResponse['items'][number];
export type CriterionItem = PhaseCriteriaResponse['items'][number];
export type CommentItemDto = PhaseCommentsResponse['items'][number];
export type MentionableItem = MentionablesResponse['items'][number];

export type TaskStatusRequest = PatchJsonBody<'/api/v1/tasks/{id}/status'>;
export type TaskStatusResponse = Patch200<'/api/v1/tasks/{id}/status'>;
export type CriterionToggleRequest = PostJsonBody<'/api/v1/criteria/{id}/toggle'>;
export type CriterionToggleResponse = Post200<'/api/v1/criteria/{id}/toggle'>;
export type CreateCommentRequest = PostJsonBody<'/api/v1/phases/{id}/comments'>;
export type CreateCommentResponse = Post201<'/api/v1/phases/{id}/comments'>;
export type UpdateCommentRequest = PatchJsonBody<'/api/v1/comments/{id}'>;
export type UpdateCommentResponse = Patch200<'/api/v1/comments/{id}'>;
export type ResetDemoStartResponse = Post202<'/api/v1/admin/reset-demo'>;

// Step 7B mutation types
export type PhaseTransitionRequest = PostJsonBody<'/api/v1/phases/{id}/transition'>;
export type RequestApprovalRequest = PostJsonBody<'/api/v1/phases/{id}/approvals'>;
export type ApprovalMutationResponse = Post200<'/api/v1/approvals/{id}/decision'>;
export type DecideApprovalRequest = PostJsonBody<'/api/v1/approvals/{id}/decision'>;
export type CreateArtifactVersionRequest = PostJsonBody<'/api/v1/artifacts/{id}/versions'>;
export type CreateArtifactVersionResponse = Post201<'/api/v1/artifacts/{id}/versions'>;
export type AlertSnoozeRequest = PostJsonBody<'/api/v1/alerts/{id}/snooze'>;
export type AlertAssignRequest = PostJsonBody<'/api/v1/alerts/{id}/assign'>;
export type AlertShareRequest = PostJsonBody<'/api/v1/alerts/{id}/share'>;
export type AlertSimpleActionRequest = PostJsonBody<'/api/v1/alerts/{id}/acknowledge'>;
export type EvaluateAlertsResponse = Post200<'/api/v1/projects/{id}/alerts/evaluate'>;
export type ApprovalItemDto = PhaseApprovalsResponse['items'][number];

// Step 7C types
export type NotificationsListResponse = Json200<'/api/v1/notifications'>;
export type NotificationItemDto = NotificationsListResponse['items'][number];
export type UnreadCountResponse = Json200<'/api/v1/notifications/unread-count'>;
export type MarkReadResponse = Post200<'/api/v1/notifications/{id}/read'>;
export type MarkAllReadResponse = Post200<'/api/v1/notifications/read-all'>;
export type NotificationPreferencesResponse = Json200<'/api/v1/me/notification-preferences'>;
export type UpdateNotificationPreferencesRequest = PutJsonBody<'/api/v1/me/notification-preferences'>;
export type UpdateNotificationPreferencesResponse = Put200<'/api/v1/me/notification-preferences'>;
export type SearchResponse = Json200<'/api/v1/search'>;
export type SearchResultItemDto = SearchResponse['groups']['requirements'][number];
export type AuditListResponse = Json200<'/api/v1/audit'>;
export type AuditEntryDto = AuditListResponse['items'][number];
export type UpdateProfileRequest = PatchJsonBody<'/api/v1/me/profile'>;
export type UpdateProfileResponse = Patch200<'/api/v1/me/profile'>;

// Step 9A: Invitations
export type ProjectInvitationsResponse = Json200<'/api/v1/projects/{id}/invitations'>;
export type InvitationItemDto = ProjectInvitationsResponse['items'][number];
export type CreateInvitationRequest = PostJsonBody<'/api/v1/projects/{id}/invitations'>;
export type CreateInvitationResponse = Post201<'/api/v1/projects/{id}/invitations'>;
export type ResendInvitationResponse = Post200<'/api/v1/invitations/{id}/resend'>;
export type RevokeInvitationResponse = Post200<'/api/v1/invitations/{id}/revoke'>;
export type LookupInvitationResponse = Json200<'/api/v1/invitations/lookup'>;
export type AcceptInvitationRequest = PostJsonBody<'/api/v1/invitations/accept'>;
export type AcceptInvitationResponse = Post200<'/api/v1/invitations/accept'>;

// Step 9B Part 1: Organisation & structure CRUD
export type AdminPeopleResponse = Json200<'/api/v1/admin/people'>;
export type CreateClientRequest = PostJsonBody<'/api/v1/clients'>;
export type ClientMutationResponse = Post201<'/api/v1/clients'>;
export type UpdateClientRequest = PatchJsonBody<'/api/v1/clients/{id}'>;
export type CreateProjectRequest = PostJsonBody<'/api/v1/clients/{id}/projects'>;
export type ProjectMutationResponse = Post201<'/api/v1/clients/{id}/projects'>;
export type UpdateProjectRequest = PatchJsonBody<'/api/v1/projects/{id}'>;
export type CreateCategoryRequest = PostJsonBody<'/api/v1/projects/{id}/categories'>;
export type CategoryMutationResponse = Post201<'/api/v1/projects/{id}/categories'>;
export type UpdateCategoryRequest = PatchJsonBody<'/api/v1/categories/{id}'>;
export type CreateModuleRequest = PostJsonBody<'/api/v1/projects/{id}/modules'>;
export type ModuleMutationResponse = Post201<'/api/v1/projects/{id}/modules'>;
export type UpdateModuleRequest = PatchJsonBody<'/api/v1/modules/{id}'>;
export type ReorderStructureRequest = PutJsonBody<'/api/v1/projects/{id}/structure/order'>;
export type ReorderStructureResponse = Put200<'/api/v1/projects/{id}/structure/order'>;
export type CreateModuleDependencyRequest = PostJsonBody<'/api/v1/modules/{id}/dependencies'>;
export type CreateModuleDependencyResponse = Post201<'/api/v1/modules/{id}/dependencies'>;
export type DeleteModuleDependencyResponse = Delete200<'/api/v1/modules/{id}/dependencies'>;

// Step 9B Part 2: Phase-tab CRUD
export type CreateTaskRequest = PostJsonBody<'/api/v1/phases/{id}/tasks'>;
export type TaskMutation9b2Response = Post201<'/api/v1/phases/{id}/tasks'>;
export type UpdateTaskRequest = PatchJsonBody<'/api/v1/tasks/{id}'>;
export type CreateCriterionRequest = PostJsonBody<'/api/v1/phases/{id}/criteria'>;
export type CriterionMutation9b2Response = Post201<'/api/v1/phases/{id}/criteria'>;
export type UpdateCriterionRequest = PatchJsonBody<'/api/v1/criteria/{id}'>;
export type ReorderCriteriaRequest = PutJsonBody<'/api/v1/phases/{id}/criteria/order'>;
export type ReorderCriteriaResponse = Put200<'/api/v1/phases/{id}/criteria/order'>;
export type DeleteCriterionResponse = Delete200<'/api/v1/criteria/{id}'>;
export type ArtifactOptionsResponse = Json200<'/api/v1/projects/{id}/artifacts/options'>;
export type CreateRequirementRequest = PostJsonBody<'/api/v1/phases/{id}/requirements'>;
export type RequirementMutationResponse = Post201<'/api/v1/phases/{id}/requirements'>;
export type UpdateRequirementRequest = PatchJsonBody<'/api/v1/artifacts/{id}'>;
export type CreateMilestoneRequest = PostJsonBody<'/api/v1/projects/{id}/milestones'>;
export type MilestoneMutationResponse = Post201<'/api/v1/projects/{id}/milestones'>;
export type UpdateMilestoneRequest = PatchJsonBody<'/api/v1/milestones/{id}'>;
export type MilestoneItem = PhaseMilestonesResponse['items'][number];

// Step 9E: Templates (S26)
export type StructureTemplatesListResponse = Json200<'/api/v1/templates/structure'>;
export type StructureTemplateDto = StructureTemplatesListResponse['items'][number];
export type SaveProjectAsTemplateRequest = PostJsonBody<'/api/v1/projects/{id}/save-as-template'>;
export type DeleteStructureTemplateResponse = Delete200<'/api/v1/templates/structure/{id}'>;
export type DocumentTemplatesListResponse = Json200<'/api/v1/templates/documents'>;
export type DocumentTemplateDto = DocumentTemplatesListResponse['items'][number];
export type CloneDocumentTemplateRequest = PostJsonBody<'/api/v1/templates/documents/{id}/clone'>;
export type UpdateDocumentTemplateRequest = PatchJsonBody<'/api/v1/templates/documents/{id}'>;
export type ExitCriteriaDefaultsResponse = Json200<'/api/v1/templates/exit-criteria'>;
export type ExitCriteriaPhaseGroupDto = ExitCriteriaDefaultsResponse['phases'][number];
export type ExitCriteriaDefaultItemDto = ExitCriteriaPhaseGroupDto['items'][number];
export type UpsertExitCriteriaDefaultsRequest = PutJsonBody<'/api/v1/templates/exit-criteria'>;
export type UpsertExitCriteriaDefaultsResponse = Put200<'/api/v1/templates/exit-criteria'>;

// Step 9F: Member management (S25)
export type MemberItemDto = ProjectMembersResponse['items'][number];
export type UpdateMemberRequest = PatchJsonBody<'/api/v1/projects/{id}/members/{memberId}'>;
export type UpdateMemberResponse = Patch200<'/api/v1/projects/{id}/members/{memberId}'>;
export type RemoveMemberResponse = Delete200<'/api/v1/projects/{id}/members/{memberId}'>;
export type ReactivateMemberRequest = PostJsonBody<'/api/v1/projects/{id}/members/{memberId}/reactivate'>;
export type ReactivateMemberResponse = Post200<'/api/v1/projects/{id}/members/{memberId}/reactivate'>;
