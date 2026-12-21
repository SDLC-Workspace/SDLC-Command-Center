# KB_TO_DB_AND_LIVE_DEMO_PLAN.md: Loading the PepsiCo x IBM Knowledge Base into Supabase and running it as a live demo

| Field | Value |
|---|---|
| Version | v0.1 (plan only, no code) |
| Date | 2026-12-17 |
| Depends on | `PROJECT_CONTEXT.md` v1.4, `PEPSICO_IBM_KNOWLEDGE_BASE` v1.0 (knowledge-base date 2026-12-11) |
| Status | Waiting for the user's review. **The architecture gate (D-26) is still closed: no database, backend or frontend implementation starts until `ARCHITECTURE.md` is approved.** |
| Status labels | `CONFIRMED` (user said yes) · `RECOMMENDED-PENDING` (my proposal) · `FUTURE` · `UNRESOLVED` (needs an answer) |

---

## 1. Short answer

**Yes, it is possible.** The knowledge base (KB) was generated from one structured dataset, so loading it is a seed-and-import job, not a re-typing job. On presentation day the website can read everything from the database, and the dashboards, progress, delays and alerts are calculated from that data, not typed in. People can change task statuses, comment, approve and tick exit criteria, and the numbers update.

**The honest condition is time.** Today is 2026-12-17, the feature freeze is 2026-12-29 evening and the deadline is 2026-12-31. Section 14 estimates about 22 person-days of work for the "Must" scope. One person cannot finish that in 13 days. It fits only if the work is split across at least three people and the cut order in section 14.3 is followed. Section 14.4 describes the smallest demo that still meets your goal.

---

## 2. Decisions this plan is built on

| ID | Decision | Status |
|---|---|---|
| D-32 | Supabase (Postgres, Auth, Storage, Realtime) plus our own Node.js backend; the browser never queries the database directly | CONFIRMED earlier |
| D-49 | The live demo is **interactive** (change status, comment, approve, dashboards update live). Creating projects, modules and users is possible but a stretch goal | CONFIRMED 2026-12-17 |
| D-50 | **Demo clock is frozen at 2026-12-11.** All "today" logic (overdue, delayed, upcoming, alerts) uses this date, held in a setting | CONFIRMED 2026-12-17 |
| D-51 | Sign-in uses **real Google and Microsoft login**. Only the presenter's own accounts can sign in, and they are mapped to seeded roles. Teachers watch | CONFIRMED 2026-12-17 |
| D-52 | Hosting is **online, with a local backup** ready | CONFIRMED 2026-12-17 |
| D-53 | The Copilot connects to the **Groq API**, because of the short time. This replaces the earlier idea of a separate AI service by Srinivas for the demo and supersedes D-18 (AI later) for the Copilot | CONFIRMED 2026-12-17 |
| D-34, D-19, D-20 | Role matrix v1, seven roles per project, internal items hidden from clients by default | CONFIRMED earlier |

**Not yet confirmed:** approval of `ARCHITECTURE.md` (the user said "not approved yet"), the remaining tech stack (D-38), and everything marked RECOMMENDED-PENDING below.

**Limit of this plan:** the architecture documents (`ARCHITECTURE.md`, `DATA_MODEL.md`) are not in the project files I can read, so the table design below comes from the KB. It must be reconciled with `DATA_MODEL.md` before use (open item U-27).

---

## 2.1 What I assumed because no answer was given (RECOMMENDED-PENDING)

1. One presenter account can switch between seeded **personas** (for example Alex Morgan the PM, Laura Bennett the client approver, Michael Brown the developer) so the role-based views and client visibility can be shown. Without this, a single login would only ever show one role's view.
2. Teachers see the same screen as the presenter; no teacher accounts are needed.
3. All seeded people keep their fictional example.com emails; real login emails are stored separately.
4. "Reset demo data" exists and restores the KB state in under a minute.
5. Groq API calls come from the Node backend only; the API key never reaches the browser.

---

## 3. Target setup for the demo

```
Browser (React app, Figma-based UI)
   | HTTPS, bearer token from Supabase Auth (Google / Microsoft)
Node.js backend  (business rules, permissions, progress, alerts, Copilot)
   |-- Supabase Postgres (data, full-text search, optional pgvector)
   |-- Supabase Storage (uploaded files, images, PDFs)
   |-- Supabase Realtime (per-user "something changed" signals)
   |-- Groq API (Copilot answers; called only from the backend)
```

