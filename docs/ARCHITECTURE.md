# ARCHITECTURE.md — AI-powered SDLC Command Center

| | |
|---|---|
| Document | Project Architecture & Functional Specification |
| Version | v1.0 — for review and approval |
| Date | 2026-12-03 |
| Product (working name) | SDLC Command Center |
| Context file | `PROJECT_CONTEXT.md` (decisions D-01 … D-38) |
| Companion files | `DATA_MODEL.md` · `UI_SPEC.md` · `DECISIONS.md` · `OPEN_QUESTIONS.md` · `MOCK_DATA_SPEC.md` · `/diagrams/*.mermaid` |

**Status legend used throughout:** **[C]** Confirmed by the user · **[R]** Recommended, needs approval · **[F]** Future, deliberately later · **[U]** Unresolved, needs an answer.
**Priority legend (roadmap):** **Must** · **Should** · **Stretch**.

> This document contains no application code, no UI prototype and no database implementation. Where a technology is named, the reason is given. Anything marked [R] becomes a requirement only after approval of this document.

## Contents

1. Executive Summary · 2. Product Vision and Objectives · 3. Problem Statement · 4. Scope and Non-Scope · 5. Functional Requirements · 6. Non-Functional Requirements · 7. Complete Product Hierarchy · 8. Application Navigation Architecture · 9. Detailed UI Information Architecture · 10. Module Workspace Architecture · 11. Seven SDLC Phases in Detail · 12. Phase-Specific Workflows · 13. Phase Exit Criteria and Deliverables · 14. Project and Module Progress Representation · 15. AI Feature Architecture · 16. Project Copilot Workflow · 17. Proactive Risk Detection Workflow · 18. Document Generation Workflow · 19. User Roles and Permission Architecture · 20. Client and Project Management Workflow · 21. Document and Preview Management · 22. Data Architecture and Entity Relationships · 23. High-Level System Architecture · 24. Backend Responsibilities · 25. Frontend Responsibilities · 26. API and Service Interaction Overview · 27. Notifications and Activity Management · 28. Security and Data Isolation · 29. Future Integration Architecture · 30. Error Handling and Edge Cases · 31. Scalability and Maintainability · 32. End-to-End User Journeys · 33. Architectural Decisions and Trade-offs · 34. Assumptions and Open Questions · 35. Recommended Development Roadmap · Appendices A (AI contract), B (traceability links), C (glossary), D (Stage 5 review log)

---

## 1. Executive Summary

The SDLC Command Center is a project-intelligence and lifecycle-visibility platform. A delivery team (the platform owner) uses it to manage software projects for several clients. Every project is broken into categories and modules (pages or features). **Each module carries its own independent seven-phase lifecycle**: Planning, Analysis, Design, Development, Testing, Deployment, Maintenance. Clients are invited to watch progress, see deliverables and approve work. [C]

It is deliberately **not** a task manager, a Jira clone or a generic admin dashboard. It answers four questions at any moment: *Where does each module stand? What is blocking it? Is anything about to go wrong? Where is the evidence?* The deck's four capabilities map to this as follows: phase tracking against exit criteria with a traceability graph; a Copilot that answers questions with cited sources; proactive risk alerts; and automatic phase-document generation. [C]

**Architecture in one paragraph.** A React single-page app (designed in Figma) talks to a Node.js/TypeScript modular-monolith backend over a versioned REST API. The backend owns all data, permissions, workflow rules (approvals, status, progress) and the risk-alert rules engine, and stores everything in Supabase (PostgreSQL, Auth, Storage, Realtime). The browser never queries the database directly. All LLM work lives in a separate service built by Srinivas and reached through a provider-agnostic REST contract; until it is connected, a mock adapter keeps the UI fully usable. Future integrations (GitHub, Figma, Drive, Jira, email, CI/CD, chat) plug in through adapters, so no provider is hard-wired into the core. [C for the split, R for the technologies]

**Delivery.** Frontend and backend are due by 2026-12-31; the AI service is connected afterwards (Option C). [C] All Must, Should and Stretch features are planned inside the window, with Stretch cut first if time runs out. [C]

## 2. Product Vision and Objectives

**Vision.** One live, explainable view of an entire software project, for the people who build it and the people who pay for it, so that problems are found early and every statement can be traced to its source.

| # | Objective | How we will know (acceptance for the 2026-12-31 demo) |
|---|---|---|
| O1 | One place shows the real state of every module and phase | Any module's overview shows status, progress, blockers, approvals and next deadlines without leaving the page |
| O2 | Phases are tracked against explicit exit criteria | Every phase has criteria that can be met, approved and audited |
| O3 | Problems surface before they cause failure | Rule-based alerts fire on seeded data for at least 8 rule types |
| O4 | Clients can follow and approve without touching internal detail | A client user sees only shared items and can approve in under 3 clicks from a notification |
| O5 | Every claim can be traced | Requirements link to design, implementation, tests, releases and incidents; coverage gaps are visible |
| O6 | The AI layer can be added without rework | Copilot, alert wording and document drafting run in mock mode today; swapping to the real service changes configuration only |
| O7 | Safe by default | A client user can never read another client's data or internal items (verified by automated tests) |

## 3. Problem Statement

From the Zeroth Review deck: *software projects fail from lost visibility and lost context, not just from bad code.* [C]

| Problem (deck, slide 4) | Root cause | How this product addresses it | Section |
|---|---|---|---|
| Information is scattered | Each artifact lives in a different tool | One hierarchy; artifacts, documents and links stored and linked in one place; integrations later | 7, 21, 29 |
| Problems are found late | Nobody watches cross-phase conditions | Rules engine checks continuously and raises alerts with next actions | 17 |
| Questions are expensive to answer | Answers need several people and tools | Copilot with a query router and cited answers; plus ready-made views (coverage, blockers) | 16 |
| Documentation is repetitive and stale | Written by hand from scratch | Template-based generation from project data, editable and approvable | 18 |
| Existing AI tools are narrow | They watch code or one tracker, not all phases | Lifecycle-wide model covering the management phases (planning, analysis, UAT) too | 11–14 |

**Existing tools (deck):** GitLab Duo, GitHub Copilot, Port.io, Overcut focus on automating execution for enterprises. This product targets small teams, students and start-ups, is lifecycle-wide, explainable and proactive.

## 4. Scope and Non-Scope

### 4.1 In scope by 2026-12-31

| Area | Scope | Status |
|---|---|---|
| Hierarchy | Clients, projects, categories, modules, project-level workspace, reorder/rename/move/archive | [C] |
| Phases | 7 phases per module with statuses, exit criteria, lightweight activities, milestones, soft gating, reopen, iterations | [C] |
| Approvals | Client approval, PM + client acknowledgment, internal review, invalidation on edit | [C] |
| Documents and previews | Upload (images, PDF, DOCX, Markdown, ZIP), versions, previews, Figma share links, environment URLs | [C] |
| Collaboration | Threaded comments, @mentions, internal vs client-visible | [C] |
| Roles and access | 7 roles per project, optional module-level access, internal-by-default hiding | [C] |
| Dashboards | Client, project, category roll-ups; global Alerts, Document Library | [C] |
| Alerts | Rule-based engine on app data; mock data for rules that need integrations | [C] / [R] |
| Real-time, audit, accessibility | Live notifications and activity, audit log, WCAG AA | [C] |
| Auth | Google and Microsoft SSO; email/password with invitations | [C] / [U-02] |
| AI hooks | Copilot panel, alert wording, "Generate document" in mock/disabled form; contract designed | [C] |
| Backend | Complete API, database, workers, permission enforcement, progress calculation | [C] / [U-08] |

### 4.2 Deferred or out of scope

| Item | Status | Note |
|---|---|---|
| Real LLM calls, document indexing, alert rewording, AI drafting | [F] | Built by Srinivas, connected after the backend is complete |
| Live integrations (GitHub, Figma OAuth, Drive, Jira, CI/CD, email notifications, Slack/Teams) | [F] | Adapter seams exist now; mock adapters supply data |
| Organisation accounts (client org, delivery-team org) | [F] | Today every user belongs to projects directly |
| Dark mode, logo and branding | [F] | Light cream only; decided during UI generation |
| Kanban boards, sprints, backlog, story points | [F] | Listed as Future Enhancement, see D-12 |
| Sub-modules (deeper than Category → Module) | [F] | |
| Multi-language support | Out | Explicitly excluded (D-23) |
| Native mobile app; tablet/mobile UI | Out / [F] | Considered in the architecture only |
| Self-service sign-up, billing | Out | Invitation-only platform (D-01) |

## 5. Functional Requirements

### 5.1 Requirements list

IDs are stable and referenced from the roadmap. Tag = priority.

| ID | Requirement | Tag |
|---|---|---|
| FR-01 | Create and manage clients, projects, categories, modules; reorder, rename, move, archive; optional structure templates | Must (templates: Should) |
| FR-02 | Project-level workspace for shared artifacts, linkable from modules | Must |
| FR-03 | Each module has seven independent phase instances created automatically with default exit criteria | Must |
| FR-04 | Phase status set: Not Started, In Progress, In Review, Blocked, Completed; Delayed/At Risk derived | Must |
| FR-05 | Exit criteria per phase: system defaults, customisable per project/module, met by tick or approval | Must |
| FR-06 | Lightweight activities per phase: title, assignee, due date, status, checklist | Must |
| FR-07 | Milestones and deadlines per phase and project | Must |
| FR-08 | Soft gating: overlap with warning; reopen with reason; Maintenance change request starts a new iteration | Must (iterations: Should) |
| FR-09 | Approvals per D-10/D-11 with invalidation on edit and recorded reasons | Must |
| FR-10 | Threaded comments with @mentions and internal/client-visible toggle | Must |
| FR-11 | Artifacts (requirements, design elements, test cases, defects, releases, incidents, …) with traceability links and coverage views | Must |
| FR-12 | Uploads, previews, Figma links, environment links | Must (live iframe: Stretch) |
| FR-13 | Version history for documents; side-by-side compare (image slider, text diff) | Should (compare: Stretch) |
| FR-14 | Module overview workspace and per-phase workspaces | Must |
| FR-15 | Aggregate dashboards for client, project, category | Should |
| FR-16 | Global Alerts and Document Library | Must (Alerts) / Should (Library) |
| FR-17 | Rule-based risk alerts with lifecycle and configurable thresholds | Must (lifecycle/thresholds: Should) |
| FR-18 | In-app notifications and activity feed, live | Should |
| FR-19 | Audit log of significant changes | Must |
| FR-20 | Authentication, invitations, per-project roles, module-level restriction | Must |
| FR-21 | Copilot panel (mock now, connectable later) | Should |
| FR-22 | Document generation: data-only template fill now, AI drafting later; editing; export DOCX/PDF | Should (export: Stretch) |
| FR-23 | Auto-derived exit criteria from data | Stretch |
| FR-24 | Email notifications | Stretch |
| FR-25 | Global search across items | Should |

### 5.2 Feature specification cards

Each card follows the required template. AI features (Copilot, alerts wording, generation) have their cards in sections 15–18.

**F-1 Sidebar structure navigation** [C]

| | |
|---|---|
| Purpose | Let users move through the client's project structure |
| Users | All roles (client users see only what they may access) |
| UI location | Fixed left sidebar |
| Interaction | Expand/collapse categories; click a module to load its workspace; PM can drag to reorder or move (edit mode); project switcher at top |
| Displays | Project name, "Project Home", "Project Workspace", categories and modules with a small status dot and alert badge, archived toggle |
| Accepts | Structure edits from PM/Admin: add, rename, reorder, move, archive |
| Workflow | Select project → tree loads → select node → route changes and right area swaps |
| Dependencies | Structure API, permissions (hides modules a restricted user may not see) |
| Behaviour | Selection persisted in URL; tree state remembered per user; empty project shows "Add first category" for PM, "Nothing here yet" for others |
| Backend | Structure endpoints, authorization filter, ordering, archive rules |
| Frontend | Tree component with keyboard support (arrow keys, Enter), drag-and-drop with accessible alternative (Move to… menu) |

**F-2 Module overview workspace** [C]

| | |
|---|---|
| Purpose | One-glance state of a module |
| Users | All roles; content filtered by visibility |
| UI location | Right-hand area when a module is selected (first tab) |
| Interaction | Click any card to jump to the relevant phase/tab; phase stepper chips navigate |
| Displays | See section 10 (cards listed there) |
| Accepts | Quick actions: add activity, upload, comment, change status (role dependent) |
| Workflow | Select module → overview loads → drill into a phase |
| Dependencies | Phases, activities, approvals, alerts, activity feed, progress calculator |
| Behaviour | Loads in sections (skeletons); each card has its own empty and error state |
| Backend | Aggregate endpoint returning overview payload (one call, cached briefly) |
| Frontend | Card grid, skeleton loaders, deep links |

**F-3 Phase workspace** [C]

| | |
|---|---|
| Purpose | Do and review the work of one phase of one module |
| Users | Phase owners and contributors edit; others view |
| UI location | Right-hand area, reached via phase stepper |
| Interaction | Tabs: Overview, Activities, Exit criteria, Deliverables and documents, phase-specific tab(s), Discussion, Approvals, History |
| Displays | Section 11 (per-phase content) |
| Accepts | Activities, criteria ticks, uploads, links, comments, approval requests |
| Workflow | Section 12 |
| Dependencies | Artifacts, approvals, comments, alerts |
| Behaviour | Different tabs per phase; read-only for roles without edit rights; permission-denied state for hidden tabs (e.g. Budget for clients) |
| Backend | Phase, criteria, activity, artifact, approval endpoints |
| Frontend | Tab shell, per-phase tab sets, optimistic updates with rollback |

**F-4 Exit criteria** [C]

