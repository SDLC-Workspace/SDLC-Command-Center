# HELIUM STEP 3: Database schema as repo migrations, plus matching Prisma schema

Read `HELIUM_RULES.md`, `docs\PROJECT_CONTEXT.md` (decisions D-46, D-57, D-60, D-73, D-74, D-76, D-77, D-81), `docs\DATA_MODEL.md` (the base design), and the knowledge-base JSON shapes you inspected in step 1.

## 1. Objective
Create the complete PostgreSQL schema for the whole product (including tables for later steps, so we avoid migration churn) in the Supabase project `dkcoztionwqhvmqprwlk`, as numbered migration files in the repo, secured by default, and a `schema.prisma` that matches it. **Load no business data.** The only rows allowed are `app_settings.demo_date`. Importing the KB is step 4.

## 2. Hard rules for this step
- Migrations go in `backend\supabase\migrations\` (D-81), applied via the Supabase MCP from those exact files, in order. Write them first, show the list, then apply. No ad hoc schema edits.
- Split into small migrations by concern (suggested): 0001 extensions and helpers; 0002 identity and structure; 0003 phases, criteria, tasks; 0004 artifacts and links; 0005 approvals; 0006 collaboration, feeds, audit; 0007 alerts and progress; 0008 governance tables; 0009 documents, AI, notifications; 0010 settings and seed settings; 0011 security hardening (RLS, privileges); 0012 triggers; 0013 indexes and full-text search. Reorder if foreign keys need it.
- Postgres 17 features only. Extensions: `pgcrypto` only if `gen_random_uuid()` is not built in (it is built in on 17). Do NOT enable pgvector, pg_cron or anything else (D-76).
- Conventions (from DATA_MODEL): `snake_case`, plural table names, `uuid` primary keys `default gen_random_uuid()`, `timestamptz` UTC, `created_at`/`updated_at` on mutable rows, `version int not null default 1` on editable rows (bumped by trigger), `project_id` denormalised on every domain row, soft delete via `archived_at`/`deleted_at`. Enumerations are **text columns with CHECK constraints**, not Postgres enum types, so they can evolve (U-40); Prisma will map them as `String` and Zod validates.
- Every foreign key has an explicit `ON DELETE` rule (default RESTRICT; CASCADE only for pure child rows such as checklist items, mentions, join tables) and an index.
- Seed-friendly: every table that the KB seeds has a `code text` column holding the KB id (for example `PCW-T019`, `FR-HOME-01`), with a unique constraint appropriate to its scope (global for people, clients, projects; per project for the rest). The importer upserts on `code`.

## 3. Required design decisions (do exactly this)

### 3.1 People and users (D-77)
- `users`: `id uuid primary key` = `auth.users.id` (no FK to the auth schema is required, but document the relationship; add one only if it does not complicate resets), `email`, `display_name`, `is_platform_admin bool`, `status` (active, invited, disabled), `time_zone`, `active_persona_id uuid null` references `people`, `last_seen_at`, `deleted_at`.
- `people`: the 18 KB personas plus any future person. `code`, `display_name`, `email` (example.com), `organisation_name`, `job_title`, `platform_side` ('vendor' or 'client'), `auth_user_id uuid null unique` references `users`, `deleted_at`. All "who" columns in domain tables (owner, assignee, author, approver, reviewer, reporter, created_by) reference **people.id**, so seeded history works without logins. `audit_log` stores both `actor_user_id` (real account) and `acting_person_id` (persona), because of persona switching.
- `project_members`: `person_id`, role CHECK in (project_manager, developer, tester, designer, client_approver, client_viewer), module_restricted, phase_rights json, status, unique (project_id, person_id). Platform Admin is `users.is_platform_admin`.
- `member_module_access`, `invitations` (email, project, role, module_ids, token_hash, expires_at, accepted_at, revoked_at) as in DATA_MODEL.

### 3.2 Structure, phases, tasks (D-46, D-60)
- `clients`, `projects`, `categories`, `modules` (with the KB fields: purpose, priority, release, scope_in, scope_out, owner), `module_dependencies` (no self-dependency, unique pair), `environments`, `structure_templates`.
- `phase_instances`: columns per DATA_MODEL; `phase` CHECK in the seven names; **`status` CHECK in exactly: not_started, to_do, in_progress, under_review, blocked, completed, on_hold**; `iteration int default 1`; unique (module_id, phase, iteration); planned and actual dates; `note`, `review_on`, `blocked_on`, `blocked_reason`, `is_skipped`, `reopened_count`, `upstream_reopened`. Project-level Planning uses `module_id null`.
- `phase_events` (phase, event_date, status, note, actor) append-only.
- `exit_criteria_templates`, `exit_criteria` (`position`, `text`, `required`, `is_met`, `met_at`, `met_by`, `met_source` CHECK in manual, approval, derived, `override_reason`, evidence).
- **`tasks`** (the DATA_MODEL "activities" renamed, D-60): code, phase_instance_id, module_id (nullable for project-level tasks, KB `PROJECT`), title, description, assignee_id, reviewer_id, priority, status (same seven values), start_date, due_date, completed_at, est_hours, act_hours, acceptance, deliverables, note, blocker, hold_reason, review_on, blocked_on, visibility, sort_order, version. Plus `task_dependencies`, `task_events` (append-only; event type or status, actor, note, date), `task_checklist_items`, and `task_requirements` is NOT a table: express task-to-requirement as `artifact_links` (see 3.3).
- `milestones`.

### 3.3 Artifacts and traceability (D-60)
- Generic `artifacts` with `type` CHECK in: business_requirement, nonfunctional_requirement, requirement, user_story, stakeholder_input, design_element, implementation_item, test_case, test_run, defect, build, pull_request, release, incident, change_request, document, file, link, design_file. Fields per DATA_MODEL (`key` unique per project and type, `code` for the KB id, `status` text (type specific, not constrained), `priority`, `severity`, `owner_id`, `data jsonb`, `visibility`, `origin`, `current_version_id`, `external_ref`, `version`, `archived_at`). Add a generated `search_vector tsvector` on title and key.
- `artifact_versions` (immutable): per DATA_MODEL plus `content_markdown text` for Markdown and editor documents and `change_note`.
- `artifact_links` with `link_type` CHECK covering ARCHITECTURE Appendix B plus what the KB needs: derived_from, satisfied_by, implemented_by, verifies, executed_in, raised_by, fixes, released_in, caused_by, blocks, depends_on, documents, **covers** (task or story to requirement) and **included_in** (module or requirement to release). Unique (from, to, type); a trigger or constraint ensures both artifacts share the same `project_id`.
- `document_chunks`: `artifact_version_id`, `project_id`, `module_id`, `heading_path text`, `chunk_index`, `text`, `visibility`, generated `search_vector` (`to_tsvector('english', ...)`) used by Copilot and library search.

### 3.4 Approvals
`approval_requests` (status CHECK: pending, approved, acknowledged, rejected, invalidated, withdrawn; kind: approval, acknowledgment, internal_review; pinned `artifact_version_id` nullable; `visibility`; `requested_at`, `decided_at`, `note`, `invalidated_reason`), `approval_approvers`, `approval_decisions`. The KB approval actions (Pending, Approved, Acknowledged, Invalidated) must map without loss.

### 3.5 Collaboration, feeds, audit
`comments` (+ `comment_mentions`), `notifications`, `notification_preferences`, `activity_events` (append-only, visibility, deep link), `audit_log` (append-only, **no bypass**): actor_user_id, acting_person_id, action, entity_type, entity_id, before, after, reason, request_id, ip, user_agent.

### 3.6 Alerts and progress
`alert_rule_configs` (project_id, rule_key, enabled, params), `alerts` (fingerprint, status CHECK open, acknowledged, snoozed, resolved, severity CHECK low, medium, high, shared_with_client, client_text, ai_text, assigned_to, snoozed_until, clear_streak, resolved_reason; partial unique index on (project_id, fingerprint) where status <> 'resolved'), `alert_events` (append-only lifecycle log), `progress_snapshots`.

### 3.7 Governance tables (D-60, dedicated)
`risks` (+ `risk_modules`), `decisions`, `budget_lines`, `meeting_records` (+ `meeting_participants`), `slo_measures`, `maintenance_requests`. All default `visibility = 'internal'`; budget, risks and meetings must never default to shared. Releases, change requests, incidents and pull requests are artifacts (3.3); `release_modules` is expressed through `included_in` links.

### 3.8 Documents, AI, platform
`document_templates`, `generation_jobs`, `copilot_conversations`, `copilot_messages`, `app_settings` (key text primary key, value jsonb), `seed_runs` (id, started_at, finished_at, stats jsonb, unparsed_rows jsonb). Insert exactly one row: `app_settings('demo_date','"2026-12-11"')`. Provide `function app_demo_date() returns date stable` reading it.

## 4. Security (migration 0011)
1. `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` on **every** table in `public`, with **no policies**.
2. `REVOKE ALL ON ALL TABLES, SEQUENCES, FUNCTIONS IN SCHEMA public FROM PUBLIC, anon, authenticated;` and `ALTER DEFAULT PRIVILEGES` so future objects are also not granted to those roles. Do not grant anything to `anon` or `authenticated`.
3. The backend will connect as a server role through the Supabase pooler, so RLS is the second lock, not the primary one. State this in `backend\supabase\README.md`.
4. All helper functions created by you: `SECURITY INVOKER` unless a reset function truly needs more; set `search_path` explicitly on every function.
5. Run the Supabase security advisors (via MCP) after applying and fix or explain every finding.

## 5. Triggers (migration 0012)
- `set_updated_at()` on all mutable tables; `bump_version()` on editable tables (increment `version` on UPDATE).
- **Append-only:** `audit_log` rejects UPDATE, DELETE and TRUNCATE always. `artifact_versions`, `phase_events`, `task_events`, `activity_events`, `alert_events` reject UPDATE and reject DELETE/TRUNCATE unless `current_setting('app.reset_mode', true) = 'on'` (set with `set_config('app.reset_mode','on', true)` inside the future reset transaction only). Document this exception in the README; it exists so that "Reset demo data" can work.
- Soft consistency triggers: `artifact_links` same-project check; a `shared` comment cannot be a reply to an `internal` parent; `alerts`, `phase_instances` and `tasks` `project_id` must match their parent's.
- Do NOT auto-create phases or criteria by trigger; the service layer and importer do it. Provide a view `v_modules_without_seven_phases` for verification.

## 6. Indexes and full-text search (migration 0013)
Index every foreign key. Add: (project_id, module_id) on phase_instances and tasks; (status, due_date) on tasks; (project_id, status, severity) on alerts; (project_id, visibility, updated_at) on feeds; link indexes on from, to, type; (project_id, type, status) on artifacts. Full-text: generated `tsvector` columns with GIN indexes on `document_chunks.text`, `comments.body`, `tasks` (title and description), and `artifacts` (title, key). Use the `'english'` configuration with generated stored columns.

## 7. Prisma
- Create `backend\prisma\schema.prisma` matching the database exactly (model names singular PascalCase mapped with `@@map` to the snake_case plural tables; text-with-CHECK columns as `String`; `Json` for jsonb; tsvector columns as `Unsupported("tsvector")`; relations with explicit `onDelete`). Use the version of Prisma compatible with Node 24.
- Validate with `prisma validate` and `prisma format` using a dummy `DATABASE_URL` set only in the shell session. Do NOT create `.env`. Do not run `db pull`, `migrate` or `db push`: migrations are the SQL files (D-81). The real `DATABASE_URL` is not available yet; note that a `db pull` comparison is deferred to step 4.
- Make `npm run build` in `backend` still pass.

## 8. Verification script (required)
Create `backend\supabase\tests\schema_checks.sql` (and run it through MCP, inside a transaction that is rolled back) proving:
1. All tables in `public` have RLS enabled and zero policies; `anon` and `authenticated` have no privileges on any table, sequence or function.
2. Inserting a task or phase with status `in_review` or `done` fails; all seven valid statuses succeed.
3. A second `phase_instances` row with the same (module, phase, iteration) fails; `exit_criteria.met_source = 'banana'` fails.
4. `UPDATE` and `DELETE` on `audit_log` fail; `UPDATE` on `artifact_versions` fails; `DELETE` on `task_events` fails unless `app.reset_mode` is on.
5. A cross-project `artifact_links` insert fails; a duplicate non-resolved alert fingerprint fails, and a duplicate for a resolved alert succeeds.
6. `app_demo_date()` returns 2026-12-11.
7. The generated `search_vector` columns exist and `to_tsquery` against them runs.
8. A list of every table with row counts (all zero except `app_settings` = 1).
Also write `backend\supabase\README.md`: purpose of each migration, how to rebuild an empty Supabase project from the repo, how to run the checks, the append-only reset exception, and the backend-role note.

## 9. Acceptance criteria
- S1. All migrations exist as files, are applied in order, and match what is in Supabase (list applied versions).
- S2. The schema contains every table in section 3 (provide a table-by-table checklist) with the specified checks.
- S3. Section 8 checks all pass (paste the summarised results).
- S4. Security advisors have no unexplained findings; RLS enabled everywhere with no policies; anon and authenticated have no privileges.
- S5. `prisma validate` passes; backend builds.
- S6. No data rows except `app_settings.demo_date`; no `.env` files; no secrets in the repo (search and report).
- S7. Every KB entity type you inspected in step 1 has a destination table and column mapping. Provide `docs\KB_MAPPING.md`: for each KB file and record field, the target table.column, the transformation needed (status strings, date formats, visibility defaults) and anything that does NOT fit, with a proposal. This is the contract for step 4.
- S8. Report every deviation from this prompt and every contradiction with DATA_MODEL or the KB.

## 10. Report
Use the mandatory format from `HELIUM_RULES.md`. Include the table-by-table checklist, the migration list, the advisor results, and `KB_MAPPING.md` highlights. Update `docs\BUILD_LOG.md`. End with "Step 03 complete. Waiting for approval."
