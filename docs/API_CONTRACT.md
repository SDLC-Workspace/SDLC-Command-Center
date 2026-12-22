# API_CONTRACT.md — SDLC Command Center Read APIs (Step 5B)

Authoritative contract between the Fastify backend (`backend/openapi/openapi.json`) and the React frontend (`frontend/src/api/schema.d.ts`, generated via `npm run api:types`).

## Global rules
- **Auth:** All routes except `GET /api/v1/health` require a verified Supabase Bearer JWT (ES256 JWKS) mapped through `account_allowlist` to `effectiveIdentity` (Step 5A).
- **Visibility (`D-20`):** All reads run through `backend/src/modules/identity-access/scoped.ts`. Client roles (`client_approver`, `client_viewer`) see `visibility = 'shared'` rows and `shared_with_client = true` alerts (redacted `client_text`, generic fallback `"Shared delivery notice — contact your project manager for details."`). Direct fetch of an internal item by ID returns **404** (no existence leak). Route-level role denials return **403**.
- **Module restriction:** Members with `module_restricted = true` see only modules listed in `member_module_access` everywhere (structure, dashboards, lists, detail endpoints returning **404** for other modules).
- **Pagination:** List endpoints support cursor pagination (`?limit=50` default, max `200`, `?cursor=...`), returning `{ items, nextCursor, reason? }`.
- **No invented data:** Tabs/endpoints with zero KB rows return `{ items: [], reason: 'no_data' }` (or `'no_shared_items'` for client roles).
- **Progress rounding (`D-57`):** Computed dynamically via `calc.ts` + `public.app_demo_date()` (`2026-12-11`), returned to **1 decimal place** (plus `projectProgressExact` on project dashboard for reconciliation).
- **Error envelope:** `{ error: { code, message, details, requestId } }`; `x-request-id` echoed on every response.
- **ID format:** `:id` accepts either UUID or canonical KB `code` (e.g., `PR-001`, `CL-001`, `HOME`, `CONT-P2`, `AL-004`, `PCW-BUD-001`).

---

## Endpoints

### System & Identity (Steps 2 & 5A)
| Method & Path | Purpose | Roles / Visibility | Key Fields | Consumer | KB Source |
|---|---|---|---|---|---|
| `GET /api/v1/health` | Liveness check | Public | `status, service, demoDate, timestamp` | Shell / ops | `app_settings.demo_date` |
| `GET /api/v1/me` | Effective identity & memberships | All allow-listed | `user, persona, memberships[], isPlatformAdmin, canSwitchPersona, actingAs, uiMode, demoDate` | AuthProvider, Sidebar, TopBar | `account_allowlist, users, people, project_members` |
| `GET /api/v1/me/personas` | Switchable personas | `canSwitchPersona` only (`403` else) | `personas[]` (18) | PersonaSwitcherMenu | `people, project_members` |
| `POST /api/v1/me/persona` | Switch or clear `active_persona_id` | `canSwitchPersona` only (`403` else) | body `{ personCode: string \| null }`, audited to `audit_log` | PersonaSwitcherMenu, Banner | `users, audit_log` |