| | |
|---|---|
| Purpose | Define "done" for a phase |
| Users | PM customises; owners tick; approvers approve |
| UI location | Phase workspace → Exit criteria tab; summary on overview |
| Interaction | Tick a manual criterion; criteria of type "approval" tick automatically on approval; add/edit/remove criteria (PM) |
| Displays | Title, type (manual / approval / derived [F]), met by, met at, evidence link |
| Accepts | Tick with optional note; edits to the list |
| Workflow | Defaults copied from system template when the phase instance is created; edits affect that instance only |
| Dependencies | Approvals; later, data derivation |
| Behaviour | Phase cannot be marked Completed with unmet required criteria unless PM overrides with a reason (recorded, alert raised) |
| Backend | Criteria CRUD, completion check, audit |
| Frontend | Checklist with progress, override dialog |

**F-5 Activities (lightweight tasks)** [C]

| | |
|---|---|
| Purpose | Track the day-to-day work inside a phase without becoming Jira |
| Users | Owners, contributors; PM |
| UI location | Phase → Activities tab; "Pending activities" card on overview |
| Interaction | Add, edit, assign, set due date, change status, tick checklist items |
| Displays | Title, assignee, due date, status (Not Started, In Progress, Blocked, Done), checklist progress |
| Accepts | Title, description, assignee, due date, checklist |
| Workflow | Created in a phase; completion feeds progress |
| Dependencies | Members, notifications |
| Behaviour | No board, sprint, backlog or story points (D-12); list and simple grouping only |
| Backend | Activity and checklist endpoints; due-soon notifications |
| Frontend | Table/list with inline editing |

**F-6 Approvals** [C]

| | |
|---|---|
| Purpose | Formal client or PM sign-off with an audit trail |
| Users | Requesters: owners/PM. Approvers: per D-10 |
| UI location | Phase → Approvals tab; "Awaiting your approval" on dashboard; notification deep link |
| Interaction | Request approval; approve or reject (reject needs a comment); view history |
| Displays | What is being approved (pinned version), approvers, decisions, invalidations with reasons |
| Accepts | Decision plus comment |
| Workflow | Diagram 07, section 12.3 |
| Dependencies | Artifact versions, notifications, alerts |
| Behaviour | Edits to approved artifacts invalidate approval (D-11); single approver default; multi-approver rule optional per phase |
| Backend | Approval state machine, version pinning, invalidation trigger, audit |
| Frontend | Approval panel, confirmation dialogs, stale-version warning |

**F-7 Comments** [C]

| | |
|---|---|
| Purpose | Discussion attached to a phase, artifact or document |
| Users | All roles; client users only on client-visible threads |
| UI location | Phase → Discussion tab; side panel on any artifact |
| Interaction | Post, reply (threaded), @mention, edit, delete own, resolve thread; visibility toggle internal/client-visible |
| Displays | Author, time, body, mentions, visibility badge |
| Accepts | Markdown-lite text, mentions, attachments [F] |
| Workflow | Mentions create notifications; client-visible is a deliberate choice, default internal for team members |
| Dependencies | Notifications, visibility rules |
| Behaviour | A reply inherits the thread's visibility; changing visibility of a thread is audited |
| Backend | Comment endpoints, mention parsing, visibility filtering |
| Frontend | Threaded list, mention picker restricted to people who can see the thread |

**F-8 Artifacts and traceability** [C]

| | |
|---|---|
| Purpose | Store requirements, design elements, test cases, defects, builds, releases, incidents and link them |
| Users | Role-dependent per phase |
| UI location | Phase-specific tabs; "Traceability" view at module and project level |
| Interaction | Create/edit artifacts; link to others; view coverage matrix and impact view |
| Displays | Key (e.g. REQ-12), title, status, links in/out, coverage gaps |
| Accepts | Typed fields plus links |
| Workflow | Links create the traceability graph that powers coverage, alerts and Copilot structured queries |
| Dependencies | Data model (generic artifact + link) |
| Behaviour | Coverage is "N/A" (not 100%) when there are no requirements |
| Backend | Artifact and link endpoints, graph queries, coverage queries |
| Frontend | Tables, link picker, matrix view |

**F-9 Uploads, previews and versions** [C] — full spec in section 21.

**F-10 Aggregate dashboards** [C]

| | |
|---|---|
| Purpose | Roll-ups for client, project, category |
| Users | PM, Admin, team; clients see shared roll-ups |
| UI location | Click client, project or category in navigation |
| Interaction | Drill down to module; filter by phase/status |
| Displays | Overall progress, phase-by-module grid, alerts, upcoming deadlines, pending approvals, recent activity |
| Accepts | Filters only |
| Workflow | Read-only aggregation |
| Dependencies | Progress calculator, alerts, approvals |
| Behaviour | Client-user dashboards exclude internal alerts and internal items |
| Backend | Aggregate endpoints with visibility filter, cached |
| Frontend | Cards, module × phase grid, lists |

**F-11 Alerts screen** [C] — see section 17. **F-12 Document Library** [C] — see section 21. **F-13 Notifications and activity** [C] — see section 27. **F-14 Admin: users, clients, templates, audit log** [C]

| | |
|---|---|
| Purpose | Manage people, structure templates, document templates; inspect the audit log |
| Users | Platform Admin; PM for own project's members and audit view |
| UI location | Admin area in top bar user menu |
| Interaction | Invite, change role, remove, restrict to modules; edit templates; filter audit log |
| Displays | Members with roles and status; invitations; audit entries with before/after |
| Accepts | Emails, roles, module access lists |
| Workflow | Section 20 |
| Dependencies | Auth, invitations, audit |
| Behaviour | Removing a member keeps their history ("Former member") |
| Backend | Member, invitation, template, audit endpoints |
| Frontend | Tables, dialogs, diff view for audit entries |

## 6. Non-Functional Requirements

| Area | Requirement | Architectural consequence |
|---|---|---|
| Performance | Page content visible in < 2 s on the scale target; typical API read p95 < 300 ms; writes p95 < 500 ms | Single-call aggregate endpoints; indexes on foreign keys and (project_id, status); TanStack Query caching; no N+1 queries |
| Real-time | Visible updates within about 2 s of the change | Per-user Realtime signals then refetch (section 27) |
| Scale target [C] | 5 clients, 20 projects, 10 modules per project (about 3 categories), 20 users per project | Roughly 200 modules and 1,400 phase instances; a single Postgres and a single backend instance are ample; design for 10× growth without rewrite (section 31) |
| Security | Strict client isolation; internal items hidden from clients; least privilege | Section 28 |
| Accessibility [C] | WCAG 2.2 Level AA (a superset of 2.1 AA) | Accessible component primitives, contrast-checked cream tokens, keyboard-complete flows, no colour-only meaning, automated axe checks plus manual pass |
| Browser support [R] | Latest two versions of Chrome, Edge, Firefox, Safari on desktop | |
| Layout [C] | Desktop-first: designed at 1440 px, supported from 1024 px; tablet considered, mobile not designed | UI_SPEC defines breakpoints |
| Availability [R] | Best-effort for a demo; graceful degradation when AI or storage is unavailable | Health endpoints, timeouts, mock fallback |
| Auditability [C] | Who changed what and when, tamper-resistant | Append-only audit table |
| Maintainability | New developer productive in a day; clear module boundaries | Section 31 |
| Observability [R] | Structured logs with request ids, error tracking, health checks | |
| Data protection [R] | Backups, soft delete, per-project export possible, deletion of a user's personal data possible | Section 28 |
| Localisation [C] | English only; times stored in UTC, shown in the user's time zone | |
| Browser storage | No secrets in local storage beyond the auth session managed by the Supabase client | Section 28 |

## 7. Complete Product Hierarchy

**Rule [C]:** `Platform → Clients → Projects → Categories → Modules/Pages → 7 SDLC phases`, with a project-level workspace beside the categories.

```mermaid
flowchart TD
  PLAT["Platform - run by the delivery team"]
  PLAT --> CA["Client A"]
  PLAT --> CB["Client B"]
  CA --> PA["Project A"]
  CA --> PB["Project B"]
  CB --> PC["Project C"]
  PA --> WS["Project Workspace - shared artifacts: feasibility, budget, timeline, master SRS, system architecture, releases"]
  PA --> CAT1["Category: Authentication"]
  PA --> CAT2["Category: Shopping"]
  PA --> CAT3["Category: Payments"]
  CAT1 --> M1["Module: Login Page"]
  CAT1 --> M2["Module: Registration Page"]
  CAT2 --> M3["Module: Product Listing"]
  CAT2 --> M4["Module: Shopping Cart"]
  CAT3 --> M5["Module: Payment Page"]
  CAT3 --> M6["Module: Payment Gateway"]
  M1 --> PH["Every module owns its own 7 phases: Planning, Analysis, Design, Development, Testing, Deployment, Maintenance"]
  M2 -.-> PH
  M3 -.-> PH
  M4 -.-> PH
  M5 -.-> PH
  M6 -.-> PH
  WS -.->|"modules link to shared artifacts"| M1
```

**Plain-language explanation.** The platform is owned by one delivery team. It holds clients; each client has projects. A project is split into categories (optional groupings such as Authentication) and modules (the real units of work such as Login Page). The project also has a workspace for things that belong to the whole project, such as the budget, feasibility report, master SRS and releases. The seven phases are not part of the tree; they exist *inside every module*, once per module.

### 7.1 Entities and rules

| Level | Meaning | Rules |
|---|---|---|
| Platform | The single tenant run by the delivery team | One platform; Platform Admins manage it [C] |
| Client | A customer organisation | Has many projects; client users are invited per project [C]; no client-organisation account yet [F] |
| Project | One engagement | Belongs to one client; has members with roles; has settings (alert thresholds, working days, time zone) |
| Project workspace | Shared artifacts for the whole project | Holds project-level Planning (scope, budget, overall timeline, feasibility) and shared documents (master SRS, system architecture, releases); modules link to them [C] |
| Category | Optional grouping of modules | Modules may sit directly under the project without a category [C]; a category cannot contain categories [C] |
| Module/Page | The unit that owns seven phases | Depth fixed at Category → Module [C]; sub-modules [F] |
| Phase instance | One phase of one module in one iteration | Seven per module per iteration; independent of other modules [C] |

### 7.2 Invariants

1. A module always has exactly seven phase instances per iteration, created with the module.
2. A module is never confused with a phase: the sidebar contains only categories and modules [C].
3. Moving a module between categories keeps all its data, approvals and history.
4. Archiving hides a module from default views and alert evaluation but keeps its data; restoring is possible.
5. A category with active modules cannot be deleted; it can be archived with its modules or emptied first.
6. Modules can declare dependencies on other modules in the same project (for example Payment Page depends on Payment Gateway).
7. Structure templates (optional [C]) are named sets of categories and modules that are copied into a new project; a template never stays linked to the project.

## 8. Application Navigation Architecture

```mermaid
flowchart TD
  L["Login: Google, Microsoft or email"] --> R{"Who is the user?"}
  R -->|"Platform Admin"| CL["Client list"]
  R -->|"Delivery team member"| MP["My projects"]
  R -->|"Client user"| MP
  CL --> CD["Client dashboard"]
  CD --> MP
  MP --> PD["Project dashboard"]
  PD --> SB["Left sidebar: project structure"]
  SB --> PW["Project Workspace: shared artifacts"]
  SB --> CAT["Category dashboard"]
  SB --> MO["Module overview"]
  CAT --> MO
  MO --> ST["Phase stepper: choose one of 7 phases"]
  ST --> PHW["Phase workspace with tabs"]
  PHW --> DET["Item detail panel and previews"]
  PD --> TB["Top bar"]
  MO --> TB
  TB --> AL["Alerts"]
  TB --> LIB["Document Library"]
  TB --> COP["Copilot slide-over - opens on any screen"]
  TB --> NOT["Notifications"]
  TB --> ADM["Admin: users, clients, templates, audit log - role dependent"]
```

**Plain-language explanation.** After login the app decides what to show from the user's roles. Platform Admins start at a client list; everyone else starts at their projects. Inside a project the left sidebar shows the structure. Picking a module fills the whole right-hand area. Inside a module a phase stepper moves between the seven phases. The top bar is always present and carries Alerts, Document Library, Copilot, notifications and (for allowed roles) Admin.

### 8.1 Regions

| Region | Content | Notes |
|---|---|---|
| Top bar [C] | Breadcrumb (Client › Project › Category › Module), global search, Alerts bell with count, Copilot button, notifications, user menu | Always visible |
| Left sidebar [C] | Project switcher, Project Home, Project Workspace, category and module tree, footer links (Alerts, Document Library) | Structure only; **never the seven phases** |
| Right workspace [C] | Whatever the selection is: client dashboard, project dashboard, category dashboard, project workspace, module overview or phase workspace | Entire remaining area |
| Copilot slide-over [C] | Context-aware panel opening from the right over the workspace | Scope defaults to the current module or project |
| Detail panel [R] | Item detail and previews open in a right-side panel or full-width viewer without leaving the page | |

### 8.2 Route map [R]

| Route | Screen | Roles |
|---|---|---|
| `/login`, `/accept-invite` | Authentication | Public |
| `/clients` | Client list | Platform Admin |
| `/clients/:clientId` | Client dashboard | Admin; team members of that client's projects |
| `/projects` | My projects | All signed-in users |
| `/projects/:projectId` | Project dashboard | Project members |
| `/projects/:projectId/workspace` | Project workspace (shared artifacts) | Project members (sections filtered) |
| `/projects/:projectId/categories/:categoryId` | Category dashboard | Project members |
| `/projects/:projectId/modules/:moduleId` | Module overview | Members with module access |
| `/projects/:projectId/modules/:moduleId/phases/:phase?tab=` | Phase workspace (`phase` = planning … maintenance) | Members with module access |
| `/projects/:projectId/alerts`, `/projects/:projectId/library` | Alerts, Document Library for the project | Members |
| `/alerts`, `/library` | Cross-project versions (for users in several projects) | Members |
| `/admin/users`, `/admin/templates`, `/admin/audit` | Administration | Admin; PM (own project) |

Copilot is a query parameter (`?copilot=open`), not a route, so it opens on any screen.

### 8.3 Navigation behaviour

