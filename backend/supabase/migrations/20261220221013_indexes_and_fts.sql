-- Migration 0013: Foreign-key indexes, composite query indexes, partial unique indexes, and Postgres FTS (D-76)

-- Partial unique indexes (handle NULL module_id for project-level Planning & active alert deduplication)
CREATE UNIQUE INDEX uq_phase_instances_project_level
  ON public.phase_instances (project_id, phase, iteration)
  WHERE module_id IS NULL;

CREATE UNIQUE INDEX uq_alerts_active_fingerprint
  ON public.alerts (project_id, fingerprint)
  WHERE status <> 'resolved';

-- Foreign key & lookup indexes
CREATE INDEX idx_users_active_persona_id ON public.users (active_persona_id);

CREATE INDEX idx_clients_relationship_owner_id ON public.clients (relationship_owner_id);
CREATE INDEX idx_clients_created_by ON public.clients (created_by);

CREATE INDEX idx_projects_client_id ON public.projects (client_id);
CREATE INDEX idx_projects_vendor_sponsor_id ON public.projects (vendor_sponsor_id);
CREATE INDEX idx_projects_client_sponsor_id ON public.projects (client_sponsor_id);
CREATE INDEX idx_projects_project_manager_id ON public.projects (project_manager_id);
CREATE INDEX idx_projects_created_by ON public.projects (created_by);

CREATE INDEX idx_project_members_project_id ON public.project_members (project_id);
CREATE INDEX idx_project_members_person_id ON public.project_members (person_id);
CREATE INDEX idx_project_members_invited_by ON public.project_members (invited_by);

CREATE INDEX idx_member_module_access_module_id ON public.member_module_access (module_id);

CREATE INDEX idx_invitations_project_id ON public.invitations (project_id);
CREATE INDEX idx_invitations_invited_by ON public.invitations (invited_by);
CREATE INDEX idx_invitations_email ON public.invitations (email);

CREATE INDEX idx_categories_project_id ON public.categories (project_id);
CREATE INDEX idx_categories_created_by ON public.categories (created_by);

CREATE INDEX idx_modules_project_id ON public.modules (project_id);
CREATE INDEX idx_modules_category_id ON public.modules (category_id);
CREATE INDEX idx_modules_owner_id ON public.modules (owner_id);
CREATE INDEX idx_modules_created_by ON public.modules (created_by);

CREATE INDEX idx_module_deps_project_id ON public.module_dependencies (project_id);
CREATE INDEX idx_module_deps_to_module_id ON public.module_dependencies (to_module_id);
CREATE INDEX idx_module_deps_created_by ON public.module_dependencies (created_by);

CREATE INDEX idx_structure_templates_created_by ON public.structure_templates (created_by);

CREATE INDEX idx_environments_project_id ON public.environments (project_id);
CREATE INDEX idx_environments_module_id ON public.environments (module_id);
CREATE INDEX idx_environments_created_by ON public.environments (created_by);

CREATE INDEX idx_phase_instances_project_module ON public.phase_instances (project_id, module_id);
CREATE INDEX idx_phase_instances_module_id ON public.phase_instances (module_id);
CREATE INDEX idx_phase_instances_owner_id ON public.phase_instances (owner_id);
CREATE INDEX idx_phase_instances_created_by ON public.phase_instances (created_by);
CREATE INDEX idx_phase_instances_status_planned_end ON public.phase_instances (status, planned_end);

CREATE INDEX idx_phase_events_project_id ON public.phase_events (project_id);
CREATE INDEX idx_phase_events_phase_instance_id ON public.phase_events (phase_instance_id);
CREATE INDEX idx_phase_events_actor_id ON public.phase_events (actor_id);

CREATE INDEX idx_exit_criteria_templates_project_id ON public.exit_criteria_templates (project_id);
CREATE INDEX idx_exit_criteria_templates_created_by ON public.exit_criteria_templates (created_by);

CREATE INDEX idx_exit_criteria_project_id ON public.exit_criteria (project_id);
CREATE INDEX idx_exit_criteria_phase_instance_id ON public.exit_criteria (phase_instance_id);
CREATE INDEX idx_exit_criteria_source_template_id ON public.exit_criteria (source_template_id);
CREATE INDEX idx_exit_criteria_met_by ON public.exit_criteria (met_by);
CREATE INDEX idx_exit_criteria_evidence_artifact_id ON public.exit_criteria (evidence_artifact_id);

CREATE INDEX idx_tasks_project_module ON public.tasks (project_id, module_id);
CREATE INDEX idx_tasks_module_id ON public.tasks (module_id);
CREATE INDEX idx_tasks_phase_instance_id ON public.tasks (phase_instance_id);
CREATE INDEX idx_tasks_assignee_id ON public.tasks (assignee_id);
CREATE INDEX idx_tasks_reviewer_id ON public.tasks (reviewer_id);
CREATE INDEX idx_tasks_created_by ON public.tasks (created_by);
CREATE INDEX idx_tasks_status_due_date ON public.tasks (status, due_date);