### Read Endpoints (Step 5B — 29 routes)
| Method & Path | Purpose | Roles / Visibility | Key Fields | Consumer Screen/Tab | KB Source & Gaps |
|---|---|---|---|---|---|
| `GET /api/v1/home` | Cross-project Home dashboard | All roles; clients see shared counts/activity & `openAlerts: null` | `demoDate, stats, attention[], projects[], upcomingDeadlines[], recentActivity[]` | S00 Home | `projects (1 detailed + 3 stub), modules, phases, criteria, tasks (95 internal), alerts (7), approvals (64), activity_events (587)` |
| `GET /api/v1/projects/:id/structure` | Sidebar tree | All project roles; `module_restricted` filtered; client `alertCount: 0` | `project, categories[].modules[]` (progress, statusRollup, currentPhase, flags) | Sidebar | `categories (4), modules (10), phase_instances (70)` |
| `GET /api/v1/projects/:id/dashboard` | Project aggregate dashboard | All project roles; client counts shared-only | `stats, phaseWiseProgress[], categoryRollups[], delayedPhases[], grid[], topAlerts[], deadlines[], recentActivity[], permissions` | S06 Project dashboard | Same as Home + `exit_criteria (280)` |
| `GET /api/v1/projects/:id/workspace` | Project-level Planning workspace | All project roles; client sees shared docs/releases only | `planningPhase, documents[], releases[], permissions, isClientView` | S07 Project workspace | `PROJECT-P1`, project-level `document` (19; 2 internal excluded for clients), `release` (5) |
| `GET /api/v1/categories/:id/dashboard` | Category roll-up dashboard | All project roles; `404` if restricted hides all modules | `category, project, progress, moduleCount, modules[]` | S08 Category dashboard | `categories, modules` |
| `GET /api/v1/clients` | Client directory | Platform Admin (no persona) only (`403` else) | `items[]` (3 clients, `projectCount, projects[]`) | S03 Client list | `clients (3: 1 active + 2 stub)` |
| `GET /api/v1/clients/:id/dashboard` | Client dashboard | Platform Admin (no persona) only (`403` else) | `client, projects[]` (with progress for non-stub) | S04 Client dashboard | `clients, projects` |
| `GET /api/v1/projects/:id/members` | Project members directory | Delivery team only (`403` for clients) | `items[]` (18) | S25 Members | `project_members (18), people (18)` |
| `GET /api/v1/modules/:id/overview` | Module overview | All project roles; `404` if restricted; clients see shared `recentActivity`, no member `email`/`phases` | `demoDate, isArchived, module (7 phases, progress/health), dependencies[], alerts[], documents[], members[], recentActivity[], permissions` | S09 Module overview | `modules (archived_at), phase_instances, module_dependencies (16), alerts, documents, project_members, tasks, activity_events` |
| `GET /api/v1/modules/:id/phases` | 7 SDLC phases summary | All project roles; `404` if restricted | `phases[]` (progress or Maintenance health, criteria/task counters, flags) | S09 / S10 phase strip | `phase_instances, exit_criteria, tasks` |
| `GET /api/v1/phases/:id` | Phase workspace header | All project roles; `availableTabs` hides internal tabs for clients | `id, phase, status, dates, criteriaMet/Total, approvalBanner, availableTabs[], permissions` | S10 shell | `phase_instances, exit_criteria, approval_requests` |
| `GET /api/v1/phases/:id/tasks` | Phase tasks (paginated) | All project roles; **all 95 KB tasks are `internal` → clients get `[]` (`no_shared_items`)** | `items[], nextCursor, reason` | S10 Tasks tab (`D-90`) | `tasks (95)` |
| `GET /api/v1/phases/:id/criteria` | Exit criteria checklist | All project roles | `items[]` (4 per module phase), `reason` | S10 Exit criteria tab | `exit_criteria (280)` |
| `GET /api/v1/phases/:id/milestones` | Milestones + timeline union | All project roles; visibility filtered | `items[]` (`14` milestones: `M01`/`M02` phase-scoped on `PROJECT-P1`, `M03`–`M14` project-level), `timeline[]` (union of milestones + phase planned start/end + release dates), `reason` (`phaseMilestonesResponseDto`) | S10 Planning Timeline | `milestones (14)` from `PCW-TML-001`, `phase_instances`, `artifacts(release)` |
| `GET /api/v1/phases/:id/documents` | Phase documents | All project roles; visibility filtered | `items[], reason` | S10 Deliverables / SRS / Specs | `artifacts(type='document')` (52 module-level) |
| `GET /api/v1/phases/:id/approvals` | Approvals + history | All project roles; visibility filtered (58 shared / 6 internal) | `items[].{approvers[], decisions[]}, reason` | S10 Approvals tab | `approval_requests (64), approvers (64), decisions (59)` |
| `GET /api/v1/phases/:id/comments` | Threaded comments | All project roles; visibility filtered (11 shared / 13 internal) | `items[]` (`parentCommentId`), `reason` | S10 Discussion tab | `comments (24)` |
| `GET /api/v1/phases/:id/history` | Phase status history | Team only (clients get `[]`, `no_shared_items`) | `items[], reason` | S10 History tab | `phase_events (136)` |
| `GET /api/v1/phases/:id/environments` | Dev/Staging/Prod URLs | All project roles | `items[], reason` | S10 Dev/Deployment Environments | **Empty in KB (`no_data`)** |
| `GET /api/v1/phases/:id/monitoring` | Maintenance SLO measures | Delivery team only (`403` for clients) | `items[], reason` | S10 Maintenance Monitoring | `slo_measures (7)` |
| `GET /api/v1/phases/:id/artifacts?type=` | Artifacts by type (paginated) | All roles; internal types return `[]` (`no_shared_items`) to clients | `items[], nextCursor, reason` | S10 phase-specific tabs | `requirement (62), user_story (33), design_element (49), test_case (50), defect (18), pull_request (40), release (5, project-matched), change_request (5, module-matched), incident (2)` |
| `GET /api/v1/modules/:id/coverage` | Req-to-test coverage | All roles; clients see `coverageStatus: 'N/A'` & null internal counts | `items[]` (`Covered`, `Gap`, `Not due yet`, `N/A`) | S10 Testing Coverage | `requirement (62), artifact_links(verifies, covers)` |
| `GET /api/v1/projects/:id/risks` | Risk register | Delivery team only (`403` for clients) | `items[]` (10 risks + linked modules) | S07 / S10 Risks | `risks (10), risk_modules (19)` |
| `GET /api/v1/projects/:id/budget` | Budget lines | Delivery team only (`403` for clients) | `totalBudgetUsd, items[]` (8) (`projectBudgetResponseDto`) | S10 Planning Budget | `budget_lines (8)` |
| `GET /api/v1/projects/:id/meetings` | Project-level stakeholder meetings | All project roles; client sees **9 shared** only, team sees **11** | `items[].{code, title, meetingDate, kind, summary, actions, visibility, participants[]}, reason` (`projectMeetingsResponseDto`) | S07 / Stakeholder inputs (project-level) | `meeting_records (11)`, `meeting_participants (58)` — **not scoped to modules** |
| `GET /api/v1/artifacts/:id` | Artifact detail + links + versions | Visibility filtered; **`404`** for internal/unallowed IDs | `fields, linksIn[], linksOut[], versions[], commentCount, permissions` | S10 Requirement detail / S17-like | `artifacts (351), artifact_links (336), artifact_versions (175)` |
| `GET /api/v1/artifacts/:id/versions/:n` | Markdown content for version | Visibility filtered; **`404`** for internal/unallowed IDs | `contentMarkdown, versionLabel, effectiveDate` | S18 Viewer / SRS | `artifact_versions (175)` |
| `GET /api/v1/projects/:id/library` | Document & artifact library | Visibility & module filtered; paginated (`type, phase, module, status, visibility, origin`) | `items[].{origin, ...}, nextCursor, reason` | S20 Document library | `artifacts (351: 234 shared, 117 internal)` |
| `GET /api/v1/projects/:id/alerts` | Project alerts (filters) | Clients see only `shared_with_client = true` (2) with redacted `clientText` | `items[], nextCursor, reason` | S19 Alerts | `alerts (7: 6 open/ack/snoozed, 1 resolved)` |
| `GET /api/v1/alerts/:id` | Alert detail + event history | Clients get **`404`** on unshared; redacted + `events: []` on shared | `alert, events[], permissions` | S19 Alert detail | `alerts (7), alert_events (17)` |