- Every screen has a deep link; deep links survive reload and respect permissions.
- A link to something the user cannot see shows the **permission-denied** state, not a blank or a leak.
- Last visited module per project is remembered per user.
- Client users see a reduced sidebar: only modules they may access, no Admin.
- Keyboard: sidebar is a tree widget; phase stepper is a tab list; global search opens with `/`; Copilot toggles with a documented shortcut.

## 9. Detailed UI Information Architecture

Screen-level layouts, tokens and states live in `UI_SPEC.md`. This section fixes the information hierarchy.

### 9.1 Screen families

| Family | Screens | Primary question answered |
|---|---|---|
| Aggregate | Client dashboard, Project dashboard, Category dashboard | "How is everything going and what needs attention?" |
| Project workspace | Shared artifacts, project-level Planning, releases | "What belongs to the whole project?" |
| Module | Module overview | "Where does this module stand?" |
| Phase | Seven phase workspaces | "What is happening in this phase and what is needed to finish it?" |
| Global | Alerts, Document Library, Copilot, Notifications, Search | "What needs me? Where is that document? What does the data say?" |
| Admin | Users, templates, audit | "Who can do what? What changed?" |

### 9.2 Content hierarchy rule

Every screen follows the same top-to-bottom order: **(1) identity** (what am I looking at), **(2) state** (status, progress, flags), **(3) what needs attention** (blocked, awaiting approval, alerts, overdue), **(4) the work** (activities, deliverables), **(5) context** (people, dependencies, history).

### 9.3 Component choice by data shape [R]

| Data shape | Component |
|---|---|
| Progress of one thing | Progress bar or ring with number and text |
| Progress of many modules across seven phases | Module × phase grid (heat grid with status icons) |
| Sequence of dates | Timeline list with milestones; lightweight Gantt-style bar view for project timeline (Stretch) |
| Lists of items with many attributes | Sortable, filterable table |
| Items with a workflow state | Table with status chips and row actions; no Kanban [C] |
| Requirement-to-test relationships | Coverage matrix and impact tree |
| Documents and files | Gallery or list with thumbnail; viewer opens full width |
| Conversation | Threaded list |
| Rule violations | Alert cards with severity, affected items, next step |

### 9.4 Aggregate dashboard content

| Dashboard | Content blocks |
|---|---|
| Client | Projects with overall progress and health; open alerts count (internal view only); approvals waiting; upcoming deadlines across projects |
| Project | Overall progress; category roll-ups; **module × phase grid**; alerts (severity-sorted); upcoming deadlines (14 days); pending approvals; recent activity; members |
| Category | Modules table with seven mini phase bars; blocked and delayed modules; deadlines |

Client users get the same layout with internal blocks (internal alerts, budget, defects, internal comments) removed, not greyed out.

### 9.4.1 Status and flag vocabulary [C]

Statuses: Not Started, In Progress, In Review / Awaiting Approval, Blocked, Completed. Derived flags: **Delayed** (planned end passed and not completed) and **At Risk** (open High alert or projected overrun). Each status and flag has a distinct **icon, label and colour**; colour is never the only signal.

## 10. Module Workspace Architecture

When a module is selected the **entire right-hand area** becomes its workspace. [C]

### 10.1 Layout

1. **Module header:** name, category breadcrumb, description (collapsible), overall status chip, overall progress ring, iteration badge (e.g. "Iteration 2"), owner, key dates, actions (edit, archive, move for PM).
2. **Phase stepper:** a horizontal strip of **Overview** plus seven phase chips. Each chip shows phase name, status icon and progress. It is navigation within the module, not the sidebar. [C]
3. **Body:** the selected tab (module overview or phase workspace).
4. **Right rail (collapsible):** members, dependencies, upcoming deadlines, open alerts for this module.

### 10.2 Module overview cards

| Card | Content | Source | Visibility |
|---|---|---|---|
| Summary | Name, description, status, overall progress, owner, iteration | Module, progress calculator | All |
| Phase progress | Seven rows or chips: status, progress %, planned vs actual dates | Phase instances | All |
| Needs attention | Blocked items, approvals waiting, overdue activities, open alerts (top 5) | Phases, approvals, alerts | Internal items hidden from clients |
| Milestones and deadlines | Next 5 milestones and due dates, with Delayed flags | Milestones, phases | All |
| Pending activities | Open activities by due date, my items first | Activities | All (client sees shared activities only) |
| Assigned members | People with role and phase involvement | Members | All |
| Recent activity | Last 10 events | Activity events | Filtered by visibility |
| Documents and deliverables | Latest approved or newest versions, quick open | Artifacts | Filtered by visibility |
| Dependencies | Modules this one depends on and modules that depend on it, with their status | Module dependencies | All |
| Alerts and risks | Open alerts for the module with severity and next step | Alerts | Internal by default; shared flag for clients |
| Links to shared artifacts | Project-level documents linked into this module | Artifact links | All |

### 10.3 States

Loading (per-card skeletons), empty (each card explains what to do, e.g. "No activities yet. Add the first one."), error (per-card retry; page stays usable), permission-denied (whole module hidden or restricted view), archived (read-only banner with Restore for PM), offline/stale (banner with last-updated time).

### 10.4 Iterations [C, tag Should]

A Maintenance change request can spawn a new iteration: seven fresh phase instances for the same module, scoped to the change, with its own exit criteria and dates. Previous iterations remain readable from the iteration badge menu. Overview and progress always show the **current** iteration; roll-ups use current iterations only.

## 11. Seven SDLC Phases in Detail

Phases are fixed in name and order [C]. Contents differ per phase [C]. Exit criteria and deliverables are in section 13; workflows in section 12.

### 11.1 Phase 1: Planning

| | |
|---|---|
| What happens | Define scope, goals, budget, timeline, feasibility and resource allocation for the project (project level) and for the module (module level) |
| Information recorded | Scope statement, goals and success criteria, assumptions and constraints, milestones, planned dates per phase, budget estimate (internal), feasibility findings, resource plan, risks |
| Documents and deliverables | Feasibility report, project plan, scope statement, budget sheet (internal) |
| Typical activities | Hold kickoff, estimate effort, assign owners, draft schedule |
| Roles | PM leads; client acknowledges; Admin supports |
| Phase-specific tabs | **Scope and goals**, **Timeline and milestones**, **Budget** (internal only), **Feasibility**, **Resources** |
| Previews | Documents, spreadsheets exported as PDF, timeline view |
| Dependencies | Output feeds Analysis (scope boundaries) and sets planned dates used for Delayed flags in all phases |

### 11.2 Phase 2: Analysis (Requirements Gathering)

| | |
|---|---|
| What happens | Collect business needs and stakeholder expectations; write functional requirements with acceptance criteria |
| Information recorded | Stakeholder inputs (meeting notes, interviews), requirements (ID, title, description, priority, acceptance criteria, status, source), SRS versions |
| Documents and deliverables | SRS, stakeholder meeting notes, use cases |
| Typical activities | Interview stakeholders, draft requirements, prioritise, review with client |
| Roles | PM/analyst leads; client approver approves |
| Phase-specific tabs | **Stakeholder inputs**, **Requirements register**, **SRS** |
| Previews | SRS document preview with version compare; requirement detail panel |
| Dependencies | Needs Planning scope; feeds Design and Testing (every requirement must become test-covered) |

### 11.3 Phase 3: Design

| | |
|---|---|
| What happens | Create architecture, database structure, technical blueprints and UI/UX designs from approved requirements |
| Information recorded | Design elements linked to requirements, architecture decisions, ERD notes, UI screens, Figma links, design reviews |
| Documents and deliverables | Design document, architecture diagrams, database design, UI/UX mockups, design specs |
| Typical activities | Create wireframes, review designs, resolve feedback |
| Roles | Designer and architect lead; client approver approves |
| Phase-specific tabs | **Design gallery** (Figma embeds, images), **Architecture and data design**, **Design elements and traceability** |
| Previews | Figma embeds (share links), images with version slider, PDF specs, diagrams |
| Dependencies | Needs approved requirements (soft gate); feeds Development |

### 11.4 Phase 4: Development (Implementation)

| | |
|---|---|
| What happens | Build frontend and backend per approved design |
| Information recorded | Implementation items linked to design elements, repository, branch and pull-request references (manual now, synced later), build status (manual or mock now), Dev environment URL, code-review notes |
| Documents and deliverables | Implementation notes, build and environment references, developer hand-off to testing |
| Typical activities | Implement features, review code, fix defects, update implementation links |
| Roles | Developers lead; PM reviews; internal phase |
| Phase-specific tabs | **Implementation** (traceability from design), **Code and builds** (links, status), **Dev environment** (live preview) |
| Previews | Dev environment iframe with new-tab fallback; screenshots |
| Dependencies | Needs design; defects from Testing return here |

### 11.5 Phase 5: Testing

| | |
|---|---|
| What happens | Validate functionality, find defects, evaluate security, performance and requirement compliance, including client UAT |
| Information recorded | Test plan, test cases linked to requirements, test runs and results, defects (severity, status), security and performance findings, UAT sign-off |
| Documents and deliverables | Test plan, test reports, defect reports (internal), UAT report |
| Typical activities | Write cases, run tests, log defects, retest, run UAT |
| Roles | QA leads; client approver approves UAT |
| Phase-specific tabs | **Test plan and cases**, **Test runs and reports**, **Defects** (internal by default), **Coverage matrix**, **UAT** |
| Previews | Test report PDFs, screenshots of failures, Staging environment preview |
| Dependencies | Needs implementation; coverage depends on requirement links; failures loop back to Development |

### 11.6 Phase 6: Deployment

| | |
|---|---|
| What happens | Prepare and release tested software to production |
| Information recorded | Release versions, deployment checklist, environment URLs, rollback plan, release notes, go/no-go decision |
| Documents and deliverables | Release notes, deployment checklist, rollback plan |
| Typical activities | Verify on Staging, finalise checklist, release, announce |
| Roles | PM and DevOps/developer lead; client acknowledges |
| Phase-specific tabs | **Releases**, **Deployment checklist**, **Environments** (Dev, Staging, Prod), **Release notes** |
| Previews | Staging and Production live previews, release notes document |
| Dependencies | Needs passed testing and UAT; produces the released version used by Maintenance |

### 11.7 Phase 7: Maintenance

| | |
|---|---|
| What happens | Monitor the live application, resolve issues, maintain and introduce updates |
| Information recorded | Incidents (severity, status, root cause), change requests, monitoring links, support notes, release history |
| Documents and deliverables | Incident reports, change request records, maintenance reports |
| Typical activities | Triage incidents, fix, plan updates, approve change requests |
| Roles | Developers and PM; internal phase |
| Phase-specific tabs | **Incidents**, **Change requests**, **Monitoring and health**, **Release history** |
| Previews | Production preview, monitoring screenshots or links |
| Dependencies | Follows a release; a change request can start a new iteration [C]; incidents link back to the requirements, design and code they affect |

## 12. Phase-Specific Workflows

### 12.1 Module through the lifecycle

```mermaid
flowchart LR
  M["Module created"] --> P1["1 Planning - PM and client acknowledge"]
  P1 --> P2["2 Analysis - client approval"]
  P2 --> P3["3 Design - client approval"]
  P3 --> P4["4 Development - internal"]
  P4 --> P5["5 Testing - client UAT approval"]
  P5 --> P6["6 Deployment - PM and client acknowledge"]
  P6 --> P7["7 Maintenance - internal"]
  P5 -->|"defects found"| P4
  P3 -->|"requirement gap found"| P2
  P7 -->|"change request starts a new iteration"| P2
  P1 -.->|"soft gating: overlap allowed with warning"| P2
  P2 -.->|"overlap with warning"| P3
  P3 -.->|"overlap with warning"| P4
  P4 -.->|"overlap with warning"| P5
```

**Plain-language explanation.** Work normally moves left to right. Testing can send work back to Development; a requirement gap found in Design sends it back to Analysis; a Maintenance change request begins a new iteration. Dotted arrows mark **soft gating** [C]: starting the next phase before the previous one is finished is allowed, but the user must confirm a warning, the reason is recorded and a low-severity alert is raised.

### 12.2 Single phase lifecycle

```mermaid
stateDiagram-v2
  [*] --> Not_Started
  Not_Started --> In_Progress : first work recorded or manual start
  In_Progress --> Blocked : blocker recorded with reason
  Blocked --> In_Progress : blocker cleared
  In_Progress --> In_Review : exit criteria met and approval requested
  In_Review --> Completed : approved or acknowledged
  In_Review --> In_Progress : rejected or approval invalidated
  In_Progress --> Completed : internal phase with all criteria met
  Completed --> In_Progress : reopened with recorded reason
  Completed --> [*]
  note right of In_Progress
    Delayed and At Risk are derived flags.
    They are never set by hand.
  end note
```

**Plain-language explanation.** A phase starts Not Started and becomes In Progress with the first recorded work. It can be Blocked (with a reason) and resume. When all required exit criteria are met the owner requests approval and the phase waits In Review. Approval completes it. A rejection or an invalidated approval sends it back to In Progress. Internal phases (Development, Maintenance) may go straight from In Progress to Completed. A Completed phase can be reopened with a recorded reason. Delayed and At Risk are derived flags, not states. [C]

### 12.3 Review and approval

```mermaid
flowchart TD
  A["Artifact or document version saved as Draft"] --> B["Owner submits for review"]
  B --> C{"Does this phase need sign-off?"}
  C -->|"Internal phase"| D["Optional internal review by PM"]
  C -->|"Client approval or acknowledgment"| E["Approval request created and pinned to this exact version"]
  D --> I["Approved: version locked, exit criterion ticked"]
  E --> F["Approvers notified"]
  F --> G{"Decision"}
  G -->|"Approve"| H{"All required approvers done?"}
  H -->|"No"| F
  H -->|"Yes"| I
  G -->|"Reject with comment"| J["Rejected: phase returns to In Progress, owner notified"]
  J --> A
  I --> K["Someone edits the approved artifact, creating a new version"]
  K --> L["Approval invalidated with recorded reason, status back to In Review"]
  L --> M["Alert raised if a later phase was already approved"]
  L --> B
```

