# BUILD_LOG.md — SDLC Command Center

Chronological record of every completed Helium step, migrations applied, known issues, and open questions. Updated after each step per `HELIUM_RULES.md` §9.

---

## Step 1 — Discovery & Environment Inspection
- **Date:** 2026-12-20
- **Summary:** Read-only audit of all project documents, `PEPSICO_IBM_KNOWLEDGE_BASE.zip` (209 files: 197 `.md`, 12 `.json`), `test.css` vs live Figma MCP (`U8upXAL2gOWUaiU2XtOiq7`), and Supabase MCP (`dkcoztionwqhvmqprwlk`, `ap-southeast-1`, Postgres `17.12`, empty `public` schema). Verified baseline metrics (`project_progress: 73.75`, 10 modules, 70 phases, 95 tasks, status counts `2/5/10/2/1/74/1`, `overdue: T080/T070`, `open_alerts: 6`).
- **Migrations applied:** None.
- **Known issues:** Windows `Get-CimInstance` / `Get-PSDrive` restricted in sandbox; Node `v24.13.1` (roadmap suggested 22 LTS); Docker absent (using hosted Supabase from day 1).
- **Open questions:** `HELIUM_RULES.md` and `diagrams/*.mermaid` were absent during Step 1 (`HELIUM_RULES.md` added before Step 2B).

---

## Step 2 — Monorepo, KB Extraction, Figma Tokens, App Shell & `/health`
- **Date:** 2026-12-20
- **Summary:** Extracted KB zip to `docs/kb/` (209/209 files, stripped outer wrapper folder to keep max path at 237 chars). Wrote exact Figma tokens (`design-assets/css/tokens.css`, copied to `frontend/src/styles/tokens.css`). Downloaded 16/16 exact Figma shell SVGs into `frontend/public/assets/icons/`. Scaffolded `frontend/` (React `18.3.1`, TS, Vite `6`, Tailwind `3.4`, TanStack Query `5`, React Router `6`) with exact copied Figma shell components (`AiLabel`, `Avatar`, `CountBadge`, `Breadcrumb`, `TopBar`, `Sidebar`, `AppShell`). Scaffolded `backend/` (Fastify `5.2`, `@fastify/cors`, Zod `3.24`, Prisma `6.1` placeholder schema, `GET /api/v1/health`). Added `.gitignore`, root `package.json`, and `.env.example` templates. Both builds passed; live `/api/v1/health` returned `200 OK`; dev servers started outside sandbox for preview (`:5173` / `:4000`).
- **Migrations applied:** None.
- **Known issues:** `npm audit` flagged 6 transitive warnings in `frontend` and 4 in `backend` (deferred to Step 10 hardening; no `--force`).
- **Open questions:** Confirm visual check of `http://localhost:5173/` and footer wording (`Concept · Sample data` vs `PepsiCo × IBM · Sample data`).

---

## Step 2B — Figma Export Cache (`D-82`)
- **Date:** 2026-12-20
- **Summary:** Placed `PROJECT_CONTEXT.md` (v1.6), `HELIUM_STEP_02B_FIGMA_EXPORT.md`, `HELIUM_STEP_03_SCHEMA.md`, `ARCHITECTURE.md`, `DATA_MODEL.md`, `KB_TO_DB_AND_LIVE_DEMO_PLAN.md`, and `UI_DESIGN_SPEC.md` into `docs/` (originals untouched). Verified `HELIUM_RULES.md` at repo root. Inventoried all **14 pages / 142 top-level nodes** into `manifest.json`, `FRAME_INDEX.md`, and `variables.json`. Cached **124 / 124** prioritized frames across Groups A (21), B (85), C (10), and D (8) into `design-assets/figma-export/` with `design-context.tsx`, `metadata.json`, `screenshot.png`, and **109 / 109** downloaded SVG/PNG assets (`503` total files, `0` empty files, `0` invalid JSON, `0` temporary Figma URLs remaining). Logged all **162** Figma MCP calls in `CALL_LOG.md` with **0 rate limits / errors**. Zero app code modified.
- **Migrations applied:** None.
- **Known issues / notes:**
  - 16 large frames (`Components / Forms`, `S06` 1440/1280/1024, `S09` 1440/client/archived/1280/1024, `S22` popover, `S23` all 3, `S21` all 3) returned sparse/metadata XML from `get_design_context`; full `screenshot.png` was fetched separately via `get_screenshot` for all 16.
  - Component sibling sets outside label frames on page `02 Components` were not separate top-level `<frame>` entries in the export queue (visuals captured in screenshots; individual child nodes can be read in Step 6 if needed).
  - 98 of 124 frames contain old sample content (`Result Analysis Portal`, `Aarav Mehta`, `Prof. Anil Kulkarni`, etc.) and 41 contain older `"In review"` chip text (code must use live PepsiCo × IBM data and `D-46` `"Under Review"`).
  - `S05` (merged into `S00` per `D-42`) and `S17` (standalone item detail overlay — detail views exist inside `S10 Analysis / Requirement detail` and `S19 Alert detail`) have no standalone `S05`/`S17` frames; `09 Flows` page is empty.
- **Open questions:** `D-84` (deploy checkpoint after Step 6) still marked `RECOMMENDED-PENDING` in `PROJECT_CONTEXT.md`. Ready for Step 3 (`HELIUM_STEP_03_SCHEMA.md`).


---

## Step 3 — Database Schema Migrations & Matching Prisma Schema (`D-81`)
- **Date:** 2026-12-20
- **Summary:** Created and applied **13 numbered forward-only SQL migrations** (`20261220221001`–`20261220221013`) to Supabase `dkcoztionwqhvmqprwlk` (`ap-southeast-1`, Postgres `17.12`) via Supabase MCP `apply_migration`. Schema covers **54 tables** in `public` (`users` separate from `people` per `D-77`, 7 statuses per `D-46`, `tasks` renamed from `activities` per `D-60`, generic `artifacts` + `artifact_versions` + `artifact_links` + `task_artifact_links` + `document_chunks`, approvals, collaboration/audit, alerts/progress, internal-by-default governance tables, AI/platform settings, single `app_settings('demo_date', '"2026-12-11"')`, RLS enabled on all 54 tables with 0 policies and 0 anon/authenticated grants, append-only triggers with reset-mode exception only on event/version tables, consistency triggers, `v_modules_without_seven_phases`, FK/composite/partial-unique indexes, and 4 generated English `tsvector` + GIN FTS indexes). Wrote matching `backend/prisma/schema.prisma`, `backend/supabase/tests/schema_checks.sql`, `backend/supabase/README.md`, and `docs/KB_MAPPING.md`.
- **Migrations applied (in order):**
  1. `20261220221001_extensions_and_helpers.sql` (`20261220164545`)
  2. `20261220221002_identity_and_structure.sql` (`20261220164600`)
  3. `20261220221003_phases_criteria_tasks.sql` (`20261220164615`)
  4. `20261220221004_artifacts_and_links.sql` (`20261220164625`)
  5. `20261220221005_approvals.sql` (`20261220164631`)
  6. `20261220221006_collaboration_feeds_audit.sql` (`20261220164639`)
  7. `20261220221007_alerts_and_progress.sql` (`20261220164647`)
  8. `20261220221008_governance_tables.sql` (`20261220164655`)
  9. `20261220221009_documents_ai_platform.sql` (`20261220164703`)
  10. `20261220221010_seed_settings_and_helpers.sql` (`20261220164709`)
  11. `20261220221011_security_hardening.sql` (`20261220164718`)
  12. `20261220221012_triggers_and_views.sql` (`20261220164729`)
  13. `20261220221013_indexes_and_fts.sql` (`20261220164745`)
- **Known issues / deviations:**
  - Added narrow `public.task_artifact_links` bridge table (tasks are in `public.tasks`, not `public.artifacts`, so `artifact_links` FKs could not hold task IDs directly).
  - Added `modules.target_release_code` (modules are not in `public.artifacts`).
  - Included `public.ai_index_state` from `DATA_MODEL.md` §2.8 alongside Step 3 tables.
  - Advisors returned `INFO` only (`rls_enabled_no_policy` ×54 intentional deny-by-default; `unused_index` ×147 expected on empty DB).
  - `prisma db pull` comparison deferred to Step 4 once real `DATABASE_URL` is configured locally.
- **Open questions:** Confirm Step 4 KB importer (`backend/seed`) may parse `BR-01..08` / `NFR-01..08` from `PCW-REQ-001` Master SRS Markdown and verify exact count of mock PRs in KB Markdown (if any).


---

