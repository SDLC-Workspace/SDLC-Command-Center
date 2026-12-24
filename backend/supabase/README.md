# Supabase Database Migrations — SDLC Command Center

Authoritative source of truth for the PostgreSQL 17 schema on Supabase project `dkcoztionwqhvmqprwlk` (`ap-southeast-1`). Per `D-81`, **never** edit the schema ad hoc through the Supabase Dashboard, and **never** run `prisma db push` or `prisma migrate dev`. Every change must be a new numbered forward-only `.sql` file in `migrations/`.

## Migration order

| File | Applied version | Purpose |
|---|---|---|
| `20261220221001_extensions_and_helpers.sql` | `20261220164545` | Helper trigger functions (`set_updated_at`, `bump_version`, `prevent_audit_mutation`, `prevent_append_only_mutation`). Postgres 17 built-in `gen_random_uuid()`; no `pgvector` or `pg_cron` (`D-76`). |
| `20261220221002_identity_and_structure.sql` | `20261220164600` | `users`, `people` (`D-77`), `clients`, `projects`, `project_members`, `categories`, `modules`, `member_module_access`, `invitations`, `module_dependencies`, `structure_templates`, `environments`. |
| `20261220221003_phases_criteria_tasks.sql` | `20261220164615` | `phase_instances` (7 statuses `D-46`), `phase_events`, `exit_criteria_templates`, `exit_criteria`, `tasks` (`D-60` rename of `activities`), `task_dependencies`, `task_events`, `task_checklist_items`, `milestones`. |
| `20261220221004_artifacts_and_links.sql` | `20261220164625` | Generic `artifacts` (19 types), immutable `artifact_versions`, `artifact_links` (14 types incl. `covers` & `included_in`), `task_artifact_links` (bridges `tasks` ↔ `artifacts`), `document_chunks`. |
| `20261220221005_approvals.sql` | `20261220164631` | `approval_requests` (incl. `acknowledged`), `approval_approvers`, `approval_decisions`. |
| `20261220221006_collaboration_feeds_audit.sql` | `20261220164639` | `comments`, `comment_mentions`, `notifications`, `notification_preferences`, `activity_events`, `audit_log` (stores both `actor_user_id` and `acting_person_id`). |
| `20261220221007_alerts_and_progress.sql` | `20261220164647` | `alert_rule_configs`, `alerts`, `alert_events`, `progress_snapshots`. |
| `20261220221008_governance_tables.sql` | `20261220164655` | Dedicated internal-by-default governance tables (`risks`, `risk_modules`, `decisions`, `budget_lines`, `meeting_records`, `meeting_participants`, `slo_measures`, `maintenance_requests`). |
| `20261220221009_documents_ai_platform.sql` | `20261220164703` | `document_templates`, `generation_jobs`, `copilot_conversations`, `copilot_messages`, `ai_index_state`, `app_settings`, `seed_runs`. |
| `20261220221010_seed_settings_and_helpers.sql` | `20261220164709` | Inserts single setting `app_settings('demo_date', '"2026-12-11"')` and creates `app_demo_date()`. |
| `20261220221011_security_hardening.sql` | `20261220164718` | Enables RLS on all 54 `public` tables with zero policies; revokes all privileges from `PUBLIC`, `anon`, and `authenticated`; sets default privileges. |
| `20261220221012_triggers_and_views.sql` | `20261220164729` | `updated_at` & `version` triggers, append-only guards, same-project / visibility consistency triggers, and `v_modules_without_seven_phases` (`security_invoker = true`, revoked from public roles). |
| `20261220221013_indexes_and_fts.sql` | `20261220164745` | Foreign-key indexes, composite indexes, partial unique indexes (project-level `phase_instances`, active `alerts`), and generated stored English `tsvector` + GIN indexes (`document_chunks`, `comments`, `tasks`, `artifacts`). |
| `20261221054500_account_allowlist.sql` | `20261221054236` | `account_allowlist` table for closed invite-only auth (`lower(email)` unique index, non-admin `person_id` CHECK, `updated_at` trigger, RLS enabled with zero policies and zero grants to `PUBLIC`/`anon`/`authenticated`). |
| `20261223150000_invitations_step9a.sql` | *(Step 9A, applied via file)* | Adds nullable `invitee_name`, `person_id`, `accepted_by_user_id` columns and pending-email / project-created indexes on `public.invitations`. Backward-compatible with `main`; RLS stays enabled with zero `anon`/`authenticated` grants. |
| `20261223193000_audit_log_project_id_fk_step9b.sql` | *(Step 9B-1, applied via file)* | Drops `audit_log_project_id_fkey` so Reset Demo Data (`D-129`) can delete user-created projects while keeping `public.audit_log` strictly append-only (`project_id` retained as immutable historical UUID). |
| `20261223230000_storage_bucket_step9c.sql` | *(Step 9C, applied via file)* | Creates private Supabase Storage bucket `project-files` (`public = false`, `25 MB` limit, allowed MIMEs PNG/JPEG/WebP/PDF/DOCX/Markdown/ZIP, **SVG excluded**), zero public policies. |
| `20261224001500_realtime_messages_step9e.sql` | *(Step 9E, applied via file)* | Adds the **one** RLS policy in the entire database (`authenticated_receive_own_user_channel` on `realtime.messages`): `SELECT` only, `extension = 'broadcast'`, topic strictly `user:{auth.uid()}`. Zero `INSERT` policy — clients send nothing. |
| `20261224110000_project_members_version_step9f.sql` | *(Step 9F, applied via file)* | Adds `version integer NOT NULL DEFAULT 1` and `trg_project_members_bump_version` on `public.project_members` for optimistic concurrency on role changes, removal, and reactivation. |

