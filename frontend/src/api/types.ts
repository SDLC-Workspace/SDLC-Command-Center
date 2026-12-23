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