## Step 4 — Seed Pipeline (Parser, Deterministic Bundle, Batched Idempotent Loader & Reconciliation)
- **Date:** 2026-12-20
- **Summary:** Completed deterministic KB parser (`backend/seed/parse/`), Zod bundle schema (`backend/src/seed/schema.ts`), pure normalization/fingerprint/progress modules (`normalize.ts`, `fingerprint.ts`, `calc.ts`), batched idempotent loader (`backend/src/seed/loader.ts` + `backend/seed/load.ts`), and reconciliation suite (`backend/seed/reconcile.ts`). Loaded all PepsiCo × IBM KB data into live Supabase (`dkcoztionwqhvmqprwlk`): **209/209** files accounted (`12` JSON + `197` MD), `0` rejected, deterministic SHA-256 `17414ad6344e82a314e3bc81d4f077f0a0e187ca2c04ec41aeaf413d11fd7519`, **71** documents, **175** versions, **514** FTS chunks, **351** total artifacts. Proven idempotent across consecutive loads (Run 2 `insertedCounts: {}`, P6 unreachable-`KB_ROOT` run `insertedCounts: {}`, identical business checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`). All **89/89** reconciliation assertions passed (`atRiskModules: ["PROD (Product Listing & Details)"]`). Prisma `db pull --print` matched local `schema.prisma` (**54/54** models, **0** field diffs). Vitest (**8/8**) and `tsc` build passed. Initialized local Git repo (`main`) linked to `origin` (`https://github.com/SDLC-Workspace/SDLC-Command-Center.git`, nothing committed/pushed yet).
- **Migrations applied:** None (Step 3 migrations `20261220221001`–`20261220221013` unchanged).
- **Known issues / notes:**
  - `loader.ts` initially ran row-by-row over Singapore RTT and was canceled during first attempt (`seed_runs` row 1 remains `status='running'` as audit trail); replaced with batched `createMany({ skipDuplicates: true })` (~18–28s per run).
  - `comment_mentions = 0` (KB `comments.json` contains zero `@` tokens).
  - `alerts.json` `"Assigned"` mapped to `open` (`AL-004`, `AL-005`) preserving `"Assigned"` in `detail.kb_state`.
  - `DEC-01` decider split (`David Wilson` primary, full string appended to `rationale`).
  - `backend` `npm audit`: 9 warnings (deferred to Step 10; no `--force`).
  - Initial `backend/.env` `DATABASE_URL` failed auth until user reset DB password and updated `.env`.
- **Open questions:** Confirm GitHub repo visibility (Private), commit/push plan (including whether to exclude untracked root duplicate docs/`test.css`/`.zip`), and whether to add `D-90` (loader/parser conventions). Ready for Step 5 after approval.


---

## Step 5A — Real Authentication End to End (No RBAC Yet)
- **Date:** 2026-12-21
- **Summary:**
  - **Part 0:** Updated stale `seed_runs` row `ab28963b-4945-483c-9e66-3faf189563e6` (`running` → `failed` with note). Copied `PROJECT_CONTEXT (1).md` (v1.9) and `HELIUM_STEP_05A_AUTH.md` into `docs/`. Added `.gitattributes` (`* text=auto`), expanded `.gitignore` (`*.local.json`, `Mini Project Keys.txt`, KB zip, `test.css`, `.prisma`, root duplicate docs). Confirmed repo commit size `20.68 MB` (`design-assets/figma-export` `17.14 MB`, largest file `seed-bundle.json` `1.37 MB`). Created single initial local commit `662195e` on `main` (NO push, `origin` unchanged per `D-92`).
  - **Migration 0014:** Applied `20261221054500_account_allowlist.sql` (Supabase version `20261221054236`), updated `backend/supabase/README.md` and `backend/prisma/schema.prisma` (`AccountAllowlist`), validated & generated Prisma client v6.1.0.
  - **Accounts & scripts:** Added `backend/seed/accounts.example.json`, `schema.ts`, `mask.ts`, `load.ts` (`npm run accounts:load`), `provision.ts` (`npm run accounts:provision`). Masked emails only; one-time recovery links printed to stdout only.
  - **Backend auth & hardening:** Confirmed live Supabase JWKS uses asymmetric **ES256** (`kid: a68af1d2-8740-4721-be3f-64a94cded541`). Added `src/lib/errors.ts`, `src/plugins/auth.ts` (`jose` JWKS verifier, 30s allow-list cache, `realIdentity` & `effectiveIdentity`, `409` persona-link conflict guard), `src/modules/identity/me.routes.ts` (`/api/v1/me`, `/api/v1/me/personas`, `/api/v1/me/persona` with `audit_log`), `src/app.ts` (helmet, strict `FRONTEND_ORIGINS` CORS allow-list, 30/min rate limit on `/me*`, 1 MiB body limit, `x-request-id`, redacted logs, standard error & 404 envelopes).
  - **Frontend auth & shell:** Created `frontend/.env` (public keys only; fixed trailing `/rest/v1/` suffix caught on **both** `backend/.env` and `frontend/.env`!). Built `labels.ts`, `supabase.ts`, `api.ts`, `AuthProvider.tsx`, `Banner.tsx`, `PersonaSwitcherMenu.tsx`, `LoginPage.tsx` (exact S01, Microsoft removed per `D-74`), `SetPasswordPage.tsx` (deviation: S01 card pattern), `ForbiddenPage.tsx` (exact S29 403), updated `Sidebar.tsx`, `TopBar.tsx`, `AppShell.tsx` (persistent Info banner when `actingAs` — deviation), `App.tsx`.
  - **Verification:** Vitest **17/17** passed (2 files: `seed-and-progress.test.ts` 8, `auth.test.ts` 9); backend `tsc` PASS; frontend `tsc --noEmit && vite build` PASS (`dist/assets/index-NZVXNOVC.js` 469.07 kB); secret scan **0 hits** across 590 repo files and `frontend/dist`; `.gitignore` verified for `accounts.local.json`, `backend/.env`, `frontend/.env`; live PostgREST anon check on `/rest/v1/tasks` returned HTTP `401` (`42501 permission denied for table tasks`).
- **Migrations applied:** `20261221054500_account_allowlist.sql` (`20261221054236`).
- **Deviations / notes:**
  - `/set-password` screen: built from S01 card pattern & existing form controls (no Figma frame exists).
  - Persona switcher menu & persistent `"Viewing as {name}, {role}."` Info banner: built from existing Figma Banner/popover patterns (no Figma frame exists).
  - Caught & stripped unintended `/rest/v1/` suffix from `SUPABASE_URL` / `VITE_SUPABASE_URL` in both `.env` files.
  - Stray `backend/seed/bundle/schema.js` was present from earlier and included in commit `662195e` (harmless; can remove in cleanup).
  - Email confirmation check rejects explicit `email_verified === false` (in token root or `user_metadata`); Supabase Auth sign-up is closed and provisioning sets `email_confirm: true`.
  - Supabase Dashboard Auth settings cannot be read via MCP — listed in Step 5A report for user confirmation.
- **Open questions:** User to create `backend/seed/accounts.local.json`, run `accounts:load` & `accounts:provision`, execute the 7-point manual checklist, and decide `D-92` repo location before pushing.


---

## Step 5B — Permissions, Visibility Filter, Progress Engine & Read APIs
- **Date:** 2026-12-21
- **Summary:** Implemented pure RBAC policy module (`backend/src/modules/identity-access/policy.ts`, strictly matching `ARCHITECTURE.md §19.2`), centralized scoping/visibility layer (`scoped.ts`), batched D-57 progress rollup service (`progress/service.ts` reusing `calc.ts` + `app_demo_date()`), single repository (`reads/repository.ts`), Zod schemas (`reads/schemas.ts`), all **29** read endpoints (`reads/reads.routes.ts`, zero Prisma imports), production-safe test identity injection guard, OpenAPI generation (`backend/openapi/openapi.json`, 33 paths), frontend generated types (`frontend/src/api/schema.d.ts`), and `docs/API_CONTRACT.md` (with full Figma screens-versus-data table). Upgraded `zod` to `3.25.76` for `zod-to-json-schema` `./v3` export compatibility. Replaced nested Prisma relation fan-out in rollups with flat parameterized `$queryRaw` queries, dropping overview/dashboard query counts from `25` → **`11`** (<= 12).
- **Migrations applied:** None (all 5 `EXPLAIN ANALYZE` queries executed in `< 1 ms` using existing indexes).
- **Verification:**
  - Vitest: **5/5 files, 33/33 tests PASS** (`prisma-boundary` 1, `policy.matrix` 10, `seed-and-progress` 8, `auth` 9, live DB `leakage` 5).
  - Step 4 parity verified through live API for Admin & PM (`U02`): `73.8` / `73.75`, 4 categories, 6 phase-wise %, `2/5/10/2/1/74/1`, overdue `PCW-T070,PCW-T080`, blocked `PCW-T080`, 3 delayed phases, 6 open alerts, 3 pending approvals.
  - Leakage verified across `C01`, `C04`, `C05` (temporary `HOME`-only restriction reverted cleanly, `restricted_cnt = 0`): 0 internal rows leaked, `404` on internal IDs, `403` on internal routes.
  - Query counts / payload / remote Singapore timings: `home` (`11` q, `8,904` B, p50 `719 ms` / p95 `782 ms`), `dashboard` (`11` q, `25,936` B, p50 `651 ms` / p95 `720 ms`), `moduleOverview` (`11` q, `4,921` B, p50 `624 ms` / p95 `682 ms`).
  - OpenAPI & types deterministic (`OPENAPI_DIFF=False`, `TYPES_DIFF=False`).
  - Builds: backend `tsc` PASS (`BE_BUILD_EXIT=0`), frontend `tsc --noEmit && vite build` PASS (`FE_BUILD_EXIT=0`).
  - Secret scan: **0** hits across 604 repo files and `frontend/dist`.
- **Known issues / open questions:**
  - Step 5A & Step 5B remain uncommitted in working tree pending combined user + Claude approval.
  - All 95 seeded tasks are `internal` (`0` shared) → clients see empty task lists (`no_shared_items`) — flagged for Claude.
  - ESLint is not configured in either package (skipped per user approval; `tsc --noEmit` used).
  - Note for Render deployment (Step 6C/10): set `connection_limit=5` on `DATABASE_URL` when using Supabase Free Session pooler (`max_clients = 15`).
  - `backend` `npm audit`: 10 warnings (deferred to Step 10; no `--force`).


---

## Step 5C — Typed Response Contracts & Data-Gap Closure
- **Date:** 2026-12-21
- **Summary:**
  - **Part 0:** Verified zero imports and deleted stray `backend/seed/bundle/schema.js`. Committed Step 5A (`f60ae15`) and Step 5B (`12635ec`) locally on `main` (NO push per `D-92`).
  - **Part 1:** Replaced every `z.record(z.unknown())` success response schema across all **30** read endpoints (29 original + `GET /api/v1/projects/:id/meetings`) with strict Zod DTOs using literal unions, ISO strings, explicit nullability, shared pagination envelope, and `permissions` objects (`reads/schemas.ts`, `reads/reads.routes.ts`). Regenerated `backend/openapi/openapi.json` (`34` paths) and `frontend/src/api/schema.d.ts` (`87,141` B, `0` top-level `unknown`/`Record<string, unknown>` success responses). Added `serializer-strip.test.ts` proving unknown/leaked fields are stripped.
  - **Part 2:** Parsed `14` milestones (`M01`–`M14`) deterministically from `PCW-TML-001_Master_Project_Timeline.md` `## Milestones` (`8` `done`, `6` `open`; `visibility = 'shared'`; `M01`/`M02` linked to `PROJECT-P1`, `M03`–`M14` project-level). Deterministic bundle SHA-256 `1d129456164dacfa64d8828868dbe26d1225c1539250b8e5b0dd9e95e3222117`. Loaded idempotently (Run 1 inserted `{ milestones: 14 }`; Run 2 inserted `{}`). Reconciliation passed **92/92** checks (`89` existing + `3` milestone checks). Enriched `GET /api/v1/phases/:id/milestones` to return `{ items, timeline }` (union of milestones + phase planned dates + releases).
  - **Part 3:** Inspected all `11` `meeting_records` (`58` participants); none are schema-scoped to modules. Added `GET /api/v1/projects/:id/meetings` (clients see `9` shared; team sees `11`) without guessing module links.
  - **Part 4:** Audited KB docs for Design gallery (`0` image/Figma files), Implementation items (`0` structured items; narrative + 40 PRs already loaded), Test runs (`test_case` results + prose summary, no multi-run history table), and Environments (`PCW-REL-001` conceptual table only, `0` URLs). Did not implement them.
  - **Part 5:** Installed ESLint + `typescript-eslint` flat config (`eslint.config.js`) in both packages (`npm run lint`) and added `connection_limit=5` comment guidance to `backend/.env.example`.
- **Migrations applied:** None.
- **Verification:** Vitest **6/6 files, 34/34 tests PASS** (`serializer-strip` + live DB `leakage` + `<= 12` queries: `home 12`, `dashboard 11`, `moduleOverview 11`). `openapi.json` (`34` paths) & `schema.d.ts` (`0` unknown responses). Lint/build/secret scan results recorded in final Step 5C report.
- **Open questions:** Confirm whether project-level meetings should stay project-only or gain explicit links to modules/requirements in a future migration, and decide which Part 4 gaps (if any) to mock/defer.


---

## Step 6A — Component Library, Sidebar, S00 Home, S06 Project, S08 Category, S09 Module Overview
- **Date:** 2026-12-21
- **Summary:**
  - Installed approved frontend packages (`@radix-ui/react-dialog`, `tabs`, `popover`, `tooltip`, `checkbox`, `select`, `switch`, `lucide-react`, `dompurify` + `@types/dompurify`, `@playwright/test`, `@axe-core/playwright`).
  - Moved `frontend/src/lib/labels.ts` → `frontend/src/config/labels.ts` (Step 6 §0.3, `D-90` `Tasks`, `D-46`/`D-95` 7 statuses). Added `frontend/src/lib/format.ts` (demo-clock date helpers, zero relative times), `frontend/src/api/types.ts` (strictly derived from generated `schema.d.ts`), and `frontend/src/api/queries.ts` (TanStack Query w/ `keepPreviousData`).
  - Built reusable Figma component library in `frontend/src/components/ui/` (all 12 Figma groups: `Button`, `Chips` incl. `To do`/`On hold`/`Under review`, `Forms`, `Navigation` incl. `PhaseStepper` & `UnderlineTabs`, `Progress`, `Cards`, `WorkItems`, `Comments`, `Tables`, `Overlays`, `States`, `PeopleFiles`) using `tokens.css` variables only (zero raw hex codes).
  - Upgraded `Sidebar` (wired to `GET /projects/:id/structure`, Radix project switcher popover, uppercase category links, team-only alert badges, real status dots, `72px` collapsed mode at `1024px` matching Figma), `TopBar` (team-only Alerts bell, `Demo date: Dec 11, 2026`, Copilot Preview popover with zero calls), `AppShell`, and `WorkspaceLayout`.
  - Built screens on live API data: `HomePage` (S00 + empty + loading + client view), `ProjectDashboardPage` (S06 + client view + 1280/1024), `CategoryDashboardPage` (S08), `ModuleOverviewPage` (S09 + client view + loading + archived + 1280/1024), `PhasePlaceholderPage` (S10 shell w/ neutral `"Coming in 6B"`), and `ComingSoonPage` (for 6C routes). Fixed `AuthProvider.tsx` `useMemo` lint warning.
  - Caught & fixed 5 visual/a11y polish items via Playwright + axe-core (`--space-12` undefined token → `12px`, `NeutralChip` overflow wrapping on S09 `Documents`, `S06` header `"+ Add module"` alignment, `ProgressRing` 56px font breathing room, `Sidebar` & `TopBar` `label-content-name-mismatch` axe violations, and `Sidebar` clipping at full height).
  - User loaded & provisioned 2 real accounts via `npm run accounts:load` / `accounts:provision`. Local dev servers started outside sandbox (`:4000`, `:5173`).
- **Migrations applied:** None.
- **Verification:**
  - Live Step 4 parity confirmed via API snapshot: `projectProgress = 73.8` (exact `73.75`), `openAlerts = 6` (`3` open + `2` ack + `1` snoozed; `1` resolved = `7` total rows), `pendingApprovals = 3`, `modulesBlocked = 1`, `delayedPhases = 3`, `overdueTasks = 2`, `dueIn14Days = 15` (team) / `0` (client), `tasksCountTeam = 3` / `tasksCountClient = 0` (`CONT-P2`).
  - `tsc --noEmit`: PASS (`0` errors).
  - `eslint .`: PASS (`0` errors, `0` warnings).
  - `vite build`: PASS (`dist/assets/index-DdfMMo-r.js` `639.87 kB`, `index-B8H7qhkx.css` `25.68 kB`).
  - Forbidden-strings source & rendered DOM scan: **0 hits**. Raw hex scan (`components`/`pages`): **0 hits**. Secret scan: **0 hits** across `631` repo files and `frontend/dist`.
  - Playwright (`1440×900` + `1024×768`) & axe-core (local Google Chrome, real DB snapshot intercepted in test script): **0 total / 0 critical / 0 serious violations** on all 6 audited views (`S00`, `S06`, `S09` × team & client), **0 horizontal overflow**, **0 text < 12px**, computed styles match Figma (`bodyBg rgb(255,255,255)`, `sidebarW 240/72`, `topbarH 72`, `h1 Newsreader 48/56`, `h2 40/48`, primary btn `40px rgb(0,0,0) 8px`).
- **Deviations / API gaps:**
  - `ModuleOverviewResponse` lacks module-level `recentActivity` and a dedicated `members` array (omitted rather than fabricated). `isArchived` checks `statusRollup === 'on_hold'` (no `archived` boolean on module DTO).
  - Right-column lists capped at `5` deadlines / `5` activity rows (`6` attention rows on Home) to match Figma vertical balance.
  - One transient `500` occurred during parallel scratch DB dump (likely Supabase Session pooler drop; re-run succeeded cleanly) — reinforces `connection_limit=5` on Render.
- **Open questions:** Confirm manual login/password check + review Part 6A screens at `http://localhost:5173` before starting Part 6B. Confirm `D-92` repo path before Step 6C deploy checkpoint.


---

## Step 6B — Phase Workspace (All 7 Phases), 3 API Gap Fixes, Local Commits (`D-101` / `D-102`)
- **Date:** 2026-12-21
- **Summary:**
  - **Part A (housekeeping):** Committed Step 5C (`7621f45`, `feat(api): step 5C typed contracts, milestones, ESLint`) and Step 6A (`6dbe1c7`, `feat(ui): step 6A components, sidebar, dashboards`) locally on `main` (NO push per `D-92`). Confirmed `AuthProvider.tsx` lint warning already resolved (`LINT=0`). Verified Playwright snapshot tooling & PNGs live strictly outside the repo in `<appDataDir>/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/scratch/` (zero app imports).
  - **Part B (3 API gaps on `GET /modules/:id/overview`):** Added `isArchived` (from `modules.archived_at`), `recentActivity` (last 10 module events, visibility-filtered), and `members` (active module-allowed members; `email: null` and `phases: []` for client roles so internal emails and task assignments never leak). Batched `documents`, `dependencies`, `recentActivity`, and `members` into 1 parameterized Postgres query, dropping `moduleOverview` query count from `11` → **`10`** (`<= 12`). Regenerated `backend/openapi/openapi.json` (`34` paths) and `frontend/src/api/schema.d.ts`. Updated `docs/API_CONTRACT.md` and added team/client/restricted-member leakage tests (`34/34` pass). Updated S09 `ModuleOverviewPage` to use real `isArchived` and render `Members` + `Recent activity`.
  - **Part C (decisions):** Stakeholder inputs renders project-level meetings under `"Project-level meetings"` (`11` team / `9` client); Timeline renders `/phases/:id/milestones` union; `design_gallery`, `implementation`, `test_runs`, and `environments` render honest Figma empty states with API reason (`no_data`); `tasks` stays internal (`no_shared_items` for clients); referenced `D-101` (5C) and `D-102` (6A).
  - **Part D (all 7 SDLC phases, read-only):** Built `MarkdownViewer` (escape-first + `DOMPurify` allow-list), `tabConfig.ts`, `CommonTabs.tsx` (`Overview`, `Tasks`, `Exit criteria`, `Discussion`, `Approvals`, `History`, `Documents` defaulting to latest version), `ArtifactTabs.tsx` (`ArtifactRegisterTab` + detail `SlideOver`, `StakeholderInputsTab`, `CoverageMatrixTab`, `TimelineTab`, `BudgetTab`, `ResourcesTab`, `MonitoringTab`, `EnvironmentsGapTab`, `EmptyGapTab`), and `PhaseWorkspacePage.tsx` (S10 shell synced to `?tab=`, internal tabs stripped via backend `availableTabs`, write controls inert with tooltip `"Available in the next step"`). Deleted replaced `PhasePlaceholderPage.tsx`.
  - **Manual 5A login status (reported by user):** Email/password PASS, wrong password PASS, sign out PASS, persona switcher PASS; Google OAuth not enabled yet in Supabase Dashboard (`validation_failed: provider is not enabled`).
  - **Visual & a11y fixes caught in 6B:** Fixed `ExitCriteriaTab` `aria-prohibited-attr` axe violation + inline `Add criterion` alignment; fixed `DocumentsTab` defaulting to `versionNo: 1` (empty `0.1`) instead of latest version (`1.3` with full Markdown).
- **Migrations applied:** None.
- **Verification:**
  - Backend: `openapi:generate` (`34` paths), `api:types`, `lint` (`0` errors/warnings), `build` (`PASS`), `vitest run` (`6/6` files, **`34/34` pass**; `home 11q`, `dashboard 11q`, `moduleOverview 10q` / `11,383` B / p50 `639 ms`).
  - Frontend: `tsc --noEmit` (`0`), `eslint .` (`0` errors/warnings), `vite build` (`dist/assets/index-BUMV6R7b.js` `780.33 kB`, `index-BxNWTPNg.css` `26.82 kB`).
  - Scans: forbidden strings **0 hits**, raw hex colors **0 hits**, `< 12px` text **0 nodes**, secret scan **0 hits** (`636` repo files + `frontend/dist`).
  - Playwright & axe (`1440×900`, real DB snapshot): **`0` total / `0` critical / `0` serious violations** on all 6 audited views (`Requirements register`, `Exit criteria`, `Approvals` × team & client), **`0` horizontal overflow** across all 15 screenshots, computed styles match Figma (`bodyBg rgb(255,255,255)`, `h1 Newsreader 32/40`, `h2 Inter 20/28`, `tablistH 49px`).
- **Deviations / open items:**
  - Google OAuth still disabled in Supabase Dashboard (`validation_failed: provider is not enabled`).
  - `PROJECT_CONTEXT.md` v2.1 stays at `PROJECT_CONTEXT (1).md` per user instruction (`docs/PROJECT_CONTEXT.md` left untouched).
  - Ready for **Part 6C** (S07, S19, S20, S25, S03, S04, S29 404/500/offline) and then **6D deploy** after approval.


---

## Step 6C — Remaining Screens (S07, S19, S20, S25, S03, S04, S29), Code Splitting, Full Axe & Keyboard Audit
- **Date:** 2026-12-21
- **Summary:**
  - **Part A (housekeeping):** Committed Step 6B locally on `main` (`663b33f`, `feat(ui): step 6B phase workspace and API gap fixes`, NO push). Playwright tooling & snapshots kept outside repo in `<appDataDir>/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/scratch/`.
  - **Backend minor addition:** Added optional `origin` query param and response field to `GET /api/v1/projects/:id/library` (`schemas.ts`, `repository.ts`, `API_CONTRACT.md`); regenerated `openapi.json` (`34` paths) and `schema.d.ts`. Kept `GET /api/v1/projects/:id/members` returning HTTP `403` for client roles per `ARCHITECTURE.md §19.2` (flagged for Claude).
  - **Part B (screens):**
    - `ProjectWorkspacePage` (S07 + client view: `19` team / `17` client docs, releases, planning card, Markdown viewer SlideOver, team-only `Members` link).
    - `AlertsPage` (S19 + client view + Alert detail SlideOver: filters, High-first sort, redacted generic copy for clients, inert lifecycle actions with tooltip, grey `AI` `"AI explanation coming soon"` card). Removed `opacity-75` on resolved alert cards to satisfy WCAG AA contrast (`0/0` axe violations).
    - `DocumentLibraryPage` (S20 + client view + Markdown viewer SlideOver: filters by `type`, `phase`, `module`, `status`, `visibility`, `origin`, paginated `25` rows + `"Load more"` button).
    - `MembersPage` (S25: read-only table `18` members + empty `Invitations` tab for Step 9A; clients receive `403` → `PermissionDeniedState`).
    - `ClientsPage` (S03) & `ClientDashboardPage` (S04): admin-only (`403` → `PermissionDeniedState` for non-admin), added admin-only `Clients` link on Home sidebar.
    - `ErrorPages` (S29: 404 catch-all, 500 global React `ErrorBoundary`, offline page) + live browser `online`/`offline` `OfflineBanner` inside `AppShell`.
    - Added 6 TanStack Query hooks in `queries.ts`.
  - **Part C (code splitting & quality):**
    - Added route-level `React.lazy` + `<Suspense>` in `App.tsx` and vendor `manualChunks` in `vite.config.ts`.
    - **Bundle size:** entry chunk dropped from **`780.33 kB`** (`224.29 kB` gzip) → **`38.28 kB`** (`11.35 kB` gzip, **`-95.1%`**) with zero Vite chunk warnings (`vendor-supabase 233.15 kB`, `vendor-react 187.15 kB`, `vendor-radix 107.56 kB`, `PhaseWorkspacePage 49.70 kB`, `WorkspaceLayout 43.60 kB`, `vendor-query 36.18 kB`, `vendor-dompurify 34.07 kB`, all other route chunks `0.75–11.60 kB`).
    - **No deploy in Step 6C** (deployment is Step 6D).
- **Migrations applied:** None.
- **Verification:**
  - `backend`: `openapi:generate` (`34` paths), `lint` (`0` errors/warnings), `build` (`PASS`), `vitest run` (`6/6` files, **`34/34` pass**; `home 11q`, `dashboard 11q`, `moduleOverview 10q`).
  - `frontend`: `api:types`, `typecheck` (`0`), `lint` (`0` errors/warnings), `build` (`PASS`, zero warnings).
  - Scans: forbidden strings **0 hits**, raw hex **0 hits**, `< 12px` text **0 nodes**, secret scan **0 hits** (`646` repo files + `frontend/dist`).
  - Playwright & axe (`1440×900`, real DB snapshot): **`27/27` views = `0` critical or serious violations** (`S00`, `S06`, `S07`, `S08`, `S09`, `S10` across all 7 phases, `S19`, `S20`, `S25`, `S03`, `S04`, `S29-404`, `S29-403` × team & client). Minor/moderate count `1` on `S25-403`/`S03-403` (`PermissionDeniedState` heading level — non-blocking, `0` critical/serious).
  - Keyboard walk-through (`Home` → `Project` → `Module` → `Phase tab` → `Alert` → `Library`): **`6/6` steps `trapped: false`**, visible `solid 2px` focus ring on every step.
- **Deviations / API gaps:**
  - `S25 Members` stays team-only (`403` for clients per approved `ARCHITECTURE.md §19.2`) — flagged for Claude confirmation.
  - `S20 Document Library` fetches up to `limit=200` (backend max page size); cursor chaining for items `201..351` can be added in Step 7/10 if needed.
  - Conflict dialog (`ConflictDialog`) remains ready in `components/ui/States.tsx` to be wired when mutations arrive in Step 7A.
  - Ready for Step 6C approval and **Step 6D (`HELIUM_STEP_06D_DEPLOY.md`)**.


---

## Step 6D-1 — Deploy Preparation (Hygiene Scan, Render/Vercel Configs, `health/db`, Runbook)
- **Date:** 2026-12-21
- **Summary:**
  - Committed Step 6C locally on `main` (`75665e8`, `feat(ui): step 6C remaining screens, code splitting, axe audit`).
  - **Full git-history scan (`7` commits, `877` unique paths, `803` unique text blobs):** `0` forbidden files (`.env*`, `accounts.local.json`, `Mini Project Keys.txt`, KB zip), `0` JWT-like strings, `0` `sb_secret_` tokens, `0` `gsk_` tokens, `0` exact matches for local `.env` secrets (`dbPass`, `serviceRoleKey`, `groqKey`). The `3` `SUPABASE_SERVICE_ROLE_KEY=` regex hits are solely the `YOUR_SUPABASE_SERVICE_ROLE_KEY` placeholder in `backend/.env.example`; the `4` non-`example.com` email-pattern hits are solely the `DATABASE_URL` placeholder in `backend/.env.example` and the JSDoc example in `backend/seed/accounts/mask.ts`.
  - **Frontend dist scan (all `assets/*.js` chunks):** `0` real secrets (`1` bare library prefix literal `sb_secret_` inside `@supabase/supabase-js` key-prefix guard).
  - **Backend Render prep:** Added `backend/.node-version` (`22`), `engines.node` `">=22 <25"`, Prisma `binaryTargets = ["native", "debian-openssl-3.0.x"]` (regenerated cleanly, `PRISMA=0`), `trustProxy: true` in Fastify, and public `GET /api/v1/health/db` (`SELECT 1`, returns `200`/`503` with zero data). Confirmed `SUPABASE_SERVICE_ROLE_KEY` is NOT needed at runtime on Render.
  - **Frontend Vercel & backup prep:** Added `frontend/vercel.json` (SPA rewrite to `/index.html`), `scripts/run-local.ps1`, and `docs/DEPLOY_RUNBOOK.md` (personal private repo, Render Singapore, Vercel Hobby, Supabase URL Configuration, 5-min uptime monitor, rollback, local backup).
  - **Remote note (`D-92`):** User provided `https://github.com/SDLC-Workspace/SDLC-Command-Center` (already configured as `origin`), which is an **organization** repo — NOT a personal-account repo. Left `origin` unchanged and did NOT push; runbook covers creating a personal private repo (or manual Vercel CLI fallback).
- **Migrations applied:** None.
- **Verification:**
  - `prisma generate` (native + `debian-openssl-3.0.x`): **PASS (`0`)**.
  - `backend` `lint` (`0` errors/warnings), `build` (`PASS`), `vitest run` (`6/6` files, **`34/34` pass**; `home 11q`, `dashboard 11q`, `moduleOverview 10q`).
  - `NODE_ENV=production` local smoke test on `dist/server.js` (`--max-old-space-size=384`, **no** service-role key): `testIdentityResolver` refused (`SECURITY VIOLATION`), `/api/v1/health` `200` (`nosniff`, `x-request-id`), `/api/v1/health/db` `200` (`db: connected`), `/api/v1/me` `401`, CORS refused for disallowed origin (`403`) and allowed for explicit Vercel origin (`200`).
- **Pending (Phase 6D-2):** User to create personal private repo (or confirm Vercel CLI option), push `main`, deploy Render + Vercel, configure Supabase URLs, and reply with the two live URLs for smoke testing.


---

## Step 7A — Write Infrastructure, Task Status, Exit Criteria, Comments, Reset Demo Data
- **Date:** 2026-12-22
- **Summary:**
  - **Part 0 (housekeeping & library fix):** Left git uncommitted (no push per prompt). Restricted `GET /api/v1/projects/:id/library` strictly to `['document', 'file', 'link', 'design_file']` in Zod (`400` on non-doc types) and repository → verified **`71` team / `69` client**. Updated S20 `DocumentLibraryPage` Type dropdown and subtitle.
  - **Part 1 (write infrastructure):** Added `backend/src/modules/writes/{schemas,rules,tx,service,reset.service,writes.routes}.ts`. Single-transaction execution, `policy.can` checks (`404` hidden, `403` denied), `422 workflow_rule_violation` with machine `rule` code, `409 version_conflict` optimistic concurrency (`updateMany` guarded on `version`), `public.app_demo_date()` business date, `task_events`/`phase_events`/`activity_events`/`audit_log` writes, write rate limit `60`/min/user (`hook: 'preHandler'`), zero Prisma imports in route files, OpenAPI regenerated (**`45` paths**) and `frontend/src/api/schema.d.ts` regenerated.
  - **Part 2 (tasks):** Implemented `PATCH /api/v1/tasks/:id/status` with full D-46 transition matrix (all 49 pairs unit-tested), required `note`/`blocker`/`holdReason`/`reason`, `reviewOn`/`blockedOn`/`completedAt` set to demo date, soft dependency gate (`422 dependency_incomplete` unless `confirmOverlap: true`). Enriched `phaseTasksResponseDto` with `version`, `note`, `blocker`, `holdReason`, `reviewOn`, `blockedOn`, `dependencies`.
  - **Part 3 (criteria):** Implemented `POST /api/v1/criteria/:id/toggle` guarded on `kind === 'manual'` (`422 criterion_not_manual` for `approval`/`derived`) and blocking untick on `completed` phases (`422 phase_completed`). Enriched `phaseCriteriaResponseDto` with `kind`, `version`, `metByName`.
  - **Part 4 (comments):** Implemented `POST` for `phase_instance`, `artifact`, `alert`, plus `GET` for `artifact`/`alert` comments, `PATCH`/`DELETE` (soft delete returning redacted `body: ""`), `resolve`/`unresolve`, and `GET /api/v1/mentionables` (`email: null` for clients). Enforces visibility inheritance, mention visibility validation, `comment_mentions`, and `notifications` (`type: 'mention'`).
  - **Part 5 (Reset demo data, `D-112`):** Refactored `backend/src/seed/loader.ts` so `resetDemoData: true` executes atomically inside **one** `app.reset_mode` transaction using single-statement deletes (fixed PgBouncer `42601` multi-statement error caught in live E2E) while preserving `users`, `account_allowlist`, `audit_log`, `people` (incl. `auth_user_id`), `clients`, `projects`, `project_members`, `member_module_access`, `categories`, `modules`, and `module_dependencies`. Extracted reusable 92-check reconciliation into `backend/src/modules/seed/reconcile.ts` (reset mode verifies preserved user/link counts). Added single-flight background `ResetDemoService` (`POST /admin/reset-demo` → `202`, `GET /admin/reset-demo/status`).
  - **Part 6 (frontend):** Added `ToastProvider`, upgraded `CommentItem` (escaped mention pills, deleted placeholder, edited/resolved indicators), built reusable `CommentThreadPanel` (matching Figma `136:5743`), wired interactive `TasksTab` (status dropdown + required-field & overlap modals + `ConflictDialog`), `ExitCriteriaTab` (optimistic Radix checkboxes w/ rollback + locked approval rows matching `134:5407`), `DiscussionTab`, Requirement detail `SlideOver` `Details | Comments` tabs, minimal S28 `SettingsPage` with Admin-only `"Reset demo data"` card + `RESET` modal (deviation noted), and `15s` visible-tab polling on dashboards/lists.
- **Migrations applied:** None.
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (`45` paths), `vitest run` (`7/7` files, **`41/41` pass** incl. 49-pair matrix, rolled-back task/criteria/comment tx tests, `leakage` `71`/`69`, `home 11q`, `dashboard 11q`, `moduleOverview 10q`).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, zero warnings, entry `44.85 kB`).
  - Live E2E progress delta (`EC-ABOUT-P6-2`, `ABOUT-P6`): before `25% (1/4) / 87.5% / 80.6% / 73.8% (73.75)` → after tick `50% (2/4) / 91.7% / 81.9% / 74.2% (74.17)` → after untick `25% (1/4) / 87.5% / 80.6% / 73.8% (73.75)` (exact return).
  - Live Reset job (`39afc65a-d609-40c1-ac65-8520c6f5bd57`, `37.1s`): `status: succeeded`, **`92/92` checks passed**, identical checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, preserved exact IDs (`users`, `allowlist`, `peopleAndAuthLinks`, `modules`, `projects`), `/me` `200`, persona switch `C01` `200`, switch back `200`.
  - Scans: `60` frontend source files + `28` `dist/assets/*.js` chunks → `0` raw hex, `0` forbidden strings, `0` real secrets.
  - Playwright & axe (`1440×900`): `0` total / `0` critical / `0` serious violations on `S10-Tasks-Team`, `S10-Criteria-Team`, `S10-Discussion-MentionOpen-Team`, `S28-Settings-Admin`, `S28-ResetDialog-Open`, `S10-Discussion-Client`, `S28-Settings-Client`; `ResetDialogKeyboard` (`disabledBefore: true`, `enabledAfter: true`, `closedOnEscape: true`); `ClientNoInternalToggle: true`; `ClientNoResetCard: true`.