CREATE INDEX idx_task_deps_depends_on ON public.task_dependencies (depends_on_task_id);
CREATE INDEX idx_task_deps_project_id ON public.task_dependencies (project_id);

CREATE INDEX idx_task_events_project_id ON public.task_events (project_id);
CREATE INDEX idx_task_events_task_id ON public.task_events (task_id);
CREATE INDEX idx_task_events_actor_id ON public.task_events (actor_id);

CREATE INDEX idx_task_checklist_items_task_id ON public.task_checklist_items (task_id);

CREATE INDEX idx_milestones_project_id ON public.milestones (project_id);
CREATE INDEX idx_milestones_phase_instance_id ON public.milestones (phase_instance_id);
CREATE INDEX idx_milestones_created_by ON public.milestones (created_by);

CREATE INDEX idx_artifacts_project_type_status ON public.artifacts (project_id, type, status);
CREATE INDEX idx_artifacts_module_id ON public.artifacts (module_id);
CREATE INDEX idx_artifacts_phase_instance_id ON public.artifacts (phase_instance_id);
CREATE INDEX idx_artifacts_owner_id ON public.artifacts (owner_id);
CREATE INDEX idx_artifacts_current_version_id ON public.artifacts (current_version_id);
CREATE INDEX idx_artifacts_created_by ON public.artifacts (created_by);
CREATE INDEX idx_artifacts_project_visibility_updated ON public.artifacts (project_id, visibility, updated_at);

CREATE INDEX idx_artifact_versions_project_id ON public.artifact_versions (project_id);
CREATE INDEX idx_artifact_versions_created_by ON public.artifact_versions (created_by);

CREATE INDEX idx_artifact_links_project_id ON public.artifact_links (project_id);
CREATE INDEX idx_artifact_links_from ON public.artifact_links (from_artifact_id);
CREATE INDEX idx_artifact_links_to ON public.artifact_links (to_artifact_id);
CREATE INDEX idx_artifact_links_type ON public.artifact_links (link_type);
CREATE INDEX idx_artifact_links_created_by ON public.artifact_links (created_by);

CREATE INDEX idx_task_artifact_links_artifact_id ON public.task_artifact_links (artifact_id);
CREATE INDEX idx_task_artifact_links_project_id ON public.task_artifact_links (project_id);

CREATE INDEX idx_document_chunks_artifact_version_id ON public.document_chunks (artifact_version_id);
CREATE INDEX idx_document_chunks_project_visibility ON public.document_chunks (project_id, visibility);
CREATE INDEX idx_document_chunks_module_id ON public.document_chunks (module_id);

CREATE INDEX idx_approval_requests_project_status ON public.approval_requests (project_id, status);
CREATE INDEX idx_approval_requests_phase_instance_id ON public.approval_requests (phase_instance_id);
CREATE INDEX idx_approval_requests_artifact_version_id ON public.approval_requests (artifact_version_id);
CREATE INDEX idx_approval_requests_requested_by ON public.approval_requests (requested_by);
CREATE INDEX idx_approval_requests_invalidated_by_ver ON public.approval_requests (invalidated_by_version_id);

CREATE INDEX idx_approval_approvers_person_id ON public.approval_approvers (person_id);
CREATE INDEX idx_approval_approvers_replaced_by ON public.approval_approvers (replaced_by);

CREATE INDEX idx_approval_decisions_request_id ON public.approval_decisions (approval_request_id);
CREATE INDEX idx_approval_decisions_approver_id ON public.approval_decisions (approver_id);

CREATE INDEX idx_comments_project_visibility_updated ON public.comments (project_id, visibility, updated_at);
CREATE INDEX idx_comments_target ON public.comments (target_type, target_id);
CREATE INDEX idx_comments_parent_id ON public.comments (parent_comment_id);
CREATE INDEX idx_comments_author_id ON public.comments (author_id);

CREATE INDEX idx_comment_mentions_person_id ON public.comment_mentions (person_id);

CREATE INDEX idx_notifications_project_id ON public.notifications (project_id);
CREATE INDEX idx_notifications_person_read ON public.notifications (person_id, read_at, created_at DESC);

CREATE INDEX idx_notification_prefs_project_id ON public.notification_preferences (project_id);

CREATE INDEX idx_activity_events_project_visibility_created ON public.activity_events (project_id, visibility, created_at DESC);
CREATE INDEX idx_activity_events_module_id ON public.activity_events (module_id);
CREATE INDEX idx_activity_events_actor_id ON public.activity_events (actor_id);

CREATE INDEX idx_audit_log_project_created ON public.audit_log (project_id, created_at DESC);
CREATE INDEX idx_audit_log_actor_user_id ON public.audit_log (actor_user_id);
CREATE INDEX idx_audit_log_acting_person_id ON public.audit_log (acting_person_id);