---

## Ambiguous / unmapped KB notes (open for Claude review)
1. **Tasks visibility:** All 95 seeded tasks are `internal` (`0` shared). Client roles currently receive `[]` (`no_shared_items`). Confirm whether some high-level tasks should be flagged `shared` in a future data migration or stay strictly internal.
2. **Redacted alert copy:** Both `shared_with_client = true` alerts (`AL-002`, `AL-004`) have `client_text = NULL` in the KB. Per user choice, API serves generic redacted copy `"Shared delivery notice — contact your project manager for details."`.
3. **Maintenance requests (`maintenance_requests`, 4 rows):** Exist in Postgres (`visibility = 'internal'`), not explicitly listed in Step 5B §5 endpoints; can be added under `/phases/:id/artifacts` or a dedicated `/projects/:id/maintenance-requests` route in Step 6/7 if needed.
4. **Meeting records (`meeting_records`, 11 rows) & Decisions (`decisions`, 11 rows):** Exist in Postgres; not requested in Step 5B §5 endpoints — expose when S07/workspace needs them.
5. **Empty-tab mappings:** `"Stakeholder inputs"` (`stakeholder_input`), `"Resources"` (no dedicated table — derived from `project_members`), `"Design gallery"` (`design_file` / uploaded images), `"Implementation items"` (`implementation_item`), `"Test runs"` (`test_run`), `"Builds"` (`build`), `"Environments"` (`environments`), and `"Milestones"` (`milestones`) have `0` seeded rows in the KB and return `no_data`.