**Local backup** (D-52): the same backend and frontend run on the presenter's laptop against a local Postgres loaded from the same seed bundle. Real Google or Microsoft login needs the internet, so the backup uses a **presenter-only local sign-in switch** that is disabled in the hosted build (section 10.4).

---

## 4. Data model derived from the KB

These are design tables, not implementation. Every seeded row keeps its KB ID in a `code` column (for example `PCW-T019`, `FR-HOME-01`) so the KB, the index and the database always agree. Internal keys are UUIDs.

### 4.1 Tables and seed volumes

| Group | Table | Key columns (beyond id, code, created, updated) | Seed rows |
|---|---|---|---|
| Hierarchy | `client` | name, industry, status | 3 |
| | `project` | client, name, status, start, target, budget, sponsor refs | 4 (1 detailed) |
| | `category` | project, name, sort | 4 |
| | `module` | category, name, description, purpose, owner, priority, release, scope_in, scope_out, sort | 10 |
| | `phase` | module, phase_no (1-7), name, status, planned_start/end, actual_start/end, note, review_on, blocked_on | 70 |
| | `exit_criterion` | phase, position (1-4), text, met, met_at, met_source (manual / approval / derived) | 280 |
| | `module_dependency` | module, depends_on_module, reason | 16 |
| People | `person` | name, organisation, job title, email (sample), platform_role | 18 |
| | `project_member` | project, person, role (seven roles, D-19) | 18 |
| | `login_identity` | auth_user_id, person_id, can_switch_persona | presenter accounts only |
| Work | `task` | module, phase, title, description, assignee, reviewer, priority, status, start, due, completed, est_hours, act_hours, acceptance, deliverables, note, blocker, hold_reason, review_on, blocked_on | 95 |
| | `task_dependency` | task, depends_on_task | 69 |
| | `task_event` | task, date, event (status or Reassigned / Review feedback), actor, note | 310 |
| | `task_requirement` | task, requirement | 61 |
| Phase mechanics | `phase_event` | phase, date, status, note | 136 |
| | `approval` | phase, type, approver, action (Pending, Approved, Acknowledged, Invalidated), requested, decided, note, visibility | 64 |
| Requirements and QA | `business_requirement`, `nonfunctional_requirement` | text, area | 8 + 8 |
| | `requirement` (functional) | module, text, priority (MoSCoW), business_req, acceptance, added_on | 62 |
| | `user_story` + `story_requirement` | text; links | 33 + 38 |
| | `design_component` + `component_requirement` | name, description; links | 49 + 63 |
| | `test_case` + `testcase_requirement` | title, type, tester, executed, result; links | 50 + 66 |
| | `defect` | test_case, severity, priority, status, reporter, assignee, found, fixed | 18 |
| Documents | `document` | scope (project / module), module, phase, title, current_version, author, reviewer, approval_status | 71 (19 project, 52 module) |
| | `document_version` | document, version, date, author, change, body_markdown (current version only) | 175 |
| | `document_chunk` | document, heading path, text, search vector (and embedding, optional) | about 600 (estimate) |
| Governance | `release` + `release_module` | name, date, status, summary; links | 5 + 11 |
| | `change_request` | module, raised, by, impact, cost, decision, decided, status | 5 |
| | `decision` | date, topic, decision, rationale, decided_by | 11 |
| | `risk` + `risk_module` | probability, impact, owner, mitigation, status; links | 10 + 19 |
| | `budget_line` | area, budget, spent | 8 |
| | `meeting_record` + participants | kind, date, summary, actions, visibility | 11 + 58 |
| Alerts and operations | `alert_rule` | rule_code, thresholds (configurable) | 5 |
| | `alert` + `alert_event` | rule_code, subject_ref, severity, state, assignee, shared_with_client; lifecycle events | 7 + 17 |
| | `incident`, `maintenance_request`, `slo_measure` | module, dates, severity, status; targets and actuals | 2, 4, 7 |
| | `repo_pull_request` (mock integration data) | repo, number, title, state, opened, last_activity, task | 40 |
| Collaboration | `comment` | target_type, target_id, author, visibility (Internal / Client-visible), reply_to | 24 |
| | `activity_event` | date, type, ref, actor, text, visibility (append-only feed) | 587 |
| | `notification` (Should) | person, event, read | 0 |
| Platform | `app_setting` | key, value (`demo_date` = 2026-12-11) | 2 |
| | `audit_log` (D-23) | actor, action, subject, before/after, time | 0 |
| | `copilot_conversation`, `copilot_message` | person, scope, text, sources | 0 |