## How to rebuild an empty Supabase project from this repo
1. Create a blank Supabase Postgres 17 project (or local Postgres 17 database).
2. Apply every file in `backend/supabase/migrations/` strictly in filename order (via Supabase MCP `apply_migration`, `supabase db push`, or `psql -v ON_ERROR_STOP=1 -f <file>`).
3. Run `backend/supabase/tests/schema_checks.sql` to verify RLS, privileges, constraints, triggers, `app_demo_date()`, FTS, and table row counts (`app_settings = 1`, all others `0`).
4. Run Step 4's idempotent KB seed importer (`/backend/seed`) to load `docs/kb/`.

## How to run verification checks
Execute `backend/supabase/tests/schema_checks.sql` against the database via Supabase SQL Editor, `psql`, or Supabase MCP `execute_sql`. All fixture inserts execute inside a `DO $$ ... RAISE EXCEPTION '__ROLLBACK_TEST_OK__' $$` block that rolls back cleanly, leaving database state untouched.

## Security & backend-role model
- **RLS deny-by-default (second lock):** Every table in `public` has Row Level Security enabled with **0 policies**, and `PUBLIC`, `anon`, and `authenticated` hold **0** table, sequence, or function grants. Any direct client query with the `anon` key returns nothing / permission denied.
- **Primary lock (Node backend):** The Fastify backend connects server-side through the Supabase Session pooler (`port 5432`) as a privileged server role (bypassing RLS) and enforces JWT verification, project membership, module restriction, and `internal`/`shared` visibility on every endpoint.
- **Advisor note:** `rls_enabled_no_policy` (`INFO`, 54 tables) is intentional for this deny-by-default architecture.

## Append-only & Reset demo data exception
- `public.audit_log` is **strictly append-only**: `UPDATE`, `DELETE`, and `TRUNCATE` are unconditionally rejected (`SQLSTATE 55000`), even during resets.
- `artifact_versions`, `phase_events`, `task_events`, `activity_events`, and `alert_events` always reject `UPDATE`. They reject `DELETE` and `TRUNCATE` **unless** `current_setting('app.reset_mode', true) = 'on'`, which may only be enabled transaction-locally (`SELECT set_config('app.reset_mode', 'on', true);`) inside the controlled Reset Demo Data transaction.