---

## Figma screens and tabs versus data

| Screen / Tab | API Endpoint(s) | Status | Notes / What is missing |
|---|---|---|---|
| S00 Home dashboard | `GET /home` | `full` | 1 detailed + 3 stub projects; client sees shared-only counts |
| S01 Login | Supabase Auth + `GET /me` | `full` | Built in Step 5A (Microsoft removed per `D-74`) |
| S02 Accept invitation | *(Step 7)* | `no data` | Deferred to Step 7 (`D-93`) |
| S03 Client list | `GET /clients` | `full` | Admin only (3 clients) |
| S04 Client dashboard | `GET /clients/:id/dashboard` | `full` | Admin only |
| S06 Project dashboard | `GET /projects/:id/dashboard`, `/structure` | `full` | Exact Step 4 metrics (`73.8`, grid, alerts, activity) |
| S07 Project workspace | `GET /projects/:id/workspace`, `/risks` | `partial` | `PROJECT-P1`, 19 docs, 5 releases, 10 risks present; `decisions`/`meetings` read endpoints not in 5B |
| S08 Category dashboard | `GET /categories/:id/dashboard` | `full` | 4 categories with exact roll-ups |
| S09 Module overview | `GET /modules/:id/overview`, `/phases` | `full` | 10 modules, 7 phases each, Maintenance health |
| S10 Planning / Scope & goals | `/phases/:id/documents` | `full` | Module `scope_and_plan.md` docs |
| S10 Planning / Timeline & milestones | `/phases/:id/milestones` | `full` | `14` milestones (`M01`–`M14` from `PCW-TML-001`) + phase planned dates + release dates union |
| S10 Planning / Budget | `GET /projects/:id/budget` | `full` | Project-level only (8 internal budget lines) |
| S10 Planning / Feasibility | `/phases/:id/documents` | `partial` | Project-level `PCW-PLN-003` doc exists; no per-module feasibility doc |
| S10 Planning / Resources | `GET /projects/:id/members` | `partial` | 18 project members exist; no hour-allocation breakdown table |
| S10 Planning / Deliverables | `/phases/:id/documents` | `full` | Phase documents |
| S10 Analysis / Stakeholder inputs | `/phases/:id/artifacts?type=stakeholder_input` & `/projects/:id/meetings` | `partial` | `0` module-scoped `stakeholder_input` rows; `11` project-level `meeting_records` (9 shared, 2 internal) exposed via `GET /projects/:id/meetings` without guessing module links |
| S10 Analysis / Requirements register | `/phases/:id/artifacts?type=requirement` | `full` | 62 FRs (+ 8 BR, 8 NFR project-level) |
| S10 Analysis / Requirement detail | `GET /artifacts/:id` | `full` | Links in/out, versions, comment count |
| S10 Analysis / SRS | `/phases/:id/documents`, `/artifacts/:id/versions/:n` | `full` | Full Markdown on version 1 |
| S10 Analysis / Tasks (`D-90`) | `/phases/:id/tasks` | `full` | 95 tasks (all `internal`; clients see empty `no_shared_items`) |
| S10 Analysis / Exit criteria | `/phases/:id/criteria` | `full` | 280 criteria (4 per module phase) |
| S10 Analysis / Discussion | `/phases/:id/comments` | `full` | 24 threaded comments (11 shared / 13 internal) |
| S10 Analysis / Approvals | `/phases/:id/approvals` | `full` | 64 approvals (58 shared / 6 internal) |
| S10 Analysis / History | `/phases/:id/history` | `full` | 136 phase events (team only) |
| S10 Design / Design gallery | `/phases/:id/artifacts?type=design_file` | `no data` | 0 uploaded image/Figma link rows in KB |
| S10 Design / Architecture & data | `/phases/:id/documents` | `full` | Design specs + project `PCW-ARC-001/002` |
| S10 Design / Design elements & traceability | `/phases/:id/artifacts?type=design_element` | `full` | 49 design elements with `satisfied_by` links |
| S10 Development / Implementation | `/phases/:id/artifacts?type=implementation_item` | `no data` | 0 `implementation_item` rows (notes exist in documents) |
| S10 Development / Code & builds | `/phases/:id/artifacts?type=pull_request` | `partial` | 40 mock PRs; 0 `build` rows |
| S10 Development / Dev environment | `/phases/:id/environments` | `no data` | 0 KB environment URLs |
| S10 Testing / Test plan & cases | `/phases/:id/artifacts?type=test_case` | `full` | 50 internal test cases + test plan docs |
| S10 Testing / Test runs & reports | `/phases/:id/artifacts?type=test_run` | `no data` | 0 `test_run` rows in KB |
| S10 Testing / Defects | `/phases/:id/artifacts?type=defect` | `full` | 18 internal defects |
| S10 Testing / Coverage matrix | `GET /modules/:id/coverage` | `full` | Derived from `verifies`/`covers` links |
| S10 Testing / UAT | `/phases/:id/approvals` | `partial` | UAT approval records exist; no separate UAT checklist table |
| S10 Deployment / Releases | `/phases/:id/artifacts?type=release` | `full` | 5 project releases matched via `targetReleaseCode` |
| S10 Deployment / Checklist | `/phases/:id/criteria` | `full` | 4 criteria per deployment phase |
| S10 Deployment / Environments | `/phases/:id/environments` | `no data` | 0 KB environment URLs |
| S10 Deployment / Release notes | `/phases/:id/documents` | `full` | Release notes docs where present |
| S10 Maintenance / Incidents | `/phases/:id/artifacts?type=incident` | `full` | 2 internal incidents |
| S10 Maintenance / Change requests | `/phases/:id/artifacts?type=change_request` | `full` | 5 internal CRs |
| S10 Maintenance / Monitoring & health | `GET /phases/:id/monitoring` | `full` | 7 internal SLO measures + Maintenance health |
| S10 Maintenance / Release history | `/phases/:id/artifacts?type=release` | `full` | 5 releases |
| S18 Viewer / Compare | `GET /artifacts/:id/versions/:n` | `partial` | Version 1 Markdown present; multi-version diff needs Step 7/9 edits |
| S19 Alerts & Alert detail | `GET /projects/:id/alerts`, `/alerts/:id` | `full` | 7 alerts (2 shared with redacted fallback) |
| S20 Document library | `GET /projects/:id/library` | `full` | 351 artifacts with filters |
| S21 Copilot | *(Step 8)* | `no data` | Deferred to Step 8 |
| S22 Notifications | *(Step 7)* | `no data` | Deferred to Step 7 (`notifications = 0`) |
| S23 Search | *(Step 7)* | `no data` | FTS indexes ready; search API in Step 7 |
| S24 Generate document | *(Step 9)* | `no data` | Deferred to Step 9 |
| S25 Members / Invitations | `GET /projects/:id/members` | `partial` | 18 members full; invitations deferred to Step 7 |
| S26 Templates | *(Step 9)* | `no data` | `document_templates = 0` (`exit_criteria_templates = 28`) |
| S27 Audit log | *(Step 7)* | `no data` | Table live; read API in Step 7 |
| S28 Settings | *(Step 7)* | `no data` | `app_settings.demo_date` live; UI in Step 7 |
| S29 Error pages (403/404/500/offline) | Frontend | `full` | 403 implemented in Step 5A; 404/500/offline in Step 6 |