- **Deviations / open items:**
  - `S28 SettingsPage` is a minimal shell (read-only Profile/Account + Admin-only `"Reset demo data"` card with `RESET` confirmation modal — no Figma frame exists for Reset; full Settings preferences arrive in Step 7C).
  - Render + Vercel deploy (Step 6D-2 / Step 10 per `D-109`) remains parked until the user is ready.
  - Working tree left uncommitted (no push) per Part 0.1.


---

## Step 7B — Phase Transitions, Approvals & Invalidation, Document Versions, Alerts Lifecycle & Rules Engine
- **Date:** 2026-12-22
- **Summary:**
  - Committed Step 7A locally on `main` (`f5ca386`, NO push) before starting Step 7B. Step 7B left uncommitted (NO push).
  - **Part 1 (phase transitions):** Implemented `POST /api/v1/phases/:id/transition` with D-46 transition table (`backend/src/modules/writes/rules7b.ts`, `service7b.ts`), soft gating (`422 gating_overlap` unless `confirmOverlap` + `reason`), `approval_required` guard so gated phases enter `under_review` / `completed` only via approvals, internal-phase criteria guard (`422 criteria_unmet`) with PM/Admin `override: true` + `reason`, reopen (`reason` required, `reopened_count + 1`, sets `upstream_reopened = true` on later phases), and demo-date `actual_start`/`actual_end`.
  - **Part 2 (approvals):** Implemented `POST /api/v1/phases/:id/approvals`, `POST /api/v1/approvals/:id/decision`, and `POST /api/v1/approvals/:id/withdraw`. Enforces `D-99` (Platform Admin without persona refused `403`), designated approver role checks, `reject` comment required (`422`), `409 approval_not_pending`, `any_one` / `all` / `n_of_m` rules, `isApprovalCriterion` fallback for seeded `manual` exit criteria, and phase completion when all required criteria are met. Derived KB doc-per-phase mapping (`DOC-{MOD}-P{1..4}-01`; counts by phaseNo: `1:10, 2:10, 3:10, 4:9, 5:6, 6:4, 7:3`).
  - **Part 3 (document versions & invalidation):** Implemented `POST /api/v1/artifacts/:id/versions` (minimal Markdown path per `D-111`) using extracted pure `chunkMarkdownByHeading` (`backend/src/modules/seed/chunk.ts`). Creates immutable `artifact_versions` row, updates `current_version_id`, rebuilds `document_chunks`, and in the **same transaction** invalidates approved/acknowledged approvals pinned to older (or NULL-pinned) versions, un-meets approval criterion, sets phase to `under_review`, flags later phases `upstream_reopened = true`, writes events and approver notifications.
  - **Part 4 (alerts lifecycle):** Implemented `POST /api/v1/alerts/:id/{acknowledge|snooze|assign|resolve|reopen|share|unshare}` matching `ARCHITECTURE.md §17.3`, team-only, `alert.share` for PM/Admin, safe `clientText` redaction on share, `alert_events` (`acknowledged`, `snoozed`, `assigned`, `resolved`, `reopened`, `shared`, `unshared` — fixed typo bug on `assign`/`reopen`!), and audit rows. Exposed `personId` on `GET /api/v1/projects/:id/members` so `Assign` passes `people.id`.
  - **Part 5 (rules engine):** Built `backend/src/modules/alerts/engine.ts` (`evaluateRulesPure`, `evaluateProjectAlerts`, `safeEvaluateProjectInBackground`, `runScheduledAlertEvaluation` w/ Postgres `pg_try_advisory_lock(720_702)` running every 15 min in `backend/src/server.ts`). Reuses Step 4 `computeAlertFingerprint`. Kept `alert_rule_configs` at **5 rows** to preserve 92/92 reconcile; per `D-110`, `R06`, `R07`, and `R09` default `enabled = false` in `DEFAULT_RULE_ENABLED` so freshly seeded DB emits `0` new alerts; mock external rules (`PR_IDLE`, `MAIN_BUILD_FAILING`) skip auto-resolve when no real telemetry exists; `AL-007` (`snoozed_until = NULL`) stays `snoozed`.
  - **Part 6 (frontend):** Regenerated `backend/openapi/openapi.json` (`57` paths) and `frontend/src/api/schema.d.ts` (fixed `PostJsonBody` optional `requestBody?`). Wired live `PhaseWorkspacePage` header transitions/dialogs (overlap, block, reopen, override `134:5966`, invalidated `124:5020` & `upstreamReopened` banners), `ApprovalsTab` (Request, Approve/Acknowledge, Reject dialog `137:6202`, Withdraw, invalidated banner `137:6136`), `DocumentsTab` (`Upload new version` → `"New version"` Markdown dialog), and `AlertsPage` (`Run rules`, lifecycle action buttons, `Snooze`/`Assign`/`Share` dialogs, `<CommentThreadPanel targetType="alert" />`, `ConflictDialog`).
