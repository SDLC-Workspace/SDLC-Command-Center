# DATA_MODEL.md — Entities and Relationships

Companion to `ARCHITECTURE.md` section 22 and diagram `11_data_relationships.mermaid`. This is a **design description only**: no DDL, no migrations. Types are indicative. Status: **[R]** until the architecture is approved.

## 1. Global conventions

| Topic | Rule |
|---|---|
| Naming | `snake_case`, plural table names |
| IDs | UUID primary keys; human keys (e.g. `REQ-12`) are separate per project and type |
| Time | `timestamptz` in UTC; due dates and planned dates are `date` in the project's time zone |
| Soft delete | `archived_at` for structure; `deleted_at` for comments and users; content is not hard-deleted |
| Concurrency | `version` integer on editable rows, incremented on every update |
| Ownership | `created_by`, `created_at`, `updated_at` on all mutable rows |
| Visibility | `visibility` enum (`internal`, `shared`) on content rows: artifacts, comments, activities, alerts, activity events, documents |
| Scoping | Every domain row carries `project_id` (denormalised) so the access layer can filter without joins |
| Enums | Stored as text with check constraints so they can evolve |
| Row Level Security | Enabled on every table, no policies for anon/authenticated roles except the Realtime and notification needs; backend uses a server role |

## 2. Entities

### 2.1 Identity and access

**users** — id (= Supabase auth user id), email (unique), display_name, avatar_url, is_platform_admin (bool), status (`active`/`invited`/`disabled`), time_zone, last_seen_at, deleted_at.

**clients** — id, name, slug, contact_name, contact_email, notes, archived_at.

**projects** — id, client_id → clients, name, code (unique per client), description, status (`planning`/`active`/`on_hold`/`delivered`/`archived`), start_date, target_end_date, time_zone, settings (json: progress weights, alert thresholds defaults, share defaults), archived_at, version.

**project_members** — id, project_id, user_id, role (`project_manager`/`developer`/`tester`/`designer`/`client_approver`/`client_viewer`), module_restricted (bool), phase_rights (json, optional extra "own" phases), status (`active`/`removed`), invited_by, joined_at, removed_at. *Unique (project_id, user_id).* Platform Admin is `users.is_platform_admin`, not a row here.

**member_module_access** — project_member_id, module_id. Rows only when `module_restricted` is true.

**invitations** — id, project_id, email, role, module_ids (json), token_hash, expires_at, invited_by, accepted_at, revoked_at.

### 2.2 Structure

**categories** — id, project_id, name, description, sort_order, archived_at, version.

**modules** — id, project_id, category_id (nullable), name, description, sort_order, owner_id → users, current_iteration (int), planned_start, planned_end, archived_at, version.

**module_dependencies** — id, project_id, from_module_id, to_module_id, kind (`depends_on`), note. *No self-dependency; no duplicate pair.*

**structure_templates** — id, name, scope (`system`/`custom`), structure (json: categories and modules), created_by.

**environments** — id, project_id, module_id, kind (`dev`/`staging`/`prod`), url, notes, embeddable (bool, last known), checked_at.

### 2.3 Phases, criteria, activities

**phase_instances** — id, project_id, module_id (nullable for project-level Planning), phase (`planning`/`analysis`/`design`/`development`/`testing`/`deployment`/`maintenance`), iteration (int, default 1), status (`not_started`/`in_progress`/`in_review`/`blocked`/`completed`), blocked_reason, planned_start, planned_end, actual_start, actual_end, owner_id, is_skipped (bool), skipped_reason, reopened_count, upstream_reopened (bool), version. *Unique (module_id, phase, iteration). Exactly 7 per module per iteration; project-level rows exist for Planning only [R].*

**exit_criteria_templates** — id, phase, title, description, kind (`manual`/`approval`/`derived`), derivation_rule (nullable), required (bool), sort_order, scope (`system`/`project`), project_id (nullable).

**exit_criteria** — id, phase_instance_id, project_id, source_template_id, title, description, kind, derivation_rule, required (bool), is_met (bool), met_by, met_at, evidence_note, evidence_artifact_id, override_reason, sort_order, version.

**activities** — id, phase_instance_id, project_id, title, description, assignee_id, due_date, status (`not_started`/`in_progress`/`blocked`/`done`), visibility, completed_at, sort_order, version.

**activity_checklist_items** — id, activity_id, text, is_done, sort_order.

**milestones** — id, project_id, phase_instance_id (nullable), title, due_date, status (`open`/`done`/`missed`), visibility.

### 2.4 Artifacts, versions, links

**artifacts** — id, project_id, module_id (nullable), phase_instance_id (nullable), type (`requirement`, `stakeholder_input`, `design_element`, `implementation_item`, `test_case`, `test_run`, `defect`, `build`, `pull_request`, `release`, `incident`, `change_request`, `document`, `file`, `link`, `design_file`), key (e.g. `REQ-12`, unique per project and type), title, status (type-specific), priority, severity, owner_id, data (json: type-specific fields such as acceptance criteria, steps, root cause), visibility, origin (`manual`/`uploaded`/`generated`/`integration`), current_version_id, external_ref (json: provider, id, url), version, archived_at.

**artifact_versions** — id, artifact_id, project_id, version_no, kind (`uploaded_file`/`editor_doc`/`external_link`/`figma_link`/`environment_url`), storage_key, mime_type, size_bytes, checksum, editor_json, rendered_html, url, note, created_by, created_at. *Immutable.*

**artifact_links** — id, project_id, from_artifact_id, to_artifact_id, link_type (Appendix B of ARCHITECTURE), created_by, created_at. *Unique (from, to, type); both artifacts must be in the same project.*

### 2.5 Approvals

