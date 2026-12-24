# SDLC Command Center

**AI-powered project intelligence and lifecycle-visibility platform** (`BIS568` Mini Project).

Tracks software delivery across the full hierarchy:
**Platform → Clients → Projects → Categories → Modules → 7 SDLC Phases**
(`Planning`, `Analysis`, `Design`, `Development`, `Testing`, `Deployment`, `Maintenance`).

Demo dataset: **PepsiCo × IBM Corporate Website Development (`PR-001`)** with a frozen deterministic demo clock (`2026-12-11`, `app_settings.demo_date`).

---

## Architecture

- **Frontend (`frontend/`):** React 18, TypeScript, Vite, Tailwind CSS driven strictly by Figma CSS variables (`tokens.css`), Radix UI primitives, TanStack Query, DOMPurify, React Router v6 (route-level code splitting).
- **Backend (`backend/`):** Node.js 22, Fastify 5, Zod (`fastify-type-provider-zod`, OpenAPI 3.1), Prisma 6, Jose (Supabase JWKS JWT verification), Postgres full-text search (`websearch_to_tsquery` + stored `tsvector`/GIN).
- **Database & Auth (Supabase, `ap-southeast-1`):** Postgres 17 with Row Level Security enabled on every `public` table and zero privileges granted to `anon`/`authenticated`. The browser **never** queries the database directly; all traffic passes through the Fastify API.
- **Workflow invariants:**
  - Exact 7 statuses (`D-46`): `not_started`, `to_do`, `in_progress`, `under_review`, `blocked`, `completed`, `on_hold`. `Delayed` and `At Risk` are derived.
  - Progress (`D-57`): phase = criteria met / `4`; module = criteria met across phases 1–6 / `24` (Maintenance is a health state); category & project = average of modules.
  - Visibility (`internal` default, `shared` client-visible) enforced server-side with `404` silence for hidden IDs.
  - Append-only `audit_log` with strict database trigger guard (no UPDATE/DELETE/TRUNCATE bypass, even in Reset mode).

---

## Folder Structure

```text
backend/
  openapi/openapi.json        Generated OpenAPI 3.1 spec (102 paths)
  prisma/schema.prisma        Prisma schema matching applied SQL migrations
  seed/                       KB parser, deterministic bundle loader, allow-list scripts
  src/
    __tests__/                Unit & live DB rolled-back transaction tests (Vitest)
    modules/
      alerts/                 Deterministic rules engine + advisory-locked timer (Reset-safe)
      files/                  Private Storage uploads, signed URLs, magic-byte sniff, Figma/envs
      identity/               /me, persona switcher, allow-list
      identity-access/        RBAC policy matrix & visibility scope
      invitations/            One-time copyable link invitations + isolated adminAuth
      members/                Member role changes, module access, soft removal, reactivation
      notifications-activity/ Central notify(), Postgres FTS search, audit log, profile
      org-structure/          Clients, projects, categories, modules, ordering, dependencies
      phase-crud/             Tasks, exit criteria, requirements, milestones CRUD
      reads/                  Typed read endpoints + rollup repository
      realtime/               Private Broadcast signal adapter & fail-closed route notifier
      seed/                   Shared chunking & 92-check reconciliation helper
      templates/              Structure templates, document templates, exit-criteria defaults
      writes/                 Tasks, criteria, comments, transitions, approvals, reset
  supabase/migrations/        19 numbered forward-only SQL migrations
frontend/
  src/
    api/                      Generated schema.d.ts, derived types.ts, TanStack Query hooks
    auth/                     Supabase Auth provider & persona switching
    components/shell/         Sidebar, TopBar, SearchDialog, NotificationsPopover
    components/ui/            Figma component library (tokens.css variables only)
    pages/                    All S00–S29 screens (lazy-loaded chunks)
  vercel.json                 SPA rewrite & security headers (CSP, nosniff, etc.)
docs/
  ARCHITECTURE.md             System design, FR-01..FR-25, permission matrix (19.2)
  API_CONTRACT.md             Endpoint contracts (Steps 5B–7C)
  BUILD_LOG.md                Step-by-step build & verification log
  DEMO_SCRIPT.md              12–15 minute demo walkthrough + recovery plan
  DEPLOY_RUNBOOK.md           Render Free (Singapore) + Vercel Hobby runbook
  FINAL_AUDIT_REPORT.md       Read-only whole-project audit report (Step 11)
  PROJECT_CONTEXT.md          Master context & decision records
scripts/
  run-local.ps1               Windows local backup launcher (:4000 + :5173)
```