CREATE INDEX idx_alert_rule_configs_updated_by ON public.alert_rule_configs (updated_by);

CREATE INDEX idx_alerts_project_status_severity ON public.alerts (project_id, status, severity);
CREATE INDEX idx_alerts_module_id ON public.alerts (module_id);
CREATE INDEX idx_alerts_phase_instance_id ON public.alerts (phase_instance_id);
CREATE INDEX idx_alerts_assigned_to ON public.alerts (assigned_to);

CREATE INDEX idx_alert_events_project_id ON public.alert_events (project_id);
CREATE INDEX idx_alert_events_alert_id ON public.alert_events (alert_id);
CREATE INDEX idx_alert_events_actor_id ON public.alert_events (actor_id);

CREATE INDEX idx_progress_snapshots_lookup ON public.progress_snapshots (project_id, scope_type, scope_id, computed_at DESC);

CREATE INDEX idx_risks_project_id ON public.risks (project_id);
CREATE INDEX idx_risks_owner_id ON public.risks (owner_id);
CREATE INDEX idx_risks_created_by ON public.risks (created_by);
CREATE INDEX idx_risk_modules_module_id ON public.risk_modules (module_id);

CREATE INDEX idx_decisions_project_id ON public.decisions (project_id);
CREATE INDEX idx_decisions_decided_by ON public.decisions (decided_by);
CREATE INDEX idx_decisions_created_by ON public.decisions (created_by);

CREATE INDEX idx_budget_lines_project_id ON public.budget_lines (project_id);
CREATE INDEX idx_budget_lines_created_by ON public.budget_lines (created_by);

CREATE INDEX idx_meeting_records_project_id ON public.meeting_records (project_id);
CREATE INDEX idx_meeting_records_created_by ON public.meeting_records (created_by);
CREATE INDEX idx_meeting_participants_person_id ON public.meeting_participants (person_id);

CREATE INDEX idx_slo_measures_project_id ON public.slo_measures (project_id);
CREATE INDEX idx_slo_measures_module_id ON public.slo_measures (module_id);
CREATE INDEX idx_slo_measures_created_by ON public.slo_measures (created_by);

CREATE INDEX idx_maintenance_requests_project_id ON public.maintenance_requests (project_id);
CREATE INDEX idx_maintenance_requests_module_id ON public.maintenance_requests (module_id);
CREATE INDEX idx_maintenance_requests_requested_by ON public.maintenance_requests (requested_by);
CREATE INDEX idx_maintenance_requests_assigned_to ON public.maintenance_requests (assigned_to);
CREATE INDEX idx_maintenance_requests_created_by ON public.maintenance_requests (created_by);

CREATE INDEX idx_document_templates_project_id ON public.document_templates (project_id);
CREATE INDEX idx_document_templates_created_by ON public.document_templates (created_by);

CREATE INDEX idx_generation_jobs_project_id ON public.generation_jobs (project_id);
CREATE INDEX idx_generation_jobs_phase_instance_id ON public.generation_jobs (phase_instance_id);
CREATE INDEX idx_generation_jobs_template_id ON public.generation_jobs (template_id);
CREATE INDEX idx_generation_jobs_requested_by ON public.generation_jobs (requested_by);
CREATE INDEX idx_generation_jobs_result_ver ON public.generation_jobs (result_artifact_version_id);

CREATE INDEX idx_copilot_conversations_user_id ON public.copilot_conversations (user_id);
CREATE INDEX idx_copilot_conversations_person_id ON public.copilot_conversations (person_id);
CREATE INDEX idx_copilot_conversations_project_id ON public.copilot_conversations (project_id);
CREATE INDEX idx_copilot_conversations_module_id ON public.copilot_conversations (module_id);

CREATE INDEX idx_copilot_messages_conversation_id ON public.copilot_messages (conversation_id);
CREATE INDEX idx_app_settings_updated_by ON public.app_settings (updated_by);

-- Postgres Full-Text Search (generated stored tsvector + GIN indexes, D-76)
ALTER TABLE public.document_chunks
  ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (to_tsvector('english', coalesce(heading_path, '') || ' ' || coalesce(text, ''))) STORED;
CREATE INDEX idx_document_chunks_fts ON public.document_chunks USING GIN (search_vector);

ALTER TABLE public.comments
  ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (to_tsvector('english', coalesce(body, ''))) STORED;
CREATE INDEX idx_comments_fts ON public.comments USING GIN (search_vector);

ALTER TABLE public.tasks
  ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, ''))) STORED;
CREATE INDEX idx_tasks_fts ON public.tasks USING GIN (search_vector);

ALTER TABLE public.artifacts
  ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (to_tsvector('english', coalesce(title, '') || ' ' || coalesce(key, ''))) STORED;
CREATE INDEX idx_artifacts_fts ON public.artifacts USING GIN (search_vector);
