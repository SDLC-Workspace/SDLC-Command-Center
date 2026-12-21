# KB_MAPPING.md — Contract for Step 4 Seed Importer

Maps every JSON and Markdown source inside `docs/kb/` (`PEPSICO_IBM_KNOWLEDGE_BASE`) to exact destination `table.column` targets in the Postgres schema (`backend/supabase/migrations/`). Zero silent skips: any unparsed row must be recorded in `seed_runs.unparsed_rows`.

## Global transformations
- **Statuses (`D-46`):**
  - `"Not Started"` → `not_started`
  - `"To Do"` → `to_do`
  - `"In Progress"` → `in_progress`
  - `"Under Review"` / `"In review"` → `under_review`
  - `"Blocked"` → `blocked`
  - `"Completed"` → `completed`
  - `"On Hold"` → `on_hold`
- **Visibility (`D-20`):** `"Client-visible"` → `shared`; `"Internal"` / omitted → `internal`. Budgets, risks, alerts (unless `shared: true`), defects, pull requests, and internal meetings ALWAYS default to `internal`.
- **Phase numbering catch (CRITICAL):**
  - `tasks.json` uses **1-indexed** `ph` (`1` = Planning … `7` = Maintenance) → maps directly to `phase_instances.phase_no`.
  - `modules.json.phases[].index` uses **1-indexed** (`1`..`7`) → maps directly to `phase_no`.
  - `approvals.json.p` uses **0-indexed** (`0` = Planning … `6` = Maintenance) → `phase_no = p + 1`!
  - `alerts.json.phase` uses **0-indexed** (`4` = Testing in `API-P5`) → `phase_no = phase + 1`!
- **Task code normalization:** JSON uses short codes (`T070`, `T080`, `T091`), while Markdown/traceability use `PCW-T070`. Store canonical **`PCW-T070`** in `tasks.code`; normalize lookups with or without `PCW-` prefix.
- **Dates:** ISO `YYYY-MM-DD` strings map directly to `date` columns; timestamps remain UTC `timestamptz`.

---

## 1. JSON files (`12`)