---

## Step 7A — Write & Collaboration Endpoints (`45` OpenAPI paths total)

- **Write rate limit:** `60` requests/minute/authenticated user (`hook: 'preHandler'`, keyed on `realIdentity.userId`).
- **Optimistic concurrency:** Mutating endpoints require row `version` (mismatch returns HTTP `409` `{ error: { code: "version_conflict", details: { currentVersion, current } } }`).
- **Workflow violations:** HTTP `422` `{ error: { code: "workflow_rule_violation", details: { rule, ... } } }`.
- **Business date:** `public.app_demo_date()` (`2026-12-11`); timestamps use real UTC `now()`.
- **Library fix:** `GET /api/v1/projects/:id/library` now filters strictly to `document`, `file`, `link`, `design_file` (**`71` team / `69` client**; non-doc `?type=` returns `400`).

| Method & Path | Access | Notes |
|---|---|---|
| `PATCH /api/v1/tasks/:id/status` | `task.update` (own phase, PM, Admin; clients never; internal task returns `404` for clients) | Full D-46 transitions; `Completed` needs `note`; `Blocked` needs `blocker`; `On Hold` needs `holdReason`; `Completed → In Progress` needs `reason`; incomplete dependency returns `422 dependency_incomplete` unless `confirmOverlap: true` |
| `POST /api/v1/criteria/:id/toggle` | `criterion.toggle` | `kind === 'manual'` only (`422 criterion_not_manual` otherwise); untick on `completed` phase returns `422 phase_completed` |
| `GET /api/v1/artifacts/:id/comments` | Scoped view (`404` on internal/restricted for clients) | Threaded comments with `isDeleted`, redacted `body: ""` when deleted, and action flags |
| `GET /api/v1/alerts/:id/comments` | Scoped view (`404` on unshared alert for clients) | Same threaded DTO |
| `POST /api/v1/phases/:id/comments` | `comment.create` | Clients forced `shared`; team default `internal`; reply inherits parent visibility (`422 visibility_mismatch` if shared under internal); `@[Name](personCode)` validated against thread visibility + creates `comment_mentions` & `notifications` (`type: 'mention'`) |
| `POST /api/v1/artifacts/:id/comments` | `comment.create` (`404` if hidden) | Same rules as phase comments |
| `POST /api/v1/alerts/:id/comments` | `comment.create` (`404` if unshared) | Same rules as phase comments |
| `PATCH /api/v1/comments/:id` | Author only (`403` otherwise) | Requires `version`; sets `edited_at`; re-validates mentions |
| `DELETE /api/v1/comments/:id?version=N` | Author, PM, or Platform Admin (no persona) | Soft delete; body returned redacted `""` with `isDeleted: true` |
| `POST /api/v1/comments/:id/resolve` | Thread author or team | Sets `resolved_at` |
| `POST /api/v1/comments/:id/unresolve` | Thread author or team | Clears `resolved_at` |
| `GET /api/v1/mentionables?targetType=&targetId=&visibility=` | Scoped (`403` if client asks `internal`) | Only active members who can see the thread; `email: null` for clients |
| `POST /api/v1/admin/reset-demo` | Platform Admin without persona only (`403` otherwise) | Body `{ confirmation: "RESET" }`; returns `202` background job (single-flight lock; `409` if already running) |
| `GET /api/v1/admin/reset-demo/status` | Platform Admin without persona only (`403` otherwise) | Poll `{ jobId, status, startedAt, finishedAt, error, reconciliation, businessChecksum }` |