**Plain-language explanation.** A new artifact or document version is a Draft. When submitted, the system checks whether the phase needs sign-off. Internal phases need only an optional PM review. Client phases create an approval request **pinned to the exact version** that was submitted. Approvers are notified and decide. With the default single approver, one approval is enough; the optional multi-approver rule can require all or N of M. A rejection needs a comment and returns the phase to In Progress. Once approved the version is locked. Any later edit creates a new version, which **automatically invalidates the approval**, records the reason, returns the item to In Review and raises an alert if a later phase has already been approved (for example the SRS changed after design approval). [C]

### 12.4 Gating, reopen and iteration rules

| Rule | Behaviour | Status |
|---|---|---|
| Start next phase early | Warning dialog; reason recorded; low alert; allowed | [C] |
| Complete with unmet criteria | Blocked by default; PM may override with reason; audited | [R] |
| Reopen a completed phase | Reason required; downstream phases get an "upstream reopened" flag, not an automatic reset | [C] / [R] |
| New iteration | Only from a Maintenance change request; creates seven new phase instances | [C] |
| Skip a phase (not applicable) | Mark phase "Not applicable" with reason; excluded from progress | [R], see U-10 |

### 12.5 Typical flow per phase

- **Planning:** PM records scope and goals → sets milestones and planned dates → estimates budget → finishes feasibility → PM and client acknowledge.
- **Analysis:** capture stakeholder input → write requirements with acceptance criteria → prioritise → assemble SRS → client approves.
- **Design:** create designs and link Figma → link each design element to requirements → internal review → client approves.
- **Development:** link implementation to design elements → code review → Dev environment ready → hand off.
- **Testing:** write test cases linked to requirements → run → log defects (loop to Development) → coverage complete → UAT → client approves.
- **Deployment:** verify on Staging → checklist → release → publish notes → PM and client acknowledge.
- **Maintenance:** log incidents → triage and fix → capture change requests → approved change request may start an iteration.

## 13. Phase Exit Criteria and Deliverables

### 13.1 Model [C]

System defaults exist per phase. When a phase instance is created the defaults are **copied** into it, so later edits to a module's or project's criteria never change other modules. Criteria types:

| Type | How it is met | Status |
|---|---|---|
| Manual | A permitted person ticks it, optionally with a note or evidence link | [C] |
| Approval | Met automatically when the linked approval is granted; unmet again on invalidation | [C] |
| Derived | Met automatically from data (e.g. "every requirement has a linked passing test") | [F], designed now (13.3) |

Each criterion is **required** or **optional**. A phase may complete only when all required criteria are met (override rules in 12.4).

### 13.2 Default exit criteria and deliverables

| Phase | Default exit criteria (required unless marked optional) | Deliverables | Approval |
|---|---|---|---|
| Planning | Scope statement documented · Goals and success criteria defined · Timeline and milestones set · Budget estimated (internal) · Feasibility assessed · Resources assigned · Plan acknowledged by PM and client | Feasibility report, project plan, scope statement | PM + client acknowledgment |
| Analysis | Stakeholders identified · Requirements captured with unique IDs · Requirements prioritised · Acceptance criteria defined for each requirement · SRS drafted · SRS approved by client | SRS, stakeholder notes | Client approval |
| Design | Architecture documented · Data design documented · UI/UX designs attached · Every requirement mapped to a design element · Internal design review done · Design approved by client | Design document, diagrams, mockups | Client approval |
| Development | Implementation items complete · Each design element has implementation link · Code review done · Build passing (manual or synced) · Dev environment URL recorded · Hand-off note to Testing | Implementation notes, environment references | Internal |
| Testing | Test plan prepared · Every requirement has at least one test case · Test runs recorded · No open critical or high defects · Security and performance checks recorded · UAT approved by client | Test plan, test reports, UAT report | Client approval (UAT) |
| Deployment | Release candidate versioned · Deployment checklist complete · Staging verified · Rollback plan documented · Production release recorded · Release notes published · Acknowledged by PM and client | Release notes, checklist, rollback plan | PM + client acknowledgment |
| Maintenance | Monitoring recorded · Support hand-over recorded · Incidents triaged within target · Change requests dispositioned (optional) | Incident reports, change records | Internal |

Customisation [C]: PM can add, remove, reorder and mark criteria required/optional per project or per module; each change is audited. Project-level defaults apply to modules created afterwards.

### 13.3 Auto-derivation design [F]

| Criterion | Derived from |
|---|---|
| Every requirement has a test case | Requirement artifacts without a `verifies` link |
| No open critical/high defects | Defect artifacts by status and severity |
| Build passing | Latest CI build artifact on the main branch |
| Design approved | Approval request status on the design document version |
| Release recorded | Release artifact with Production deployment |

The criteria table carries a `derivation_rule` key and a computed value; for now it is null and only manual/approval types are active.

## 14. Project and Module Progress Representation

**Implementation status.** The brief excluded progress automation from the frontend stage. Because backend is now in scope, this section defines both what the UI shows and how the backend will calculate it. Whether the calculation is built in the backend stage is [U-08] (recommended: yes, a simple version as Must).

### 14.1 What the user sees

| Level | Visual | Extra |
|---|---|---|
| Phase | Progress bar with %, status chip, Delayed/At Risk flag | Counts: criteria met x/y, activities done x/y |
| Module | Progress ring with % and the seven-phase strip | Current iteration |
| Category | Bar plus mini phase bars per module | |
| Project | Overall % plus module × phase grid | |
| Client | Per-project progress and health | |

### 14.2 Calculation model [R]

| Quantity | Formula | Notes |
|---|---|---|
| Phase progress | 70% × (required criteria met ÷ required criteria) + 30% × (activities done ÷ activities); if a part has no items, the other part counts 100% of the weight; Completed = 100% | Weights are project settings, defaults as shown |
| Module progress | Average of phase progress over phases 1–6, each weight 1; skipped phases excluded | Maintenance shown as a health state (Live / Issues) rather than a percentage, see [U-09] |
| Category progress | Average of its modules' progress, equal weight (optional per-module weight later) | |
| Project progress | Average over all non-archived modules | Project-level Planning counts as one extra item with weight equal to one module |
| Delayed | Planned end date passed and phase not Completed | Derived [C] |
| At Risk | Any open High alert on the item, or ≥ 2 Medium alerts, or forecast overrun (later) | Derived [C] |
| Blocked | Manual status with reason; an activity "Blocked" does not block the phase automatically but raises a flag | [C] |

**Worked example.** Design phase has 6 required criteria (4 met) and 5 activities (3 done): 0.7 × 4/6 + 0.3 × 3/5 = 0.467 + 0.18 = **64.7%**. If Planning 100, Analysis 100, Design 65, Development 40, Testing 0, Deployment 0 then module progress = (100+100+65+40+0+0)/6 = **50.8%**.

### 14.3 Architecture of the calculation

1. A pure, unit-tested function in the backend computes progress from phase data; no copy of the formula lives in the frontend.
2. After any change that affects inputs (criterion ticked, activity status, phase status, structure change) a job recomputes the affected module, category and project and writes a **progress snapshot** row (value, components, computed at). With the scale target this takes milliseconds.
3. Dashboards read snapshots; the phase workspace can read live components so users see why a number is what it is ("4 of 6 criteria met").
4. Snapshots also give a history for trend sparklines (Stretch).

### 14.4 Edge cases

No criteria and no activities → "Not started" with no percentage (never 0% or 100% by default). Archived modules excluded. Reopened phase lowers progress and logs the change. Module moved between categories updates both categories. Client view shows the same progress but hides internal-only components.

## 15. AI Feature Architecture

### 15.1 Principles

1. **Deterministic first, LLM second.** Anything that can be computed (alerts, coverage, progress, permissions) is computed by the backend. The LLM only phrases, retrieves and drafts. [C]
2. **The backend owns data and permissions.** The AI service never connects to the database and never decides who may see what. [C]
3. **Swappable.** A neutral REST contract (Appendix A) hides the model and provider. A mock adapter implements the same contract today. [C]
4. **Verifiable.** Every AI answer carries citations the user can open; uncited claims are not presented as fact. [C]
5. **Fail soft.** If the AI service is slow or down the product still works and says so.

### 15.2 Components

| Component | Owner | Responsibility |
|---|---|---|
| AI gateway adapter (in backend) | Ahmed | Builds permission-filtered requests, calls the AI service or the mock, validates responses and citations, handles timeouts and retries |
| Mock adapter (in backend) | Ahmed | Returns realistic canned answers, alert text and draft documents so the UI can be built and demoed |
| Scoped tool endpoints (in backend) | Ahmed | Read-only endpoints the AI service may call for structured and live questions, with a short-lived token bound to the user's permission scope |
| Indexing hooks (in backend) | Ahmed | Send new document versions to the AI service with metadata (project, module, visibility, version) |
| AI service | Srinivas | Question routing, retrieval and indexing, LLM calls, alert rewording, document drafting |
| Feature flags | Ahmed | `ai.copilot`, `ai.alert_wording`, `ai.doc_drafting` each `off` / `mock` / `live` |

### 15.3 Capability matrix

| Capability | Non-LLM part (backend, now) | LLM part (Srinivas, later) | UI today |
|---|---|---|---|
| 7.1 Phase tracking and traceability | Everything | None | Fully working |
| 7.2 Copilot | Conversations, scope, visibility, tool endpoints, citation check | Routing, retrieval, composing | Panel with mock answers and a "Preview" banner |
| 7.3 Risk alerts | Rules, thresholds, lifecycle, notifications | Plain-language wording and suggested next step | Rule-generated text; AI wording slot marked "coming soon" |
| 7.4 Document generation | Templates, data snapshot, versions, editing, approvals, export, **data-only fill** | Narrative drafting and gap detection | "Generate" works in data-only mode; AI drafting shown as coming soon |

### 15.4 Deployment states

`off` (feature hidden or disabled with "coming soon") → `mock` (canned responses, "Preview" banner, safe for demos) → `live` (real service). Switching is configuration only. [R]

## 16. Project Copilot Workflow

```mermaid
sequenceDiagram
  actor U as User
  participant SPA as React app
  participant API as Backend
  participant GW as AI gateway
  participant AI as AI service
  U->>SPA: Ask a question in the Copilot panel
  SPA->>API: POST message to a conversation
  API->>API: Authenticate, resolve scope and visibility filter
  alt AI service not connected
    API-->>SPA: Mock answer with sample citations and a Preview banner
  else AI service connected
    API->>GW: Build request with question, history, scope and filter
    GW->>AI: POST /v1/copilot/answer
    AI->>AI: Route question: documents, structured, live data or mixed
    AI->>API: Scoped read-only tool calls
    API-->>AI: Permission-filtered results
    AI-->>GW: Answer and citations
    GW-->>API: Response
    API->>API: Check every citation is visible to this user
    API-->>SPA: Answer with verified citations
  end
  SPA-->>U: Show answer, source chips open the cited items
```

**Plain-language explanation.** The user types a question in the slide-over. The backend works out who is asking and which project or module is in scope, and builds a *visibility filter* (project, modules, internal vs shared). In mock mode it replies with a canned answer. In live mode it sends the question and the filter to the AI service. The AI service decides how to answer: search documents, run a structured query, call a live source, or a mix. For structured and live data it calls back **read-only tool endpoints** on the backend, which apply the same permissions as the app. Before showing the answer the backend checks that every cited item is visible to this user and drops the answer if not.

### 16.1 Feature card

| | |
|---|---|
| Purpose | Answer natural-language questions about a project with verifiable sources |
| Users | All roles; answers limited to what the asker may see [R] |
| UI location | Slide-over from the top bar; scope chip shows "This module" or "This project" and can be widened by the user within their access |
| Interaction | Type a question; pick suggested prompts; click a citation chip to open the item in the detail panel; start a new conversation; "Draft a document from this" hand-off to generation |
| Displays | Conversation history (persistent per user [R]), answer, citations (type, title, snippet, link), limitations note, thinking/streaming state |
| Accepts | Text, scope selection; (files later [F]) |
| Dependencies | AI service or mock; visibility rules; indexing; tool endpoints |
| Behaviour | Read-only: Copilot never changes project data [R]; the only action is handing a draft request to document generation |
| Backend | Conversations and messages tables, scope builder, gateway, citation validator, tool endpoints, rate limits |
| Frontend | Slide-over, message list, citation chips, loading and error states, mock banner |

### 16.2 Query router (inside the AI service)

| Question type | Example | Path | Source |
|---|---|---|---|
| Document or semantic | "What did stakeholders say about login?" | Vector search over indexed documents, filtered by the visibility filter | Meeting notes, SRS |
| Structured status | "Which requirements have no tests?" | Tool call to backend coverage endpoint | Traceability graph |
| Live data | "Is the main branch build green?" | Tool call to backend integration adapter (mock now) | Build artifacts |
| Mixed | "What is blocking deployment?" | Several tools plus documents; LLM composes | Alerts, criteria, approvals, docs |

### 16.3 Tool endpoints (read-only) [R]

`coverage`, `blockers`, `approvals_pending`, `changes_since_approval`, `alerts_open`, `phase_status`, `search_artifacts`, `get_artifact`, `activity_since`. Each takes the scoped token, returns only visible items and cites item ids.

### 16.4 Edge cases

AI timeout (30 s) → friendly retry message, conversation kept. No relevant sources → say so, do not guess. Citation not visible → answer withheld with safe message. Conversation scope changed mid-thread → new scope applies to the next question and is shown. Prompt-injection text inside documents is treated as data only (section 28). User loses access → their old conversations for that project are hidden.

## 17. Proactive Risk Detection Workflow