- **Migrations applied:** None.
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (`57` paths), `vitest run` (`8/8` files, **`47/47` pass** incl. `writes7b.test.ts` `6/6`, `leakage.test.ts` `5/5`, queries `11/11/10`, bytes `8904/26096/11383`).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, zero warnings, entry `44.84 kB`).
  - Seed non-regression (`D-110`): 2 consecutive `POST /projects/PR-001/alerts/evaluate` calls on fresh seed → **`0` created, `0` reopened, `0` autoResolved, `7` alerts (`6` open/ack/snoozed, `1` resolved), exact field/fingerprint identity**.
  - Live E2E (`verify_7b_e2e.mjs`, tagged `x-audit-reason: verification run`, `20` audit rows): `(a)` `PCW-T043` `to_do → in_progress`; `(b)` `EC-API-P5-2` ticked + `APR-API-06` requested (`3 → 4`) + withdrawn (`4 → 3`); `(c)` `C01` approved `APR-CONT-07` (`3 → 2`, `CONT-P2` `75% → 100%`, `CONT` `45.8% → 50%`, `Brands & Communication` `58.3% → 59.7%`, `PR-001` `73.75% → 74.58%`, Admin `403`, PM `403`, dup `409 approval_not_pending`); `(d)` `DOC-ABOUT-P1-01` → `v4` invalidated `APR-ABOUT-01`/`APR-ABOUT-02`, `ABOUT-P1` `under_review`, `ABOUT-P2` `upstreamReopened: true`, created **`AL-009` (`R02`)**; `(e)` internal comment hidden from client; `(f)` `AL-003` ack → snooze → assign (`Rachel Kim`) → resolve → reopen → share (redacted client `200`, `AL-005` `404`); `(g)` 2 engine runs → `0` duplicates (`9` unique fingerprints); `(h)` Reset `29.0s` **`succeeded`**, **`92/92`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, alerts & preserved IDs restored, `/me` `200`.
  - Scans: `0` raw hex, `0` forbidden strings, `0` real secrets in source & `frontend/dist`.
  - Playwright & axe (`1440×900`): **`0` total / `0` critical / `0` serious violations**, `0` forbidden hits, `0` overflow across `S10-Approvals-Invalidated-Client`, `S10-RejectDialog-Open`, `S10-NewVersionDialog-Open`, `S10-OverrideDialog-Open`, `S19-Alerts-Team`, `S19-AlertDetail-SlideOver`, `S19-SnoozeDialog-Open`, `S19-ShareDialog-Open`. All keyboard/gating assertions PASS.