## Step 7B Endpoints — Phase Transitions, Approvals, Document Versions, Alerts Lifecycle & Rules Engine (`57` OpenAPI paths total)

- **Write rate limit:** `60`/min/authenticated user (`hook: 'preHandler'`) on all mutating routes.
- **Doc-per-phase mapping (derived from seeded KB `artifacts`):** `DOC-{MOD}-P{1..4}-01` (`P1`: 10, `P2`: 10, `P3`: 10, `P4`: 9, `P5`: 6, `P6`: 4, `P7`: 3). New approval requests pin the current version of that phase's `DOC-{MOD}-P{N}-01` (or phase-level `artifact_version_id: null` when none exists).

| Method & Path | Access | Notes |
|---|---|---|
| `POST /api/v1/phases/:id/transition` | `phase.transition` (PM/Admin or own phase; override requires PM/Admin) | Body `{ to, version, reason?, confirmOverlap?, override? }`; soft gating `422 gating_overlap`; approval phases enter `under_review` only via `/approvals`; internal phases check criteria (`422 criteria_unmet`) unless `override: true` + `reason`; reopen increments `reopened_count` and sets `upstream_reopened = true` on later phases |
| `POST /api/v1/phases/:id/approvals` | PM or Platform Admin (no persona) | Body `{ note?, requiredRule?, requiredCount? }`; requires all non-approval required criteria met; `kind: 'approval'` (Analysis/Design/Testing, `any_one`/`1`) or `'acknowledgment'` (Planning/Deployment, default `all`, 1 PM + 1 Client Approver); moves phase to `under_review` |
| `POST /api/v1/approvals/:id/decision` | Designated approver persona only (**Admin without persona refused `403`, D-99**) | Body `{ decision: 'approve'\|'reject', comment?, version }`; reject requires `comment`; `409 approval_not_pending` if not pending; satisfied approval meets criterion (`met_source = 'approval'`) and completes phase when all criteria met |
| `POST /api/v1/approvals/:id/withdraw` | Requester, PM, or Admin | Body `{ version?, reason? }`; returns phase to `in_progress` if no other pending approval remains |
| `POST /api/v1/artifacts/:id/versions` | Edit phase content | Body `{ contentMarkdown, changeNote, version }`; creates immutable `artifact_versions` row, updates `current_version_id`, rebuilds `document_chunks`, invalidates approved/acknowledged approvals on older (or NULL-pinned) versions in the **same transaction**, un-meets approval criterion, sets phase to `under_review`, flags later phases `upstream_reopened = true`, notifies approvers |
| `POST /api/v1/alerts/:id/acknowledge` | Delivery team (`alert.lifecycle`, clients `404`/`403`) | `open → acknowledged`; writes `alert_events` (`acknowledged`) + audit log |
| `POST /api/v1/alerts/:id/snooze` | Delivery team (`alert.lifecycle`) | `open`/`acknowledged → snoozed`; requires future `snoozedUntil > demoDate` |
| `POST /api/v1/alerts/:id/assign` | Delivery team (`alert.lifecycle`) | Requires active vendor `personId` (exposed as `personId` on `GET /projects/:id/members`) |
| `POST /api/v1/alerts/:id/resolve` | Delivery team (`alert.lifecycle`) | `open`/`acknowledged`/`snoozed → resolved` (`resolved_reason = 'user'`) |
| `POST /api/v1/alerts/:id/reopen` | Delivery team (`alert.lifecycle`) | `resolved`/`snoozed → open` |
| `POST /api/v1/alerts/:id/share` | PM or Admin (`alert.share`) | Requires safe `clientText`; sets `shared_with_client = true` |
| `POST /api/v1/alerts/:id/unshare` | PM or Admin (`alert.share`) | Clears `shared_with_client` and `client_text` |
| `POST /api/v1/projects/:id/alerts/evaluate` | PM or Admin only | Runs deterministic rules engine (`D-110`: `R06`/`R07`/`R09` default disabled); returns `{ created, reopened, autoResolved, evaluatedRuleKeys, candidatesFound }` |

