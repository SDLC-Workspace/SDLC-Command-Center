# PROJECT_CONTEXT.md — AI-powered SDLC Command Center

> **Every new chat in this project MUST read this file first and treat it as the primary context.**
> If anything is missing or contradictory, ask the user. Do not assume.

| Field | Value |
|---|---|
| File version | v2.8 |
| Created | 2026-12-02 |
| Last updated | 2026-12-20 (later) |
| Current stage | Steps 9A, 9B-1, 9B-2, 9C and 9E approved (stacked branches step-9b, step-9c, step-9e, to merge into main). Next: hosted check after merge, step 9F (members and Reset race fix), Copilot merge from another chat, optional 9D, Sunday final audit 11B. Deadline Monday 2026-12-28; freeze Saturday 2026-12-26. |
| Hard deadline | **Mon 2026-12-28** (extended; supersedes D-83 dates) |

**Status labels used everywhere:** `CONFIRMED` (user said yes) · `RECOMMENDED-PENDING` (my proposal, not yet approved) · `FUTURE` (deliberately later) · `UNRESOLVED` (needs an answer).

---

## 1. Maintenance rules (read before editing)

1. Update this file whenever a significant decision is made or work is completed.
2. Never overwrite a historical decision. Add a new entry marked `supersedes D-xx` and mark the old one `SUPERSEDED`.
3. Keep it concise. Detailed content lives in the separate architecture files; link to them from here.
4. No irrelevant chat history. Record outcomes, not conversation.
5. **Limitation:** Claude can read project files but cannot edit them. After each update, Claude gives the user the new file and the user replaces the old one in the Project files. At the end of any chat where something significant changed, Claude says **"UPDATE NEEDED"** and hands over the new version.

---

## 2. Project overview

**Working name:** SDLC Command Center (final name decided later, during UI generation).
**Course:** BIS568 Mini Project (Zeroth Review 1 deck is the source for the problem statement and solution).

**What it is:** a project intelligence and lifecycle-visibility platform. It is **not** a task manager, **not** a Jira clone and **not** a generic admin dashboard. A platform owner (the delivery team) manages software projects for multiple clients. Everyone associated with a client's project can monitor progress, view deliverables and documents, and stay informed.

**Problem statement (from deck):** design an agentic AI system giving continuous, lifecycle-wide visibility of a software project by tracking all SDLC phases against exit criteria, answering cross-phase questions with verifiable sources, proactively detecting risks, and generating phase documents from project data, so small teams can find and fix problems early.

**Five existing problems (deck slide 4):**
1. Information is scattered across documents, spreadsheets, GitHub, diagram tools, CI logs and monitoring tools. No single place shows the real state.
2. Problems are found late (untested requirement, SRS changed after design approval, idle PR, phase behind schedule).
3. Questions are expensive to answer ("What is blocking the release?", "Which requirements are not covered by tests?").
4. Documentation is repetitive and goes out of date quickly.
5. Existing AI tools are narrow. None watch all seven phases together with project context and warn proactively.

**Existing tools compared (deck):** GitLab Duo, GitHub Copilot, Port.io, Overcut. They focus on automating execution, are enterprise-oriented, and give limited attention to early phases. Differentiators of this product: lifecycle-wide, explainable (cited), proactive, lightweight for small teams, students and start-ups.

**Target users (deck):** small teams, students, start-ups. **Primary daily user:** the delivery team. Clients mostly view and approve.

---

## 3. Team

| Person | Roll no. | Role in project |
|---|---|---|
| **Syed Furqan Ahmed** (the user, "Ahmed") | 1OX24IS107 | Frontend, backend, and the AI connection point / non-LLM AI logic. Main contact for this project. |
| **Srinivas R.** | 1OX24IS103 | LLM work (calls, retrieval, drafting). Connected to the backend later. |
| Syed Furqan | 1OX24IS106 | Documentation, plus support where needed |
| Rabiya Amreen | 1OX24IS079 | Documentation, plus support where needed |

All four share documentation. Confirmed by the user on 2026-12-03: "I am Ahmed, LLM is Srinivas" (D-37). Syed Furqan and Rabiya Amreen also support Figma screens, mock data, testing and accessibility checks (D-36).

---

## 4. Product hierarchy (CONFIRMED)

`Platform → Clients → Projects → Categories → Modules/Pages → 7 SDLC phases`

- Multiple clients; multiple projects per client; multiple categories per project; multiple modules/pages per category.
- Depth is fixed at two levels under a project (Category → Module). Category is optional. Sub-modules are `FUTURE`.
- **Every module has its own independent seven phases.** Never confuse modules with phases.
- A **project-level workspace** also exists for shared artifacts (feasibility, budget, overall timeline, master SRS, system architecture, releases). Modules can link to these.
- PMs can reorder, rename, archive and move modules. Structure templates are optional.

Example: Client A → Project A → Authentication (Login Page, Registration Page), Shopping (Product Listing, Shopping Cart), Payments (Payment Page, Payment Gateway). This is illustrative only.

### The seven phases (FINAL, exact names)
1. **Planning** — scope, goals, budget, timeline, feasibility, resource allocation.
2. **Analysis (Requirements Gathering)** — business needs, stakeholder expectations, functional requirements.
3. **Design** — system architecture, database structure, technical blueprints, UI/UX designs.
4. **Development (Implementation)** — frontend and backend built to approved design.
5. **Testing** — validate functionality, find defects, evaluate security, performance, requirement compliance.
6. **Deployment** — prepare and release tested software to production.
7. **Maintenance** — monitor live app, fix issues, maintain, introduce updates.

The six-phase image shown in the brief was **rejected by the user**. Do not use its phases or its role lists.

---

## 5. UI concept (CONFIRMED)

- **Desktop-first.** Tablet/mobile considered in architecture only.
- **Left sidebar** = hierarchical navigation of the client's project structure (Category → Module). The seven phases are NEVER the sidebar.
- Clicking a module makes the **entire right-hand area** that module's workspace:
  - **Module overview:** name, description, overall progress, status, phase-wise progress, milestones, pending activities, assigned members, deadlines, recent activity, alerts/risks, quick access to documents.
  - **Phase navigation** across the seven phases.
  - **Phase workspace** (differs per phase, not identical): overview, progress/status, objectives, activities, exit criteria, deliverables, documents, design/implementation previews, comments, review/approval info, members, dependencies, timeline, history.
- Clicking project/category/client shows **aggregate dashboards** (roll-ups, alerts, upcoming deadlines).
- **Global areas:** Alerts, Document Library, Copilot.
- **Copilot** = context-aware slide-over panel (scoped to current module/project by default).
- **Visual style:** ~~light cream colour~~ (superseded by D-39: white and grey editorial palette, Newsreader + Inter, green accent; see `UI_DESIGN_SPEC.md`). No dark mode now (`FUTURE`). Logo/branding and reference products decided later during UI generation.
- Required states: loading, empty, error, permission-denied.
- **Previews:** UI/UX designs, Figma (share links now, OAuth later), screenshots, documents, PDFs, design specs, architecture diagrams, implementation previews, live app previews (environment URLs Dev/Staging/Prod via iframe, with an "open in new tab" fallback when a site blocks iframes), test reports, version history with side-by-side compare (image slider, text diff). Distinguish embedded previews, uploaded files, external links and live previews.
- **Uploads supported:** images, PDF, DOCX, Markdown, ZIP.

---

## 6. Four core AI capabilities (from deck; all in scope for the product)

| # | Capability | Notes |
|---|---|---|
| 7.1 | Phase tracking with exit criteria + traceability graph (requirements ↔ design ↔ code ↔ tests ↔ deployments ↔ incidents) | Backend, non-LLM |
| 7.2 | Project Copilot with cited answers (query router: document/semantic, structured, live data, mixed) | LLM part by Srinivas. Read-only + "draft a document" handoff. History persists per user. Answers limited to what the user may see. (`RECOMMENDED-PENDING`) |
| 7.3 | Proactive risk alerts: **rule-based engine** in the backend; LLM only rewords. Examples: requirement without test, SRS changed after design approval, PR idle, phase behind plan, repeated build failures | Rules are not AI. PR/build rules need integrations, so they use mock data for now. Thresholds configurable, alert lifecycle (acknowledge, snooze, assign, resolve), internal-only by default with a share option. (`RECOMMENDED-PENDING`) |
| 7.4 | Automatic phase document generation (feasibility, SRS, design summary, test plan, release notes), reviewable, editable, export to DOCX/PDF | Customisable templates, rich-text editing, same approval workflow as uploaded docs. (`RECOMMENDED-PENDING`) |