- **Deviations / open items:**
  - `invalidatedReason` formatted `"Artifact edited: 1.0 to v4"` because seeded `versionLabel` uses `"1.0"` while new versions default to `"v{n}"` (cosmetic, non-blocking).
  - Step 7B `verify_7b_e2e.mjs` tested `DOC-ABOUT-P1-01` to trigger `R02` (`DOC-ABOUT-P2-01` maps to `SRS_CHANGED_AFTER_DESIGN_APPROVAL` and skips `R02` to avoid duplicating seeded `AL-002`).
  - Render + Vercel deploy (`6D-2` / Step 10 per `D-109`) remains parked and is not forgotten.
  - Working tree left uncommitted (no push).


---

## Step 7C — Notifications, Search, Audit Log, Settings & Step 10 Part A Fixes
- **Date:** 2026-12-22
- **Summary:**
  - Committed Step 7B locally on `main` (`9f5c388`, NO push) before starting Step 7C. Step 7C + Step 10 Part A left uncommitted (NO push).
  - **Notifications (`backend/src/modules/notifications-activity/notify.ts`):** Already keyed by `person_id` (zero migration). Replaced all ad hoc `notification.createMany` inserts with one transactional `notify()` helper (excludes actor, blocks clients on `internal`, filters module-restricted members, honors `notification_preferences`, de-duplicates by `(personId, type, targetKey, demoDate)`). Completed missing producers: `reply`, `phase_status_changed`, `approval_approved`, `approval_acknowledged`, `approval_rejected`, `alert_created`, `alert_escalated`, and engine-driven `task_due_soon` (within 24h of demo date; writes `notifications` only, keeping `D-110` alerts at `7` total / `6` non-resolved).
  - **Endpoints (`65` OpenAPI paths total):** Added `/notifications`, `/notifications/unread-count`, `/notifications/:id/read`, `/notifications/read-all`, `GET/PUT /me/notification-preferences` (5 toggles across all active project memberships, zero migration), `GET /search` (`websearch_to_tsquery('english', $q)`, `30`/min/user rate limit, HTML-stripped `[[HL]]...[[/HL]]` excerpts, max 5 per group, zero client/restricted leakage), `GET /audit` (Admin all + IP/UA, PM own projects no IP/UA, others `403`, masked emails, recursive redaction, central `AUDIT_ACTION_LABELS` incl. `demo.reset`), and `PATCH /me/profile` (updates `users.display_name` & `users.time_zone` only; stopped `auth.ts` `upsert.update` from overwriting `displayName`).
  - **Frontend (`S22`, `S23`, `S27`, `S28`):** Built `NotificationsPopover` (`400px`, unread dot polled `15s`, Radix-safe navigation), `NotificationsPage` (`All | Unread | Mentions`, grouped `Today | Yesterday | Earlier` relative to demo date), `SearchDialog` (`720px`, `/` shortcut, recent 5 per account, arrow/Enter/Escape + focus return, safe `<mark>` split rendering w/ zero `dangerouslySetInnerHTML`), `AuditLogPage` (4 filters, 5-col table, detail `SlideOver` w/ status chips or JSON diff, Admin-only IP/UA), and full `SettingsPage` (editable Profile + 5 toggles w/ `aria-label` fixing `button-name` axe violation + Account + preserved Admin `Reset demo data` card). Added `Audit log` link in Sidebar (Admin/PM).
  - **Step 10 Part A fixes included per user request:**
    1. `ApprovalsTab` shows **all** pending approvals under `Current approvals (N)` (`CommonTabs.tsx`).
    2. Invalidation reason formatted strictly as `v{old} to v{new}` from version numbers (`service7b.ts`, verified `"Artifact edited: v3 to v4"`).
    3. `Breadcrumb` & `TopBar` safe ellipsis truncation prevents collision with `"Client view · Demo date: Dec 11, 2026"`.
    4. Added dual acknowledgment live DB rolled-back test (`ABOUT-P6` Deployment, `required_rule = 'all'`, PM + Client Approver) to `writes7b.test.ts` (`7/7` pass).
- **Migrations applied:** None. (`docs/PROJECT_CONTEXT.md` untouched; `PROJECT_CONTEXT (1).md` copy deferred to Step 10 Part D.)
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (`65` paths), `vitest run` (`9/9` files, **`53/53` pass**: `writes7b` `7/7` incl. dual ack, `notify7c` `5/5`, `leakage` `5/5`, `queries: 11/11/10`).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, zero warnings, entry `45.40 kB`).
  - Live E2E (`verify_7c_e2e.mjs`) + Reset: `D-110` alerts `7/0` created; mention `C01` unread `1 → 0`; `U02` received `reply`; invalidation `"Artifact edited: v3 to v4"`; search `"sustainability"` Admin `11` (`req 5, tasks 1, docs 5`), Client `10` (`tasks 0`), special chars `200`; audit Admin `15`, PM `15` (no IP), Client `403`, masked emails; profile updated & restored; Reset `36.4s` `succeeded`, **`92/92`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, `/me` `200`.
  - Scans: `0` raw hex, `0` forbidden strings, `0` TODO/FIXME/secrets across `frontend/src` and `frontend/dist/assets`.
  - Playwright & axe (`1440×900`): **`0` total / `0` critical / `0` serious violations**, `0` overflow across `S22` popover & page, `S23` empty/results/no-results (`SearchKeyboard`: `secondSelected: true, closedOnEscape: true, focusReturned: true`), `S27` page & SlideOver, `S28` Settings (after `SwitchField` `ariaLabel` fix), and `S10` dual-pending approvals + breadcrumb.
- **Open items:** Ready for **Step 10 Parts B, C, and D** (needs Render + Vercel live URLs for Part C hosted smoke test; Render/Vercel deploy parked and not forgotten). Working tree left uncommitted (no push).


---