```mermaid
flowchart TD
  T1["Schedule: every 15 minutes"] --> E["Rule engine starts"]
  T2["Event: status change, new version, approval, upload"] --> E
  E --> C["Load enabled rules and thresholds for the project"]
  C --> Q["Evaluate each rule against project data"]
  Q --> X{"Condition true?"}
  X -->|"Yes"| F["Compute fingerprint: rule + affected items"]
  X -->|"No"| Y{"Open alert with this fingerprint?"}
  Y -->|"Yes"| Z["Auto-resolve with reason: condition cleared"]
  Y -->|"No"| Q2["Nothing to do"]
  F --> G{"Alert already exists?"}
  G -->|"No"| N["Create alert: severity, affected items, recommended action"]
  G -->|"Yes"| U["Update last evaluated and escalate severity if needed"]
  N --> V["Notify allowed recipients: in-app now, email later"]
  N --> AI["Later: AI service rewrites the explanation in plain language"]
  V --> UI["Alerts screen, module overview and dashboards update live"]
  AI --> UI
```

**Plain-language explanation.** The rules engine runs on a schedule (every 15 minutes) and also right after relevant events. For each project it loads the enabled rules and thresholds, evaluates them against project data, and compares results with existing alerts using a fingerprint (rule plus affected items). New problems create alerts; ongoing ones are updated; problems that disappeared are auto-resolved with a reason. Notifications go only to people allowed to see the alert. Later, the AI service rewrites the explanation in plain language; the rule-generated text remains the fallback.

### 17.1 Rules [C for examples in deck; R for the rest]

| Key | Rule | Default | Severity | Data needed |
|---|---|---|---|---|
| R01 | Requirement has no linked test case | Fires in Design or later; High once Testing starts | Medium → High | Artifacts, links |
| R02 | Approved artifact changed after a later phase was approved (e.g. SRS edited after Design approval) | Immediate | High | Versions, approvals |
| R03 | Pull request idle | > 5 days | Medium | Integration or mock |
| R04 | Phase behind planned end | 1+ days | Medium → High at 7+ days | Phase dates |
| R05 | Main branch build failing | ≥ 3 consecutive runs | High | Integration or mock |
| R06 | Approval pending too long | > 3 days | Medium | Approvals |
| R07 | Blocked longer than threshold | > 3 days | Medium | Status history |
| R08 | Deadline within 3 days with < 70% criteria met | | Medium | Phase, criteria |
| R09 | Phase started while previous phase unfinished (soft gating override) | Immediate | Low | Phase events |
| R10 | Open critical or high defects while Deployment starts or completes | Immediate | High | Defects, phases |

R03 and R05 depend on integrations and run on **mock data** until connectors exist. [C]

### 17.2 Alert content

Title; what happened; **severity** (Low, Medium, High); **affected items** (clickable); why it matters; **recommended next action**; first detected, last evaluated; owner. Example: *"3 requirements in Login Page have no test case (REQ-4, REQ-7, REQ-9). Testing starts in 2 days. Next: add test cases or mark requirements out of scope."*

### 17.3 Lifecycle and configuration

```mermaid
stateDiagram-v2
  [*] --> Open : rule fires
  Open --> Acknowledged : user acknowledges
  Open --> Snoozed : user snoozes until a date
  Acknowledged --> Snoozed : user snoozes
  Snoozed --> Open : snooze ends and condition still true
  Open --> Resolved : condition clears or user resolves
  Acknowledged --> Resolved : condition clears or user resolves
  Snoozed --> Resolved : condition clears
  Resolved --> Open : condition returns and alert is reopened
```

**Plain-language explanation.** An alert starts Open. A user can acknowledge it, snooze it until a date, assign it, or resolve it. If the condition clears the engine resolves it automatically; if the condition returns it reopens. [R]

Thresholds and enabled rules are **per project** settings (PM). Alerts are **internal-only by default**; a PM can set "share with client", which shows a redacted client version (no internal item names). [R]

### 17.4 Feature card

| | |
|---|---|
| Purpose | Surface problems before they cause failure |
| Users | Team members and PM; clients only for shared alerts |
| UI location | Alerts screen, bell badge, module overview, dashboards, sidebar dots |
| Interaction | Filter by severity, status, module, rule; open detail; acknowledge, snooze, assign, resolve; share with client |
| Displays | Section 17.2 |
| Accepts | Lifecycle actions, comments, threshold settings |
| Dependencies | Artifact links, approvals, phases, (later) integrations; AI service for wording |
| Behaviour | No duplicate alerts for the same fingerprint; hysteresis (needs two consecutive clear evaluations) prevents flapping |
| Backend | Rule engine, scheduler, alert table, lifecycle API, notifications, audit |
| Frontend | Alert list/cards, filters, detail drawer, settings form |

## 18. Document Generation Workflow

```mermaid
sequenceDiagram
  actor U as Team member
  participant SPA as React app
  participant API as Backend
  participant W as Job worker
  participant AI as AI service
  U->>SPA: Choose Generate document, pick template and phase
  SPA->>API: POST generation request
  API->>API: Check permission, resolve template, snapshot project data
  API-->>SPA: Job accepted, show progress
  API->>W: Queue generation job
  alt Data-only mode, AI not connected
    W->>W: Fill template placeholders from project data
  else AI connected
    W->>AI: POST /v1/documents/draft with template and snapshot
    AI-->>W: Section text with source references and flagged gaps
  end
  W->>API: Store as document version 1 with status Draft
  API-->>SPA: Realtime signal, document ready
  U->>SPA: Review and edit in rich-text editor
  SPA->>API: Save new version
  U->>SPA: Submit for review
  SPA->>API: Create approval request per phase rules
  U->>SPA: Export as DOCX or PDF
  SPA->>API: GET export
```

**Plain-language explanation.** A team member chooses a document type (feasibility report, SRS, design summary, test plan, release notes). The backend checks permission, picks the template and takes a **snapshot** of the project data the template needs. A job fills the template. Without the AI service this is a data-only fill (tables of requirements, tests, criteria, dates); with the AI service the narrative sections are drafted and gaps are flagged. The result is stored as version 1 in Draft. The user edits it in a rich-text editor, submits it for review, and it follows the same approval workflow as uploaded documents. It can be exported to DOCX or PDF. [R]

### 18.1 Feature card

| | |
|---|---|
| Purpose | Remove repetitive documentation work and keep documents current |
| Users | Owners, PM, developers, QA, designers; not clients |
| UI location | Phase → Deliverables tab ("Generate"), Copilot hand-off, Document Library |
| Interaction | Choose type and template, review the source list, generate, edit, compare versions, submit, export |
| Displays | Template preview, data sources used, generation progress, flagged gaps ("Missing data: no acceptance criteria for REQ-5") |
| Accepts | Template choice, optional instructions (later), edits |
| Dependencies | Templates, artifacts, editor, approvals, export service, AI service (optional) |
| Behaviour | Output has a fixed structure per template; every generated section lists its sources; regenerate creates a new version, never overwrites edits |
| Backend | Template store, snapshot builder, job queue, AI gateway, version storage, DOCX/PDF export |
| Frontend | Generation dialog, progress state, rich-text editor, version list and diff |

### 18.2 Templates [R]

System templates for the five document types (Markdown with placeholders and data bindings). PMs can clone and customise per project. Templates are versioned; a generated document records the template version used.

### 18.3 Editor and storage [R]

Rich-text editing with TipTap (ProseMirror). Canonical storage is the editor's JSON plus a derived HTML copy for preview and export. Uploaded DOCX files are stored as files; they are not editable in-app.

### 18.4 Export [R, Stretch]

DOCX built server-side from the stored JSON; PDF from the same HTML via a headless render. Exports record who exported and which version.

## 19. User Roles and Permission Architecture

### 19.1 Roles [C]

| Role | Type | Responsibility |
|---|---|---|
| Platform Admin | Platform-wide | Manages clients, projects, users, templates; full access; sees audit log |
| Project Manager | Per project | Owns project structure, exit criteria, thresholds, members, approvals on behalf of the delivery team |
| Developer | Per project | Works Development (and Maintenance); contributes elsewhere |
| Tester / QA | Per project | Works Testing; defects and test artifacts |
| Designer | Per project | Works Design; designs and previews |
| Client Approver | Per project | Approves or acknowledges phases per D-10; sees shared items |
| Client Viewer / Stakeholder | Per project | Read-only access to shared items; can comment on client-visible threads |

Roles are assigned **per project**; one person can be PM on A and Viewer on B. [C] Platform Admin is the one platform-level role.

### 19.2 Permission matrix [C — approved by the user]

E = edit, V = view, A = approve; "own" = only the phases where that role works.

| Capability | Admin | PM | Dev | QA | Designer | Client Approver | Client Viewer |
|---|---|---|---|---|---|---|---|
| Manage clients, projects, users | E | project members only | – | – | – | – | – |
| Edit structure (categories, modules) | E | E | – | – | – | – | – |
| Edit phase content, tasks, uploads | E | E | own (Development) | own (Testing) | own (Design) | – | – |
| Customise exit criteria and templates | E | E | – | – | – | – | – |
| Mark an exit criterion met | E | E | own | own | own | – | – |
| Approve or acknowledge a phase | – | A (Planning, Deployment) | – | – | – | A (Analysis, Design, Testing; acknowledge Planning, Deployment) | – |
| Internal comments, alerts, budget, defects | V/E | V/E | V/E | V/E | V/E | – | – |
| Client-visible comments | E | E | E | E | E | E | E |
| Items flagged "share with client" | V | V | V | V | V | V | V |
| Use Copilot (limited to what the user can see) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Generate documents | E | E | E | E | E | – | – |
| View audit log | V | V (own project) | – | – | – | – | – |

"Own" is a default mapping; PM can grant extra phase rights to a member. [R]

### 19.3 Visibility model [C]

Every artifact, document, comment, activity and alert carries a **visibility**: `internal` (default for team-created content) or `shared` (visible to clients). Clients never see internal items. Internal by default: internal comments, risk alerts, budget, defects, code-level details, test failures detail. Changing visibility is an explicit "Share with client" action, audited. Counts and aggregates shown to clients are computed from shared items only.

### 19.4 Module-level access [C]

Optional per member: a restricted member sees only an allowed list of modules (e.g. a client contact limited to Payments). Restricted members do not see other modules in the sidebar, dashboards, search, Copilot or notifications.

### 19.5 Enforcement layers [R]

1. **Authentication:** every request carries a verified JWT.
2. **Membership and role:** middleware resolves project membership and role.
3. **Permission check:** a central policy module maps (role, action, resource, phase) to allow/deny; the matrix above is its test table.
4. **Visibility filter:** a single data-access layer applies project scope, module restriction and visibility to every query, so a forgotten check cannot leak data.
5. **Database:** Row Level Security deny-by-default for direct client access; the backend uses its own server role.
6. **Tests:** automated tests for every cell of the matrix and for cross-client isolation.

## 20. Client and Project Management Workflow

```mermaid
flowchart TD
  A["Platform Admin creates a Client"] --> B["Admin or PM creates a Project under the Client"]
  B --> C["Assign the Project Manager and invite delivery team members with roles"]
  B --> D["Invite client users as Approver or Viewer"]
  B --> E["PM builds the structure: apply a template or add Categories and Modules"]
  E --> F["System creates 7 phase instances per module with default exit criteria"]
  F --> G["PM customises exit criteria, dates and owners per project or module"]
  C --> H["Project is Active"]
  D --> H
  G --> H
  H --> I["Daily work: phases, activities, documents, approvals"]
  I --> J["Structure changes: reorder, rename, move, archive modules"]
  J --> I
  I --> K["Project delivered, then archived by PM or Admin"]
```

**Plain-language explanation.** The Platform Admin creates a client and a project (or lets a PM create the project). A PM is assigned and builds the structure, either from an optional template or manually. The system creates seven phase instances with default exit criteria for every module. Team members and client users are invited by email with a role. The PM tunes exit criteria, dates and owners. Once active, daily work happens in phases. Structure can change at any time; the project is archived when delivered.

### 20.1 Invitations and sign-in [C]

An invitation holds email, project, role and an expiry (7 days). The invitee signs in with Google, Microsoft or email/password using the same email; the invitation then becomes an active membership. Mismatched email → clear error and option to request a new invitation. Organisation accounts are [F]. Email/password remains subject to [U-02].

### 20.2 Member management

PM can invite, change role, restrict modules and remove members of their project. Removal ends access immediately, keeps history ("Former member"), reassigns open activities after a prompt, and cancels pending approvals needing that person (the PM picks a replacement).

### 20.3 Structure management [C]

PM can add, rename, reorder (drag or "Move to…"), move between categories, and archive categories and modules. Moving or archiving never deletes data. Structure templates [R, Should] can be saved from an existing project or created in Admin.

### 20.4 Project close

Archiving makes the project read-only, stops alert evaluation and keeps data for retention (default 2 years, configurable). Restoring is possible by Admin.

## 21. Document and Preview Management

### 21.1 Four kinds of things [C]

| Kind | What it is | Stored where | How it appears | Examples |
|---|---|---|---|---|
| Uploaded file | A file the user uploads | Private storage, versioned | Embedded viewer (image, PDF, Markdown; DOCX converted) or download | SRS.docx, screenshot.png, spec.pdf |
| Embedded preview | A rendering of content inside the app | Derived from a file or link | In-page viewer | PDF pages, Markdown, Figma embed |
| External link | A URL to something elsewhere | Only the URL and metadata | Link card with title and "Open in new tab" | Figma share link, repo URL, Drive file |
| Live application preview | A running app environment | Environment records (Dev, Staging, Prod URLs) | Sandboxed iframe with fallback to new tab | Staging site |

### 21.2 Supported types [C]

| Type | Upload | Preview | Compare versions |
|---|---|---|---|
| Images (PNG, JPG, WebP, SVG sanitised) | Yes | Inline viewer | Image slider (Stretch) |
| PDF | Yes | pdf.js viewer | Page by page side by side (Stretch) |
| DOCX | Yes | Converted to HTML for preview (approximate); download for exact | Text diff of converted text (Stretch) |
| Markdown | Yes | Rendered and sanitised | Text diff (Stretch) |
| ZIP | Yes | File listing only (tree), no extraction or execution | Not compared |
| Figma | Share link | Figma embed | Link history only |
| Environment URL | URL | Sandboxed iframe | – |

