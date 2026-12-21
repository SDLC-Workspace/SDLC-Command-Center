# HELIUM STEP 5B: Permissions, visibility filter, progress engine and read APIs

Read `HELIUM_RULES.md`, `docs\PROJECT_CONTEXT.md` (D-10, D-19, D-20, D-34, D-46, D-50, D-57, D-93, D-96), `docs\ARCHITECTURE.md` sections 9, 10, 14, 19, 26, `docs\KB_MAPPING.md`, `docs\UI_DESIGN_SPEC.md` (the sample-data tables show what each screen needs) and the Figma cache. **Precondition:** step 5A is approved and the request context exposes `effectiveIdentity`. If not, stop and report.

## 1. Objective
Every read the UI needs, served by the backend with real permissions, a single visibility filter, and calculated progress, and a written API contract that step 6 consumes. Read-only: no write endpoints, no rules engine (alerts come from the seeded rows; the engine is step 7).

## 2. Policy module (`backend\src\modules\identity-access\policy.ts`)
Pure function `can(identity, action, resource)` implementing the ARCHITECTURE 19.2 matrix. Define now, including write actions that step 7 will use: `project.view`, `module.view`, `phase.tab.view(tabKey)`, `internal.view`, `task.update`, `criterion.toggle`, `approval.request`, `approval.decide(phase)`, `comment.create(visibility)`, `alert.lifecycle`, `alert.share`, `audit.view`, `members.view`, `document.view`.
Rules: Platform Admin without persona: everything. Persona: role from `project_members` for that project. Developer edits Development, QA Testing, Designer Design (the "own" phases), PM everything in the project; Client Approver approves Analysis, Design, Testing and acknowledges Planning and Deployment; Client Viewer read-only. Client roles never view internal items. `module_restricted` members see only their allowed modules everywhere (structure, dashboards, search, counts). Phase tabs that are internal (Budget, Defects, internal discussion, risks, alerts) are not visible to client roles.
Test: `policy.matrix.test.ts` is a table test covering **every cell** of the matrix for all seven roles plus admin.
Every resource response includes a `permissions` object (for example `{ canEdit, canApprove, canComment, canShare }`) so the UI enables or disables controls; the backend still enforces.

## 3. One visibility and scope layer
All reads go through repositories in `backend\src\modules\*\repository.ts` built on a shared `scoped` helper that applies, in one place: accessible projects, module restriction, and `visibility = 'shared'` for client roles. No route handler may query Prisma directly (add a test that fails if a route file imports the Prisma client). Aggregates and counts shown to client roles are computed from shared rows only. A client who requests an internal item by id gets **404** (no existence leak); route-level role denials (for example audit log) return 403.

## 4. Progress, flags and the demo clock
Use `calc.ts` from step 4 (D-57) and `app_demo_date()`. Computed on the fly with batched queries (no snapshots yet). Return per phase: status, progress %, criteria met of total, tasks done of total, planned and actual dates, `delayed`, `atRisk`; per module: overall %, current phase, status roll-up, flags; per category and project: averages; module-by-phase grid; Maintenance as health. Number formatting: one decimal in the API, rounding in the UI. Rules for "Needs attention": blocked tasks or phases, pending approvals, overdue tasks, open alerts (top 5, team only). Client roles see approvals waiting and shared items only.