Total seeded rows are about 3,000, which is far below any free-tier limit.

### 4.2 Rules for the design
- Exactly seven `phase` rows per module (unique on module and phase_no). Modules and phases are never mixed up.
- Depth under a project is fixed: Project, Category, Module (D-04). No sub-modules.
- `status` values for tasks and phases: Not Started, To Do, In Progress, Under Review, Blocked, Completed, On Hold (D-46). Delayed and At Risk are **derived** and never stored as a status.
- `visibility` (Internal or Client-visible) is stored on comments, activity events, approvals and alerts. Budget, risks, alerts, defects and code details are internal by default (D-20).
- Project-level documents have no module; modules reference them. Nothing is duplicated.

---

## 5. What is stored and what is calculated

| Value | Stored or calculated | Rule |
|---|---|---|
| Phase progress (phases 1-6) | Calculated | criteria met / 4 |
| Module progress | Calculated | criteria met over phases 1-6 / 24 |
| Maintenance | Calculated as health | 4 of 4 checks Healthy, 3 Attention, 2 or fewer Critical |
| Category and project progress | Calculated | average of modules |
| Delayed flag | Calculated | phase 1-6 with planned end before the demo date and not Completed |
| At Risk flag | Calculated | not Delayed, and Blocked, or an overdue open task, or an open High alert |
| Overdue task | Calculated | due before the demo date and status not Completed or On Hold |
| Alerts | Rules engine in the backend writes them; their lifecycle state is stored | alert identity = rule + subject, so recalculation does not reset an acknowledged or snoozed alert |
| Dashboards | Calculated by backend queries | never stored |

The backend owns these calculations (U-08, recommended yes). **The formulas are demonstration formulas** and must match `ARCHITECTURE.md` section 14 (U-24, unresolved).

**Demo clock (D-50):** every query that needs "today" reads `app_setting.demo_date`. Actions taken during the demo carry the demo date as their business date and the real time as their timestamp. The presenter can change the date in a hidden admin setting if needed.

---

## 6. Seed bundle and import order

### 6.1 What exists today
The KB zip has JSON for tasks, modules (phases, criteria, requirements, stories, design components, test cases, defects), alerts, approvals, comments, people, documents (index only), traceability, the dashboard and the master index. It does **not** yet have JSON for releases, change requests, decisions, risks, meetings, incidents, maintenance requests, budget, pull requests, SLOs, phase history, or the full text of documents.

### 6.2 Proposed step (needs the gate to open)
I regenerate a **seed bundle** from the same generator: one JSON file per table in section 4.1, plus the Markdown bodies of the 71 documents. This is dataset export, not application code. It guarantees the database matches the KB exactly.

### 6.3 Import order (foreign keys first)

| Step | Load | Check after the step |
|---|---|---|
| 1 | `app_setting`, enums | demo_date = 2026-12-11 |
| 2 | `person`, `client`, `project`, `project_member` | 18 people, 18 members |
| 3 | `category`, `module`, `module_dependency` | 4 categories, 10 modules, 16 links |
| 4 | `phase`, `exit_criterion`, `phase_event` | 70 phases, 280 criteria, 136 events |
| 5 | requirements: `business_requirement`, `nonfunctional_requirement`, `requirement`, `user_story`, `design_component`, links | 62 requirements |
| 6 | `task`, `task_dependency`, `task_requirement`, `task_event` | 95 tasks, 69 dependencies, 310 events |
| 7 | `test_case`, links, `defect` | 50 test cases, 18 defects |
| 8 | `approval` | 64 approvals, 3 Pending |
| 9 | `document`, `document_version`, then `document_chunk` | 71 documents |
| 10 | `release`, `change_request`, `decision`, `risk`, `budget_line`, `meeting_record` | 5, 5, 11, 10, 8, 11 |
| 11 | `incident`, `maintenance_request`, `slo_measure`, `repo_pull_request` | 2, 4, 7, 40 |
| 12 | `comment`, `activity_event` | 24, 587 |
| 13 | `alert_rule`; run the rules engine once; apply stored lifecycle states from `alert` seed | 7 alerts, 6 open |
| 14 | `login_identity` for the presenter accounts | allowlist only |