**AI split:** the backend (Ahmed) owns all data, permissions, the rules engine, and permission-filtered data access for the AI service. Srinivas's service owns LLM calls, document indexing/search, alert rewording and document drafting. Until connected, the UI shows placeholders (Copilot panel, alert text, "Generate document") as disabled / "coming soon" with mock content. A neutral, provider-agnostic REST contract is to be designed in the architecture. How Srinivas will deliver is undecided.

---

## 7. Confirmed decisions log

All dated 2026-12-02 unless noted. Add new entries at the bottom; never edit old ones.

| ID | Decision | Status |
|---|---|---|
| D-01 | One platform owner (delivery team) manages many clients; client users are invited as limited viewers/approvers. Not a self-signup SaaS. | CONFIRMED |
| D-02 | Primary daily user is the delivery team; clients mostly view and approve. | CONFIRMED |
| D-03 | All data is entered and managed inside the app for now (manual upload/status). External integrations are future connectors. | CONFIRMED |
| D-04 | Hierarchy fixed at Category → Module; category optional; sub-modules future. | CONFIRMED |
| D-05 | Project-level workspace for shared artifacts exists alongside per-module phases. | CONFIRMED |
| D-06 | PM can reorder, rename, archive, move modules; structure templates optional. | CONFIRMED |
| D-07 | Phases use soft gating: overlap allowed with a warning; a module can be reopened into an earlier phase with a recorded reason; each Maintenance change request can spawn a new iteration. | CONFIRMED |
| D-08 | Exit criteria: system defaults per phase, customisable per project/module. Marked met by manual tick or approval now; auto-derivation architected for later. | CONFIRMED |
| D-09 | Status set: Not Started, In Progress, In Review/Awaiting Approval, Blocked, Completed. **Delayed/At Risk** is a derived flag, not a manual status. | SUPERSEDED (status set only) by D-46; derived-flag rule still stands |
| D-10 | Approvals: Analysis, Design and Testing (UAT) need client approval. Planning and Deployment need PM plus client acknowledgment. Development and Maintenance are internal. | CONFIRMED |
| D-11 | Approval default is a single approver, with optional multi-approver rules per phase. Any edit to an approved artifact invalidates the approval and returns it to In Review with a recorded reason. | CONFIRMED |
| D-12 | Tasks are lightweight per-phase activities (title, assignee, due date, status, checklist). No Kanban, sprints, backlog or story points. Board/sprint views listed as Future Enhancement. (Kanban = card columns To Do → In Progress → Done; sprint = fixed 1–4 week time-box with commitment, burn-down and backlog grooming.) | CONFIRMED |
| D-13 | Comments are threaded with @mentions and an internal-only vs client-visible toggle. | CONFIRMED |
| D-14 | Aggregate dashboards for project/category/client; global Alerts, Document Library, Copilot; Copilot as context-aware slide-over. | CONFIRMED |
| D-15 | Light cream colour theme. Dark mode, logo and reference products deferred to UI generation. | SUPERSEDED by D-39 |
| D-16 | Uploads: images, PDF, DOCX, Markdown, ZIP. Version history with side-by-side compare. | CONFIRMED |
| D-17 | Figma via share links now (OAuth later). Live previews via Dev/Staging/Prod environment URLs with new-tab fallback. | CONFIRMED |
| D-18 | All AI/LLM work comes later; the UI keeps placeholders and notes where needed. | SUPERSEDED for the Copilot by D-53; other AI features still later |
| D-19 | Seven roles: Platform Admin, Project Manager, Developer, Tester/QA, Designer, Client Approver, Client Viewer/Stakeholder. Roles are assigned **per project**. | CONFIRMED |
| D-20 | Module-level access is supported but optional. Internal items (internal comments, risk alerts, budget, defects, code-level details) are hidden from clients by default, with an explicit "share with client" flag. | CONFIRMED |
| D-21 | Authentication: Google and Microsoft SSO now (user also said "both" earlier, so email/password with invitations is included; see U-02). Organisation accounts (client and delivery team) are **future**. | CONFIRMED |
| D-22 | Scale target: **5 clients, 20 projects, 10 modules per project (~3 categories), 20 users per project.** (Supersedes the earlier default of 50/200/50/100.) | CONFIRMED |
| D-23 | Real-time updates, audit logging and WCAG AA accessibility are required. **No multi-language support.** | CONFIRMED |
| D-24 | Tech stack: no mandated stack. Claude evaluates and recommends with reasoning; user approves. Realistic mock data is fine. | CONFIRMED |
| D-25 | **Scope (Option C):** frontend + backend complete by 2026-12-31. AI/LLM is built by Srinivas and connected afterwards. | CONFIRMED |
| D-26 | Work order: architecture documents → **user approval** → UI generation → backend → AI connection. No code before approval. | CONFIRMED |
| D-27 | Six-phase reference image dropped; use only the 7 phases and 7 roles above. | CONFIRMED |
| D-28 | Every feature in the roadmap is tagged Must / Should / Stretch so cuts can be decided early. | CONFIRMED |
| D-29 | Internal review exists but is ignored; the team shows teachers whatever is finished by Dec 31. | CONFIRMED |
| D-30 | This file (`PROJECT_CONTEXT.md`) is the continuity document. | CONFIRMED |
| D-31 | UI is designed in **Figma** by Ahmed (teammates support); the React frontend is built from the Figma designs, guided by `UI_SPEC.md`. | CONFIRMED |
| D-32 | **Supabase** (PostgreSQL with pgvector, Auth, Storage, Realtime) is the platform, plus our **own Node.js backend** (Option 1). The browser never queries the database directly; business rules live in the backend. | CONFIRMED |
| D-33 | AI connection contract approved: backend-initiated REST, permission-filtered requests, read-only scoped tool callbacks, citations verified by the backend, mock adapter until connected (details in ARCHITECTURE Appendix A). The AI service language is **Python (FastAPI) recommended**, Srinivas decides. | CONFIRMED (contract) / RECOMMENDED-PENDING (Python) |
| D-34 | Role-permission matrix v1 approved (ARCHITECTURE 19.2). | CONFIRMED |
| D-35 | Roadmap and Must/Should/Stretch tags approved (ARCHITECTURE 35). The user's goal is to finish all three tiers by 2026-12-31; if time runs short, Stretch is cut first. | CONFIRMED |
| D-36 | Syed Furqan and Rabiya Amreen take Figma screen support, mock data, test cases and accessibility checks in addition to documentation. | CONFIRMED |
| D-37 | Identity: "Ahmed" = Syed Furqan Ahmed (IS107); LLM work = Srinivas R. (IS103). 20 users per project confirmed (see D-22). | CONFIRMED |
| D-38 | Remaining stack as in ARCHITECTURE 23.1: React + TypeScript + Vite, Tailwind + Radix, TanStack Query, TipTap; Node + Fastify + Zod + Prisma; pg-boss jobs; Supabase Realtime Broadcast (per-user signals). Becomes final on approval of the architecture. Two deviations from earlier chat suggestions are recorded in `DECISIONS.md` ADR-008 (bearer tokens instead of cookie sessions) and ADR-009 (per-user signals). | RECOMMENDED-PENDING |
| D-39 | **Visual direction** (user chose option A): white and grey editorial palette from the Foundation Board style (page #FFFFFF, section #F7F7F7, ink #000000, secondary #454545, border #E6E6E6, success #5A8A6E, warning #C9873B, danger #C0444A), fonts Newsreader (headings) and Inter (UI), 8px rhythm, 12px cards, 48px margins, 1px borders, no decorative shadows. Supersedes D-15 (cream). | CONFIRMED |
| D-40 | Accessible colour adjustments: darker text variants (success text #3F6F55, warning text #8F5A12, danger text #B03A40), input border #8A8A8A, minimum text size 12px. Original colours stay for fills, dots and decorative lines. | CONFIRMED |
| D-41 | Status colours without a new hue: In progress = black half-filled icon, In review = amber, Blocked = red, Completed = green, Not started = grey; AI surfaces are grey with a small "AI" label, no purple. | CONFIRMED |
| D-42 | New **Home dashboard (S00)** across all projects, shown after login; S05 "My projects" is merged into it; "Project Home" means the Project dashboard (S06). | CONFIRMED |
| D-43 | Design workflow: a Figma agent builds editable frames from small prompts in `UI_DESIGN_SPEC.md` (one task per prompt, Foundation Board image attached each time, plain CSS export via variables, teammates work in one shared file). `UI_SPEC.md` stays unchanged as the structural reference. | CONFIRMED (the spec file itself awaits approval) |
| D-44 | Sample content for the designs: the "Result Analysis Portal" project with the module names from the user's reference screens, a neutral client name and made-up people (the user skipped this question, so this is my default). | SUPERSEDED by D-45 |
| D-45 | **Demo/sample content** for the product is the fictional PepsiCo (client) x IBM (vendor) "PepsiCo Corporate Website Development" engagement, generated as a knowledge base (see `PEPSICO_IBM_KNOWLEDGE_BASE`). All records are labelled sample data; people use example.com emails. Supersedes D-44. | CONFIRMED (2026-12-12) |
| D-46 | **Status vocabulary** for tasks and phases is the longer list: Not Started, To Do, In Progress, Under Review, Blocked, Completed, On Hold. Delayed and At Risk stay derived flags. Supersedes the status set in D-09 and D-12 and the status colour mapping in D-41 ("In review" becomes "Under Review"; add To Do and On Hold styles). `ARCHITECTURE.md`, `UI_SPEC.md`, `UI_DESIGN_SPEC.md` and `MOCK_DATA_SPEC.md` need aligning. | CONFIRMED (2026-12-12) |
| D-47 | Demo structure is **10 modules in 4 categories** (scale target D-22): Leadership merged into About PepsiCo, Authentication & Admin merged into the CMS, Product Listing and Details merged into one module. Categories: Corporate Information; Brands & Communication; User Experience; Platform & Infrastructure. | CONFIRMED (2026-12-12) |
| D-48 | Knowledge base format: **Markdown plus JSON** companions for machine-readable data (no CSV). | CONFIRMED (2026-12-12) |
| D-49 | The final demo is **interactive**: the website reads the knowledge base from the database and lets people change task status, tick exit criteria, comment and approve, with dashboards updating live. Creating projects, modules and users is possible but Stretch. | CONFIRMED (2026-12-17) |
| D-50 | **Demo clock is frozen at 2026-12-11.** All "today" logic (overdue, delayed, upcoming, alerts) reads a demo-date setting. | CONFIRMED (2026-12-17) |
| D-51 | Demo sign-in uses **real Google and Microsoft login**; only the presenter's own accounts can sign in, mapped to seeded roles; teachers watch. Persona switching for presenter accounts is RECOMMENDED-PENDING (U-29). | CONFIRMED (2026-12-17) |
| D-52 | The demo is **hosted online with a local backup** ready. | CONFIRMED (2026-12-17) |
| D-53 | The Copilot connects to the **Groq API** from the Node backend because of the short time. This replaces the separate AI service by Srinivas for the demo and supersedes D-18 (AI later) for the Copilot. The D-33 contract (backend-initiated, permission-filtered, verified citations) still applies; the "Python (FastAPI)" recommendation in D-33 is set aside for the demo. | CONFIRMED (2026-12-17) |
| D-54 | **`ARCHITECTURE.md` is approved and the stack in D-38 is final.** The D-26 gate is open: implementation may start. Supersedes the "not approved" state in U-26. | CONFIRMED (2026-12-20) |
| D-55 | Builder is Ahmed plus **Antigravity Helium** (IDE agent); Claude is lead developer and writes every Helium prompt. Scope order: smallest demo (plan 14.4), then Must, then Should. | CONFIRMED (2026-12-20) |
| D-56 | The Figma designs use the 7-status vocabulary of D-46. Code follows D-46; anything missing in Figma is built from the existing chip pattern. | CONFIRMED (2026-12-20) |
| D-57 | KB progress formulas (phase = criteria met / 4; module = criteria met over phases 1-6 / 24; Maintenance as health) are used for the demo and override the 70/30 formula of ARCHITECTURE 14.2 for demo data. Resolves U-24. | CONFIRMED (2026-12-20) |
| D-58 | Email/password stays alongside Google and Microsoft (resolves U-02). Sign-up is closed: only invited or allow-listed accounts can enter. | CONFIRMED (2026-12-20); Microsoft part SUPERSEDED by D-74 |
| D-59 | The UI is fully data-driven. "Result Analysis Portal" exists only as Figma preview content. PepsiCo x IBM data lives in Supabase. | CONFIRMED (2026-12-20) |
| D-60 | Data model follows `DATA_MODEL.md` (generic `artifacts` plus links), plus small dedicated tables for risks, decisions, budget lines, meetings, SLO measures and maintenance requests. Enums are changed to the 7 statuses of D-46; "activities" are called **tasks** (KB IDs such as PCW-T019). Seeded people get a nullable `auth_user_id`. | CONFIRMED (2026-12-20) |
| D-61 | The KB zip contains no generator. Seeding is done by an importer written by Helium (TypeScript, `/backend/seed`) that reads the JSON, parses the Markdown tables and loads documents with full text. It reports every unparsed row and ends with the reconciliation checks of the live-demo plan section 6.4. | CONFIRMED (2026-12-20) |
| D-62 | Developer PC is Windows 11. Helium's first session reports Node, npm, Git and Docker versions. Docker is optional because hosted Supabase is used. | CONFIRMED (2026-12-20) |
| D-63 | Hosting (checked 2026-12-20): Supabase Free (Mumbai region) for data and auth; **Render Free** for the Node backend (512 MB RAM, 0.1 CPU, no card, sleeps after 15 min, about 60 s wake, so warm it before the demo); **Vercel Hobby** for the React frontend. One backend service: jobs run in-process (no separate worker). Supersedes the separate worker in ARCHITECTURE 23 for the demo. Resolves U-12 and U-31 pending account creation. | CONFIRMED (2026-12-20) |
| D-64 | Quality bar: every Helium prompt is written as if Claude were implementing, with scope, files, behaviour, edge cases, security, acceptance criteria, verification and a mandatory end-of-stage report. One stage at a time; no stage starts on unverified work. | CONFIRMED (2026-12-20) |
| D-65 | **Deadline compressed:** submission Tue 2026-12-22, final Wed 2026-12-23. Supersedes the 2026-12-29 freeze and 2026-12-31 deadline. Roadmap is cut accordingly (see `HELIUM_ROADMAP.md`). Cut first: Groq Copilot, Realtime, uploads and previews, document editing and export, notifications, creation of projects/modules/users. | SUPERSEDED in part: cut list replaced by D-75 and D-83; deadlines now per D-83 |
| D-66 | Authentication is real: real Google, Microsoft and email/password accounts only, no fake or mock login. Each real account maps to a seeded person (persona) with real role enforcement. Persona switching for the admin account is RECOMMENDED-PENDING (U-29, U-33). | CONFIRMED (principle) |
| D-67 | Helium materials: a `/docs` folder (all project documents and the KB), `/design-assets` (exported Figma CSS, tokens, PNGs), and a root `HELIUM_RULES.md` read at the start of every session. | CONFIRMED (2026-12-20) |
| D-68 | Helium proposed "Antigravity acts as both lead architect and builder". **NOT ADOPTED.** Claude remains lead developer and writes every step prompt; Helium executes and reports (D-55 stands). Confirmed by the user 2026-12-20. | REJECTED |
| D-69 | Project folder is `D:\Codes\Mini Project 2026\`; `test.css` and the duplicate `HELIUM_ROADMAP.md` are ignored; the KB is extracted to `docs\kb\` (stripped outer folder) to stay under the Windows 260-character path limit; the zip stays untouched. | CONFIRMED (technical) |
| D-70 | Solo build (Ahmed plus Helium); local development first against the live Supabase project. Online deploy checkpoint moved earlier by D-84. | CONFIRMED |
| D-71 | Exact tokens, layouts, SVGs and screenshots come from the Figma MCP file `Mini-Project-2026` (U8upXAL2gOWUaiU2XtOiq7); design is copied verbatim, never altered. To protect against seat limits, everything needed is cached in `design-assets` early (D-82). | CONFIRMED |
| D-72 | Top bar: "Demo date: Dec 11, 2026" in the ui-14 slot; Alerts bell (with count) and Notifications inbox (with unread dot) both use Figma's 40x40 ghost button. | CONFIRMED |
| D-73 | Supabase project `dkcoztionwqhvmqprwlk`, region ap-southeast-1 (Singapore), Postgres 17. Supersedes Mumbai in D-63. Render region should also be Singapore. | CONFIRMED |
| D-74 | Auth is **Google OAuth plus email/password**. **Microsoft is dropped** (Azure tenant requirement). Sign-up closed (invite-only); invited users set a password and may also use Google on the same email; admin-only persona switcher with visible banner and audit log. Resolves U-29 and U-37. | CONFIRMED (2026-12-20) |
| D-75 | Full dynamic scope is the goal: CRUD, Storage uploads and previews, TipTap editing with text diff, Groq Copilot and Groq document generation, non-flicker updates with lightweight Realtime, Notifications, Templates (S26), Audit (S27), Settings and Reset (S28). Ordering rule in D-83. | CONFIRMED |
| D-76 | Copilot retrieval uses Postgres full-text search only (no embeddings, no extra vector store). Resolves U-28. | CONFIRMED |
| D-77 | `users` (Supabase Auth accounts, id = auth.uid()) are separate from `people` (18 fictional KB personas, nullable `auth_user_id`; admin has `active_persona_id`). | CONFIRMED |
| D-78 | Strictly one step at a time; verify and report each step before the next. | CONFIRMED |
| D-79 | `PEPSICO_IBM_KNOWLEDGE_BASE` is the only real demo dataset. | CONFIRMED |
| D-80 | Node 24.13.1, npm 11.8.0, Git 2.55, no Docker; Supabase used from day 1. | CONFIRMED |
| D-81 | **Migrations live in the repo.** Every schema change is a numbered forward-only `.sql` file under `backend/supabase/migrations/`, applied to Supabase from that file. No ad hoc dashboard or MCP schema edits. The database must be rebuildable from the repo alone. | CONFIRMED (2026-12-20) |
| D-82 | Figma export cache (Step 2B): before step 6, Helium exports for every frame needed in steps 6 to 9 the design context, metadata, screenshots and SVGs into `design-assets\figma-export`, with a manifest and a call log, so a seat limit cannot block later steps. | CONFIRMED (2026-12-20) |
| D-83 | **Schedule meaning:** Tue 2026-12-22 = team demo, Wed 2026-12-23 = teacher demo. Steps 3 to 7 are the committed scope; steps 8 and 9 (Groq Copilot, extended CRUD, uploads, TipTap, document generation, Realtime, Templates) start only after step 7 is verified; step 10 (hardening, deploy, rehearsal) is never squeezed out and is protected by D-84. | CONFIRMED (2026-12-20) |
| D-84 | Deploy checkpoint after step 6 (Render Free backend, Vercel Hobby frontend) so deployment problems surface on Tuesday, not Wednesday. Step 10 then hardens and rehearses. | RECOMMENDED-PENDING |
| D-85 | Roadmap = Helium's step list 1 to 10 (section 12) with the adjustments in D-81 to D-84. Claude writes a detailed prompt before each step starts; prompts are saved as `HELIUM_STEP_NN_*.md`. | CONFIRMED |
| D-86 | Step 2B done: Figma export cache complete (124 of 124 frames, 109 assets, 162 MCP calls, 0 errors) in `design-assets\figma-export`. For the 16 frames with sparse context (S06, S09, S21, S22, S23 and Forms) Helium may fetch targeted child nodes from the Figma MCP when building them. | CONFIRMED |
| D-87 | Step 3 done: 13 forward-only migrations (0001 to 0013) applied from repo files; 54 tables, RLS on every table with zero policies and no anon/authenticated grants; strict append-only `audit_log`; reset-mode-guarded append-only event and version tables; 4 English full-text indexes; `app_settings.demo_date = 2026-12-11`; `schema.prisma` (Prisma 6.1.0) validated. Accepted additions: `task_artifact_links` (tasks are not artifacts), `modules.target_release_code`, `ai_index_state`. | CONFIRMED |
| D-88 | KB business requirements BR-01..08 and non-functional requirements NFR-01..08 are parsed from the Master SRS (PCW-REQ-001) into artifacts so functional-requirement links resolve. | CONFIRMED |
| D-89 | **Seed pipeline** (step 4): a deterministic parser turns the KB (JSON plus Markdown tables plus documents) into one normalised, validated `seed-bundle.json` committed to the repo; an idempotent loader loads the bundle into Supabase and is reused by Reset demo data (step 7), so the deployed backend never parses Markdown; a reconciliation script checks the section 6.4 numbers. Progress functions are pure, unit-tested code in the backend progress module, reused by step 5. | CONFIRMED |
| D-90 | UI label: the Figma tab and text "Activities" is shown as **Tasks** (data-driven wording per D-60); no other design change. | RECOMMENDED-PENDING (user to confirm) |
| D-91 | Step 4 done and approved: deterministic parser, committed `seed-bundle.json` (SHA-256 17414ad6...d7519), batched idempotent loader (bundle only, reusable by Reset), reconciliation 89 of 89 PASS. KB normalisation rules: KB alert state "Assigned" maps to `open` (original kept in `detail.kb_state`, assignee kept in `assigned_to`); DEC-01 primary decider goes to `decided_by`, full text in rationale; BR/NFR parsed from definition tables only; 28 exit-criteria templates by modal text; date-only values stored as 00:00 UTC with the date column kept. Helium's own proposal used the id D-90; renumbered D-91 because D-90 is the Tasks label. | CONFIRMED |
| D-92 | **Vercel Hobby cannot deploy private repositories owned by a GitHub organization** (verified 2026-12-20). The code repository must live in a personal GitHub account (private), or be deployed with the Vercel CLI, or be public. Recommended: private repo in the user's personal account; the organization repo may stay as a mirror. | RECOMMENDED-PENDING (user to choose) |
| D-93 | Step 5 is split: **5A** real authentication end to end (allow-list, provisioning, JWT verification, `/me`, persona switcher, login, set-password, banner); **5B** RBAC, visibility filter, progress and flags engine, read APIs. Invitation creation and acceptance (S02, S25 writes) move to step 7 (or 9 if time runs out); accounts for the demo are provisioned by script. | CONFIRMED (lead decision) |
| D-94 | Auth mechanics: sign-up disabled in Supabase; an `account_allowlist` table (email to persona, admin and persona-switch flags) is loaded from a git-ignored local file; Auth users are created by a provisioning script using the admin API; password setup uses one-time recovery links printed locally (no SMTP dependency); Google signs in on the same verified email; backend verifies Supabase JWTs locally through the project's JWKS and re-checks the allow-list on every request (short cache); non-allow-listed accounts get 403 and no `users` row. | RECOMMENDED-PENDING (lead decision; proceed unless the user objects) |
| D-95 | Chip styles for the two statuses Figma lacks: **To do** = Lucide `circle-dot`, neutral tint, ink text, hollow ink-bordered sidebar dot; **On hold** = Lucide `circle-pause`, neutral tint, secondary text, hollow dashed sidebar dot. All UI wording that differs from Figma lives in `labels.ts` (so D-90 stays a one-line change). | RECOMMENDED-PENDING (lead decision) |
| D-96 | **API contract artefacts:** backend generates committed `openapi.json` from Zod schemas, the frontend uses only the generated types, `docs/API_CONTRACT.md` maps every Figma screen and tab to endpoints and KB sources (with a screens-versus-data table). Items a role may not see are returned as 404; route-level denials as 403. Tabs with no KB data render empty states, never invented rows. | CONFIRMED (lead decision) |
| D-97 | Step 6 is split into 6A (components, sidebar, Home, Project, Category, Module overview), 6B (phase workspace, all tabs) and 6C (remaining screens, then deploy checkpoint). The prompts for 5B and 6 were written before the 5A report; step 6 may be patched after 5A and 5B are verified. | CONFIRMED |
| D-98 | Auth verification uses Supabase's asymmetric ES256 JWKS through `jose`; strict `FRONTEND_ORIGINS` CORS allow-list (no wildcard); allow-list lookup cached 30 seconds while `active_persona_id` is read fresh; a token is refused only if its email is explicitly unverified (accounts are provisioned confirmed, sign-up closed); "Viewing as {name}, {role}." banner uses the neutral Info banner style. The top bar shows view mode and the demo date together ("Team view · Demo date: Dec 11, 2026"). | CONFIRMED |
| D-99 | RBAC follows ARCHITECTURE 19.2 exactly: Platform Admin without a persona manages but cannot approve (switch to a PM or Client Approver persona to approve or acknowledge); items a role may not see return 404, route-level denials 403; shared alerts with no `client_text` return the generic text "Shared delivery notice. Contact your project manager for details."; read endpoints use flat parameterised SQL (11 queries measured, limit 12); test identity injection throws in production; recommended `connection_limit=5` on the hosted Session pooler. | CONFIRMED |
| D-100 | Step 5C before step 6: (1) all read responses get exact Zod DTOs, serialised through the schemas (leak guard, usable generated types); (2) milestones parsed from PCW-TML-001; (3) stakeholder inputs mapped from meeting records only where the KB makes the mapping deterministic; (4) ESLint added. All 95 seeded tasks stay `internal` (clients see an empty Tasks tab; that demonstrates isolation). No endpoints for decisions and meetings beyond the Stakeholder-inputs mapping (no Figma consumer). | CONFIRMED (lead decision) |
| D-101 | Step 5C approved: strict Zod DTOs on all 30 read endpoints (serialiser strips unknown fields), 14 milestones parsed from PCW-TML-001 (reconciliation 92 of 92), project-level meetings endpoint (11 team, 9 client), ESLint in both packages, `connection_limit=5` guidance. Meetings are never attributed to modules. | CONFIRMED |
| D-102 | Step 6A approved: 12 component groups, live sidebar, S00, S06, S08, S09 with team and client views; verification used Playwright, axe (0 critical or serious) and a read-only database snapshot interceptor kept in test tooling only (no bypass in app code). Three API gaps (module recent activity, members, archived flag) are closed at the start of 6B. Real-login browser testing is done by the user. | CONFIRMED |
| D-103 | **Remaining roadmap** (see `NEXT_STEPS.md`): 6B, 6C, 6D deploy, 7A writes, 7B notifications, search, audit, settings and Reset, 10 hardening, **11 final whole-project audit** (never cut), then extras 8, 9A, 9B, 9C. Steps 8 and 9 only after 7B is verified. Design gallery, Implementation items, Test runs and Environments show honest empty states. All tasks stay internal. | CONFIRMED |
| D-104 | Process: every instruction block Claude gives in chat (files produced, what to do next, questions) is also written to `NEXT_STEPS.md`, so work is never lost if a chat ends. | CONFIRMED |
| D-105 | Render runtime: Node 22 pinned, Prisma `debian-openssl-3.0.x` target, `--max-old-space-size=384`, Fastify `trustProxy`, `DATABASE_URL` on the Session pooler with `connection_limit=5&pool_timeout=30`, no service-role key on Render, public `GET /api/v1/health/db` (SELECT 1 only) for probes and a 5-minute uptime ping. | CONFIRMED |
| D-106 | Frontend on Vercel Hobby with `vercel.json` SPA rewrite and `VITE_API_BASE_URL` ending in `/api/v1`. Deploy path: **personal private GitHub repo**, GitHub auto-deploy for both Render and Vercel; the Vercel plugin upload is a fallback only. The Tuesday demo runs from the hosted link, with `scripts/run-local.ps1` as the backup. Resolves D-92, U-43, U-47. | CONFIRMED (2026-12-22) |
| D-107 | Step 6B approved: all seven phases and every tab built read-only; stakeholder inputs show project-level meetings; empty tabs show honest empty states. Step 5A manual checks: email/password, wrong password, sign-out and persona switch PASS; Google not enabled (optional). | CONFIRMED |
| D-108 | Step 6C approved: S07, S19, S20, S25, S03, S04, S29, code splitting (entry chunk 780 kB to 38 kB), axe clean on 27 views. S25 Members stays 403 for client roles. | CONFIRMED |
| D-109 | Step 7 is split: **7A** write infrastructure, task status, exit criteria, comments, Reset demo data; **7B** phase transitions, approvals with invalidation, new document version, alerts lifecycle and rules engine; **7C** notifications, search, audit log screen, settings. The old 6D-2 hosted smoke test moves into step 10. | CONFIRMED |
| D-110 | The rules engine must leave the 7 seeded alerts unchanged (6 open) and create no new alerts on seed data; any rule that would is shipped disabled and reported. | CONFIRMED |
| D-111 | Minimal invalidation path: a Markdown "New version" dialog (TipTap editor and compare come in step 9B). | CONFIRMED |
| D-112 | Reset demo data (admin without persona, background job) restores business data from the seed bundle and preserves `users`, `account_allowlist`, `audit_log` and the identity structure (people, clients, projects, members, categories, modules, dependencies). Audit rows from tests stay by design. | CONFIRMED |
| D-113 | Step 7A approved: library lists documents only (71 team, 69 client); exit-criteria toggles guard on `kind = manual`; task reopen takes an optional `reason`; comment GET routes for artifacts and alerts; soft delete via `DELETE /comments/:id?version=N`. | CONFIRMED |
| D-114 | Atomic demo reset in one `app.reset_mode` transaction with single-statement queries (PgBouncer-safe); preserves identity, structure and `audit_log`; ends with the 92-check reconciliation. | CONFIRMED |
| D-115 | Step 7B approved: `GET /projects/:id/members` exposes `personId`; phase transitions, approvals (Admin without persona refused), new-version invalidation, alert lifecycle and engine verified end to end (92 of 92 after Reset). | CONFIRMED |
| D-116 | Engine defaults: R02 enabled; R06, R07, R09 disabled by default and outside the 5 seeded rule configs; PR-idle and build-failing skip auto-resolve without telemetry. Approvals tab shows all pending approvals; invalidation text uses `v{old} to v{new}` (step 10). | CONFIRMED |
| D-117 | Step 7C approved: all notifications go through one `notify()` helper (keyed by person, de-duplicated, preferences honoured); full-text search with `websearch_to_tsquery` and safe highlights; audit log screen (admin all, PM own projects); Settings with profile and notification toggles. | CONFIRMED |
| D-118 | Step 10 local parts approved: same-major security upgrades (fastify 5.12.10, react-router-dom 6.30.6, vite 6.4.6, others), CSP and headers in `vercel.json` with a Render URL placeholder, README and DEMO_SCRIPT. Major-only audit items accepted until after the demo. | CONFIRMED |
| D-119 | Step 11 final audit: GO for the teacher demo, 0 blockers, 0 majors; hosted checks pending deploy (step 10C). | CONFIRMED |
| D-120 | `evaluateProjectAlerts` takes the advisory lock itself (skipped result when contended); the query-count test ignores Prisma pool `SELECT 1` pings and asserts 11, 11 and 10. | CONFIRMED |
| D-121 | Hosted: Render Free Singapore (build `npm ci --include=dev && npx prisma generate && NODE_OPTIONS="" npm run build`), Vercel Hobby, CSP `connect-src` locked to Supabase and the exact Render origin, uptime monitor on `/api/v1/health/db`. | CONFIRMED |
| D-122 | Supabase session lives in `sessionStorage` and is cleared on reload (user request); OAuth and recovery callbacks excepted. | CONFIRMED |
| D-123 | Secrets exposed in a screenshot must be rotated (DB password, service-role key) and `DATABASE_URL` on Render updated. | CONFIRMED (user action) |
| D-124 | Step 9A scope is **invitations only**, delivered as a one-time copyable link (no email), Auth user created at invite time, service-role key on Render used only by the invitation module, work on branch `step-9a` and merged only after rehearsals; Reset preserves invitations and invited users, reconciliation counts KB-coded rows only. Organisation CRUD moves to 9B. | RECOMMENDED-PENDING |
| D-125 | Step 9A approved for merge into main: invitations with one-time copyable link, `invitee_name`, soft-delete of audited people and users, Reset preserves invitations, reconciliation counts KB-coded rows only; sidebar gets a team-only Members link under Project workspace (accepted deviation from Figma). | CONFIRMED |
| D-126 | **Schedule:** deadline extended to Monday 2026-12-28; feature freeze Saturday 2026-12-26; Sunday final audit (11b) and rehearsals. Each extra step works on its own branch and merges to main only after Claude approves its report. | CONFIRMED |
| D-127 | Extras order: step 8 Groq Copilot, 9D document generation with Markdown editing and export, 9B organisation CRUD, 9C uploads, previews, compare and rich editor, 9E Realtime and Templates. Supersedes the 9B and 9C meanings in D-103 and D-124. | RECOMMENDED-PENDING |
| D-128 | The Groq Copilot (step 8) is built in a separate chat and branch; `HELIUM_STEP_08_COPILOT.md` is a reference only. When its branch merges, generated files (`openapi.json`, `schema.d.ts`) are regenerated, never hand-merged. | CONFIRMED |
| D-129 | Reset also deletes user-created structure (clients, projects, categories, modules, memberships, tasks and the like not in the seed bundle) while keeping KB structure, users, allow-list, invitations and audit log. | RECOMMENDED-PENDING |
| D-130 | Files (9C): private bucket, signed upload and download URLs, SVG rejected, magic-byte sniffing, Figma embeds allowed through CSP `frame-src`, environment URLs as new-tab link cards only, TipTap editor with Markdown round trip and a Markdown fallback; Reset removes user uploads. | RECOMMENDED-PENDING |
| D-131 | Realtime (9E): Broadcast signals only on private per-user channels with one `realtime.messages` receive policy; 15-second polling stays as fallback. Templates screen S26 covers structure templates, document templates and exit-criteria defaults. | RECOMMENDED-PENDING |
| D-132 | `audit_log.project_id` has no foreign key (immutable historical UUID) so Reset can delete user-created projects; audit names are resolved by batched lookup; `GET /admin/people` added for the PM picker. | CONFIRMED |
| D-133 | Step 9B approved: structure CRUD (clients, projects, categories, modules, order, archive, move, dependencies) and phase-tab CRUD (tasks, criteria, requirements, milestones) on the 7A write pattern; Reset (D-129) removes user-created structure, 92 of 92. D-129 is CONFIRMED. | CONFIRMED |
| D-134 | Step 9C approved: private `project-files` bucket via migration, signed upload and download URLs, streaming SHA-256 and magic-byte check, shared invalidation module, TipTap v2 with Markdown round trip and fallback, pdfjs and mammoth viewers, Figma embeds, environment link cards only, Reset removes uploads. D-130 is CONFIRMED. | CONFIRMED |
| D-135 | Step 9E approved: Realtime Broadcast signals on private per-user channels with one `realtime.messages` receive policy, a single fail-closed post-commit notifier, 15-second polling kept as fallback; Templates screen S26 with system templates seeded and kept by Reset. D-131 is CONFIRMED. | CONFIRMED |
| D-136 | Structure templates copy once (batched) into new projects and never stay linked; exit-criteria defaults apply only to phases created afterwards. | CONFIRMED |
| D-137 | Step 9F added: member role change and soft removal (last PM protected) and a fix for the Reset versus background-evaluation race. Document generation (9D) waits for the Copilot branch to merge and reuses its Groq provider. | CONFIRMED |

---

## 8. Deliverable files

| File | Status |
|---|---|
| `PROJECT_CONTEXT.md` (this file) | v1.8 |
| `HELIUM_PROMPT_01.md` (inspection-only first Helium session) | **Used (step 1 done)** |
| `HELIUM_ROADMAP.md` (Stage 0 checklist; its stage list is superseded by section 12 of this file and D-85) | **Superseded for stages** |
| `HELIUM_RULES.md` (standing rules for every Helium session; goes in the repo root) | **Written** |
| `HELIUM_STEP_02B_FIGMA_EXPORT.md` | **Done (D-86)** |
| `HELIUM_STEP_03_SCHEMA.md` | **Done (D-87)** |
| `HELIUM_STEP_04_SEED_PIPELINE.md` | **Done (D-91)** |
| `HELIUM_STEP_05A_AUTH.md` | **Done (D-98), manual login checklist pending** |
| `HELIUM_STEP_05B_RBAC_PROGRESS_READ_APIS.md` | **Done (D-99)** |
| `HELIUM_STEP_05C_CONTRACT_AND_DATA_GAPS.md` | **Done (D-101)** |
| `HELIUM_STEP_06B_RUN.md` | **Done (D-107)** |
| `HELIUM_STEP_06C_RUN.md` | **Done (D-108)** |
| `HELIUM_STEP_06D_DEPLOY.md` | **6D-1 done (D-105, D-106); smoke test moves to step 10** |
| `HELIUM_STEP_07A_CORE_WRITES.md` | **Done (D-113, D-114)** |
| `HELIUM_STEP_07B_APPROVALS_ALERTS.md` | **Done (D-115, D-116)** |
| `HELIUM_STEP_10_HARDENING.md` | **Written, awaiting use (after 7C)** |
| `HELIUM_STEP_11_FINAL_AUDIT.md` | **Done (D-119)** |
| `HELIUM_STEP_10B_FINISH.md` | **Done (D-120)** |
| `HELIUM_STEP_10C_HOSTED_SMOKE.md` | **Done (D-121)** |
| `HELIUM_STEP_09A_INVITATIONS.md` | **Done (D-125)** |
| `HELIUM_STEP_08_COPILOT.md` | **Reference only (built in another chat, D-128)** |
| `HELIUM_STEP_09B_ORG_CRUD.md` | **Done (D-133)** |
| `HELIUM_STEP_09C_FILES_EDITOR.md` | **Done (D-134)** |
| `HELIUM_STEP_09E_REALTIME_TEMPLATES.md` | **Done (D-135)** |
| `HELIUM_STEP_09F_MEMBERS_RESET_RACE.md` | **Written, awaiting use** |
| `HELIUM_STEP_11B_FINAL_AUDIT.md` | **Written, run Sunday** |
| `HELIUM_STEP_07C_NOTIFY_SEARCH_AUDIT.md` | **Written, awaiting use (after 7B)** |
| `NEXT_STEPS.md` (what to do next, remaining steps, questions; replaced after every update) | **Written** |
| `HELIUM_STEP_06_SCREENS.md` (parts 6A, 6B, 6C and deploy checkpoint) | **Written, awaiting use (after 5B)** |
| `ARCHITECTURE.md` (all 35 required sections plus Appendices A–D) | **Approved (D-54)** |
| `PEPSICO_IBM_KNOWLEDGE_BASE/` (demo data: 197 Markdown files, 12 JSON files, 10 modules, 70 phases, 95 tasks; 26 of 26 automated checks pass) | **Generated, awaiting review** |
| `KB_TO_DB_AND_LIVE_DEMO_PLAN.md` (plan only: schema from the KB, seed order, mappings, interactive rules, Groq Copilot, roadmap to 2026-12-29, risks) | **Written, awaiting review** |
| `UI_DESIGN_SPEC.md` (Figma-optimised: 10 stages, about 58 tasks, token tables, sample data sheet, repair prompts) | **Written, awaiting approval** |
| `/diagrams/*.mermaid` (11 required diagrams plus alert lifecycle) | **Written, all render without errors** |
| `DATA_MODEL.md` | **Written** |
| `UI_SPEC.md` (screens, states, cream tokens, AI placeholders, Figma conventions) | **Written** |
| `DECISIONS.md` (ADR-001 to ADR-020) | **Written** |
| `OPEN_QUESTIONS.md` (U-01 to U-21) | **Written** |
| `MOCK_DATA_SPEC.md` | **Written** |

**Required diagrams:** application hierarchy, overall system architecture, user navigation, client→project→module, module→SDLC, individual phase lifecycle, document review and approval, Copilot workflow, risk alert workflow, document generation workflow, major data relationships (+ alert lifecycle).

For each major feature the architecture covers: purpose, users, UI location, interaction, displayed/accepted information, workflow, dependencies, expected behaviour, backend and frontend responsibilities, with Confirmed / Recommended / Future / Unresolved kept separate.
## 9. Strict restrictions (from the original brief)

- No application code, no frontend components, no UI prototype, no database implementation, no integrations during the architecture stage.
- Do not silently assume important things; ask.
- Do not treat the seven phases as the sidebar. Do not confuse categories/modules with phases.
- Progress calculations are **not** implemented now; the architecture only explains how they will work in the full system.
- Future integrations (GitHub, Figma, Google Drive, Jira, email, CI/CD, Slack/Teams) must fit via provider-agnostic adapters, not tight coupling.
- Stage 5 review before presenting: missing features, inconsistent workflows, conflicts, missing UI states, missing data relationships, unexplained decisions, incomplete AI workflows, missing security.

---

## 10. Feature status

| Area | Status |
|---|---|
| Requirements clarification | **Completed** |
| PROJECT_CONTEXT.md | **Completed** v2.8 |
| Architecture package (ARCHITECTURE, DATA_MODEL, UI_SPEC, DECISIONS, OPEN_QUESTIONS, MOCK_DATA_SPEC, diagrams) | **Approved (D-54)** |
| Tech stack | Supabase + Node confirmed; rest RECOMMENDED-PENDING (D-38, U-04) |
| Role and permission matrix | **Confirmed** (D-34) |
| AI connection contract | **Designed and approved** (D-33); Srinivas builds the service |
| Figma UI design | Reported finished by the user (2026-12-20); CSS to be exported to `/design-assets` |
| UI generation (React) | App shell done (step 2); screens from step 6 |
| Backend | Schema and seed pipeline done (steps 3, 4); auth next |
| Integrations | Future |

Priority tags (Must / Should / Stretch) are assigned in ARCHITECTURE section 35.3.
## 11. Work completed so far (record)

- 2026-12-02: Read the Zeroth Review 1 deck and the full architect brief. Slide 3 (blank) and the problem list slide were supplied as images; the six-phase image was reviewed and then rejected (D-27).
- 2026-12-02: Four rounds of clarification (A–H, then scope, AI depth, auth, approvals, scale, team, timeline). Answers recorded in Section 7. Created this file v1.0.
- 2026-12-03: User approved the role matrix, AI contract and roadmap tags; chose Figma for design, Python for the LLM service (recommended) and Supabase Option 1 (D-31 to D-37).
- 2026-12-03: Wrote the architecture package: `ARCHITECTURE.md` (35 sections, about 19,000 words, 12 diagrams), `DATA_MODEL.md`, `UI_SPEC.md`, `DECISIONS.md`, `OPEN_QUESTIONS.md`, `MOCK_DATA_SPEC.md`. Stage 5 review done: structure checked by script, all diagrams rendered in a Mermaid validator, nine issues found and handled (ARCHITECTURE Appendix D).
- 2026-12-03: Updated this file to v1.1.
- 2026-12-04 to 2026-12-08: Reviewed `UI_SPEC.md` for use with Figma AI (too broad and with gaps for direct use; contrast failures found in its colour tokens). The user supplied reference screens (a foundation board and two screens from another project) and answered the design questions (D-39 to D-44). Wrote `UI_DESIGN_SPEC.md` v0.1 (about 15,600 words), with contrast values checked by script and internal consistency checked (task list vs build order, sample-data references).
- 2026-12-08: Updated this file to v1.2.
- 2026-12-12: Generated the PepsiCo x IBM demo knowledge base (D-45 to D-48) with a generator and a 26-check validation; updated this file to v1.3.
- 2026-12-17: After a clarification round, wrote `KB_TO_DB_AND_LIVE_DEMO_PLAN.md` (plan only) and recorded D-49 to D-53; updated this file to v1.4.
- 2026-12-20: User approved the architecture (D-54), answered the Helium workflow questions, added the KB zip (inspected: no generator, 197 Markdown + 12 JSON), compressed the deadline to Dec 22/23 (D-65). Recorded D-54 to D-67; checked free hosting limits (D-63); wrote `HELIUM_PROMPT_01.md` and `HELIUM_ROADMAP.md`; updated this file to v1.5.
- 2026-12-20 (later): Helium reported steps 1 and 2 complete (numbers reconciled in discovery; shell, tokens, /health). Clarified roles (D-68 rejected), scope ordering and demo days. Recorded D-68 to D-85. Wrote `HELIUM_RULES.md`, step 2B and step 3 prompts. Updated this file to v1.6.
- 2026-12-20 (evening): Reviewed Helium reports for step 2B and step 3 (both complete and verified). Recorded D-86 to D-90, wrote `HELIUM_STEP_04_SEED_PIPELINE.md`, updated this file to v1.7.
- 2026-12-20 (night): Reviewed Helium's step 4 report (complete, 89 of 89 checks). Found that Vercel Hobby cannot deploy private organization repos (D-92). Split step 5 (D-93), recorded D-91 to D-94, wrote `HELIUM_STEP_05A_AUTH.md`, updated this file to v1.8.
- 2026-12-20 (late): At the user's request wrote the step 5B and step 6 prompts in advance (D-95 to D-97); step 6 remains gated on 5B being verified. Updated this file to v1.9.
- 2026-12-21: Reviewed Helium's 5A and 5B reports (automated checks pass: 33 of 33 tests, API numbers equal step 4, leakage suite clean). Recorded D-98 to D-100, wrote `HELIUM_STEP_05C_CONTRACT_AND_DATA_GAPS.md`, updated this file to v2.0.
- 2026-12-21 (later): Reviewed Helium's 5C and 6A reports (both pass). Recorded D-101 to D-104, wrote `HELIUM_STEP_06B_RUN.md` and `NEXT_STEPS.md`, updated this file to v2.1.
- 2026-12-22: Reviewed Helium's 6B, 6C and 6D-1 reports (all approved). Recorded D-105 to D-112, wrote `HELIUM_STEP_07A_CORE_WRITES.md` and `HELIUM_STEP_07B_APPROVALS_ALERTS.md`, rewrote `NEXT_STEPS.md`, updated this file to v2.2.
## 12. Current status and immediate next steps

**Status:** steps 1 to 6C and 6D-1 done and reviewed. Tue 2026-12-22 team demo (hosted, read-only), Wed 2026-12-23 teacher demo (D-83). Claude is lead and writes each step prompt (D-55, D-85). The detailed to-do list lives in `NEXT_STEPS.md` (D-104).

| Step | Scope | Status | Level |
|---|---|---|---|
| 1 to 5C | Discovery, shell, Figma cache, schema, seed, auth, RBAC, typed contracts | DONE | Committed |
| 6A, 6B, 6C | Component library and all screens, read-only | DONE (D-102, D-107, D-108) | Committed |
| 6D-1 | Deploy preparation, runbook, history scan | DONE (D-105, D-106); user deploys | Committed |
| 7A | Write infrastructure, tasks, criteria, comments, Reset | DONE (D-113) | Committed |
| 7B | Transitions, approvals, invalidation, alerts, rules engine | DONE (D-115) | Committed |
| 7C | Notifications, search, audit log screen, settings | DONE (D-117) | Committed |
| 10 | Hardening, hosted smoke test, demo script, README | Prompt written | Protected |
| 11 | **Final whole-project audit** and `FINAL_AUDIT_REPORT.md` | Prompt written | Protected |
| 8 | Groq Copilot | Prompt to write | Extra (after 7C verified) |
| 9A, 9B, 9C | CRUD and invitations; uploads, editor, diff; document generation and Realtime | Prompts to write | Extra |

**Next actions for the user:** see `NEXT_STEPS.md`.

## 13. Open and unresolved items

Full register with defaults is in `OPEN_QUESTIONS.md` (U-01 to U-21). Summary:

| ID | Item | Status |
|---|---|---|
| U-01 | Final name, logo, dark mode, reference products | Deferred to UI design |
| U-02 | Keep email/password sign-in alongside Google/Microsoft? | RESOLVED (D-58: keep) |
| U-03 | How Srinivas delivers the AI service; LLM provider and data-privacy disclosure | UNRESOLVED |
| U-04 | Approve remaining tech stack (D-38) | RECOMMENDED-PENDING |
| U-05 | Approve AI-behaviour defaults (Copilot history, alert rules R01–R10, templates, "own" phase rights) | RECOMMENDED-PENDING |
| U-06 | Identity mapping | RESOLVED (D-37) |
| U-07 | Real-time, audit depth | RESOLVED in architecture; hosting under U-11/U-12 |
| U-08 | Build progress calculation in the backend stage | RECOMMENDED-PENDING (yes) |
| U-09 | Maintenance as health, not a percentage | RECOMMENDED-PENDING |
| U-10 | "Not applicable" phase flag | RECOMMENDED-PENDING |
| U-11 | Supabase plan, region, backups (free tier pauses) | UNRESOLVED |
| U-12 | Hosting for backend, worker, frontend; hosted vs local demo | RESOLVED in principle (D-63), pending account creation |
| U-13 | Email provider for invitations and notifications | UNRESOLVED |
| U-14 | Iterations: Must or Should | RECOMMENDED-PENDING (Should) |
| U-15 | Project workspace tracks Planning only as a phase | RECOMMENDED-PENDING |
| U-16 | What teachers expect at the demo | UNRESOLVED |
| U-17 | DOCX preview and export fidelity | RECOMMENDED-PENDING |
| U-18 | Organisation accounts | DEFERRED (future) |
| U-19 | Retention periods | RECOMMENDED-PENDING |
| U-20 | Number of admins; who may create projects | RECOMMENDED-PENDING |
| U-21 | Default time zone and working days | RECOMMENDED-PENDING |
| U-22 | Sample content for Figma: resolved by D-45 (PepsiCo x IBM knowledge base) | RESOLVED |
| U-23 | After approval, align `ARCHITECTURE.md` (S00 route), `MOCK_DATA_SPEC.md` (sample names) and all status wording (D-46) with `UI_DESIGN_SPEC.md` and the knowledge base | PENDING |
| U-24 | Progress formulas used in the knowledge base | RESOLVED (D-57) |
| U-25 | Knowledge base contains 2 extra fictional clients and 3 stub projects only for platform totals. Keep or remove | RECOMMENDED-PENDING (keep) |
| U-26 | **Approval of `ARCHITECTURE.md`** (gate D-26) and of the remaining tech stack (D-38). The user said on 2026-12-17: not approved yet. No database, backend or frontend work starts until approved | RESOLVED (D-54) |
| U-27 | Reconcile the plan's schema with `DATA_MODEL.md` (not in the readable project files) | UNRESOLVED |
| U-28 | Semantic search (embeddings) needed, or is Postgres full-text search enough for the Copilot? | RESOLVED (D-76) |
| U-29 | Presenter accounts and persona switching (visible banner, audit-logged) | RESOLVED (D-74) |
| U-30 | Who builds the Groq adapter and which teammates build frontend screens | RESOLVED (D-55, D-70: Ahmed plus Helium, Claude leads) |
| U-31 | Hosting for backend and frontend (extends U-12); Supabase plan (free plan pauses after low activity) | RESOLVED in principle (D-63) |
| U-32 | Update `UI_DESIGN_SPEC.md` for new status names (D-46) and a visible demo-date label | PENDING |
| U-33 | Which real Google/Microsoft/email accounts map to which seeded persona (Alex Morgan PM, Laura Bennett Client Approver, Michael Brown Developer, an admin, a client viewer), and does the admin account switch persona (banner, audit-logged)? | UNRESOLVED (needed by the auth stage) |
| U-34 | Helium's model and limits are unknown. Prompts stay under about 1,500 words and point to files in `/docs` | OPEN |
| U-35 | Figma CSS delivery: one file per frame in `/design-assets/css`, plus Foundation Board tokens and PNG per frame | PENDING (user, Stage 0) |
| U-36 | `DATA_MODEL.md` enums (5 phase and 4 activity statuses) must be changed to the 7 statuses of D-46 and "activities" renamed tasks | PENDING (Helium schema stage) |
| U-37 | Microsoft app registration may need an Azure tenant; if it blocks, fallback is Google plus email/password only for the demo | RESOLVED (D-74: Microsoft dropped) |
| U-38 | Figma seat is View (Student tier): possible monthly call limit on the MCP. Mitigated by the export cache (D-82) | OPEN (watch) |
| U-39 | Email for invitations: Supabase default email has a low send rate. Option: free SMTP (Resend or Gmail). Decide at step 5 | OPEN |
| U-40 | `DATA_MODEL.md` says enums are text with check constraints; kept that way (Prisma `String` plus Zod validation) | RESOLVED (step 3 prompt) |
| U-41 | `backend\.env` must exist with the Session pooler `DATABASE_URL` before step 4 can load data | PENDING (user) |
| U-42 | Confirm D-90 ("Activities" shown as "Tasks") and D-84 (deploy checkpoint after step 6) | PENDING (user) |
| U-43 | Where the code repository lives (D-92): user said "private repo is ok"; owner (personal account, recommended, or organization with Vercel CLI) still to be confirmed | PENDING (user) |
| U-44 | Google OAuth client and secret created, and entered in Supabase | PENDING (user) |
| U-45 | `seed_runs` row left in `running` state by the cancelled first load is set to `failed` with a note | RESOLVED (approved, done in step 5A part 0) |
| U-46 | Results of the step 5A manual login checklist | PARTLY RESOLVED (D-107); Google and refused-account checks pending |
| U-47 | Will the Tuesday team demo run from the hosted link or from the laptop (localhost)? | RESOLVED (D-106: hosted) |
## 14. Starting a new chat (continuity instructions)

**Paste this into the Project instructions:**

```
Before doing anything, read PROJECT_CONTEXT.md in the project files. It is the primary
source of truth for this project (AI-powered SDLC Command Center). Follow its decisions,
restrictions and current-status section. Do not write code or UI until the user has
approved the architecture documents. If context is missing or contradictory, ask the
user instead of assuming. After any significant decision or completed work, say
"UPDATE NEEDED" and give the user the updated PROJECT_CONTEXT.md (never overwrite old
decisions; add new entries that supersede them).
```

**Starter message for a new chat:** "Read PROJECT_CONTEXT.md and continue from the 'Current status and immediate next steps' section."

---

## 15. Change log

| Date | Version | Change |
|---|---|---|
| 2026-12-02 | v1.0 | File created with decisions D-01 to D-30 and open items U-01 to U-07. |
| 2026-12-03 | v1.1 | Added decisions D-31 to D-38; resolved U-06 and U-07; added U-08 to U-21; recorded the architecture package as written and awaiting approval; updated deliverables, status, next steps. |
| 2026-12-08 | v1.2 | Added D-39 to D-44 (white/grey editorial visual direction supersedes the cream theme D-15, accessible colour adjustments, status colours, Home dashboard, Figma agent workflow, sample content); added `UI_DESIGN_SPEC.md` to the deliverables; added U-22, U-23; updated status and next steps. |
| 2026-12-12 | v1.3 | Added D-45 to D-48 (PepsiCo x IBM demo knowledge base supersedes D-44; longer status list supersedes D-09/D-12 status set; 10 modules in 4 categories; Markdown plus JSON); added U-24, U-25; resolved U-22; added the knowledge base to deliverables. |
| 2026-12-17 | v1.4 | Added D-49 to D-53 (interactive demo, frozen demo clock, real Google/Microsoft login for presenter accounts, hosted demo with local backup, Groq Copilot); marked D-18 superseded for the Copilot; added U-26 to U-32; added `KB_TO_DB_AND_LIVE_DEMO_PLAN.md` to the deliverables. |
| 2026-12-20 | v1.5 | Added D-54 to D-67 (architecture approved, Helium workflow, formulas, auth, data model, importer, hosting, compressed deadline); resolved U-02, U-24, U-26, U-12, U-31; added U-33 to U-37; added `HELIUM_PROMPT_01.md` and `HELIUM_ROADMAP.md`; rewrote status and next steps. |
| 2026-12-20 | v1.6 | Added D-68 to D-85 (D-68 rejected; Microsoft dropped; repo migrations; Figma export cache; schedule meaning; step list with commitment levels); resolved U-28, U-29, U-30, U-37; added U-38 to U-40; rewrote section 12. |
| 2026-12-20 | v1.7 | Added D-86 to D-90 (Figma cache done, schema done, BR/NFR parsing, seed pipeline design, Tasks label); added U-41, U-42; refreshed deliverables, status and next steps. |
| 2026-12-20 | v1.8 | Added D-91 to D-94 (step 4 approved, Vercel Hobby org-repo restriction, step 5 split, auth mechanics); added U-43 to U-45; refreshed status and next steps. |
| 2026-12-20 | v1.9 | Added D-95 to D-97; added step 5B and step 6 prompts to deliverables; refreshed step table. |
| 2026-12-21 | v2.0 | Added D-98 to D-100 (auth and RBAC decisions recorded, step 5C scope); refreshed step table and next steps. |
| 2026-12-21 | v2.1 | Added D-101 to D-104 (5C and 6A approved, remaining roadmap with final audit step 11, instructions-in-file rule); rewrote section 12; added U-46, U-47. |
| 2026-12-22 | v2.2 | Added D-105 to D-112 (deploy decisions, 6B and 6C approved, step 7 split, engine and Reset rules); rewrote section 12; added 7A and 7B prompts. |
| 2026-12-22 | v2.3 | Added D-113 to D-116 (7A and 7B approved); added step 10 and 11 prompts; refreshed step table. |
| 2026-12-22 | v2.4 | Added D-117 to D-119 (7C, step 10 local, step 11 audit approved); added 10B and 10C prompts; next steps now deploy and hosted smoke test. |
| 2026-12-22 | v2.5 | Added D-120 to D-124 (10B and 10C approved, hosted rollout, step 9A scope); added 9A prompt. |
| 2026-12-23 | v2.6 | Added D-125 to D-127 (9A approved, deadline extended to 2026-12-28, extras order); added step 8 prompt. |
| 2026-12-23 | v2.7 | Added D-128 to D-131; added 9B, 9C, 9E prompts; Copilot moved to another chat. |
| 2026-12-24 | v2.8 | Added D-132 to D-137 (9B, 9C, 9E approved; 9F added); added 9F and 11B prompts. |