## Step 10 — Hardening (Local Parts A, B, D; Part C Hosted Smoke Pending Deploy)
- **Date:** 2026-12-22
- **Summary:**
  - **Part A:** All 4 small 7A/7B fixes already completed & verified inside Step 7C (`Current approvals (N)`, `Artifact edited: v{old} to v{new}`, breadcrumb ellipsis truncation, dual acknowledgment test on `ABOUT-P6` Deployment).
  - **Part B.1 (`npm audit`, no `--force`):** Upgraded same-major direct packages: backend `fastify@5.12.10` (prod), `tsx@4.23.16`, `vitest@2.1.9` (`10 → 8` advisories); frontend `react-router-dom@6.30.6` (prod), `postcss@8.5.35`, `vite@6.4.6` (`6 → 2` advisories, **`0` critical**). Remaining advisories are all major-version-only (`zod@4` / `fastify-type-provider-zod@7`, `react-router-dom@7`, dev `vitest@5`).
  - **Part B.2 (`frontend/vercel.json`):** Added strict CSP (`default-src 'self'`, Google Fonts `style-src`/`font-src`, Supabase + `https://*.onrender.com` placeholder in `connect-src`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`. Verified locally under Playwright (`0` app CSP violations across 29 views; 1 axe-core `connect-src` stylesheet-fetch log).
  - **Part B.3 (backend hardening):** Verified `NODE_ENV=production` throws `SECURITY VIOLATION` if `testIdentityResolver` is supplied; strict CORS (`evil` → `403`, explicit origin → `200`); `1 MB` body limit; rate limits (`30`/min auth & search, `60`/min writes); `nosniff`, `x-request-id`, zero stack traces.
  - **Part B.4 (live Supabase DB):** `55/55` public tables RLS enabled, `0` policies, `0` `anon`/`authenticated` grants, `/rest/v1/tasks` anon call → `401` (`42501`), `audit_log` triggers (`trg_audit_log_no_truncate`, `trg_audit_log_no_update_delete`) blocked `UPDATE` & `DELETE`.
  - **Part B.5 (secrets scan):** `770` working files, `10` commits / `898` paths / `862` blobs, `51` `frontend/dist` files → **`0` exact secret hits, `0` pattern hits, `0` forbidden files** (`1` bare library `sb_secret_` prefix literal in `dist`).
  - **Part D:** Wrote `docs/DEMO_SCRIPT.md` (fixed `74.58%` → **`74.17%`** after single `APR-CONT-07` approval!), root `README.md`, copied `PROJECT_CONTEXT (1).md` (`v2.2`) verbatim to `docs/PROJECT_CONTEXT.md`, validated `scripts/run-local.ps1` PowerShell syntax (`0` errors).
- **Skipped / pending deploy:** Step 10 **Part C** (hosted Render/Vercel smoke test, exact Render URL lock in `vercel.json`, uptime monitor, hosted click-through/Reset) and Supabase Dashboard Advisors / Auth UI checks.
- **Working tree:** Left uncommitted (no push).


---

## Step 11 — Final Whole-Project Audit (Local + Live Supabase; Hosted Pending Deploy)
- **Date:** 2026-12-22
- **Summary:**
  - Wrote [FINAL_AUDIT_REPORT.md](FINAL_AUDIT_REPORT.md) (read-only audit covering all 11 sections; only doc fix: `74.58% → 74.17%` in `docs/DEMO_SCRIPT.md`).
  - **Frames:** `124` active Figma frames (`109` PASS, `15` CUT post-demo per `D-109`, `0` FAIL) + `18` SKIP reference pages.
  - **Data & RBAC:** `92/92` reconciliation checks read-only, `10×7` phases, `demoDate = 2026-12-11`, `0` invalid statuses, full 8-role matrix PASS (`ADMIN:C01`, `C01`, `C04` → `403` on admin/audit/members/budget/risks, `404` on internal alert ID, `0` search tasks, `2` alerts, `69` docs).
  - **Accessibility:** Playwright + axe-core WCAG 2.1 AA across `Login` + `14` routes × admin & client (**`29/29` views, `0` total violations, `0` small text, `0` overflow, `0` forbidden strings**).
  - **E2E (`final audit`) + Reset:** `73.8% → 74.17%` (`3 → 2`), `Artifact edited: v3 to v4`, redacted client alert & comments, Reset `36.2s` **`92/92`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, `/me 200`.
  - **Minor findings logged (not patched in read-only audit):** (1) `leakage.test.ts` saw `13` queries vs `<= 12` in Vitest (`debug_queries.mjs` isolated measured `11 / 11 / 10`); (2) concurrent `evaluateProjectAlerts` background + manual call hit `P2002` on `(project_id, code)` (caught/logged cleanly; fix: acquire advisory lock inside `evaluateProjectAlerts`).
- **Go / No-Go:** **GO (Local Backup Mode)** · `0` blockers for local demo; hosted smoke pending Render + Vercel deploy.
- **Working tree:** Left uncommitted (no push).


---

## Step 10B — Concurrency Fix, Query-Count Proof, Docs Sync & Local Commits
- **Date:** 2026-12-22
- **Summary:**
  - **Concurrency fix (`backend/src/modules/alerts/engine.ts`):** Guarded `evaluateProjectAlerts` itself with `pg_try_advisory_lock(720_702)` pinned inside a single `prisma.$transaction` (Supabase PgBouncer Session pooler safe), wrapping the body in `SAVEPOINT alert_eval_sp` / `ROLLBACK TO SAVEPOINT` on error so `pg_advisory_unlock(720_702)` always executes cleanly in `finally` even if a DB error aborts the inner statement. When the lock is held, returns HTTP `200` with `skipped: true` and `message: 'Evaluation already running.'` (`evaluateAlertsResponseDto` updated in `schemas7b.ts`). Removed the outer duplicate lock in `runScheduledAlertEvaluation` so it never self-skips across pooled connections. Updated `AlertsPage.tsx` `runRulesNow` to show an `info` toast on `res.skipped`. Regenerated `backend/openapi/openapi.json` (`65` paths) and `frontend/src/api/schema.d.ts`. Added live lock-contention test in `backend/src/__tests__/writes7b.test.ts` (asserts `skipped: true`, `0` mutations, unlocked stub execution `skipped: false`, and clean lock release).
  - **Query-count diagnosis (`backend/src/__tests__/leakage.test.ts`):** Logged exact SQL queries inside the test across 3 runs of `/home`, `/dashboard`, and `/modules/HOME/overview`. Found **zero extra app queries**; the occasional `12`–`13` count was Prisma's internal connection-pool liveness ping (`SELECT 1`) emitted mid-`Promise.all` (`home[0]` run count `12` with `SELECT 1` at slot 10; `home[1]` count `12` with `SELECT 1` at slot 8; `home[2]`, `dash[0..2]`, `mod[0..2]` had zero pings at `11`, `11`, `10`). Filtered `e.query.trim() === 'SELECT 1'` inside `leakage.test.ts` with an explanatory comment and asserted exact `11` / `11` / `10` counts.
  - **Docs sync:** Copied `PROJECT_CONTEXT (1).md` (`v2.4`) verbatim to `docs/PROJECT_CONTEXT.md` (SHA-256 `569C7AB01D68E0DFEDC1D277EC0A3642486696B6306B6A054E3B1F4930FDA641`). Re-ran `npm audit` for both packages: counts unchanged (`backend`: `8` total / `2` prod high; `frontend`: `2` total / `2` prod), so `README.md` needed no change.
  - **Local commits on `main` (NO push):** Split all work into 3 commits — (1) Step 7C + Step 10 Part A, (2) Step 10 local hardening + Step 11 final audit, (3) Step 10B fixes + `PROJECT_CONTEXT.md` `v2.4` + `BUILD_LOG.md`. Left `HELIUM_STEP_*.md` prompt files untracked out of git.
- **Verification:**
  - `backend`: `openapi:generate` (`65` paths), `typecheck` (`0`), `lint` (`0`), `build` (`0`), `vitest run` (`9/9` files, **`54/54` pass**; `home: 11`, `dashboard: 11`, `moduleOverview: 10`).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, entry `45.53 kB` / gzip `13.14 kB`).
  - `secrets_scan_all.mjs` executed immediately after Commit 3 (results recorded in Step 10B report).
- **Pending:** User push and Render Free (Singapore) + Vercel Hobby deploy, followed by **Step 10C** (`HELIUM_STEP_10C_HOSTED_SMOKE.md`).


---

## Step 10C — Hosted Smoke Test (Render Free Singapore + Vercel Hobby)
- **Date:** 2026-12-22
- **Live URLs:**
  - Backend (Render Free, Singapore): `https://sdlc-command-center.onrender.com`
  - Frontend (Vercel Hobby): `https://sdlc-command-center.vercel.app`
- **Summary:**
  - Recreated `SDLC-Workspace/SDLC-Command-Center` as `SHA-1` (old repo was `SHA-256`), pushed `main` (`0581462`), then resolved two Render build config issues (Dashboard Build Command: `npm ci --include=dev && npx prisma generate && NODE_OPTIONS="" npm run build` so `NODE_ENV=production` keeps devDependencies and `NODE_OPTIONS=--max-old-space-size=384` doesn't OOM `tsc`).
  - Fixed Vercel `VITE_API_BASE_URL` (added missing `/api/v1` suffix and saved as `Config`, not `Secret`).
  - Locked `frontend/vercel.json` `connect-src` from `https://*.onrender.com` to `https://sdlc-command-center.onrender.com` (commit `f04d91e`).
  - Added user-requested reload-logout behavior in `frontend/src/lib/supabase.ts` (`sessionStorage` + clear `sb-*-auth-token` on `navigation.type === 'reload'`, preserving OAuth, `/set-password`, and `saveReturnTo` deep links; clears legacy `localStorage` tokens; commit `296420b`, frontend `typecheck`/`lint`/`build` `0`). Pushed `0581462..296420b` to `origin/main`.
- **Verification (post-deploy `296420b`):**
  - Render API: `GET /api/v1/health` `200` (`demoDate: 2026-12-11`), `GET`/`HEAD /api/v1/health/db` `200` (`db: connected`), all Helmet/HSTS/`nosniff`/`x-request-id` headers present, CORS allowed `200`/`204` for Vercel origin only and `403` (`cors_denied`) for evil origin, `/me` and `/projects/PR-001/dashboard` with `x-test-persona: ADMIN` → `401 unauthenticated`.
  - Vercel frontend: `/` `200`, deep link `/projects/PR-001/alerts` `200` → `/login`, live CSP locked (zero `*.onrender.com`), fonts `Inter 400`, `Inter 500`, `Newsreader 600`, reload clears both `localStorage` and `sessionStorage` auth tokens, live browser fetch to Render `/health` `200`, `0` CSP violations, `0` console errors, `0` page errors.
  - Warm unauthenticated latency (5 calls each from local PC): `/health` median `99 ms` / worst `131 ms`; `/health/db` median `83 ms` / worst `238 ms`. Cold-start wake confirmed via UptimeRobot `503 X-Render-Routing: hibernate-pending-wake` (exact seconds not measured).
- **Pending user confirmations (for final sign-off):** UptimeRobot monitor flipped to Up + Supabase active check; authenticated 5× warm timings (`/home`, `/dashboard`, `/modules/HOME/overview`); full click-through (`73.8%`/`6`/`3`, Laura Bennett isolation, `APR-CONT-07` → `74.17%`, Reset → `92/92`).


---

## Step 9A — Invitations (Branch `step-9a`, No Email, Copyable Link)
- **Date:** 2026-12-23
- **Branch:** `step-9a` (branched from `main` `296420b`; **`main` untouched, nothing pushed**).
- **Migrations applied:**
  - `20261223150000_invitations_step9a.sql` — adds nullable `invitee_name`, `person_id`, `accepted_by_user_id` columns and `idx_invitations_pending_email` / `idx_invitations_project_created` indexes on `public.invitations`. RLS remains enabled with zero `anon`/`authenticated` grants. Zero impact on existing users.
- **Summary:**
  - **Backend (`backend/src/modules/invitations/`):**
    - `adminAuth.ts`: isolated Supabase Admin Auth client (the ONLY runtime module reading `SUPABASE_SERVICE_ROLE_KEY`; returns `503 invitations_unavailable` when unset while app still starts).
    - `token.ts`: 32-byte URL-safe random token + SHA-256 hash + constant-time `timingSafeEqual` match + unmatchable revoke hash + email-derived display name fallback.
    - `schemas.ts` / `service.ts` / `routes.ts`: `POST/GET /projects/:id/invitations`, `POST /invitations/:id/resend`, `POST /invitations/:id/revoke` (Admin or PM of that project), public `GET /invitations/lookup` (`20`/min/IP, identical non-enumerating shape, masked email), public `POST /invitations/accept` (`10`/min/IP, 10-char password). Zero Prisma imports in `routes.ts`. OpenAPI regenerated (**`70` paths**).
    - Shared single-transaction `acceptInvitationInTx` (reused by password accept and automatic Google sign-in acceptance via `onNoAllowlist` hook in `auth.ts`). Fixed FK ordering bug caught by test (`users.upsert` before `invitations.accepted_by_user_id` and `people.auth_user_id`) and mock-DB guard caught by `auth.test.ts`.
    - RBAC & audit/notifications: added `invitations.manage` (`policy.ts`), `invitation.create|resend|revoke|accept` (`audit-labels.ts`), and `invitation_accepted` (`notify.ts`, mapped to `approvals`).
    - Reset & reconcile (`D-112`, `D-124`): removed `DELETE FROM public.invitations;` in `loader.ts`; updated `reconcile.ts` to count KB-coded `people` (`code IS NOT NULL`) and `project_members` (`person.code IS NOT NULL`) only and report active `invitedExtras` separately.
  - **Frontend (`S25` + `S02`):**
    - `MembersPage.tsx` (`S25`): Admin/PM `Invite member` dialog (`Full name` optional, `Email`, `Role`, `All modules` / `Only some modules` multi-select, 7-day note), one-time copyable link modal (`"Shown once. Send it to the invitee yourself."`), and `Invitations` tab (icon+label status chips, `Resend`, `Revoke` confirm dialog).
    - `AcceptInvitationPage.tsx` (`S02`, route `/accept-invitation`): `valid`, `expired`, `revoked`, `used`, `invalid`, and `wrong email` states, `Continue with Google` (`saveReturnTo`), and 10-char password acceptance redirecting to `/login` with success banner (`LoginPage.tsx`).
    - Carry-overs: synced `PROJECT_CONTEXT (1).md` (`v2.5`) → `docs/PROJECT_CONTEXT.md`, updated `docs/DEPLOY_RUNBOOK.md` (Render build command, `SUPABASE_SERVICE_ROLE_KEY`, Google consent screen note), changed `writeDisabledTooltip` in `frontend/src/config/labels.ts` to `"Coming soon"`.
- **Verification:**
  - `backend`: `prisma:generate` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (`70` paths), `vitest run` (`10/10` files, **`58/58` pass** across `auth.test.ts` `9/9`, `invitations9a.test.ts` `4/4`, `leakage.test.ts` `5/5` at `11/11/10` queries, plus all 7 earlier suites).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, entry `46.44 kB` / gzip `13.48 kB`).
  - Tagged live E2E (`invite-test+9a@example.com` + `invite-test+9a-revoke@example.com`): create, lookup, password accept, real Supabase Auth sign-in, `/me`, restricted `HOME`-only structure, `92/92` reconcile with invited user present, and revoke all passed. Cleanup deleted both Auth users, invitations, allow-list, member, and event rows; **`1` throwaway `person` and `1` throwaway `user` row were soft-deleted** (`deleted_at` / `status='disabled'`, `auth_user_id=NULL`) because `audit_log.acting_person_id` / `actor_user_id` FK `ON DELETE SET NULL` triggers the immutable `audit_log` guard (`55000`). Final reconcile: **`92/92`**, `kbPeople=18`, `kbMembers=18`, `activeExtraPeople=0`, `remainingInvites=0`, `remainingAllow=0`.
  - Playwright & axe (`1440×900`): **`7/7` views `0` total / `0` critical / `0` serious violations, `0` overflow** (`S25-Members`, `S25-Invitations-Tab`, `S25-Invite-Dialog`, `S25-OneTime-Link-Dialog`, `S02-Accept-Valid`, `S02-Accept-Expired`, `S02-Accept-WrongEmail`).
  - Secrets & hygiene scan (`secrets_scan_9a.mjs`): `28` changed/new files + `53` `frontend/dist` files → **`0` exact secret matches**, **`0` pattern hits**, **`0` service-role refs in `frontend/src`**, **`0` raw hex colors** (`1` bare library `sb_secret_` prefix literal in `dist`).
- **Pending (user action):** Rotate DB password & `SUPABASE_SERVICE_ROLE_KEY` (steps included in Step 9A report), then set the newly rotated `SUPABASE_SERVICE_ROLE_KEY` on Render before merging `step-9a` into `main` after demo rehearsals.

---

## Step 9B-1 — Organisation and Structure CRUD (Branch `step-9b`, Local Only)
- **Date:** 2026-12-23
- **Branch:** `step-9b` (branched from `main` `5e82e8f`; **`main` untouched, nothing pushed**).
- **Migrations applied:**
  - `20261223193000_audit_log_project_id_fk_step9b.sql` — drops `audit_log_project_id_fkey` so Reset Demo Data (`D-129`) can delete user-created projects while keeping `public.audit_log` strictly append-only (`project_id` retained as immutable historical UUID; RLS remains enabled).
- **Summary:**
  - Synced `docs/PROJECT_CONTEXT.md` verbatim from `PROJECT_CONTEXT (1).md` (`v2.7`, SHA-256 `08B0B91C1D5606775F37E6903D12EA2D2B97E812DD73D8EB5F52D2BEFF858FF3`).
  - **Backend (`backend/src/modules/org-structure/`):**
    - `schemas.ts` / `service.ts` / `routes.ts`: `GET /admin/people`, `POST /clients`, `PATCH /clients/:id`, `POST /clients/:id/projects`, `PATCH /projects/:id`, `POST /projects/:id/categories`, `PATCH /categories/:id`, `POST /projects/:id/modules`, `PATCH /modules/:id`, `PUT /projects/:id/structure/order`, `POST /modules/:id/dependencies`, `DELETE /modules/:id/dependencies?dependsOnModuleId=...`. OpenAPI regenerated (**`80` paths**). Zero Prisma imports in `routes.ts`.
    - Enforces RBAC (`clients.manage` for Admin without persona; `structure.edit` for Admin/PM; non-members `404`, members without role `403`), optimistic concurrency (`version` → `409 version_conflict`), case-insensitive uniqueness per parent (`409 duplicate_name`, exact Figma module message), archived read-only guard (`422 archived_read_only`), non-empty category archive guard (`422 category_not_empty`), self/duplicate/cycle checks on dependencies (`wouldCreateCycle`), project creation invariant (Planning phase + 5 default `alert_rule_configs` + optional PM member), and module creation invariant (7 phases iteration 1 + 4 default `exit_criteria_templates` per phase = 28 criteria).
    - Reads & alerts updates: `getHome` excludes archived clients; `includeArchived` query supported on `clients`, `clientDashboard`, and `projectStructure` (ignored for clients); team can open archived module overview (`isArchived: true` + `Restore`) while clients get `404`; `alerts/engine.ts` skips archived projects/clients/modules; `service7c.ts` resolves audit project names via batched lookup (no FK dependency).
    - D-129 Reset (`backend/src/seed/loader.ts`): deletes user-created invitations on non-seed projects, `member_module_access`, `project_members`, `module_dependencies`, `modules`, `categories`, `projects`, and `clients` not in `seed-bundle.json`, and restores KB structure metadata while preserving `users`, `account_allowlist`, KB/invited people, invitations on KB projects, and `audit_log`.
  - **Frontend:**
    - `StructureDialogs.tsx`: `ClientDialog`, `ProjectDialog` (with disabled Step 9E structure template placeholder), `CategoryDialog`, `ModuleDialog` (matching Figma Foundation Board `11:231` and inline duplicate-name validation `11:267`), `MoveModuleDialog`, `ModuleDependenciesDialog`, `ArchiveConfirmDialog`. Zero `useEffect` state resets.
    - Wired live controls across `HomePage` (S00), `ClientsPage` (S03), `ClientDashboardPage` (S04), `ProjectDashboardPage` (S06 with accessible `Move up`/`Move down` reorder + `Show archived`), `CategoryDashboardPage` (S08), `ModuleOverviewPage` (S09 `Edit module`, `More module actions` menu, live `ArchivedBanner` restore), and `Sidebar` (sibling category `...` menu: Add module, Rename, Move up, Move down, Archive). Hidden from client roles.
    - `"Coming soon"` tooltips removed on all newly wired controls.
- **Verification:**
  - `backend`: `prisma:generate` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (**`80` paths**). Full `vitest run`: 10/11 existing suites passed (`60/61`, `leakage.test.ts` exact `11/11/10`), then `orgStructure9b.test.ts` fixed (timeout, 404 non-member vs 403 member, `workflow_rule_violation` `details.rule`, re-read bumped versions after reorder) → **`3/3` pass** (`11/11` files, **`61/61` tests green**).
  - `frontend`: `api:types` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, entry `46.36 kB` / gzip `13.46 kB`).
  - Playwright + axe (`1440×900`): **`9/9` views `0` total / `0` critical / `0` serious violations, `0` overflow** (duplicate-name error preserved typed input; client view hid CRUD controls).
  - Live E2E + D-129 Reset (`verify_9b_e2e.mjs`): created `CL-004` → `PR-005` → `CAT-01`/`CAT-02` → `E2E9BT` (`7` phases, `28` criteria) → move → archive → Reset → **`92/92` reconcile PASS**, `leftoverTempClient: 0`, `invitesBefore: 1 / invitesAfter: 1`, `invitedExtras: people=1, projectMembers=1, invitations=1`, `auditBefore: 57 / auditAfter: 64`.
  - Hygiene scan: `hexHits=0`, `secretHits=0`.