The import is **idempotent**: it upserts on `code`, so running it twice changes nothing.

### 6.4 Acceptance reconciliation (the database must reproduce these KB numbers)

| Check | Expected value |
|---|---|
| Project progress | 73.8% |
| Module progress | Homepage 100, Navigation 100, CMS 100, About 87.5, API 75.0, News 70.8, Product 58.3, Sustainability 54.2, Contact Us 45.8, Search 45.8 |
| Category progress | Corporate Information 80.6, Brands & Communication 58.3, User Experience 72.9, Platform & Infrastructure 87.5 |
| Phase-wise progress | Planning 100, Analysis 97.5, Design 97.5, Development 67.5, Testing 47.5, Deployment 32.5 |
| Tasks by status | Not Started 2, To Do 5, In Progress 10, Under Review 2, Blocked 1, Completed 74, On Hold 1 (95) |
| Overdue tasks | PCW-T070, PCW-T080 |
| Blocked tasks | PCW-T080 |
| Delayed phases | Sustainability Development, Search Design, Contact Us Analysis |
| Open alerts | 6 (AL-002 to AL-007 in the KB) |
| Pending approvals | 3 (two for Contact Us Analysis, one for Search Design) |
| Maintenance health | Homepage Healthy, Navigation Healthy, CMS Attention |

These come from the KB's own validation and become automated checks after import.

### 6.5 Reset
"Reset demo data" (Admin persona only) deletes all demo rows and re-runs steps 1-13 inside one transaction from the stored bundle, keeping `login_identity`. It also clears Copilot history. Target time: under one minute. A reset is the safety net if something is changed live by mistake.

---

## 7. Mapping the KB files to the database

| KB location | Loads into |
|---|---|
| `00_PLATFORM_OVERVIEW/client_directory.md`, `99.../people.json` | `client`, `person` |
| `project_metadata.json` | `project` |
| `02_CATEGORIES/modules.json` | `category`, `module`, `phase`, `exit_criterion`, requirements, stories, components, test cases, defects, dependencies |
| `04_TASKS/tasks.json` | `task`, `task_dependency`, `task_requirement`, `task_event` |
| `05_ACTIVITY_HISTORY/approvals.json`, `comments.json`, `activity_log.md` | `approval`, `comment`, `activity_event` |
| `07_REPORTS/alerts.json` | `alert`, `alert_event` (states only; the engine recreates the rest) |
| `01_PROJECT_WORKSPACE/*` and every module `phase_overview` and document `.md` | `document`, `document_version`, `document_chunk` |
| `99.../documents.json`, `master_index.json` | `document` metadata; used as a reconciliation list |
| `99.../validation_report.md` | the model for the automated post-import checks |
| Not yet in JSON | releases, change requests, decisions, risks, meetings, incidents, maintenance requests, budget, pull requests, SLOs, phase history: covered by the seed bundle in 6.2 |

---

## 8. Access, login and permissions