## Step 7C Endpoints — Notifications, Search, Audit Log, Settings (`65` OpenAPI paths total)

| Method & Path | Access | Notes |
|---|---|---|
| `GET /api/v1/notifications?filter=all\|unread\|mentions&limit=&cursor=` | Authenticated (effective `persona.id` only) | Empty `{ hasPersona: false, items: [], unreadCount: 0 }` when Platform Admin has no active persona |
| `GET /api/v1/notifications/unread-count` | Authenticated (effective `persona.id`) | `{ hasPersona, unreadCount, hasUnread }` (polled every `15s` while tab visible) |
| `POST /api/v1/notifications/:id/read` | Owner persona only (`404` otherwise) | Sets `read_at` and returns updated `unreadCount` |
| `POST /api/v1/notifications/read-all` | Authenticated (effective `persona.id`) | Marks all unread notifications read for current persona |
| `GET /api/v1/me/notification-preferences` | Authenticated | Returns 5 toggles (`approvals`, `mentions`, `assigned_tasks`, `alerts`, `replies`), default `true` |
| `PUT /api/v1/me/notification-preferences` | Authenticated with active persona (`422` otherwise) | Upserts `channel='in_app'` preferences across all active project memberships (`demo` audit logged) |
| `GET /api/v1/search?q=&limit=` | Authenticated (`30`/min/user rate limit) | Min length `2`; parameterized `websearch_to_tsquery('english', $q)`; max `5` per group (`requirements`, `tasks`, `documents`, `comments`); plain-text `[[HL]]...[[/HL]]` highlights (HTML stripped); clients never see `tasks` or `internal` rows |
| `GET /api/v1/audit?from=&to=&actor=&projectId=&action=&limit=&cursor=` | Admin (no persona) = all projects + IP/user-agent; PM = own projects (no IP/UA); all others **`403`** | Emails masked (`a***@domain`); recursive secret/email redaction on `before`/`after`; central action label map |
| `PATCH /api/v1/me/profile` | Authenticated | Updates `users.display_name` (`2–80` chars) and `users.time_zone` (vetted IANA list) only — does not alter KB `people.display_name`; audited (`profile.update`) |