### 21.3 Preview by phase

Planning: documents, timeline. Analysis: SRS and meeting notes. Design: **Figma and image gallery, architecture diagrams, design specs**. Development: **Dev environment**, screenshots. Testing: test reports, failure screenshots, Staging. Deployment: **Staging and Production**, release notes. Maintenance: Production, monitoring links.

### 21.4 Versions [C]

Every upload or edit creates a new immutable version (number, uploader, time, note). The latest is current; approvals pin a specific version. Users can open, download or restore a previous version (restoring creates a new version). Compare views: image slider and text diff (Stretch).

### 21.5 Document Library [C]

A project-wide, filterable list: type, phase, module, status (Draft, In Review, Approved), origin (uploaded, generated, linked), updated, owner. Visibility rules apply. Client users see only shared documents.

### 21.6 Limits and safety [R]

25 MB per file (configurable); allowed MIME types checked by content, not extension; ZIPs are never extracted on the server and are served as attachments; files are served through short-lived signed URLs after a permission check; filenames sanitised; antivirus scan is [F]. Iframes: `https` only, sandbox attributes, host allow-list option, CSP `frame-src`; if a site refuses framing the app shows "This site does not allow embedding. Open in new tab". Figma embeds only from figma.com share URLs; private files show an access message.

### 21.7 Feature card

| | |
|---|---|
| Purpose | Keep every deliverable and its history in one place |
| Users | Contributors upload; everyone views per visibility |
| UI location | Phase → Deliverables; Document Library; project workspace; detail viewer |
| Interaction | Upload (drag and drop), add link, view, download, version list, compare, request approval, comment |
| Displays | Thumbnail, name, type, version, status, visibility, size, uploader |
| Accepts | Files (types above), links, notes |
| Dependencies | Storage, approvals, permissions, converters |
| Behaviour | Upload progress, retry, type and size errors with reasons |
| Backend | Upload endpoints with signed upload URLs, validation, versions, thumbnails, signed download URLs |
| Frontend | Upload zone, viewers, version list, compare, fallback states |

## 22. Data Architecture and Entity Relationships

```mermaid
erDiagram
  CLIENTS ||--o{ PROJECTS : owns
  PROJECTS ||--o{ CATEGORIES : contains
  PROJECTS ||--o{ MODULES : contains
  CATEGORIES |o--o{ MODULES : groups
  PROJECTS ||--o{ PROJECT_MEMBERS : has
  USERS ||--o{ PROJECT_MEMBERS : joins
  MODULES ||--o{ MODULE_DEPENDENCIES : depends
  MODULES ||--o{ ENVIRONMENTS : exposes
  MODULES ||--o{ PHASE_INSTANCES : has
  PROJECTS ||--o{ PHASE_INSTANCES : "project-level planning"
  PHASE_INSTANCES ||--o{ EXIT_CRITERIA : defines
  PHASE_INSTANCES ||--o{ ACTIVITIES : plans
  PHASE_INSTANCES ||--o{ MILESTONES : marks
  PHASE_INSTANCES ||--o{ ARTIFACTS : produces
  ARTIFACTS ||--o{ ARTIFACT_VERSIONS : "has versions"
  ARTIFACTS ||--o{ ARTIFACT_LINKS : "link source"
  ARTIFACTS ||--o{ ARTIFACT_LINKS : "link target"
  PHASE_INSTANCES ||--o{ APPROVAL_REQUESTS : gates
  ARTIFACT_VERSIONS ||--o{ APPROVAL_REQUESTS : "is approved by"
  APPROVAL_REQUESTS ||--o{ APPROVAL_DECISIONS : receives
  USERS ||--o{ APPROVAL_DECISIONS : decides
  PROJECTS ||--o{ COMMENTS : "scoped to"
  USERS ||--o{ COMMENTS : writes
  PROJECTS ||--o{ ALERTS : raises
  PROJECTS ||--o{ ALERT_RULE_CONFIGS : configures
  USERS ||--o{ NOTIFICATIONS : receives
  PROJECTS ||--o{ ACTIVITY_EVENTS : records
  PROJECTS ||--o{ AUDIT_LOG : audited
  DOCUMENT_TEMPLATES ||--o{ GENERATION_JOBS : "used by"
  GENERATION_JOBS |o--o| ARTIFACT_VERSIONS : produces
  USERS ||--o{ COPILOT_CONVERSATIONS : owns
  COPILOT_CONVERSATIONS ||--o{ COPILOT_MESSAGES : contains
```

**Plain-language explanation.** Clients own projects; projects own categories and modules and have members (users with roles). Each module has seven phase instances per iteration. A phase instance owns its exit criteria, activities, milestones and artifacts. Artifacts are the generic "things we produce or track" (requirements, designs, test cases, defects, releases, documents) and have versions. **Artifact links** connect any artifact to any other, forming the traceability graph. Approvals attach to a phase instance and a specific artifact version. Comments, alerts, notifications, activity events and the audit log hang off the project. Document generation jobs and Copilot conversations complete the picture. Field-level detail is in `DATA_MODEL.md`.

### 22.1 Key design decisions

| Decision | Reason |
|---|---|
| Relational (PostgreSQL), not document store | The product is relationships: hierarchy, links, approvals, permissions |
| One generic artifact table with a `type` and typed JSON fields, plus typed links | New artifact types and the traceability graph need no schema change; coverage and impact queries stay simple |
| Phase instances as rows | Independent per module and per iteration; history preserved |
| Visibility column on content tables | One filter enforces client isolation |
| Single shared schema, project-scoped | At 5 clients, schema-per-client adds cost without benefit; isolation is enforced in the access layer and tests |
| Soft delete and archive | Audit and recovery |
| Optimistic concurrency (`version` column) | Detect conflicting edits |
| Append-only audit and activity tables | Tamper resistance |
| UUID primary keys, UTC timestamps | Safe merging, no enumeration, no time-zone bugs |

### 22.2 Traceability graph

Link types (Appendix B) connect requirement → design element → implementation → test case → test run → defect → release → incident. Queries answer coverage ("requirements without a `verifies` link"), impact ("what depends on REQ-7") and change history ("what changed since design approval").

### 22.3 Retention and backup [R]

Daily backups (paid Supabase tier or scheduled dumps); audit log 2 years; archived projects 2 years then export or delete; user personal data removable while keeping anonymised history.

## 23. High-Level System Architecture

```mermaid
flowchart LR
  subgraph Browser["Browser"]
    SPA["React single-page app - TypeScript"]
  end
  subgraph Backend["Backend - Node.js modular monolith"]
    API["REST API /api/v1"]
    ACL["Authorization and visibility filter"]
    DOM["Domain modules: structure, phases, artifacts, approvals, comments, alerts, documents, progress"]
    JOBS["Job worker: rule checks, notifications, indexing, document generation"]
    AIG["AI gateway adapter: mock or HTTP"]
    INT["Integration adapters - future"]
  end
  subgraph Supa["Supabase"]
    PG[("PostgreSQL with pgvector")]
    AUTH["Auth: Google, Microsoft, email"]
    STO["Storage: private bucket"]
    RT["Realtime: per-user channels"]
  end
  subgraph AIS["AI service - built by Srinivas, connected later"]
    FAST["Python REST service"]
    LLM["LLM provider"]
    VEC["Document index"]
  end
  subgraph Ext["External tools - future"]
    GH["GitHub and CI"]
    FIG["Figma"]
    DRV["Google Drive"]
    JIRA["Jira"]
    MSG["Email, Slack, Teams"]
  end
  SPA -->|"login with PKCE"| AUTH
  SPA -->|"HTTPS and JWT"| API
  API --> ACL --> DOM
  DOM --> PG
  DOM --> STO
  JOBS --> PG
  JOBS -->|"publish signals"| RT
  RT -.->|"signal only, no data"| SPA
  DOM --> AIG
  AIG -.->|"REST v1 and API key"| FAST
  FAST -.->|"scoped read-only tool calls"| API
  FAST --> LLM
  FAST --> VEC
  INT -.-> GH
  INT -.-> FIG
  INT -.-> DRV
  INT -.-> JIRA
  INT -.-> MSG
  DOM --> INT
```

**Plain-language explanation.** The browser runs the React app. It signs in through Supabase Auth and then sends every data request to the Node backend with its token. The backend checks permissions and reads or writes PostgreSQL and file storage in Supabase. A background worker runs alert checks, notifications and generation jobs. After a change commits, the backend publishes a small *signal* to each affected user's private Realtime channel; the app reacts by refetching through the backend, so data never travels around the permission checks. The AI service sits outside, dashed because it is connected later. It receives only permission-filtered requests and can call back only read-only tool endpoints. Future integrations connect through adapters inside the backend.

### 23.1 Technology choices and reasons