| KB File | Target Table(s) | Field Mapping & Notes |
|---|---|---|
| `99_KNOWLEDGE_BASE_INDEX/people.json` (18) | `people` | `id` → `code`, `name` → `display_name`, `org` → `organisation_name`, `title` → `job_title`, `role` → `default_role_label`, `email` → `email`; `platform_side` = `'vendor'` if `org='IBM'` else `'client'`; `auth_user_id` = `NULL`. |
| `01_CLIENTS/.../project_metadata.json` (1) | `projects` | `id` → `code` (`PR-001`), `name` → `name`, `client` → lookup `clients.code` (`CL-001`), `vendor` → `vendor_name`, `status` → lowercase (`active`), `start` → `start_date`, `target_completion` → `target_end_date`, `hypercare_end` → `hypercare_end_date`, `closure_report` → `closure_report_date`, `ibm_sponsor` / `client_sponsor` / `project_manager` → lookup `people.id`, `contract` → `contract_summary`, `budget_usd` → `budget_total_usd`, `is_sample_data = true`. |
| `01_CLIENTS/.../project_dashboard.json` | *Verification only* | **Not stored directly.** Used by Step 4 reconciliation tests (`project_progress = 73.75`, `phase_progress`, `category_progress`, `module_progress`, `status_counts`, `overdue = ["T080","T070"]`, `blocked = ["T080"]`, `open_alerts = 6`, `delayed_phases = 3`). |
| `01_CLIENTS/.../02_CATEGORIES/modules.json` (10) | `modules`, `module_dependencies`, `phase_instances` (70), `exit_criteria` (280), `artifacts` (`requirement`, `user_story`, `design_element`, `test_case`, `defect`), `artifact_links` | `id` → `code`, `name`, `category` → lookup `categories.id`, `owner` → lookup `people.id`, `priority`, `release` → `target_release_code`, `health`, `depends_on[]` → `module_dependencies`. Each `phases[]` → `phase_instances` (`index` → `phase_no`, `name` lowercased → `phase`, `status` mapped, `planned_start/end`, `actual_start/end`, `note`); `criteria[]` → `exit_criteria` (`position = 1..4`, `text`, `met` → `is_met`, `met_source = 'manual'` when met). `requirements[]` → `artifacts(type='requirement')` (`id` → `code`/`key`, `text` → `title` + `data.text`, `prio`, `br` → `artifact_links(derived_from)`, `ac` → `data.acceptance_criteria`, `added` → `data.added_on`). `user_stories[]` → `artifacts(type='user_story')` + `covers` links. `design_components[]` → `artifacts(type='design_element')` + `satisfied_by` links. `test_cases[]` → `artifacts(type='test_case')` + `verifies` links. `defects[]` → `artifacts(type='defect', visibility='internal')` + `raised_by` link to `tc` + `covers` links to `frs`. **Does not fit cleanly:** `modules[].approvers[]` (string array) → store in `modules.scope_in`? *Proposal:* store in `approval_approvers` + `project_members` lookup (and/or `projects.settings.module_approvers`). |
| `01_CLIENTS/.../04_TASKS/tasks.json` (95) | `tasks`, `task_dependencies` (69), `task_artifact_links` (61), `task_events` (310) | `id` → `code` (`PCW-` prefixed), `mod` → lookup `modules.id` (`PROJECT` → `NULL`), `ph` → `phase_instances` (`phase_no = ph`, for `PROJECT` use project-level Planning row), `title`, `desc` → `description`, `who` → `assignee_id`, `rev` → `reviewer_id`, `prio` → `priority`, `status` mapped, `start` → `start_date`, `due` → `due_date`, `done` → `completed_at`, `est` → `est_hours`, `act` → `act_hours`, `deps[]` → `task_dependencies`, `fr[]` → `task_artifact_links(link_type='covers')`, `accept` → `acceptance`, `deliv` → `deliverables`, `note`, `created` → `created_at`, `updated` → `updated_at`, `history[]` (`[date, event, actor, note]`) → `task_events`. |
| `01_CLIENTS/.../05_ACTIVITY_HISTORY/approvals.json` (64) | `approval_requests`, `approval_approvers`, `approval_decisions` | `id` → `code`, `mod` + `(p + 1)` → `phase_instance_id`, `type` → `approval_type_label` (map `kind`: `'acknowledgment'` if contains `acknowledg`, `'internal_review'` if internal/PM-only, else `'approval'`), `approver` → `approval_approvers.person_id` (and `approval_decisions` when decided), `action` → lowercase `status` (`pending`/`approved`/`acknowledged`/`invalidated`), `requested` → `requested_date`, `decided` → `decided_date`, `note`, `visibility` mapped. |
| `01_CLIENTS/.../05_ACTIVITY_HISTORY/comments.json` (24) | `comments`, `comment_mentions` | `id` → `code`, `date` → `posted_date`, `author` → `author_id`, `ref` → parse module/phase (`HOME-P2` → `phase_instance`) or task/doc → `target_type` + `target_id`, `visibility` mapped, `text` → `body`, `reply_to` → second-pass `parent_comment_id`. Extract `@Name` tokens → `comment_mentions`. |
| `01_CLIENTS/.../06_DEPENDENCIES/traceability.json` (62 FRs) | *Verification + backfill* | Used to verify `artifact_links` (`derived_from`, `covers`, `satisfied_by`, `verifies`, `raised_by`, `included_in`) and `task_artifact_links`. Note `release` (`REL-R1`) links requirement → release artifact (`included_in`). |
| `01_CLIENTS/.../07_REPORTS/alerts.json` (7) | `alerts`, `alert_events` (17) | `id` → `code`, `rule` → `rule_key`, `severity` lowercased, `ref` → `subject_ref`, `raised` → `raised_date`, `message` → `title` + `detail.message`, `next_step` → `recommended_action`, `state` lowercased → `status`, `assignee` → `assigned_to`, `shared` → `shared_with_client`, `module` → `module_id`, `phase` (`0`-indexed → `phase + 1`) → `phase_instance_id`, `ai_text`, `fingerprint = sha256(rule + ':' + ref)`. `history[]` (`[date, event, actor]`) → `alert_events`. |
| `99_KNOWLEDGE_BASE_INDEX/documents.json` (71) | `artifacts(type='document')`, `artifact_versions`, `document_chunks` | `id` → `code`/`key`, `title`, `version` → `version_label`, `author` → `owner_id`/`created_by`, `reviewer` → `data.reviewer`, `created`/`updated`, `approval` → `status` + `data.approval_note`, `scope` → `data.scope` (`project`/`module`), `path` → read full Markdown from `docs/kb/<path>` into `artifact_versions.content_markdown` (`kind='markdown_doc'`). Split headings into `document_chunks` (`heading_path`, `chunk_index`, `text`, `visibility`). Default `visibility='internal'` for budget/risk/internal docs; `shared` otherwise (check header `Visibility:`). |
| `99_KNOWLEDGE_BASE_INDEX/entity_relationships.json` (16) | *Documentation only* | Conceptual ontology; not stored as rows. |
| `99_KNOWLEDGE_BASE_INDEX/master_index.json` (646) | *Verification only* | Reconciliation checklist verifying every indexed KB item was imported. |