- **Open follow-up (deferred per user):** `"Remove member"` / role editing on `/projects/:id/members` is not in the Step 9B prompt and was left out — flagged for Claude to schedule in **9D/9F**.

---

## Step 9B-2 — Phase-Tab CRUD (Branch `step-9b`, Local Only)
- **Date:** 2026-12-23
- **Branch:** `step-9b` (committed on top of `5ce419f`; **`main` untouched at `5e82e8f`, nothing pushed**).
- **Migrations applied:** None.
- **Summary:**
  - **Backend (`backend/src/modules/phase-crud/`):**
    - `schemas.ts` / `service.ts` / `routes.ts`: `POST /phases/:id/tasks`, `PATCH /tasks/:id` (edit/archive; status stays in 7A), `POST /phases/:id/criteria`, `PATCH /criteria/:id`, `PUT /phases/:id/criteria/order` (two-phase position update avoiding `UNIQUE (phase_instance_id, position)` collisions), `DELETE /criteria/:id` (hard delete + position compaction, templates untouched), `GET /projects/:id/artifacts/options?types=design_element,test_case`, `POST /phases/:id/requirements` (auto `REQ-n` key per project + KB-oriented links), `PATCH /artifacts/:id` (requirement-only edit + link sync), `POST /projects/:id/milestones`, `PATCH /milestones/:id`. OpenAPI regenerated (**`87` paths**). Zero Prisma imports in `routes.ts`.
    - Enforces 7A write infrastructure (single tx, RBAC policy, `version` -> `409 version_conflict`, `app_demo_date()`, `task_events`/`phase_events`/`activity_events`/`audit_log`, write rate limit). Visibility (`Share with client`) toggles require `alert.share` (PM or Admin); exit criteria customization requires `criteria.customize` (PM or Admin); `assigneeId`/`reviewerId` must be active project members; non-`requirement` artifacts refused on `PATCH /artifacts/:id` (`422 unsupported_artifact_type`).
    - Link orientation matches live KB & coverage/alerts queries: `design_element --satisfied_by--> requirement`, `test_case --verifies--> requirement`.
    - Added optional edit-form fields (`description`, `assigneeId`, `reviewerId` on `taskItemDto`; `phaseInstanceId`, `version` on `phaseMilestonesResponseDto`) without adding queries or breaking `serializer-strip.test.ts` / `leakage.test.ts`. Added 12 audit action labels in `audit-labels.ts`.
    - Fixed 3 pre-existing mock `PersonaSummary` TypeScript errors in `backend/src/__tests__/orgStructure9b.test.ts` uncovered by `tsc --noEmit`.
  - **Frontend:**
    - `PhaseCrudDialogs.tsx` (remount-keyed `*DialogInner` pattern, zero `useEffect`, zero raw hex): `TaskDialog`, `CriterionDialog`, `RequirementDialog`, `RequirementEditForm`, `MilestoneDialog`.
    - Wired live controls & removed `"Coming soon"` tooltips on newly live actions across `CommonTabs.tsx` (`TasksTab` Add/Edit/Archive + empty state action; `ExitCriteriaTab` Add/Edit/Required/Move up/Move down/Remove + empty state action), `ArtifactTabs.tsx` (`ArtifactRegisterTab` for `requirement` Add + editable detail `SlideOver` + `Save` + empty state action; `TimelineTab` Add/Edit milestone + empty state action), `PhaseWorkspacePage.tsx`, `ModuleOverviewPage.tsx` (live `Add task` button on `Pending activities` card), `WorkItems.tsx` (optional `action` slot on `MilestoneRow`), and `StructureDialogs.tsx` (optional `note` prop on `ArchiveConfirmDialog` so criterion deletion omits archive copy). Client roles never see write or share controls.
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (**`87` paths**), `vitest run`: `11/11` existing suites passed (`61/61`, `leakage.test.ts` exact `11/11/10`), then `phaseCrud9b2.test.ts` passed **`3/3`** (`12/12` files, **`64/64` tests green**).
  - `frontend`: `api:types` (`629.8ms`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, entry `46.40 kB` / gzip `13.48 kB`).
  - Playwright + axe (`1440x900`, `verify_9b2_playwright.mjs`): **`11/11` views `0` total / `0` critical / `0` serious violations, `0` overflow** (`S09-Module-Overview-AddTask`, `S09-Add-Task-Dialog`, `S10-Tasks-Tab-Expanded`, `S10-Exit-Criteria-Tab-PM`, `S10-Add-Criterion-Dialog`, `S10-Requirements-Tab`, `S10-Add-Requirement-Dialog`, `S10-Requirement-SlideOver-Edit`, `S10-Timeline-Tab`, `S10-Add-Milestone-Dialog`, `S10-Client-View-No-CRUD`).
  - Live tagged E2E + D-129 Reset (`verify_9b2_e2e.mjs`): created/edited/archived `PCW-T098`, added/reordered/removed criterion (`templatesBefore=28 / templatesAfterOps=28 / templatesAfterReset=28`), created/edited/shared `REQ-1` (`linksIn: 2`), created/edited `M15` (`status: done`), Reset → **`92/92` reconcile PASS**, `leftovers: { tasks: 0, criteria: 0, requirements: 0, milestones: 0 }`, `invitesBefore: 1 / invitesAfter: 1`, `invitedExtras: people=1, projectMembers=1, invitations=1`, `auditBefore: 64 / auditAfter: 74`.
  - Hygiene scan: `0` raw hex colors in modified UI files; `hygiene_scan.mjs` reported `nonExampleEmails: []`, `secretHits` only the pre-existing `backend/.env.example` placeholder.
- **Open follow-up (deferred per user):** `"Remove member"` / role editing on `/projects/:id/members` remains flagged for Claude to schedule in **9D/9F**.

---

## Step 9C — Uploads, Previews, Version Compare, TipTap Editor & Links (Branch `step-9c`, Local Only)
- **Date:** 2026-12-23
- **Branch:** `step-9c` (branched from `step-9b` `24e7994`; **`main` untouched at `5e82e8f`, nothing pushed**).
- **Migrations applied:**
  - `20261223230000_storage_bucket_step9c.sql` — creates private Supabase Storage bucket `project-files` (`public = false`, `25 MB` limit, allowed MIMEs PNG/JPEG/WebP/PDF/DOCX/Markdown/ZIP; **SVG excluded**), zero public policies.