User-approved: Figma for design, Supabase as platform, own Node backend (Option 1), Python for the LLM service (recommended, Srinivas's choice). Others are [R] and become final when this document is approved.

| Layer | Choice | Why this and not the obvious alternative |
|---|---|---|
| Design | Figma [C] | Already chosen; Figma share links also match the Design-phase preview feature |
| Frontend | React 18 + TypeScript + Vite single-page app [R] | The app is behind login so server rendering adds nothing; Next.js would add a second server to run. React has the strongest accessible primitives for WCAG AA |
| UI kit | Tailwind CSS with design tokens, Radix UI primitives (shadcn/ui style) [R] | Tokens centralise the cream theme (dark mode later without rework); Radix gives tested keyboard and ARIA behaviour |
| Data fetching | TanStack Query [R] | Caching, retries and invalidation are exactly what the real-time "signal then refetch" model needs |
| Forms and validation | React Hook Form + Zod, shared schemas with backend [R] | One validation definition on both sides |
| Rich text | TipTap [R] | ProseMirror-based, JSON storage, good accessibility |
| Viewers | pdf.js, react-markdown with sanitiser, mammoth (DOCX to HTML), jsdiff for text diff [R] | Client-side, no extra servers |
| Backend | Node.js + TypeScript, Fastify, Zod, OpenAPI generated from schemas [R] | You write both ends, so one language and shared types save weeks; Fastify is lighter than NestJS for a four-week build while still allowing a module-per-folder structure |
| ORM and migrations | Prisma [R] | Typed queries and migrations quickly; raw SQL remains available for graph and aggregate queries |
| Database | Supabase PostgreSQL with pgvector [C] | Relational fit; full-text search now; vectors ready for Srinivas; managed backups |
| Auth | Supabase Auth: Google, Microsoft (Azure) OIDC, email/password; invitations [C] | Removes the riskiest hand-built part; the backend verifies its JWTs |
| Storage | Supabase Storage private bucket behind a storage adapter [C] | Signed URLs; adapter keeps hosting swappable |
| Real-time | Supabase Realtime **Broadcast** on private per-user channels, signals only [R] | Managed fan-out, no extra server; per-user channels mean a user can only ever receive signals the backend chose for them. Fallback: Server-Sent Events from the backend |
| Background jobs | pg-boss (queue on Postgres) [R] | No Redis to run; enough for alert scans, notifications, generation |
| AI service | Python (FastAPI) built by Srinivas [R] | Best LLM and retrieval ecosystem; language-independent contract |
| Hosting | Backend and worker as containers on one small host; Supabase hosted; frontend as static files on a CDN or the same host [R] | Fits the scale; decided in [U-11/U-12] |
| Quality tooling | Vitest, Playwright, axe-core, ESLint, GitHub Actions [R] | Tests for permissions, rules, approval machine; accessibility checks in CI |

### 23.2 Request lifecycle (typical read)

Browser → `GET /api/v1/projects/:id/modules/:mid/overview` with JWT → backend verifies JWT → loads membership and role → policy allows → data-access layer applies project scope, module restriction and visibility → one aggregate query set → JSON → TanStack Query cache → render. A mutation additionally writes audit and activity rows in the same transaction, then publishes signals after commit.

### 23.3 Environments [R]

Local (Docker Compose with local Postgres and mock storage), Staging (Supabase project + backend), Production-demo (separate Supabase project). Secrets only in environment variables or a secret store.

## 24. Backend Responsibilities

The backend is a **modular monolith**: one deployable, with strict module boundaries (each module exposes a service interface; no module reads another's tables directly).

| Module | Responsibilities |
|---|---|
| identity-access | JWT verification, user profile sync, invitations, membership, central policy, visibility filter |
| org-structure | Clients, projects, categories, modules, dependencies, templates, ordering, archive |
| phases | Phase instances, status machine, exit criteria, activities, milestones, soft gating, reopen, iterations |
| artifacts | Artifact types, versions, links, coverage and impact queries |
| files-previews | Signed uploads and downloads, validation, thumbnails, environments, link metadata |
| approvals | Requests, decisions, version pinning, invalidation, multi-approver rules |
| collaboration | Comments, mentions, visibility |
| alerts | Rule registry, evaluator, scheduler, lifecycle, thresholds, sharing |
| progress | Calculator and snapshots |
| documents | Templates, snapshots, generation jobs, versions, export |
| ai-gateway | Mock and HTTP adapters, scoped tool endpoints, citation validation, indexing hooks, feature flags |
| notifications-activity | Event catalog, recipients, in-app notifications, preferences, activity feed, Realtime publisher |
| audit | Append-only audit writer and reader |
| integrations (future) | Provider interfaces and mock adapters |
| search | Postgres full-text search with visibility filter |

Cross-cutting: input validation, error envelope, pagination, rate limiting, request ids, structured logging, health checks, configuration and feature flags, migrations, seed data.

## 25. Frontend Responsibilities

| Area | Responsibility |
|---|---|
| Shell | Top bar, sidebar tree, workspace outlet, Copilot slide-over, notifications |
| Routing | Route map in 8.2; permission-aware guards; deep links and return-to after login |
| Server state | TanStack Query for all API data; invalidation on Realtime signals; optimistic updates with rollback for simple edits |
| UI state | Minimal local state (panel open, filters); tree expansion persisted per user |
| Screens | All screens in `UI_SPEC.md` with loading, empty, error, permission-denied, offline states |
| Forms | Validation with shared schemas; inline errors; unsaved-changes warning |
| Viewers | Image, PDF, Markdown, DOCX conversion, Figma embed, iframe with fallback, diff and slider |
| Accessibility | Keyboard, focus management, ARIA via Radix, contrast, reduced motion, live regions for toasts and signals |
| Security | Sanitise rendered Markdown/HTML, never trust client checks for permissions (UI hides, backend enforces), strict CSP |
| AI placeholders | Render according to feature flag state (off, mock, live) |

**The frontend must not:** query the database, hold business rules such as progress formulas, or decide permissions beyond hiding controls.

## 26. API and Service Interaction Overview

### 26.1 Conventions [R]

REST over HTTPS, JSON, versioned prefix `/api/v1`, OpenAPI document generated from Zod schemas. Auth: `Authorization: Bearer <Supabase JWT>`. Errors use one envelope `{ error: { code, message, details, requestId } }` with standard status codes (400 validation, 401, 403, 404, 409 version conflict, 422 workflow rule violation, 429, 5xx). Lists use cursor pagination and filters. Edits send the current `version` and receive 409 on conflict. Idempotency keys on generation and approval requests.

### 26.2 Endpoint groups

| Group | Examples |
|---|---|
| Me | `GET /me`, `GET /me/projects`, notification preferences |
| Org | `/clients`, `/projects`, `/projects/:id/members`, `/invitations` |
| Structure | `/projects/:id/categories`, `/projects/:id/modules`, `PATCH …/order`, `…/dependencies` |
| Overviews | `/projects/:id/dashboard`, `/modules/:id/overview`, `/categories/:id/dashboard` |
| Phases | `/modules/:id/phases`, `/phases/:id` (status, reopen), `…/criteria`, `…/activities`, `…/milestones` |
| Artifacts | `/projects/:id/artifacts`, `/artifacts/:id/versions`, `/artifacts/:id/links`, `/modules/:id/coverage` |
| Files | `POST /uploads/sign`, `GET /files/:versionId/url` |
| Approvals | `/phases/:id/approvals`, `/approvals/:id/decisions` |
| Comments | `/targets/:type/:id/comments` |
| Alerts | `/projects/:id/alerts`, `/alerts/:id/(acknowledge\|snooze\|assign\|resolve\|share)`, `/projects/:id/alert-rules` |
| Documents | `/projects/:id/documents`, `/templates`, `/documents/generate`, `/documents/:id/export` |
| Copilot | `/copilot/conversations`, `…/messages` |
| Realtime | Supabase Realtime channel `user:<id>` (signals only) |
| Admin | `/audit`, `/admin/templates`, `/admin/users` |
| Search | `/search?q=` |
| Internal AI tools | `/internal/ai-tools/*` (scoped token only, read-only) |
| Webhooks [F] | `/webhooks/:provider` with signature verification |

### 26.3 Service interactions

| Interaction | Direction | Mechanism |
|---|---|---|
| Browser ↔ Backend | Request/response | REST + JWT |
| Browser ← Supabase Realtime | Signals only | Private Broadcast channel per user |
| Backend ↔ Supabase | Server | Postgres connection with server role; Storage signed URLs |
| Backend → AI service | Outbound | REST `/v1/...` with service API key (contract in Appendix A) |
| AI service → Backend | Inbound | Read-only tool endpoints with short-lived scoped token |
| Worker ↔ Backend | In-process | pg-boss queue |
| Backend ↔ External tools | Future | Adapters, webhooks |

## 27. Notifications and Activity Management

### 27.1 Three different streams

| Stream | Purpose | Audience | Mutable |
|---|---|---|---|
| Notifications | "Something needs you" | One user | Mark read |
| Activity feed | "What happened" in a project or module | Members (visibility filtered) | Append-only |
| Audit log | "Who changed what, with before/after" | Admin, PM (own project) | Append-only, tamper-resistant |

### 27.2 Notification events [R]

| Event | Recipients | Channel now |
|---|---|---|
| Approval requested | Approvers | In-app (+ email Stretch) |
| Approval granted, rejected or invalidated | Requester, owner, PM | In-app |
| @mention | Mentioned user | In-app |
| Activity assigned or due within 24 h | Assignee | In-app |
| Reply on my thread | Thread author | In-app |
| Phase status change | Phase owner, PM | In-app |
| Alert created or escalated | Team members with access (not clients unless shared) | In-app |
| Invitation | Invitee | Email via Supabase Auth |
| Document generated [F with AI] | Requester | In-app |

Users can mute types per project. An email digest is Stretch (FR-24), through an SMTP adapter.

### 27.3 Real-time delivery

After commit the backend computes recipients (applying visibility), writes notification rows, and publishes a signal like `{type:"approval.requested", projectId, targetId}` to each recipient's channel. The app invalidates the relevant queries and shows a toast and a live-region announcement. If Realtime is down the app polls key queries every 60 s.

### 27.4 Activity and audit

Activity events carry actor, verb, target, visibility and deep link. The audit log records, among others: sign-ins (via auth hooks), member and role changes, visibility changes, approvals and invalidations, exit-criteria edits and overrides, structure changes, deletions and archives, file uploads and downloads of shared documents, alert threshold changes, template edits, permission-denied attempts (rate-limited). Entries hold before/after values, request id, IP and user agent. The table has no update or delete permission for the application role.

## 28. Security and Data Isolation

### 28.1 Isolation layers

Project-scoped membership → role policy → visibility filter in one data-access layer → database deny-by-default Row Level Security for direct (anon/authenticated) access → signed, short-lived file URLs → per-user Realtime channels → tests. The backend uses a server-side role, so tenant isolation in the backend is the primary control and RLS is the safety net against direct access with the public key. Moving to per-request RLS with session variables is a documented hardening option.

### 28.2 Threats and controls

| Threat | Control |
|---|---|
| Client reads another client's data | Membership check on every route; automated cross-client tests; RLS deny-by-default |
| Client sees internal items | Visibility filter at data-access layer; aggregates from shared items only; redacted shared alerts |
| Broken access control by guessable ids | UUIDs plus authorisation on every id, not just on lists |
| Stolen session | Short-lived access token, refresh rotation, strict CSP, sanitised rendering; BFF with httpOnly cookies is a hardening option [F] |
| XSS via Markdown/HTML/SVG/DOCX preview | Sanitise (DOMPurify), no raw HTML from DOCX, SVG sanitised or rasterised, CSP |
| Malicious upload (ZIP bombs, mislabelled types, scripts) | Content-type sniffing, size limits, no server-side extraction, attachment downloads, antivirus [F] |
| Unsafe iframe or Figma link | `https` only, sandbox, `frame-src` allow-list, figma.com only for Figma |
| CSRF | Bearer tokens in headers (not cookies), CORS allow-list |
| Injection | Parameterised queries via ORM, validation with Zod on every input |
| Brute force and abuse | Rate limits per user and IP, Supabase Auth protections, lockouts |
| Privilege escalation | Role changes only by Admin/PM and audited; last Admin cannot be removed |
| Secret leakage | Secrets in environment/secret store; service-role key never in the browser; integration tokens encrypted |
| Tampering with history | Append-only audit and activity; approvals pinned to versions |
| AI data leakage | Permission-filtered requests; visibility filter on retrieval; citation re-check; AI service holds no database access; service API key and scoped tool tokens expire quickly |
| Prompt injection from stored documents | Documents are treated as untrusted data; AI tools are read-only; AI output cannot trigger writes; citations verified; output rendered as sanitised Markdown |
| Data loss | Backups, soft delete, versioned files |

### 28.3 Privacy and compliance posture [R]

Minimal personal data (name, email, avatar, role); data export per project and removal of a user's personal data on request; no third-party analytics by default; client data is sent to an external LLM only when AI is `live` and with the provider chosen by Srinivas, which must be disclosed to the team before enabling [U-03].

## 29. Future Integration Architecture

All integrations are [F]; only the seams exist now.

### 29.1 Pattern

**Ports and adapters.** The core defines capability interfaces; each provider is an adapter that translates to normalised artifacts. Rules, Copilot tools and dashboards read only normalised data, so no feature depends on a provider.

| Port (interface) | Adapters | Normalised artifacts and uses |
|---|---|---|
| SourceControl | GitHub (later GitLab) | `repository`, `branch`, `pull_request`, `commit`; powers R03 and implementation links |
| CI | GitHub Actions and others | `build` runs; powers R05 and "build passing" criterion |
| Design | Figma (OAuth) | `design_file` with thumbnail and version; replaces share-link metadata |
| DocumentStorage | Google Drive | Picker and optional sync of files as artifact versions |
| IssueTracker | Jira | Map issues to activities or defects; two-way status where allowed |
| Monitoring | Incident tools | `incident` artifacts for Maintenance |
| Notification channel | Email (SMTP), Slack, Teams | Delivery of notifications and digests |

### 29.2 Mechanics

- **Connections:** `integration_connections` per project with provider, scopes, status and encrypted secrets; OAuth flows handled by the backend.
- **Ingest:** webhooks (signature-verified) and scheduled polling write normalised artifacts through the same services as manual entry; every external record keeps an `external_ref` (provider, id, URL).
- **Field ownership:** external systems own the fields they provide; local fields are never overwritten; conflicts are logged.
- **Mock adapters:** today seeded mock adapters implement the same interfaces so R03 and R05 and the Development tab are demoable.
- **Rollout order [R]:** GitHub and CI → Figma OAuth → email/Slack → Drive → Jira.

## 30. Error Handling and Edge Cases

### 30.1 UI states [C]

| State | Behaviour |
|---|---|
| Loading | Skeletons per region, never a blank page |
| Empty | Explains why and offers the next action for roles that can act |
| Error | Local retry; page stays usable; request id shown for support |
| Permission-denied | Clear message and way back; no hint of hidden content |
| Offline or stale | Banner with last-updated time, auto-retry |

### 30.2 Edge cases

| Case | Handling |
|---|---|
| Two people edit the same item | `version` check; 409; dialog to reload or review differences |
| Approver opens an item that was just invalidated | Decision rejected with 409 and explanation; page refreshes |
| Approver removed while approval pending | PM prompted to reassign; request stays pending until reassigned |
| Module moved or archived while viewed | Banner and redirect to the new location or read-only archived view |
| Category deleted with modules | Blocked; move or archive first |
| User deleted | Soft delete; history shows "Former member"; open items reassigned |
| Upload fails or is interrupted | Resumable or retry; partial files cleaned up |
| Disallowed type or size | Specific message with allowed types and limits |
| Site blocks iframe / Figma private | Fallback card with Open in new tab or access message |
| AI service slow or down | Mock-safe message; retry; feature flag can disable; circuit breaker |
| Generation job fails | Retries with backoff; failed state with reason; no partial document stored |
| Alert flapping | Fingerprint dedupe and two-clear hysteresis |
| No requirements yet | Coverage shows N/A, not 100% |
| Empty project or module | Guided empty states |
| Reopened phase after approvals | Downstream "upstream reopened" flag; alert if inconsistent |
| Time zones | Store UTC; due dates are dates in the project time zone; show local time |
| Session expiry | Silent refresh; otherwise redirect to login with return-to |
| Invitation expired, reused or wrong email | Clear message and resend option |
| Same person signs in via two providers | Account linking on verified identical email [U-02 area] |
| Realtime disconnected | Poll fallback and "live updates paused" indicator |
| Very large lists | Cursor pagination, virtualised tables |
| Concurrent alert evaluation | Job locking per project |
| Clock skew on deadlines | Server time authoritative |

## 31. Scalability and Maintainability

### 31.1 Scalability

At the target (about 200 modules, 1,400 phase instances, tens of thousands of artifacts and comments) a single backend and database are ample. The design avoids rewrite at roughly 10× growth:

| Concern | Architectural provision |
|---|---|
| Read-heavy dashboards | Aggregate endpoints, progress snapshots, short HTTP caching, indexes on (project_id, status, updated_at) and link tables |
| Stateless API | Horizontal scaling behind a load balancer; sessions are JWT |
| Heavy work | Queue and worker; can be scaled or split independently |
| Real-time fan-out | Managed Realtime; per-user channels |
| Large files | Direct signed uploads to storage; backend never proxies big files |
| Audit and activity growth | Append-only tables with date partitioning when needed |
| Search | Postgres full-text now; vector search with pgvector when AI is live |
| Multi-tenancy growth | Project-scoped access layer; organisations can be added without changing core tables |
| AI load | Rate limits, timeouts, queue for generation |

### 31.2 Maintainability

Module boundaries and service interfaces; contract-first OpenAPI with generated types; shared Zod schemas; migrations in version control; seed script from `MOCK_DATA_SPEC.md`; permission matrix as a test table; ADRs in `DECISIONS.md`; feature flags for AI and integrations; structured logs with request ids; CI running lint, tests and accessibility checks; a short developer README and architecture map kept with the code.

## 32. Complete End-to-End User Journeys

**J1 — PM sets up a client project.** Admin creates client and project → PM is assigned → PM applies a structure template or adds categories and modules → system creates phases with default exit criteria → PM sets dates and owners → PM invites team and client users → project is Active.

**J2 — Developer works the Development phase.** Opens module overview → sees Development In Progress → adds activities → links implementation to design elements → adds Dev environment URL → ticks criteria → marks Completed (internal) → Testing becomes the next focus; if tests find defects the module returns here.

**J3 — Client approves the SRS.** Client Approver gets a notification → opens deep link to Analysis → reads SRS preview and version history → comments (client-visible) → approves with a comment → criterion auto-ticks → phase completes. Later the team edits the SRS: approval is invalidated, Analysis returns to In Review, alert R02 fires if Design was already approved.

**J4 — QA closes coverage gaps.** Opens Testing → Coverage matrix shows 3 requirements without tests (R01 alert) → creates test cases and links them → alert auto-resolves → logs a failed run and a defect → defect is internal; UAT is requested only when no critical defects remain.

**J5 — Client viewer checks status.** Logs in with Google → sees project dashboard with shared roll-ups only → opens a permitted module → reads shared documents and client-visible comments → cannot see budget, defects or internal alerts.

**J6 — PM triages alerts.** Opens Alerts → filters High → opens a PR-idle alert (mock data) → assigns it to a developer → snoozes a Medium alert for two days → shares a delay alert with the client in redacted form.

**J7 — Team member uses Copilot (mock now).** Opens slide-over in a module → asks "Which requirements have no tests?" → mock answer with citations appears under a Preview banner → clicks a citation to open the requirement. After connection the same flow returns real answers.

**J8 — Generating a test plan.** Phase Testing → Generate → test plan template → system lists data it will use → data-only draft appears (requirements, cases, criteria) → user edits → submits → client approval flow → export to PDF.

**J9 — Maintenance change request.** Incident is logged → change request created and approved → new iteration starts for the module with fresh phases from Analysis → overview shows "Iteration 2"; iteration 1 stays readable.

**J10 — Admin audits a change.** Admin opens audit log → filters by project and "approval invalidated" → sees who edited which version, when, with before/after and the recorded reason.

## 33. Important Architectural Decisions and Trade-offs

Full records with alternatives are in `DECISIONS.md`. Summary:

| Decision | Chosen | Main alternative | Trade-off accepted |
|---|---|---|---|
| Backend style | Modular monolith | Microservices | Single deployable limits independent scaling, but one team and four weeks make simplicity decisive |
| Supabase usage | Platform + own Node backend (Option 1) | Supabase-only with RLS and Edge Functions | More code to write, but business rules are testable and explainable, and the backend deliverable is real |
| Front-end style | React SPA | Next.js | No server rendering; irrelevant behind login |
| Data model | Generic artifact + links | One table per artifact type | Less type safety in the database; much simpler traceability and extensibility |
| Isolation | Shared schema, project-scoped access layer, RLS deny-by-default | Schema or database per client | Relies on correct code and tests; far cheaper at 5 clients |
| Auth session | Supabase client with bearer token | Backend-issued httpOnly cookie sessions | Token in browser storage needs strict CSP; saves a week of work. Hardening path documented |
| Real-time | Per-user Broadcast signals + refetch | Postgres changes streamed to the browser; SSE | Extra refetch per signal; no permission leakage |
| Alerts | Rules engine, LLM only rewords | LLM-detected risks | Less flexible; predictable, testable and explainable |
| AI integration | Separate Python service behind REST contract + mock adapter | In-process library | Network hop; teams work in parallel and the model is swappable |
| Progress | Computed server-side, snapshotted | Client-side or on-the-fly only | Extra table; consistent numbers everywhere |
| Phases | Rows per module and iteration; soft gating | Hard sequential gates | More states to explain; matches real projects |
| Documents | Editable in-app JSON + export; uploaded DOCX stays a file | Embed Word online editing | No Office-grade editing; no external dependency |
| Jobs | pg-boss on Postgres | Redis and BullMQ | Lower throughput ceiling; one less service |

## 34. Assumptions and Open Questions

### 34.1 Assumptions [R unless stated]

1. Demo runs on a hosted deployment or a laptop; there is no public launch.
2. Delivery team members are the daily users; clients log in occasionally.
3. Sign-in methods: Google and Microsoft SSO plus email/password with invitations [U-02].
4. Phase "Not applicable" is a flag, not a status [U-10].
5. Maintenance shows health rather than percentage [U-09].
6. Defaults in sections 14, 17 and 19 (weights, thresholds, "own" phase rights) are acceptable starting points.
7. 25 MB upload limit is sufficient.
8. English only; one platform time zone default with per-project override.

### 34.2 Open questions

See `OPEN_QUESTIONS.md` for the full register (U-01 to U-21). The ones that affect the schedule most: **U-08** (build progress calculation in the backend stage), **U-11/U-12** (hosting and Supabase plan), **U-02** (email/password), **U-03** (how Srinivas delivers the AI service), **U-14** (are iterations Must or Should).

## 35. Recommended Development Roadmap

Window: **2026-12-03 to 2026-12-31** (29 days). Scope: frontend and backend complete; Must, Should and Stretch all planned [C]; AI connected afterwards, earlier if Srinivas is ready.

### 35.1 Team allocation [C]

| Person | Focus |
|---|---|
| Syed Furqan Ahmed | Frontend, backend, AI connection point; Figma design |
| Srinivas R. | LLM service in parallel against the contract (Appendix A); connects after backend |
| Syed Furqan | Documentation; Figma screens support, mock data, test cases |
| Rabiya Amreen | Documentation; Figma screens support, accessibility checks, test cases |

### 35.2 Timeline [R]

| Dates | Milestone | Main outputs |
|---|---|---|
| Dec 3–6 | Approval and foundations | Architecture approved; repo, CI, Supabase project; Figma tokens and component library; mock data defined; contract handed to Srinivas |
| Dec 7–13 | Screens on mock data and core backend | Shell, sidebar, dashboards, module overview, first phase workspaces in Figma then React; DB schema, auth, structure and member APIs |
| Dec 14–20 | Phases and approvals | All seven phase workspaces; criteria, activities, approvals, comments, uploads and previews; UI wired to real APIs module by module |
| Dec 21–27 | Intelligence and polish | Alerts engine, audit, notifications and Realtime, Document Library, versions, progress calculator, template fill, AI mock adapter; accessibility pass |
| Dec 28–29 | Stretch features | Compare views, DOCX/PDF export, derived criteria, email digest |
| Dec 30–31 | Freeze, test, demo | Bug fixing, seeded demo data, demo script; **feature freeze Dec 29 evening** |

### 35.3 Feature priority

| Tag | Features |
|---|---|
| **Must** | Hierarchy and sidebar (FR-01, 02); module overview and phase workspaces (FR-03, 14); statuses, exit criteria, activities, milestones (FR-04–07); gating and reopen (FR-08); approvals and invalidation (FR-09); comments (FR-10); artifacts and traceability (FR-11); uploads and previews (FR-12); alerts engine on manual data (FR-17 core); Alerts screen (FR-16); audit log (FR-19); auth, roles, per-project access (FR-20) |
| **Should** | Real-time notifications and activity (FR-18); version history (FR-13); aggregate dashboards (FR-15); Document Library (FR-16); structure templates (FR-01); iterations (FR-08); alert lifecycle and thresholds (FR-17); global search (FR-25); AI placeholders and mock Copilot (FR-21); data-only document fill (FR-22) |
| **Stretch** | Compare views (FR-13); DOCX/PDF export (FR-22); auto-derived criteria (FR-23); email notifications (FR-24); live iframe previews with fallback (FR-12); trend sparklines and Gantt-style timeline |

### 35.4 Risks and cut order

| Risk | Likelihood | Mitigation |
|---|---|---|
| One person covering frontend, backend and AI connection | High | Teammates take Figma screens, mock data, tests and accessibility checks; build UI on mock data first; strict module order |
| Scope larger than 29 days | High | Priority tags; weekly checkpoint; **cut order: Stretch first, then Should items from the bottom of the list** |
| Supabase free tier pausing or limits | Medium | Paid tier or keep-alive before demo [U-11] |
| AI contract mismatch | Medium | Contract in Appendix A shared on Dec 3; mock adapter implements it |
| Accessibility left to the end | Medium | Tokens and components checked from day one; axe in CI |
| Demo-day failure | Medium | Seeded demo data, local fallback, recorded walkthrough |

### 35.5 Definition of done

A feature is done when: it works on real API data; permissions are enforced and tested; loading, empty, error and permission-denied states exist; it passes keyboard and axe checks; it writes audit/activity where required; and it appears in the demo script.

---

## Appendix A — AI Connection Contract (draft v0.1) [C approach, R details]

Direction: backend → AI service. Auth: service API key header `X-Service-Key`. Version prefix `/v1`. All requests carry `requestId`, `projectId`, `scope` and `visibility` (the filter) built by the backend. The AI service must never widen the scope.

| Endpoint | Purpose | Request (key fields) | Response (key fields) |
|---|---|---|---|
| `POST /v1/copilot/answer` | Answer a question | `question`, `history[]`, `scope{projectId,moduleIds[]}`, `visibility{levels[]}`, `toolToken` | `answer` (Markdown), `citations[]`, `limitations`, `usage` |
| `POST /v1/alerts/explain` | Reword an alert | `ruleKey`, `facts{}`, `affectedItems[]`, `severity`, `audience` (internal or client) | `title`, `explanation`, `nextAction` |
| `POST /v1/documents/draft` | Draft a document | `templateId`, `templateStructure`, `snapshot{}`, `instructions?` | `jobId`; then `sections[]` each with `markdown`, `sources[]`, `gaps[]` |
| `GET /v1/documents/jobs/:id` | Poll a draft job | – | `status`, `sections[]`, `error?` |
| `POST /v1/index/documents` | Index a document version | `artifactId`, `versionId`, `text`, `metadata{projectId,moduleId,visibility,phase,title}` | `indexed: true` |
| `DELETE /v1/index/documents/:versionId` | Remove from index | – | `deleted: true` |
| `GET /v1/health` | Liveness | – | `status`, `model` |

**Citation object:** `{ sourceType: "artifact"|"document_version"|"activity"|"alert"|"external", sourceId, title, snippet, location?, url? }`. The backend rejects any citation whose `sourceId` is not visible to the asking user.

**Inbound tool endpoints (AI service → backend):** `/internal/ai-tools/{coverage,blockers,approvals_pending,changes_since_approval,alerts_open,phase_status,search_artifacts,get_artifact,activity_since}`, read-only, using `toolToken` (valid minutes, bound to user, project and scope).

**Service levels:** answer timeout 30 s; draft job up to 5 minutes (async); retries with backoff on 5xx; the backend circuit breaker falls back to mock or an unavailable message.

## Appendix B — Traceability link types

| Link | From → To | Meaning | Used for |
|---|---|---|---|
| `derived_from` | requirement → stakeholder input | Where a requirement came from | Impact of changed input |
| `satisfied_by` | requirement → design element | Design addresses requirement | Design coverage |
| `implemented_by` | design element → implementation item / PR | Code realises design | Implementation coverage |
| `verifies` | test case → requirement | Test covers requirement | **R01 coverage** |
| `executed_in` | test case → test run | Result evidence | Pass/fail |
| `raised_by` | defect → test run or test case | Defect found | Defect triage |
| `fixes` | implementation item/PR → defect | Resolution | Closure |
| `released_in` | requirement/implementation → release | Delivered in version | Release notes |
| `caused_by` | incident → requirement/design/release | Root cause | Maintenance learning |
| `blocks` / `depends_on` | any → any | Dependency | Blocker analysis, dependencies card |
| `documents` | document → any | Document describes item | Library and citations |

## Appendix C — Glossary

**Artifact:** any tracked deliverable or record (requirement, design element, test case, defect, release, incident, document). **Category:** optional grouping of modules. **Exit criterion:** a condition that must hold for a phase to be complete. **Iteration:** a fresh set of seven phases for a module, started by a change request. **Module:** a page or feature that owns its own seven phases. **Phase instance:** one phase of one module in one iteration. **Soft gating:** overlap between phases is allowed with a recorded warning. **Visibility:** internal or shared (client-visible). **Fingerprint:** a stable key identifying "the same" alert. **Signal:** a tiny Realtime message telling the app to refetch.

## Appendix D — Stage 5 Review Log

Checks run against this document before presenting it. "Found" items were corrected or turned into open questions.

| Check | Result |
|---|---|
| All 35 required sections present, numbered, in order | Pass (verified by script) |
| All 11 required diagrams embedded with plain-language explanations; one extra (alert lifecycle) | Pass; every diagram rendered without errors in a Mermaid validator |
| Every major feature has purpose, users, UI location, interaction, displays, accepts, workflow, dependencies, behaviour, backend, frontend | Pass for F-1…F-14 and AI cards (sections 16, 17, 18); F-9, F-11, F-12, F-13 point to sections 21, 17, 21, 27 |
| Confirmed / Recommended / Future / Unresolved separated | Pass, tagged inline |
| Seven phases never used as the sidebar; modules never confused with phases | Pass (sections 7, 8, 10) |
| Six-phase reference image not used | Pass |
| Technology choices have reasons | Pass (section 23.1) |
| Missing UI states | Pass: loading, empty, error, permission-denied, offline/stale defined (10.3, 30.1) |
| Missing data relationships | Pass: see `DATA_MODEL.md`; module dependencies, environments, invitations, integration refs added |
| Security gaps | Pass: threats table incl. AI-specific risks (28.2) |
| Incomplete AI workflows | Pass: Copilot, alerts, generation each have flow, failure modes, mock mode; contract in Appendix A |

**Issues found and how they were handled**

| # | Finding | Handling |
|---|---|---|
| 1 | The original brief said progress automation is out of the *frontend* scope, but backend is now in scope | Formula and architecture defined (section 14); building it in the backend stage is [U-08] |
| 2 | Earlier recommendation said httpOnly cookie sessions; Supabase Auth issues bearer tokens to the browser | Switched to bearer tokens with strict CSP and sanitisation; cookie/BFF kept as a hardening option (ADR-008) |
| 3 | Earlier message said Supabase Realtime replaces SSE; sending project-wide signals would leak that internal items exist | Per-user private channels with signals only, backend decides recipients (ADR-009) |
| 4 | D-09 status set has no "Not applicable", but some modules will skip phases | Proposed as a flag with reason, not a status [U-10] |
| 5 | Maintenance has no natural "complete" | Shown as health, excluded from module % [U-09] |
| 6 | Project-level workspace was described as shared artifacts only | Project-level Planning is tracked as a phase instance; other shared artifacts are tagged by phase [U-15] |
| 7 | Iterations (D-07) were not given a priority | Tagged Should [U-14] |
| 8 | Email/password still ambiguous | Kept, flagged [U-02] |
| 9 | Email notifications are an integration but invitations need email now | Invitations use Supabase Auth email; notification email is Stretch through an SMTP adapter [U-13] |