---

## 2. Markdown files (`197` — structured tables + document bodies)

| KB File | Target Table(s) | Parse Rule / Notes |
|---|---|---|
| `00_PLATFORM_OVERVIEW/client_directory.md` | `clients` (3), stub `projects` (3) | Pipe table `\| ID \| Client \| Industry \| Status \| Relationship owner \| Projects \| Note \|`. Mark `CL-002`, `CL-003` and `PR-002`, `PR-003`, `PR-004` with `is_stub = true`. |
| `00_PLATFORM_OVERVIEW/organization_and_team.md` | `project_members` (18) | Maps 18 `people` to `PR-001` with the 6 project roles (`project_manager`, `developer`, `tester`, `designer`, `client_approver`, `client_viewer`); Platform Admin flag set on Rachel Kim (`U01`) when linked to real admin user in Step 5. |
| `01_PROJECT_WORKSPACE/risks/PCW-RSK-001_Risk_Register.md` | `risks` (10), `risk_modules` | Pipe table `\| ID \| Risk \| Probability \| Impact \| Score \| Owner \| Mitigation \| Status \| Modules \| Raised \|`; default `visibility = 'internal'`. |
| `01_PROJECT_WORKSPACE/budget/PCW-BUD-001_Project_Budget.md` | `budget_lines` (8) | Pipe table of budget areas/planned/spent/committed USD; `visibility = 'internal'`. |
| `01_PROJECT_WORKSPACE/decisions/PCW-DEC-001_Decision_Register.md` | `decisions` (11) | Pipe table `\| ID \| Date \| Topic \| Decision \| Rationale \| Decided by \| Status \|`; `visibility = 'internal'`. |
| `01_PROJECT_WORKSPACE/decisions/PCW-CHG-001_Project_Change_Log.md` + `08_CHANGE_LOG/change_requests.md` | `artifacts(type='change_request')` (5) | Pipe table → `code`, `title`, `status`, `data.{raised, by, module, cost_usd, decision, decided, impact}`. |
| `01_PROJECT_WORKSPACE/releases/PCW-REL-002_Release_Management_Plan.md` | `artifacts(type='release')` (5) | Pipe table / release sections → `data.modules[]`, release date, status, summary. |
| `05_ACTIVITY_HISTORY/communications_and_meetings.md` | `meeting_records` (11), `meeting_participants` | `## COM-XX - Title` blocks with `\| Field \| Value \|` table (`Date`, `Kind`, `Visibility`, `Participants`), `**Summary.**`, `**Actions.**`. |
| `05_ACTIVITY_HISTORY/activity_log.md` | `activity_events` (587) | Pipe table / log lines → `event_date`, `actor_id`, `verb`, `target_type`, `target_ref`, `summary`, `visibility`. |
| Module `07_Maintenance/maintenance_report.md` & `phase_overview.md` | `slo_measures` (7), `maintenance_requests` (4), `artifacts(type='incident')` (2) | Parse dedicated pipe tables; report any unmatched rows in `seed_runs.unparsed_rows`. |
| `02_CATEGORIES/.../04_Development_Implementation/*` | `artifacts(type='pull_request')` (40) *(if present in MD)* | Mock PR rows if listed in Markdown; verify exact count in Step 4 importer report. |
| All 71 doc `.md` files listed in `documents.json` | `artifact_versions.content_markdown` + `document_chunks` | Full Markdown text stored on current version (`version_no = 1`, `version_label = documents.json.version`). |

---