- **Summary:**
  - **Backend (`backend/src/modules/files/` + shared invalidation):**
    - `storage.ts`: isolated Supabase Storage adapter (the ONLY new module reading `SUPABASE_SERVICE_ROLE_KEY`, alongside `invitations/adminAuth.ts`). Streams objects over signed download URL to compute SHA-256 and capture first 4 KB without buffering 25 MB in Render RAM.
    - `validation.ts`: pure upload validation (25 MB cap, strict ext/MIME match, **SVG rejection**, magic-byte sniffing, filename sanitization, random `${projectId}/${uuid}${ext}` storage keys, `figma.com` HTTPS validation, environment `https://` validation).
    - Extracted shared D-11 helper `backend/src/modules/writes/invalidation.ts` (`invalidateApprovalsForNewVersion`) reused by `service7b.ts`, `completeUpload`, and `restoreArtifactVersion`.
    - `schemas.ts` / `service.ts` / `routes.ts`: `POST /uploads/sign` (`20`/min/user), `POST /uploads/complete` (`20`/min/user, deletes spoofed/oversize objects), `GET /files/:versionId/url` (`60s` signed URL; DOCX/ZIP forced `attachment`; client `404` on internal), `POST /artifacts/:id/versions/:versionNo/restore`, `POST /phases/:id/links/figma`, `PUT /phases/:id/environments`, `DELETE /environments/:id` (PM/Admin/Developer). Zero Prisma imports in `routes.ts`. OpenAPI regenerated (**`93` paths**).
    - `reads/{schemas,repository}.ts`: optional file/version metadata on `artifactDetailResponseDto.versions`, `artifactVersionResponseDto`, and `phaseArtifactsResponseDto` (zero extra SQL queries).
    - `seed/loader.ts`: Reset (`D-129` + `D-130`) collects DB `storage_key`s and lists bucket objects, deleting user-uploaded files from `project-files` after commit.
    - Added 5 audit action labels in `audit-labels.ts`.
  - **Frontend (`frontend/src/components/files/` + phase tabs + S20 + CSP):**
    - Added packages: `pdfjs-dist`, `mammoth`, `diff` (+ `@types/diff`), `@tiptap/*` v2 (`react`, `pm`, `starter-kit`, `extension-table*`, `extension-link`), `tiptap-markdown`.
    - `FileViewer.tsx`: inline image, `pdfjs-dist` canvas PDF viewer (bundled worker `?url`), `mammoth` + `DOMPurify` DOCX viewer (`"Approximate preview"` badge), existing `MarkdownViewer`, ZIP download-only card, validated `figma.com` embed iframe (`frame-src https://www.figma.com`).
    - `CompareViews.tsx`: S18 `ImageCompareModal` (`147:1948`, drag + keyboard range slider) and `TextDiffModal` (`147:2105`, `jsdiff` side-by-side diff with `−`/`+` symbols & accessible tints + `Previous/Next change`).
    - `RichMarkdownEditor.tsx`: TipTap v2 rich-text editor with toolbar (H2/H3, Bold, Italic, Lists, Code block, Table, Link) + `"Edit as Markdown"` toggle fallback.
    - `UploadDialog.tsx`: direct browser-to-Storage signed upload dialog (drag & drop, progress bar, retry, client-side SVG rejection, PM/Admin Share toggle) + `AddFigmaLinkDialog`.
    - `PhaseFilesPanels.tsx`: `DesignGalleryTab` (`143:10805`, honest empty state when none) and `EnvironmentsTab` (`143:16244`, HTTPS link cards with `"Open in new tab"`, **no iframe**, editable for Admin/PM/Developer).
    - Upgraded `DocumentsTab` (`CommonTabs.tsx`), `PhaseWorkspacePage.tsx`, and `DocumentLibraryPage.tsx` (S20 live Upload, previews, Download, Compare, Restore, TipTap editor). Updated `frontend/vercel.json` CSP (`img-src` Supabase/blob, `frame-src https://www.figma.com`, `worker-src 'self' blob:`).
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (**`93` paths**). Full suites: `13/13` files, **`67/67` tests green** (`files9c.test.ts` `3/3`, `leakage.test.ts` `5/5` exact `11/11/10`, `notify7c.test.ts` `5/5`, `orgStructure9b.test.ts` `3/3`, plus 9 unchanged suites).
  - `frontend`: `api:types` (`709.9ms`), `typecheck` (`0`), `lint` (`0`), `build` (`0`, entry `46.44 kB` / gzip `13.52 kB`).
  - TipTap Markdown round-trip (`verify_9c_roundtrip.mjs`): 3/3 real KB docs with tables preserved **100% of headings and table rows** (`DOC-ABOUT-P1-01` `11/11` & `23/23`, `DOC-ABOUT-P2-01` `7/7` & `32/32`, `DOC-ABOUT-P3-01` `6/6` & `22/22`).
  - Playwright + axe (`1440x900`, `verify_9c_playwright.mjs`): **`10/10` views `0` total / `0` critical / `0` serious violations, `0` overflow** (keyboard slider `50 -> 51`, zero iframes on Environments tab, client hides all upload/edit controls).
  - Live Storage E2E (`verify_9c_e2e.mjs`) + Reset (`run_reset_once.mjs`): real PNG/PDF/DOCX/ZIP uploads to private `project-files`, signed download `200`, DOCX/ZIP forced `attachment`, public URL denied `400`, spoofed SVG rejected & deleted, Markdown `v4` + Restore `v5`, Storage cleanup `4 -> 0` deleted. Reset confirmed **`92/92`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, `/me` `200`. (Initial inline reset raced `createArtifactVersion`'s un-awaited background alert evaluator by `+1` alert; re-running Reset cleanly reconciled `92/92`.)
  - Hygiene: `hexHits=0`, `serviceRoleHits=0` across `frontend/src` and `frontend/dist/assets`; `secrets_scan_9c.mjs` (`60` files + `dist/assets`): `exactHits=0`, `patternHits=0`, `barePrefixLiteralsInDist=1` (`@supabase/supabase-js` prefix guard).
- **Open follow-up (deferred per user):** `"Remove member"` / role editing on `/projects/:id/members` remains flagged for Claude to schedule in **9D/9F**.

---

## Step 9E — Realtime Broadcast Signals & Templates Screen S26 (Branch `step-9e`, Local Only)
- **Date:** 2026-12-24
- **Branch:** `step-9e` (branched from `step-9c` `94eceec`; **`main` untouched at `5e82e8f`, nothing pushed**).
- **Migrations applied:**
  - `20261224001500_realtime_messages_step9e.sql` — adds the **one** RLS policy in the entire database schema (`authenticated_receive_own_user_channel` on `realtime.messages`): `FOR SELECT TO authenticated`, `extension = 'broadcast'`, topic strictly `user:{auth.uid()}`. Zero `INSERT` policy (clients send nothing); `public` schema stays at `0` policies.
- **Summary:**
  - **Part 1 — Realtime Broadcast signals (`D-131`):**
    - `backend/src/modules/realtime/broadcaster.ts`: isolated Supabase Realtime REST Broadcast adapter (alongside `invitations/adminAuth.ts` and `files/storage.ts`, reading `SUPABASE_SERVICE_ROLE_KEY`). Publishes strictly signal-only payloads `{ type, projectId, targetType, targetId }` to private per-user channels `user:{authUserId}` after commit. `canUserReceiveSignal` enforces effective identity (respecting persona switcher `activePersonaId`), project membership, `visibility` (`internal` vs `shared`, fail-closed), `moduleRestricted` module lists, `teamOnly`, `adminOnly`, and `personIds`.
    - `backend/src/modules/realtime/routeNotifier.ts`: Fastify `onSend`/`onResponse` hook emitting fail-closed post-commit signals for all 35+ mutating routes (captures only `id`, `projectId`, `moduleId`, `visibility`, `sharedWithClient`, `skipped` from 2xx responses — never inspects `req.body` or public token/auth routes). Also emits `reset.completed` from `ResetDemoService` after Reset succeeds.
    - `frontend/src/lib/realtime.ts` + `AuthProvider.tsx` + `TopBar.tsx`: subscribes after login on private `user:{authUserId}`, batches invalidations (60ms debounce) across matching TanStack Query prefixes with `keepPreviousData` (no flicker), keeps 15s polling fallback, and displays `"Live updates paused"` warning chip in `TopBar` when disconnected. Updated `frontend/vercel.json` CSP `connect-src` with `wss://dkcoztionwqhvmqprwlk.supabase.co`.
  - **Part 2 — Templates screen S26 (`171:2498`, `171:2627`, `171:2756`):**
    - `backend/src/seed/systemTemplates.ts` + `loader.ts`: canonical 2 system `structure_templates` (`Web application` 3/10, `Mobile app` 4/12) and 5 system `document_templates` (`feasibility_report`, `srs`, `design_summary`, `test_plan`, `release_notes`). Reset deletes user-created templates (`scope <> 'system'`) while preserving system templates (`2/5/28`).
    - `backend/src/modules/templates/{schemas,service,routes}.ts`: `GET /templates/structure`, `POST /projects/:id/save-as-template`, `DELETE /templates/structure/:id`, `GET /templates/documents`, `POST /templates/documents/:id/clone`, `PATCH /templates/documents/:id` (versioned Markdown in `structure` JSON, bumps `templateVersion`), `GET/PUT /templates/exit-criteria` (Admin edits system/project; PM edits project overrides only; clients `403`). Zero Prisma imports in `routes.ts`. OpenAPI regenerated (**`100` paths**).
    - `backend/src/modules/org-structure/{schemas,service}.ts`: `createProject` accepts optional `structureTemplateId` (batched one-time copy of categories/modules/7 phases/exit criteria, never linked — fixed N+1 remote transaction timeout discovered in live test); `createModule` applies project exit criteria overrides per phase with fallback to system defaults and sets `sourceTemplateId`. Added 5 template audit labels in `audit-labels.ts`.
    - `frontend/src/pages/TemplatesPage.tsx` (route `/templates`, linked from `Sidebar` for team members and `SettingsPage`), `TemplateDialogs.tsx`, wired live `Structure template (optional)` selector into `ProjectDialog` (`StructureDialogs.tsx`, removing Step 9E placeholder), and added `"Save as template"` button to `ProjectDashboardPage`.
- **Verification:**
  - `backend`: `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (**`100` paths**), serial `vitest run --fileParallelism=false`: **`14/14` files, `72/72` tests green** (`realtimeTemplates9e.test.ts` `5/5`, `leakage.test.ts` `5/5` exact `11/11/10`).
  - `frontend`: `api:types` (`581.8ms`), `typecheck` (`0`), `lint` (`0` errors, `0` warnings), `build` (`0`, entry `50.53 kB` / gzip `14.61 kB`, `TemplatesPage` `12.81 kB` / gzip `3.91 kB`).
  - Live Supabase Realtime & RLS (`verify_9e_live_realtime.mjs` + `verify_9e_two_browsers.mjs`): `publicPolicyCount=0`, `rtPolicies=1`, `B_spy_on_A` rejected (`Unauthorized`), client spoof send delivered `0`, `internal` excluded `client_viewer` (`sent=2`) while `shared` included them (`sent=3`); two-browser live Chromium test delivered update automatically in **`1599ms`** (`pausedBefore=false`, `liveUpdateVisibleOnSession2=true`).
  - Playwright + axe (`verify_9e_playwright.mjs`): **`8/8` views `0` violations / `0` overflow**, `paused-indicator-visible: true`, `project-dialog-template-picker: true`, `settings-templates-link: true`.
  - Live S26 E2E + Reset (`verify_9e_e2e_and_reset.mjs`): saved custom template, created `PR-005` (`10` modules) from template, cloned & edited doc template (`v2`), added project exit criteria override, then Reset → `struct=2/0`, `doc=5/0`, `crit=28/0`, `e2eProjLeft=0`, **`92/92 (failed=0)`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, teammate account intact (`invitedExtras: 1/1/1`).
  - Secrets & hex scan (`secrets_scan_9e.mjs`): `30` files + `41` `dist/assets` → `exactHits=0`, `patternHits=0`, `hexHits=0`, `barePrefixInDist=1`.
- **Open follow-up (deferred per user):** `"Remove member"` / role editing on `/projects/:id/members` remains flagged for Claude to schedule in **9D/9F**.

---

## Step 9F — Member Role Change/Removal & Reset Race Fix (Branch `step-9f`, Local Only)
- **Date:** 2026-12-24
- **Branch:** `step-9f` (branched from `step-9e` `e7aa1bd`, which was pushed to `origin/step-9e` for PR to `main`; **`main` untouched at `5e82e8f`, `step-9f` local only**).
- **Migrations applied:**
  - `20261224110000_project_members_version_step9f.sql` — adds `version integer NOT NULL DEFAULT 1 CHECK (version >= 1)` and `trg_project_members_bump_version` on `public.project_members` (`19` existing rows defaulted to `version = 1`).
- **Summary:**
  - **Part 1 — Member management (`S25`):**
    - `backend/src/modules/members/{schemas,service,routes}.ts`: `PATCH /projects/:id/members/:memberId` (role among 6 project roles, `moduleRestricted` + `moduleIds`, `phaseRights` strictly untouched), `DELETE /projects/:id/members/:memberId?version=N` (soft remove: `status = 'removed'`, `removed_at`, allow-list and history kept, returns `openTasks` & `pendingApprovals` with zero silent edits), `POST /projects/:id/members/:memberId/reactivate`. RBAC: Admin (no persona) or active PM of that project; blocks self-change/self-remove (`422 self_modification_forbidden`) and demoting/removing the last active PM (`422 last_project_manager`); version check (`409 version_conflict`); writes `audit_log` (`member.update|remove|reactivate`), `activity_events`, and direct notification. Zero Prisma imports in `routes.ts`.
    - Updated `reads/{schemas,repository,reads.routes}.ts` (`?includeRemoved=true`, plus `allowedModuleIds`, `status`, `removedAt`, `isFormerMember`, `version`), `realtime/routeNotifier.ts` (`member.updated`, `teamOnly: true`), `audit-labels.ts` (+3 labels), and `seed/loader.ts` (Reset restores KB-coded `project_members` back to seeded role/active/unrestricted while leaving invited people `person.code IS NULL` untouched). OpenAPI regenerated (**`102` paths**).
    - Frontend: `frontend/src/components/structure/MemberDialogs.tsx` (`ChangeMemberRoleDialog`, `RestrictModulesDialog`, `RemoveMemberDialog`, `RemovalEffectsDialog`, `ReactivateMemberDialog`) and updated `MembersPage.tsx` (`Active | Former members` filter, row `...` menu hidden for self & client roles, `"Former member"` chip).
  - **Part 2 — Reset race fix:**
    - `backend/src/modules/alerts/engine.ts`: exported `ALERT_EVAL_LOCK_KEY = 720_702`, `beginResetEvaluationHold()`, `endResetEvaluationHold(10_000)`, `isEvaluationHeld()`. `evaluateProjectAlerts` exits immediately with `skipped: true` while Reset runs or during the 10-second post-Reset cooldown.
    - `backend/src/modules/writes/reset.service.ts`: holds new evaluations immediately, waits for/acquires `pg_try_advisory_lock(720_702)` on a dedicated session connection (`withAlertLockHeld`), runs Reset + final `92/92` reconciliation while holding the lock, releases lock in `finally`, and holds the 10s cooldown afterwards.
  - **Part 3 — Docs sync:**
    - Copied `PROJECT_CONTEXT (1).md` (`v2.8`, `D-132`–`D-137`) verbatim to `docs/PROJECT_CONTEXT.md` (SHA-256 `A3592A5529A0E260A60DBD316C61209D86CA07A23269F950E4AB77FC917BB010`).
    - Updated `docs/DEMO_SCRIPT.md` (+3-min new-features segment; Reset kept last), `docs/DEPLOY_RUNBOOK.md` (`SUPABASE_SERVICE_ROLE_KEY` for invitations/Storage/Realtime, `SUPABASE_STORAGE_BUCKET`, new CSP entries, Realtime/Storage troubleshooting), and `README.md` (`102` paths, `19` migrations, module layout, pooler note).
- **Verification:**
  - `backend`: `prisma:generate` (`0`), `typecheck` (`0`), `lint` (`0`), `build` (`0`), `openapi:generate` (**`102` paths**).
  - Backend tests (serial `--fileParallelism=false`): `membersReset9f.test.ts` **`3/3` PASS** (`64.65s`, incl. concurrent Reset + eval → `7` alerts & `92/92`) + remaining `14/14` files **`72/72` PASS** (`300.67s`, `leakage.test.ts` exact `11/11/10`) = **`15/15` files, `75/75` tests green**.
  - `frontend`: `api:types` (`618.5ms`), `typecheck` (`0`), `lint` (`0` errors, `0` warnings), `build` (`0`, entry `50.53 kB / gzip 14.61 kB`, `MembersPage` `25.23 kB / gzip 6.51 kB`).
  - Playwright + axe (`verify_9f_playwright.mjs`, Chrome headless): **`7/7` views `0` violations / `0` overflow**.
  - Live S25 E2E + Reset (`verify_9f_e2e_and_reset.mjs`): edited KB developer → `tester` / restricted + soft-removed (`openTasksFound: 1`, `pendingApprovalsFound: 0`) → `ResetDemoService` `succeeded`, **`92/92 (failed=0)`**, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, KB member restored (`developer`, `active`, `removedAt: null`, `moduleRestricted: false`, `moduleAccessCount: 0`), `invitedMemberUntouched: true`, `alertCount: 7`.
  - Secrets & hex scan (`secrets_scan_9f.mjs`): `23` files + `41` `dist/assets` → `exactHits=0`, `patternHits=0`, `hexHits=0`, `barePrefixInDist=1`.
