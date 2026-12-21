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