## 5. Read endpoints (all under `/api/v1`, Zod request and response schemas, cursor pagination `limit` default 50, max 200, filters as query params)
- **Home:** `GET /home` (stats: approvals waiting, open alerts (team only), due in 14 days, modules blocked; attention list; project cards with progress, module count, flags, my role; upcoming deadlines; recent activity).
- **Structure and dashboards:** `GET /projects/:id/structure` (sidebar tree: categories, modules with status dot, alert badge (team only), selected-state data); `GET /projects/:id/dashboard` (stats, module-by-phase grid, category roll-ups, top alerts, deadlines, activity); `GET /projects/:id/workspace` (project-level Planning, shared documents, releases); `GET /categories/:id/dashboard`; `GET /clients` and `GET /clients/:id/dashboard` (admin); `GET /projects/:id/members`.
- **Module and phase:** `GET /modules/:id/overview`; `GET /modules/:id/phases`; `GET /phases/:id` (header, criteria counter, approval banner state, tabs available to this role, permissions).
- **Phase tab data:** `GET /phases/:id/tasks`, `/criteria`, `/milestones`, `/documents`, `/approvals` (current plus history), `/comments` (threaded), `/history`, `/environments`, `/monitoring` (SLO measures), `/artifacts?type=` (requirement, stakeholder_input, design_element, implementation_item, test_case, test_run, defect, release, incident, change_request, pull_request, design_file); `GET /modules/:id/coverage` (requirements by tests, coverage chips Covered, Gap, Not due yet, N/A); `GET /projects/:id/risks` and `/budget` (internal).
- **Items and documents:** `GET /artifacts/:id` (fields, links in and out, versions, comment count, permissions); `GET /artifacts/:id/versions/:n` (Markdown content); `GET /projects/:id/library` (filters: type, phase, module, status, visibility).
- **Alerts:** `GET /projects/:id/alerts` (filters severity, status, module, rule, assigned to me; team only for full detail), `GET /alerts/:id`; client roles get only shared alerts with the redacted `client_text`.
Rule for tabs the KB has no data for: return an empty list with a `reason` code. **Never invent data.**
Work out, from the Figma cache and the KB, which KB records feed each Figma tab (for example what feeds "Stakeholder inputs", "Resources", "Design gallery"). Record the mapping in the contract. Where the mapping is ambiguous, list it as a question instead of guessing.

## 6. Contract artefacts (step 6 depends on these)
1. Generate OpenAPI from the Zod schemas (`fastify-type-provider-zod` and `@fastify/swagger` are approved) into committed `backend\openapi\openapi.json`.
2. `npm run api:types` generates `frontend\src\api\schema.d.ts` with `openapi-typescript` (dev dependency). The frontend must use only these generated types.
3. `docs\API_CONTRACT.md`: per endpoint: purpose, roles and what each sees, important fields, the Figma screen or tab that consumes it, the KB source, and any gap. End with a table "Figma screens and tabs versus data": every S-number and phase tab with status `full`, `partial` (what is missing) or `no data`.

## 7. Performance and safety
Each overview or dashboard endpoint uses at most 12 queries (assert with query counting in tests), no N+1. Run `EXPLAIN` on the five heaviest queries and add a numbered migration for any missing index. Report p50 and p95 timings (state that the DB is remote). Response size under 300 KB for the dashboards. Test-only identity injection (to run tests as each persona without a real JWT) must be impossible when `NODE_ENV=production`; add a test that proves it.

## 8. Verification
1. `leakage.test.ts` against the live database, as the real seeded personas for each role (pick them from the KB): every list and detail endpoint, as Client Approver and Client Viewer, returns zero internal rows (count internal rows in the DB and show they are excluded), direct fetch of an internal id returns 404, a module-restricted member cannot see other modules in any endpoint.
2. As Platform Admin (no persona) and as Project Manager, the API returns the Step 4 numbers: project 73.8, module and category progress, phase-wise progress, 6 open alerts, 3 pending approvals, tasks by status 2/5/10/2/1/74/1, overdue T070 and T080, delayed phases, At Risk list. Show the comparison table.
3. Report the client-view versus team-view differences for the same project (counts of alerts, documents, comments, tasks).
4. Policy matrix test, query-count tests, production-injection test, build, type-check, lint, Vitest all pass.
5. No secrets; OpenAPI and types regenerate with no diff.

## 9. Acceptance criteria
R1 policy matrix fully tested. R2 no route bypasses the scoped layer (test). R3 leakage suite passes for all roles. R4 numbers equal step 4 through the API. R5 every endpoint in section 5 exists and is in the contract. R6 `API_CONTRACT.md` complete with the screens-versus-data table. R7 query-count and timing results reported. R8 deviations and open mapping questions listed.

## 10. Report
Mandatory format from `HELIUM_RULES.md`, plus the screens-versus-data table, the timing table and the leakage test summary. Update `docs\BUILD_LOG.md`. End with "Step 05B complete. Waiting for approval."
