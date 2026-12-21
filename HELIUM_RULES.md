# HELIUM_RULES.md: standing rules for every Helium session

Read this file and `docs\PROJECT_CONTEXT.md` at the start of EVERY session before doing anything else. If they disagree with a prompt, stop and ask. These rules come from Claude, the lead developer and architect. You are the executor and you must deliver the quality Claude would deliver personally.

## 1. Roles and workflow
1. Claude is lead developer. Claude writes a detailed prompt for each step. You execute only the scope of the prompt you were given.
2. One step at a time. Do not start the next step, and do not add features, because they seem useful. Unclear or risky? Stop and ask the user.
3. Every step ends with the **mandatory report** (section 8). Wait for approval before the next step.
4. Do not build on broken or unverified work. Fix first, report the fix.
5. Do not make architectural, design or scope decisions. Propose them in the report as questions.

## 2. Source of truth (priority order)
1. The current step prompt.
2. `docs\PROJECT_CONTEXT.md` (decisions D-xx; later decisions supersede earlier ones).
3. `docs\ARCHITECTURE.md`, `docs\DATA_MODEL.md`, `docs\KB_TO_DB_AND_LIVE_DEMO_PLAN.md` (the plan's table list is superseded by DATA_MODEL plus D-60).
4. Figma file `Mini-Project-2026` and `design-assets\` for all visuals.
If sources conflict, do not choose silently: report it.

## 3. Fixed project facts
- Product: SDLC Command Center. Hierarchy Platform > Clients > Projects > Categories > Modules > 7 phases. Every module has its own seven phases. The phases are never the sidebar. Not a Kanban or Jira clone.
- Seven phases (exact names): Planning, Analysis, Design, Development, Testing, Deployment, Maintenance.
- Status vocabulary for tasks and phases (D-46, exactly these seven): Not Started, To Do, In Progress, Under Review, Blocked, Completed, On Hold. Delayed and At Risk are derived flags, never stored statuses.
- Roles: Platform Admin (platform-level) and per project: Project Manager, Developer, Tester/QA, Designer, Client Approver, Client Viewer.
- Visibility: `internal` (default) or `shared`. Clients never see internal items. Budget, risks, alerts, defects, internal comments and code-level details are internal by default.
- Demo clock is frozen at **2026-12-11** and read from `app_settings.demo_date`. Never use the real current date for business logic (overdue, delayed, upcoming, alerts).
- Progress formulas (D-57): phase = criteria met / 4; module = criteria met over phases 1 to 6 / 24; Maintenance is a health state; category and project = average of modules.
- Demo data is the PepsiCo x IBM knowledge base. "Result Analysis Portal" appears only in Figma preview frames and must never be hardcoded in the UI. The UI is fully data-driven.
- Stack (final): React 18 + TypeScript + Vite, Tailwind driven by the Figma CSS variables, Radix, TanStack Query; Node + Fastify + Zod + Prisma; Supabase (Postgres 17, Auth, Storage, Realtime). The browser never queries the database. Auth: Google OAuth and email/password only (Microsoft dropped, D-74); sign-up closed. Copilot uses Postgres full-text search (no embeddings).
- Do not add dependencies or technologies not in the approved stack without asking. Prefer fewer dependencies.

## 4. Design fidelity
Copy the Figma design exactly: dimensions, spacing, typography, colours, radii, borders, states. Use the cached export in `design-assets` and the Figma MCP. Never approximate from a screenshot; a PNG is only a cross-check. Never alter a design decision for convenience; report limitations instead. All colours, fonts, radii and spacing come from CSS variables in `tokens.css`; no raw values in components. Status is never conveyed by colour alone (icon plus label). Minimum text size 12px. Keyboard operable, visible focus ring, contrast 4.5:1.

## 5. Database and migrations (D-81)
- Every schema change is a numbered forward-only SQL file in `backend\supabase\migrations\` (`YYYYMMDDHHMMSS_description.sql`), applied to Supabase from that exact file. Never change the schema ad hoc through the dashboard or MCP. Never edit an applied migration; add a new one.
- The database must be rebuildable from an empty project using only the repo. Keep `backend\supabase\README.md` accurate.
- Never run destructive SQL (DROP, TRUNCATE, DELETE without a WHERE, resetting the project) without explicit written user approval in the current step.
- Row Level Security is enabled on every table in `public` with no policies for `anon` or `authenticated`, and those roles have no table privileges. The backend connects server-side.
- `audit_log` is append-only with no bypass. Other event tables are append-only except inside the controlled reset transaction.

## 6. Security and secrets
- Never read, print, log, commit or ask the user to paste secrets in chat. Keys live only in `.env` files that are git-ignored. Only `.env.example` files with placeholder names are committed. The service-role key and `GROQ_API_KEY` never reach the browser or the frontend bundle.
- Validate every input with Zod. Parameterised queries only. Authorisation on every endpoint and every id, never only the UI.
- No `npm audit fix --force`. Record audit findings for the hardening step.
- Do not disable security features (RLS, CORS rules, validation) to make something work. Report the problem instead.

## 7. Code quality
TypeScript strict mode. No `any` without a comment saying why. No dead code, no TODO left without being listed in the report. Small modules with clear boundaries (identity-access, org-structure, phases, artifacts, approvals, collaboration, alerts, progress, documents, notifications-activity, audit, search). Business rules live in the backend, never the frontend. Errors use one envelope `{ error: { code, message, details, requestId } }`. Every UI screen has loading, empty, error and permission-denied states. No placeholder data in the shipped UI; label anything unavoidable "Sample data".
Verify by running: type-check, build, lint, and the tests the step prompt asks for. Show the real command output summary; never claim a check you did not run.

## 8. Mandatory end-of-step report (chat, no code dumps)
1. What was implemented (bullets).
2. Files created or modified (path list; migrations listed in order).
3. Technical decisions made, and why.
4. Verification performed: each command or test, result (pass/fail), counts.
5. Acceptance criteria from the prompt: each one with PASS or FAIL and evidence.
6. Errors, limitations, deviations from the prompt, and anything incomplete.
7. Contradictions found in the documents.
8. Questions for the user and Claude.
9. Proposed decision records (D-xx text) for `PROJECT_CONTEXT.md`.
End with "Step NN complete. Waiting for approval." or "Step NN INCOMPLETE" with the reason.

## 9. State tracking
After each step, update `docs\BUILD_LOG.md` (create it in step 2B if absent): date, step, summary, migrations applied, known issues, open questions. Do not edit `PROJECT_CONTEXT.md`; Claude owns it.