---

## Local Setup

Requires **Node.js 22+**, **npm**, and a Supabase project with the 14 SQL migrations applied (see `backend/supabase/README.md`).

### Environment Variable Names

Copy each `.env.example` to `.env` (never commit `.env` files):

**`backend/.env`:**
- `PORT` (`4000`), `NODE_ENV` (`development` | `production`)
- `FRONTEND_ORIGINS` (comma-separated exact origins, no wildcard `*`)
- `DATABASE_URL` (Supabase Session pooler; append `?connection_limit=5&pool_timeout=30` on hosted free tier)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` *(isolated server-side adapters only: invitations `adminAuth`, Storage `files/storage`, and Realtime `realtime/broadcaster`)*, `SUPABASE_STORAGE_BUCKET` (`project-files`)
- `GROQ_API_KEY`, `GROQ_MODEL` *(reserved for AI Copilot/drafting — currently parked)*
- `DEFAULT_DEMO_DATE` (`2026-12-11`)

**`frontend/.env`:**
- `VITE_SUPABASE_URL` (project URL, no `/rest/v1/` suffix)
- `VITE_SUPABASE_ANON_KEY` (public anon/publishable key only)
- `VITE_API_BASE_URL` (e.g. `http://localhost:4000/api/v1`)

---

## Scripts

```powershell
# Backend
npm --prefix backend install
npm --prefix backend run prisma:generate
npm --prefix backend run seed:all           # Parse KB, load idempotently, run 92 checks
npm --prefix backend run accounts:load      # Load backend/seed/accounts.local.json
npm --prefix backend run accounts:provision # Provision Auth users & print recovery links
npm --prefix backend run openapi:generate   # Regenerate backend/openapi/openapi.json
npm --prefix backend run typecheck
npm --prefix backend run lint
npm --prefix backend run build
npm --prefix backend test                   # Vitest unit + live DB rolled-back tx suite

# Frontend
npm --prefix frontend install
npm --prefix frontend run api:types         # Generate src/api/schema.d.ts from OpenAPI
npm --prefix frontend run typecheck
npm --prefix frontend run lint
npm --prefix frontend run build

# Local backup launcher (Windows PowerShell, starts :4000 and :5173)
.\scripts\run-local.ps1
```

---

## Deployment Summary

See [docs/DEPLOY_RUNBOOK.md](docs/DEPLOY_RUNBOOK.md):
- **Backend:** Render Free (Singapore), Node 22, root `backend`, health check `/api/v1/health`, uptime monitor every 5 min on `/api/v1/health/db`.
- **Frontend:** Vercel Hobby, Vite, root `frontend`, output `dist`, strict CSP and security headers in `frontend/vercel.json`.
- **Auth:** Closed sign-ups, allow-listed accounts only, email/password active (Google OAuth optional once enabled in Supabase Dashboard).

---

## Security Notes

- Zero browser-to-database access; all `public` tables have RLS enabled with zero `anon`/`authenticated` grants.
- Strict CORS allow-list (no `*`), Helmet security headers, `1 MB` JSON body limit, per-route rate limits (`30`/min auth & search, `60`/min writes), Zod validation and response stripping.
- `NODE_ENV=production` refuses any test identity hook.
- Secrets, service-role keys, and `GROQ_API_KEY` never enter `frontend/dist`; full emails are masked in audit displays and redacted in logs/diffs.
- No `npm audit fix --force` used; see `docs/BUILD_LOG.md` / `docs/FINAL_AUDIT_REPORT.md` for triaged advisories.

---

## Known Limits & Upcoming Steps

- **Live & verified in repo:** Invitations (`S25`/`S02`), Organisation & Phase-tab CRUD (`9B`), Private Storage uploads/previews/compare/TipTap editor (`9C`), Private Realtime Broadcast signals + Templates (`S26`/`9E`), Member role change/soft removal + Reset race fix (`9F`).
- **Pending / separate branch:** AI Copilot / Groq (`step-8`, separate branch) and optional Document Generation (`9D`, waits for Copilot Groq adapter).
- **KB honest empty tabs:** Design gallery, Implementation items, Test runs history, and Environments render explicit empty states (`no_data`) when no rows exist.
- **Demo clock:** Fixed at `2026-12-11` (`public.app_demo_date()`); real UTC `now()` is used for timestamps (`created_at`, `read_at`, `audit_log`).
- **Pooler note:** Run full backend Vitest suite serially (`npx vitest run --fileParallelism=false` from `backend/`) to stay under Supabase Session pooler `pool_size = 15`.