### 8.1 Sign-in (D-51)
- Supabase Auth with the **Google** and **Microsoft** providers. The presenter's accounts are listed in `login_identity`; any other account gets the "permission denied" screen.
- Setup work that can take time and should start on day one: a Google OAuth client (keeping the consent screen in testing mode with the presenter accounts as test users avoids Google's app verification) and a Microsoft app registration that allows personal and work accounts (U-02: both providers are in scope, and email/password stays off).
- The backend verifies the token on every request and resolves it to a person and a persona.

### 8.2 Personas (RECOMMENDED-PENDING)
`login_identity.can_switch_persona = true` lets a presenter account act as any of the 18 seeded people. The switch is an explicit, visible banner ("Viewing as Laura Bennett, Client Approver"), recorded in the audit log, and it applies the same permission and visibility rules as the real role. This is how teachers see that a client cannot read internal comments, risks or budget.

### 8.3 Permissions
The demo reuses the approved role matrix v1 (D-34). Visibility rules that the data must support: internal comments, risk alerts, budget, defects and code-level details are hidden from client roles unless an explicit "share with client" flag is set (D-20). The backend filters every query by role; the same filter feeds the Copilot (section 11).

### 8.4 Database posture
The browser never queries the database (D-32). Row-level security is enabled with **no public policies** as a second lock, so a leaked key cannot read tables directly. Service keys live only on the backend host.

---

## 9. Interactive behaviour (Option B)

Priority tags follow D-28: Must, Should, Stretch. All are RECOMMENDED-PENDING until you approve the list.

### 9.1 Must
| Feature | Rule the backend enforces | Tables written |
|---|---|---|
| Browse hierarchy, project, category and module dashboards | Role filtering; calculated metrics | none |
| Change task status | Completed requires a completion note; Blocked requires a blocker; On Hold requires a reason; a task cannot start while a dependency is incomplete (warning, not a hard stop) | `task`, `task_event`, `activity_event` |
| Tick or untick an exit criterion | Marks `met_source = manual`; phase progress recalculates; a phase can only become Completed with 4 of 4 met | `exit_criterion`, `phase`, `phase_event` |
| Move a phase to Under Review and approve or reject | Approval rules by phase (D-10); single approver by default, multi-approver where configured (D-11) | `approval`, `phase`, `phase_event` |
| Invalidate an approval when an approved artifact is edited | Any edit to an approved document or requirement returns the phase to Under Review with a recorded reason (D-11) and triggers the "SRS changed after design approval" rule | `approval`, `phase`, `document_version`, `alert` |
| Soft gating | Starting a phase before the previous one completes records an overlap warning (D-07) | `phase_event` |
| Comments with @mentions and visibility toggle | Default Internal; client roles can only see Client-visible | `comment`, `activity_event` |
| Alerts: acknowledge, assign, snooze, resolve, share with client | Lifecycle from the KB; recalculation never resets a state | `alert`, `alert_event` |
| Live recalculation | Progress, flags and dashboards refresh after every write | none (calculated) |
| Copilot (Groq) with cited answers | Section 11 | `copilot_*` |
| Reset demo data and demo-date setting | Admin persona only | all demo tables |

### 9.2 Should
Realtime refresh of open screens (section 10); create and edit tasks; edit documents in the app with version history and text compare; notifications; uploads of images, PDF, DOCX, Markdown and ZIP (D-16); Figma share links and environment URL previews (D-17).

### 9.3 Stretch (Option C and others)
Create projects, categories, modules and users; re-order, rename, archive and move modules (D-06); DOCX and PDF export of generated documents; AI document generation; iteration spawning from Maintenance change requests (U-14).

### 9.4 Status rules (D-46)
| From | Allowed to |
|---|---|
| Not Started | To Do, In Progress, On Hold |
| To Do | In Progress, On Hold, Not Started |
| In Progress | Under Review, Blocked, On Hold, Completed (when no review is required) |
| Under Review | Completed, In Progress (changes requested), Blocked |
| Blocked | In Progress, On Hold |
| On Hold | To Do, In Progress |
| Completed | Reopening needs a recorded reason (returns to In Progress) |

---

## 10. Realtime and the local backup

### 10.1 Realtime
Supabase Realtime broadcasts a small per-user signal ("project X changed") and the screen re-fetches through the backend, so permission filtering stays in one place (D-38, ADR-009). Without realtime the screens refresh on action and on a 15-second poll; realtime is a Should.

### 10.2 Hosting (U-12, UNRESOLVED)
Three hosts are needed: Supabase for data and auth, a Node host for the backend and a static host for the frontend. Free tiers of backend hosts often sleep when idle, so the first request after idle can be slow. Plan: pick the hosts by 2026-12-19, deploy a "hello" version early, and warm the backend 10 minutes before the demo.

### 10.3 Supabase free plan
Supabase pauses Free Plan projects that show low activity over a 7-day period (Supabase documentation). Create the project early and keep it active (a scheduled ping and daily use), or upgrade for the demo week. Do not rely on free-plan backups; the seed bundle is the recovery plan (U-11).

### 10.4 Local backup
Same seed bundle loaded into a local Postgres; same backend and frontend started from a single script; Copilot calls need the internet, so a **cached-answers mode** for the 10 rehearsed questions is included. Because real login needs the internet, the backup build has a presenter sign-in switch that exists **only** when an environment flag is set locally and is absent from the hosted build.

---

## 11. Copilot with Groq (D-53)

### 11.1 What changes from the earlier design
The approved AI contract (D-33: backend-initiated, permission-filtered, read-only scoped tools, citations verified by the backend) still applies. What changes is **who runs the model**: a thin AI adapter inside the Node backend calls Groq, instead of a separate Python service. The adapter is written behind an interface so a different provider or Srinivas's service can replace it later. D-33's "Python (FastAPI) recommended" is set aside for the demo.

### 11.2 Question router (from the project deck)
| Question type | Example | How it is answered |
|---|---|---|
| Structured status | "Which requirements have no tests?" | Backend runs a fixed, read-only query over the traceability tables and gives the rows to the model to phrase |
| Document question | "What did the client say about login?" | Full-text search over `document_chunk` and `comment`, top snippets passed to the model |
| Live data | "Is the main branch build green?" | Mock repository table in this phase (D-03) |
| Mixed | "What is blocking the R2 release?" | Router combines the above; the model composes one answer |

### 11.3 Retrieval
Primary retrieval is **Postgres full-text search**, which needs no extra provider. Embeddings are optional: the Groq pages I checked describe free-tier limits and models, and tools that wrap Groq use other providers for embeddings, so I do not assume Groq offers embeddings. If semantic search is wanted, choose a separate embedding source and store vectors in pgvector (U-28).

### 11.4 Guardrails
- Context is filtered by the asking user's role before it reaches the model, so a client persona never receives internal items.
- Every answer must cite KB record IDs (for example `PCW-T080`, `DOC-SUST-P4-01`); the backend rejects any cited ID that was not in the context or that the user may not see, and shows "no verified source" instead.
- The model only reads; the "Draft a document" action hands off to the existing document workflow.
- The KB is fictional, so sending it to a third-party model carries no real-data privacy risk. Disclose this on the Copilot panel (U-03).

### 11.5 Limits and fallbacks
Groq's free tier has request and token limits per minute and per day that you can see under Limits in the Groq console. Use a dedicated key for the demo, check the limits in the console, and keep the cached-answers mode (10.4) for the rehearsed questions so a rate limit cannot break the presentation. Keep the key on the backend only.

---

## 12. Search inside the app
Document chunking: split each of the 71 documents by heading and store the heading path as the citation label. This should give roughly 600 chunks (an estimate to be checked at import). Use the same index for the global Document Library search and the Copilot.

---

## 13. Frontend dependence on Figma
Today only the CSS and tokens are being prepared in Figma from `UI_DESIGN_SPEC.md`. The React frontend needs real screens, so the plan assumes the core screens from the spec's ★ tasks (Stages 0 to 3) are finished by **2026-12-20**. The Figma tools available in this chat can read finished frames to speed up the build when the time comes (RECOMMENDED-PENDING; needs the Figma file link).

---

## 14. Roadmap to the freeze (2026-12-29 evening)

### 14.1 Work packages (estimates are rough)

| WP | Work | Person-days | Suggested owner (RECOMMENDED-PENDING) |
|---|---|---|---|
| 1 | Supabase project, OAuth providers, hosts chosen | 1.0 | Ahmed |
| 2 | Schema from section 4 reconciled with `DATA_MODEL.md` | 1.5 | Ahmed |
| 3 | Seed bundle export, importer, reset, post-import checks | 1.5 | Claude drafts export; Ahmed runs |
| 4 | Backend read APIs, role filtering, calculations, rules engine | 3.0 | Ahmed |
| 5 | Backend write actions and rules (status, criteria, approvals, comments, alerts) | 3.0 | Ahmed |
| 6 | Realtime signals | 1.0 | Ahmed |
| 7 | Frontend: core screens connected to the API | 6.0 | split between Ahmed and a teammate |
| 8 | Copilot adapter for Groq, router, citation checks, cached mode | 2.0 | Srinivas or Ahmed |
| 9 | Hosting, local backup, demo script | 1.5 | Ahmed |
| 10 | Rehearsal and fixes | 1.5 | whole team |
| | **Total** | **about 22** | |

### 14.2 Calendar

| Dates | Goal | Checkpoint |
|---|---|---|
| 17 to 18 Dec | Approve architecture and this plan; create Supabase and OAuth; choose hosts | **A:** approvals recorded, hello-world deployed |
| 19 to 21 Dec | Schema, seed bundle, import, read APIs; Figma core screens finished | **B (21 Dec):** the reconciliation table in 6.4 passes against the live database |
| 22 to 25 Dec | Core screens live from the database; calculations; rules engine; login | **C (25 Dec):** presenter logs in, sees correct dashboards for three personas |
| 26 to 27 Dec | Writes (status, criteria, approvals, comments, alerts); realtime; Copilot | **D (27 Dec):** full interactive walk-through works |
| 28 to 29 Dec | Hardening, reset button, local backup, rehearsals; freeze on the evening of 29 Dec | **E (29 Dec):** two clean rehearsals |
| 30 to 31 Dec | Buffer and presentation | nothing new is built |

### 14.3 Cut order if time runs short (D-35: Stretch first)
1. Create projects, modules and users (Option C).
2. Document editing and version compare; DOCX/PDF export.
3. Uploads and previews.
4. Notifications.
5. Realtime (fall back to refresh on action).
6. Copilot semantic search (keep full-text and cached answers).
Keep to the end: the live database, dashboards, role views, status changes, approvals with invalidation, comments, alerts and a working Copilot.

### 14.4 Smallest demo that still meets your goal
Presenter signs in with Google or Microsoft; sees the Home and Project dashboards from the database; opens a module and a phase; changes a task status and an exit criterion and watches progress and alerts update; approves a phase and shows an invalidation; switches to a client persona to show hidden internal items; asks the Copilot two questions with citations; presses reset.

---

## 15. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-A | Scope is larger than 13 days for one person | High | High | Three-person split (14.1); cut order (14.3); checkpoint B on 21 Dec decides |
| R-B | Figma screens late, blocking the frontend | Medium | High | Build the first screens from the token CSS directly; use Figma frames only for layout |
| R-C | Supabase free project pauses | Medium | High | Early creation, daily activity, scheduled ping, or upgrade for the demo week; seed bundle for rebuild |
| R-D | Groq rate limit or outage during the demo | Medium | Medium | Dedicated key, console limit check, cached-answers mode |
| R-E | Backend host sleeps or cold-starts | Medium | Medium | Warm-up before the demo; local backup |
| R-F | Login fails on the day (OAuth misconfiguration, consent screen) | Medium | High | Configure on day one; test on a second device and network; local presenter switch in the backup build |
| R-G | Live edits corrupt the demo state | Medium | Medium | Reset button; seed bundle; snapshot before each rehearsal |
| R-H | Calculations differ from `ARCHITECTURE.md` | Medium | Medium | Confirm formulas (U-24) before writing the calculation code |
| R-I | Teachers ask for something outside the KB | Low | Low | Copilot answers "no verified source"; presenter can show the KB markdown |
| R-J | Demo clock confuses people (date shows 11 Dec) | Low | Low | A visible "Demo date" label in the header |

---

## 16. Open items and new decisions to record

| ID | Item | Status |
|---|---|---|
| U-24 | Progress formulas match `ARCHITECTURE.md` section 14? | UNRESOLVED |
| U-26 | **Approval of `ARCHITECTURE.md`** (gate D-26) and of the tech stack D-38 | UNRESOLVED (user: not approved yet) |
| U-27 | Reconcile this schema with `DATA_MODEL.md` (not visible to me) | UNRESOLVED |
| U-28 | Semantic search needed, or full-text search enough? | RECOMMENDED-PENDING (full-text) |
| U-29 | Presenter personas: which accounts, and may they switch persona? | RECOMMENDED-PENDING (yes, with banner and audit) |
| U-30 | Who builds the Copilot adapter and the frontend screens (section 14.1)? | UNRESOLVED |
| U-31 | Hosting choices for backend and frontend (extends U-12) | UNRESOLVED |
| U-32 | Update `UI_DESIGN_SPEC.md` for the status names (D-46) and the demo-date label | PENDING |

---

## 17. What I need from you

1. Review this plan and say what to change; confirm the Must / Should / Stretch lists in section 9.
2. Review and approve `ARCHITECTURE.md`, or list the changes. This opens the gate.
3. Answer U-24, U-30 and U-31 (formulas, who builds what, hosting).
4. When the gate opens, my next steps are: the seed bundle export (section 6.2), then the schema reconciliation (U-27).