**approval_requests** — id, project_id, phase_instance_id, artifact_version_id (nullable when approving a phase as a whole), kind (`approval`/`acknowledgment`/`internal_review`), status (`pending`/`approved`/`rejected`/`invalidated`/`withdrawn`), required_rule (`any_one`/`all`/`n_of_m`), required_count, requested_by, requested_at, closed_at, invalidated_reason, invalidated_by_version_id.

**approval_approvers** — approval_request_id, user_id, replaced_by.

**approval_decisions** — id, approval_request_id, approver_id, decision (`approve`/`reject`), comment (required on reject), decided_at.

### 2.6 Collaboration and feeds

**comments** — id, project_id, target_type (`phase_instance`/`artifact`/`module`/`alert`/`approval_request`), target_id, parent_comment_id, author_id, body, visibility, resolved_at, edited_at, deleted_at.

**comment_mentions** — comment_id, user_id.

**notifications** — id, user_id, project_id, type, payload (json), deep_link, read_at, created_at.

**notification_preferences** — user_id, project_id, type, enabled, channel.

**activity_events** — id, project_id, module_id, actor_id, verb, target_type, target_id, summary, visibility, created_at. *Append-only.*

**audit_log** — id, project_id (nullable), actor_id, action, entity_type, entity_id, before (json), after (json), reason, request_id, ip, user_agent, created_at. *Append-only: no UPDATE or DELETE grants to the application role; a trigger blocks both.*

### 2.7 Alerts and progress

**alert_rule_configs** — project_id, rule_key, enabled, params (json thresholds), updated_by.

**alerts** — id, project_id, module_id (nullable), phase_instance_id (nullable), rule_key, fingerprint (unique per project while not resolved), severity (`low`/`medium`/`high`), status (`open`/`acknowledged`/`snoozed`/`resolved`), title, detail (json: facts, affected_item_ids), recommended_action, assigned_to, snoozed_until, shared_with_client (bool), client_text (redacted), ai_text (nullable), first_detected_at, last_evaluated_at, clear_streak (int), resolved_at, resolved_reason (`user`/`auto`).

**progress_snapshots** — id, project_id, scope_type (`phase_instance`/`module`/`category`/`project`), scope_id, value (0–100, nullable when not started), components (json), computed_at. *Latest row per scope is current; history kept for trends.*

### 2.8 Documents and AI

**document_templates** — id, doc_type (`feasibility_report`/`srs`/`design_summary`/`test_plan`/`release_notes`/`custom`), name, scope (`system`/`project`), project_id, structure (json/markdown with data bindings), template_version, created_by, archived_at.

**generation_jobs** — id, project_id, phase_instance_id, template_id, template_version, requested_by, mode (`data_only`/`ai`), status (`queued`/`running`/`succeeded`/`failed`), input_snapshot (json), result_artifact_version_id, error, ai_model_info (json), started_at, finished_at.

**copilot_conversations** — id, user_id, project_id, module_id (nullable), title, scope_snapshot (json), created_at, deleted_at.

**copilot_messages** — id, conversation_id, role (`user`/`assistant`), content, citations (json), status (`ok`/`withheld`/`error`/`mock`), latency_ms, created_at.

**ai_index_state** — artifact_version_id, status (`pending`/`indexed`/`failed`), indexed_at, error. *Lets the backend retry and re-index.*

### 2.9 Integrations (future, tables created empty or deferred)

**integration_connections** — id, project_id, provider, status, scopes, config (json), secret_ref (encrypted reference), created_by, last_sync_at.

**external_refs** — id, artifact_id, provider, external_id, url, last_synced_at.

## 3. Key relationships and integrity rules

1. Client 1—N Project; Project 1—N Category and Module; Category 0..1—N Module.
2. Module 1—7 Phase instances **per iteration**; creating a module creates seven phase instances and copies default exit criteria into each.
3. Phase instance 1—N Exit criteria, Activities, Milestones, Artifacts, Approval requests.
4. Artifact 1—N Versions; Artifact N—N Artifact through Artifact links (same project only).
5. Approval request references a *specific* artifact version. A new version of the same artifact while the request is `approved` sets the request to `invalidated` (same transaction as the version insert) and the phase to `in_review`.
6. Alert fingerprint = hash(rule_key + sorted affected ids). At most one non-resolved alert per fingerprint.
7. A `shared` comment may not be a reply to an `internal` thread, and a thread's visibility applies to all replies.
8. A restricted member's reads are always intersected with `member_module_access`.
9. Moving a module only updates `category_id` and `sort_order`; no child rows change.
10. Phase completion check: all `required` criteria `is_met` or an override with reason exists.

## 4. Traceability graph queries (conceptual)

| Question | Shape |
|---|---|
| Requirements without tests | requirements in a module with no inbound `verifies` link |
| What changed since design approval | artifact versions created after the approval request's `closed_at` |
| Impact of changing REQ-7 | follow `satisfied_by`, `verifies`, `implemented_by` links outward, depth-limited |
| What blocks deployment | open `blocks` links, unmet required criteria, open high defects, pending approvals |

## 5. Indexing plan (conceptual)

Composite indexes on `(project_id, module_id)` for structure and phases; `(project_id, visibility, updated_at)` for feeds; `(from_artifact_id)`, `(to_artifact_id)`, `(link_type)` for links; `(status, due_date)` for activities; `(project_id, status, severity)` for alerts; unique indexes noted above; GIN on a generated search vector for titles and text; pgvector index in the AI index store when live.

## 6. Retention

| Data | Retention |
|---|---|
| Audit log | 2 years (configurable) |
| Activity events | 1 year, then summarised or archived |
| Notifications | 90 days after read |
| Progress snapshots | Daily rollup after 90 days |
| Archived projects | 2 years then export or delete (U-19) |
| Copilot conversations | Until user deletes or project archived |