## 3. Non-fitting / nuance items & proposals
1. **Task-to-Requirement links (`task_artifact_links`):** `HELIUM_STEP_03_SCHEMA.md` §3.2 noted not to create `task_requirements` and to use `artifact_links`. Because `tasks` are stored in `public.tasks` (not `public.artifacts`), `artifact_links` FKs require both ends to be `artifacts.id`. Added narrow `public.task_artifact_links` (bridges `tasks.id` ↔ `artifacts.id`) so zero orphan UUIDs exist.
2. **Module-to-Release links (`modules.target_release_code`):** Similarly, `modules` live in `public.modules` (not `public.artifacts`), so `release_modules` cannot use `artifact_links` directly without dummy artifacts. Added `modules.target_release_code` + `release` artifact `data.modules[]`.
3. **Business / NFR requirements (`BR-01..08`, `NFR-01..08`):** Parse from `PCW-REQ-001` Master SRS Markdown tables into `artifacts(type='business_requirement' | 'nonfunctional_requirement')` in Step 4 so `FR.br` links resolve cleanly.
4. **Module `approvers[]`:** Keep as `projects.settings.module_approvers` map (or resolve into `approval_approvers` per phase instance).
5. **Project-level `phase_instances`:** Create 1 project-level Planning row (`module_id = NULL`, `phase = 'planning'`, `phase_no = 1`, `code = 'PROJECT-P1'`) to host project-level tasks (`T091`, etc.).


---

## 4. Step 4 Verified Implementation Details
- **Schema location:** Bundle Zod schema lives at `backend/src/seed/schema.ts` (under `tsconfig.json` `rootDir: "src"`). Deterministic bundle output at `backend/seed/bundle/seed-bundle.json` (SHA-256 `17414ad6344e82a314e3bc81d4f077f0a0e187ca2c04ec41aeaf413d11fd7519`) + `parse-report.json`.
- **Alert state mapping:** `alerts.json` uses `state: "Assigned"` on `AL-004` and `AL-005`. Mapped to `alerts.status = 'open'` (CHECK constraint allows `open|acknowledged|snoozed|resolved`) with original `"Assigned"` preserved in `alerts.detail.kb_state` and `alert_events`.
- **Decision `DEC-01` decider split:** `PCW-DEC-001` `DEC-01` has `Decided by: "David Wilson, approved by Laura Bennett"`. Primary decider mapped to `David Wilson` (`decisions.decided_by`) and full original string appended to `decisions.rationale`.
- **`BR-01..08` & `NFR-01..08`:** Parsed exclusively from the primary definition tables in `PCW-REQ-001_Master_Software_Requirements_Specification_SRS.md` (`8` `business_requirement` + `8` `nonfunctional_requirement` artifacts); `## Business-to-functional coverage` derived summary table is intentionally not duplicated.
- **Pull requests:** Verified **40** mock PRs parsed into `artifacts(type='pull_request', visibility='internal')`.
- **Exit criteria templates (`28`):** Derived canonically (7 phases × 4 positions) by most-frequent criterion text across the 10 modules in `modules.json` (Phase 5 Testing has 2 module-specific wording overrides; 6 unique strings across the 10 modules).
- **Documents & FTS chunks:** `71` `document` artifacts (`19` project-level, `52` module-level), `175` `artifact_versions` (full Markdown on current version), `514` `document_chunks` split by Markdown heading with `heading_path` citations.
- **Comment `@mentions`:** Verified `0` `@` mentions exist in KB `comments.json`, so `comment_mentions = 0`.
- **Timestamps:** Date-only KB values become `YYYY-MM-DDT00:00:00.000Z` deterministically via `dateToUtcStartIso()` while retaining original `date` columns.

- **Milestones (Step 5C):** Parsed `14` rows (`M01`–`M14`) from `01_PROJECT_WORKSPACE/timeline/PCW-TML-001_Master_Project_Timeline.md` `## Milestones` (`Done` ×8 → `done`, `Scheduled` ×1 + `Planned` ×5 → `open`; `visibility = 'shared'` per document header; `M01`/`M02` linked to `PROJECT-P1`, `M03`–`M14` project-level with `phase_instance_id = NULL`). `M10` had KB note `"Planned (at risk: Sustainability data)"` normalized to `status = 'open'`.
