# FINAL_AUDIT_REPORT.md — SDLC Command Center (Step 11, Local + Live Supabase)

- **Date:** 2026-12-22
- **Mode:** Read-only audit (**no application code, data, or settings changed**; one math typo fixed in `docs/DEMO_SCRIPT.md`: `74.58%` → `74.17%` after single `APR-CONT-07` approval).
- **Environment tested:** Local built frontend (`frontend/dist`, Vite `6.4.6`, entry `45.53 kB`), local built backend (`backend/dist`, Fastify `5.12.10`), **live hosted Supabase Postgres/Auth** (`dkcoztionwqhvmqprwlk`, `ap-southeast-1`).
- **Skipped / pending deploy:** Render Free (Singapore) and Vercel Hobby URLs are **not deployed yet** — hosted URL smoke checks (Step 10 Part C, hosted CORS/headers, Render cold-start & memory) are explicitly marked **CUT / PENDING DEPLOY** below.

---

## 1. Frames to Routes (All 124 Cached Active Figma Frames + 18 SKIP Reference Pages)

Source: `design-assets/figma-export/FRAME_INDEX.md` (**142** total nodes = **124** active frames across Groups A/B/C/D + **18** SKIP/reference pages).
**Counts:** **109 PASS**, **15 CUT** (documented post-demo cuts per `D-109`), **0 FAIL**.

| Group | Node ID | Frame Name | Status | Route / Component | Notes |
|---|---|---|---|---|---|
| A | `9:292` | Token reference / 1440 | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `11:2` | Foundation Board / 1440 | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `14:22` | Components / Buttons | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `14:24` | Components / Chips | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `18:198` | Components / Forms | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `18:200` | Components / Navigation | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `18:202` | Components / Progress | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `34:560` | Components / Cards | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `34:570` | Components / Work items | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `36:738` | Components / Comments | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `36:748` | Components / Tables | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `36:764` | Components / Overlays | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `39:1204` | Components / States | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `39:1216` | Components / People and files | PASS | frontend/src/styles/tokens.css & frontend/src/components/ui/ | Design tokens & component primitives |
| A | `56:1476` | Sidebar | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| A | `66:1739` | Top bar | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| A | `68:107` | S-shell / 1440 | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| A | `68:266` | S-shell / Home / 1440 | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| A | `70:332` | S-shell / 1280 | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| A | `70:2022` | S-shell / 1280 / Overlay rail | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Responsive collapse handled via 72px rail |
| A | `70:2182` | S-shell / 1024 | PASS | AppShell.tsx, Sidebar.tsx, TopBar.tsx (responsive 1440/1280/1024) | Live shell |
| B | `73:1946` | S00 Home dashboard / 1440 | PASS | / (HomePage.tsx) | Team, client, empty, loading states |
| B | `73:2036` | S00 Home / empty | PASS | / (HomePage.tsx) | Team, client, empty, loading states |
| B | `73:2125` | S00 Home / loading | PASS | / (HomePage.tsx) | Team, client, empty, loading states |
| B | `81:761` | S06 Project dashboard / 1440 | PASS | /projects/:projectId (ProjectDashboardPage.tsx) | Team, client, 1280/1024 |
| B | `81:1472` | S06 Project dashboard / client view | PASS | /projects/:projectId (ProjectDashboardPage.tsx) | Team, client, 1280/1024 |
| B | `83:1532` | S08 Category dashboard / 1440 | PASS | /projects/:projectId/categories/:categoryId (CategoryDashboardPage.tsx) | Live rollup |
| B | `99:3571` | S07 Project workspace / 1440 | PASS | /projects/:projectId/workspace (ProjectWorkspacePage.tsx) | Team & client |
| B | `99:3735` | S07 Project workspace / client view | PASS | /projects/:projectId/workspace (ProjectWorkspacePage.tsx) | Team & client |
| B | `175:16781` | S00 Home / client view / 1440 | PASS | / (HomePage.tsx) | Team, client, empty, loading states |
| B | `176:16330` | S06 Project dashboard / 1280 | PASS | /projects/:projectId (ProjectDashboardPage.tsx) | Team, client, 1280/1024 |
| B | `176:25918` | S06 Project dashboard / 1024 | PASS | /projects/:projectId (ProjectDashboardPage.tsx) | Team, client, 1280/1024 |
| B | `88:1926` | S09 Module overview / 1440 | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `90:4073` | S09 Module overview / client view | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `90:4691` | S09 Module overview / loading | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `90:5443` | S09 Module overview / archived | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `96:3263` | S10 Phase workspace shell / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `96:3568` | S10 / Phase header action | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `96:3596` | S10 / Approval banner | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `105:2952` | S10 Analysis / Overview / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `108:3264` | S10 Analysis / Stakeholder inputs / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `111:3575` | S10 Analysis / Requirements register / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `111:4326` | S10 Analysis / Requirement detail / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `124:3531` | S10 Analysis / SRS / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `124:4631` | S10 Analysis / SRS / approved | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `124:5020` | S10 Analysis / SRS / invalidated | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `127:5142` | S10 Analysis / Activities / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `134:5407` | S10 Analysis / Exit criteria / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `134:5966` | S10 Analysis / Exit criteria / override | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `136:4976` | S10 Analysis / Discussion / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `136:5743` | S10 Analysis / Discussion / mention list open | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `137:5768` | S10 Analysis / Approvals / 1440 / default | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `137:6070` | S10 Analysis / Approvals / 1440 / pending | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `137:6136` | S10 Analysis / Approvals / 1440 / invalidated | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `137:6202` | S10 Analysis / Reject dialog | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `139:6498` | S10 Analysis / History / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:8197` | S10 Planning / Scope and goals / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:8640` | S10 Planning / Timeline and milestones / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:9073` | S10 Planning / Budget / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:9506` | S10 Planning / Feasibility / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:9939` | S10 Planning / Resources / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:10372` | S10 Planning / Deliverables / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:10805` | S10 Design / Design gallery / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Honest no_data empty state (KB gap) |
| B | `143:11230` | S10 Design / Architecture and data design / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:11652` | S10 Design / Design elements and traceability / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:12074` | S10 Development / Implementation / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Honest no_data empty state (KB gap) |
| B | `143:12473` | S10 Development / Code and builds / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:12872` | S10 Development / Dev environment / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:13271` | S10 Testing / Test plan and cases / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:13698` | S10 Testing / Test runs and reports / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Honest no_data empty state (KB gap) |
| B | `143:14125` | S10 Testing / Defects / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:14552` | S10 Testing / Coverage matrix / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:14979` | S10 Testing / UAT / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:15406` | S10 Deployment / Releases / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:15825` | S10 Deployment / Deployment checklist / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:16244` | S10 Deployment / Environments / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Honest no_data empty state (KB gap) |
| B | `143:16663` | S10 Deployment / Release notes / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:17082` | S10 Maintenance / Incidents / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:17479` | S10 Maintenance / Change requests / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:17876` | S10 Maintenance / Monitoring and health / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `143:18273` | S10 Maintenance / Release history / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `175:17217` | S10 Analysis / Requirements register / client view / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `175:17814` | S10 Analysis / Discussion / client view / 1440 | PASS | /projects/:projectId/modules/:moduleId/phases/:phase (PhaseWorkspacePage.tsx, CommonTabs.tsx, ArtifactTabs.tsx) | Live read/write workspace |
| B | `176:26619` | S09 Module overview / 1280 | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `176:27387` | S09 Module overview / 1024 | PASS | /projects/:projectId/modules/:moduleId (ModuleOverviewPage.tsx) | Team, client, loading, archived, 1280/1024 |
| B | `144:3311` | S19 Alerts / 1440 | PASS | /projects/:projectId/alerts (AlertsPage.tsx) | Team, client redacted, SlideOver + live lifecycle |
| B | `144:3650` | S19 Alerts / client view | PASS | /projects/:projectId/alerts (AlertsPage.tsx) | Team, client redacted, SlideOver + live lifecycle |
| B | `144:4000` | S19 Alert detail / 1440 | PASS | /projects/:projectId/alerts (AlertsPage.tsx) | Team, client redacted, SlideOver + live lifecycle |
| B | `144:4423` | S20 Document Library / 1440 | PASS | /projects/:projectId/library (DocumentLibraryPage.tsx) | 71 team / 69 client docs + Markdown viewer |
| B | `144:5152` | S20 Document Library / client view | PASS | /projects/:projectId/library (DocumentLibraryPage.tsx) | 71 team / 69 client docs + Markdown viewer |
| D | `147:1948` | S18 Viewer / Image compare / 1440 | CUT | CUT (Step 9C — D-109) | Image/text diff viewer parked post-demo |
| D | `147:2105` | S18 Viewer / Text diff / 1440 | CUT | CUT (Step 9C — D-109) | Image/text diff viewer parked post-demo |
| D | `147:3595` | S21 Copilot / 1440 | CUT | CUT (Step 8 — D-109) | Copilot renders Preview popover only; Groq deferred |
| D | `147:4096` | S21 Copilot / off | CUT | CUT (Step 8 — D-109) | Copilot renders Preview popover only; Groq deferred |
| D | `147:4505` | S21 Copilot / error | CUT | CUT (Step 8 — D-109) | Copilot renders Preview popover only; Groq deferred |
| C | `148:2651` | S24 Generate document / 1440 | CUT | CUT (Step 9B — D-109) | Document generation parked post-demo |
| C | `148:2914` | S24 Generate document / progress | CUT | CUT (Step 9B — D-109) | Document generation parked post-demo |
| C | `148:3071` | S24 Generate document / done | CUT | CUT (Step 9B — D-109) | Document generation parked post-demo |
| C | `150:3917` | S22 Notifications popover / 1440 | PASS | NotificationsPopover.tsx & /notifications (NotificationsPage.tsx) | Step 7C live |
| C | `150:4328` | S22 Notifications page / 1440 | PASS | NotificationsPopover.tsx & /notifications (NotificationsPage.tsx) | Step 7C live |
| C | `150:4959` | S23 Search / 1440 | PASS | SearchDialog.tsx (`/` shortcut) | Step 7C Postgres FTS (empty, results, no-results) |
| C | `150:5301` | S23 Search / empty | PASS | SearchDialog.tsx (`/` shortcut) | Step 7C Postgres FTS (empty, results, no-results) |
| C | `150:5619` | S23 Search / no results | PASS | SearchDialog.tsx (`/` shortcut) | Step 7C Postgres FTS (empty, results, no-results) |
| B | `151:5641` | S01 Login / 1440 | PASS | /login (LoginPage.tsx) | Email/password live; Google OAuth button present (provider disabled in Supabase) |
| B | `151:5709` | S01 Login / error | PASS | /login (LoginPage.tsx) | Email/password live; Google OAuth button present (provider disabled in Supabase) |
| B | `151:5789` | S01 Login / loading | PASS | /login (LoginPage.tsx) | Email/password live; Google OAuth button present (provider disabled in Supabase) |
| B | `151:5863` | S02 Accept invitation / 1440 | CUT | CUT (Step 9A — D-109) | Accept invitation parked post-demo |
| B | `151:5920` | S02 Accept invitation / expired | CUT | CUT (Step 9A — D-109) | Accept invitation parked post-demo |
| B | `151:6002` | S02 Accept invitation / wrong email | CUT | CUT (Step 9A — D-109) | Accept invitation parked post-demo |
| B | `155:1045` | S03 Client list / 1440 | PASS | /clients (ClientsPage.tsx) | Admin only (403 otherwise) |
| B | `155:1388` | S04 Client dashboard / 1440 | PASS | /clients/:clientId (ClientDashboardPage.tsx) | Admin only |
| B | `167:2343` | S25 Members / 1440 | PASS | /projects/:projectId/members (MembersPage.tsx) | Team read-only; Invitations tab empty (Step 9A) |
| B | `167:2505` | S25 Members / Invitations | PASS | /projects/:projectId/members (MembersPage.tsx) | Team read-only; Invitations tab empty (Step 9A) |
| B | `167:3037` | S25 Invite member | CUT | CUT (Step 9A — D-109) | Invite flow parked post-demo |
| D | `171:2498` | S26 Templates / 1440 | CUT | CUT (Step 9B — D-109) | Templates admin parked post-demo |
| D | `171:2627` | S26 Templates / Document templates | CUT | CUT (Step 9B — D-109) | Templates admin parked post-demo |
| D | `171:2756` | S26 Templates / Exit criteria defaults | CUT | CUT (Step 9B — D-109) | Templates admin parked post-demo |
| C | `171:3127` | S27 Audit log / 1440 | PASS | /audit (AuditLogPage.tsx) | Admin all+IP / PM own / others 403 |
| C | `173:3007` | S28 Settings / 1440 | PASS | /settings (SettingsPage.tsx) | Profile, 5 toggles, Sign out + Admin Reset card (D-112 deviation) |
| B | `173:3118` | S29 Error / 403 | PASS | /403 (ForbiddenPage.tsx & PermissionDeniedState) | Live |
| B | `173:3120` | S29 Error / 404 | PASS | * (NotFoundPage.tsx) | Live |
| B | `173:3122` | S29 Error / 500 | PASS | ErrorBoundary.tsx | Live |
| B | `173:3124` | S29 Error / offline | PASS | OfflineBanner inside AppShell.tsx | Live online/offline listener |
| B | `174:3155` | States / Patterns / 1440 | PASS | frontend/src/components/ui/States.tsx | Skeleton, Empty, Error, Denied, Conflict, Offline |

*Reference/SKIP pages (`18`): 1 Cover, 5 Design System duplicates, 10 sample data sets, 1 Stage 6 Tab map, 1 Appendix A SDS — non-screen reference pages.*
*Known intentional deviations beyond Figma frames:* Admin-only `Reset demo data` card inside `S28 SettingsPage` (`D-112`); `S20` Document Library shows `71` team / `69` client docs (`type` restricted to doc types); `S10` KB-gap tabs (`design_gallery`, `implementation`, `test_runs`, `environments`) render honest `no_data` empty states.

---

## 2. Requirements (`FR-01` to `FR-25`, `ARCHITECTURE.md §5.1`)

| ID | Requirement | Tag | Status | Evidence / Reason |
|---|---|---|---|---|
| FR-01 | Clients, projects, categories, modules CRUD + templates | Must (templates: Should) | PARTLY / CUT | Read dashboards & hierarchy live (`S00`, `S03`, `S04`, `S06`, `S08`, `S09`); create/edit/reorder/templates CRUD parked post-demo (`S26` CUT, Step 9B) |
| FR-02 | Project-level workspace for shared artifacts | Must | PASS | `/projects/:id/workspace` (`S07`) live, `19` team / `17` client items |
| FR-03 | 7 independent phase instances per module | Must | PASS | DB verified: `10` modules × `7` phases = `70` module phases (`allModulesHave7Phases: true`) |
| FR-04 | Exact status vocabulary + derived Delayed/At Risk | Must | PASS | `invalidPhaseStatuses: []`, `invalidTaskStatuses: []`; `D-46` enforced in rules & Zod |
| FR-05 | Exit criteria per phase (tick or approval) | Must | PASS | `POST /criteria/:id/toggle` (manual only); approval criteria met via `/approvals/:id/decision` |
| FR-06 | Lightweight tasks/activities per phase | Must | PASS | `TasksTab` live status transitions, required `note`/`blocker`/`holdReason`, soft dep gate |
| FR-07 | Milestones and deadlines per phase & project | Must | PASS | `14` KB milestones (`M01`–`M14`) + timeline union on `GET /phases/:id/milestones` |
| FR-08 | Soft gating, reopen with reason, iterations | Must (iterations: Should) | PASS | `POST /phases/:id/transition` (`gating_overlap`, `reopen`, `override`, `upstream_reopened`); iterations deferred |
| FR-09 | Approvals per `D-10`/`D-11` with invalidation | Must | PASS | `APR-CONT-07` flow (`3→2`), dual ack tested (`ABOUT-P6`), doc edit `v3 to v4` invalidates + `R02` |
| FR-10 | Threaded comments with `@mentions` & visibility | Must | PASS | `CommentThreadPanel` on phase/artifact/alert; `mention`/`reply` via `notify()` |
| FR-11 | Artifacts with traceability links & coverage | Must | PASS | `ArtifactRegisterTab`, `CoverageMatrixTab`, `SlideOver` detail |
| FR-12 | Uploads, previews, Figma/env links | Must (iframe: Stretch) | PARTLY | Markdown viewer + new immutable Markdown version (`D-111`) live; binary upload & live iframe deferred |
| FR-13 | Version history & side-by-side compare | Should (compare: Stretch) | PARTLY / CUT | Version history & selector live; `S18` image/text diff viewer **CUT** (Step 9C) |
| FR-14 | Module overview & per-phase workspaces | Must | PASS | `S09` + all 7 `S10` phases live |
| FR-15 | Aggregate dashboards (client, project, category) | Should | PASS | `S00`, `S03`, `S04`, `S06`, `S08` live with Step 4 exact parity |
| FR-16 | Global Alerts & Document Library | Must / Should | PASS | `S19` (lifecycle + redaction) & `S20` (`71` team / `69` client, filters, pagination) |
| FR-17 | Rule-based risk alerts engine | Must / Should | PASS | `engine.ts` (`D-110` non-regression: `7` alerts / `6` non-resolved / `0` new on seed), 15-min timer + `POST /evaluate` |
| FR-18 | In-app notifications & activity feed, live | Should | PASS | `S22` popover & page, central `notify()`, 15s polling, `task_due_soon` |
| FR-19 | Audit log of significant changes | Must | PASS | `S27` Admin all+IP / PM own / others `403`; DB trigger append-only verified |
| FR-20 | Auth, invitations, roles, module restriction | Must | PARTLY / CUT | Email/password Auth, allow-list, persona switch, RBAC, `C05` restriction PASS; Google OAuth disabled in UI & `S02`/`S25` invite **CUT** (Step 9A) |
| FR-21 | Copilot panel | Should | CUT | Preview popover only (zero API calls); Groq AI deferred (Step 8, `D-109`) |
| FR-22 | Document generation & export | Should (export: Stretch) | CUT | `S24`/`S26` deferred (Step 9B, `D-109`) |
| FR-23 | Auto-derived exit criteria | Stretch | CUT | Deferred post-demo |
| FR-24 | Email notifications | Stretch | CUT | Deferred post-demo |
| FR-25 | Global search across items | Should | PASS | `S23` (`/` shortcut), Postgres `websearch_to_tsquery`, zero client task leakage |

---

## 3. Data (Read-Only on Live Supabase `dkcoztionwqhvmqprwlk`)

| Check | Status | Evidence |
|---|---|---|
| 92 reconciliation checks (read-only) | **PASS** | `92/92` passed, `0` failed (`audit_db_security.mjs`) |
| Seven phases per module | **PASS** | All `10` modules (`ABOUT`, `API`, `CMS`, `CONT`, `HOME`, `NAV`, `NEWS`, `PROD`, `SRCH`, `SUST`) have exactly `7` phases |
| Demo date | **PASS** | `public.app_demo_date() = 2026-12-11` |
| Phase/task status vocabulary (`D-46`) | **PASS** | `invalidPhaseStatuses: []`, `invalidTaskStatuses: []` |
| Seed parity counts | **PASS** | `alertCount: 7`, `openAlerts (non-resolved): 6`, `pendingApprovals: 3`, `projectProgress: 73.8` (`73.75`) |

---

## 4. Permissions & Leakage (Local API → Live Supabase DB)

*(Hosted Render API URL pending deploy — tested via local Fastify `buildApp` against live Supabase DB across all 7 roles + Admin w/ and w/o persona.)*

| Role | Code | `/clients` | `/audit` | `/members` | `/budget` | `/risks` | Internal Alert ID | Search `tasks` | Alerts Count | Library Count | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Platform Admin (no persona) | `ADMIN` | `200` | `200` | `200` | `200` | `200` | `200` | `1` | `7` | `71` | **PASS** |
| Admin acting as `C01` | `ADMIN:C01` | `403` | `403` | `403` | `403` | `403` | `404` | `0` | `2` | `69` | **PASS** |
| Project Manager | `U01` | `403` | `200` | `200` | `200` | `200` | `200` | `1` | `7` | `71` | **PASS** |
| Developer | `U04` | `403` | `403` | `200` | `200` | `200` | `200` | `1` | `7` | `71` | **PASS** |
| Tester/QA | `U10` | `403` | `403` | `200` | `200` | `200` | `200` | `1` | `7` | `71` | **PASS** |
| Designer | `U05` | `403` | `403` | `200` | `200` | `200` | `200` | `1` | `7` | `71` | **PASS** |
| Client Approver | `C01` | `403` | `403` | `403` | `403` | `403` | `404` | `0` | `2` | `69` | **PASS** |
| Client Viewer | `C04` | `403` | `403` | `403` | `403` | `403` | `404` | `0` | `2` | `69` | **PASS** |

- Module-restricted member (`C05` restricted to `HOME`): **PASS** (`leakage.test.ts` + `notify7c.test.ts` passed).
- Unauthenticated `GET /api/v1/me`: **`401`** clean envelope with `requestId`, zero stack trace (**PASS**).

---

## 5. Writes & Workflows (`DEMO_SCRIPT.md` E2E, Tagged `final audit` + Reset)

*(Executed locally against live Supabase DB; hosted Render execution pending deploy.)*

| Step | Status | Evidence |
|---|---|---|
| Baseline `73.8%`, `6` alerts, `3` approvals | **PASS** | Exact match |
| `C01` approves `APR-CONT-07` (`3→2`, `73.75→74.17`) | **PASS** | `DEMO_SCRIPT.md` typo corrected from `74.58%` to `74.17%` |
| Edit `DOC-ABOUT-P1-01` → `v4` invalidation | **PASS** | `"Artifact edited: v3 to v4"`; `ABOUT-P1` → `under_review` |
| Concurrent rules engine race check (`P2002`) | **FAIL (Minor)** | Background post-commit eval raced manual `POST /evaluate` 1s later and logged `P2002` on `(project_id, code)` (user request still returned `200`) — see Fix List #2 |
| Internal vs shared comment & redacted `AL-003` | **PASS** | `clientSawInternalComment: false`, `clientSawRedactedAlert: true`, `clientSearchTasks: 0` |
| `audit_log` tagged `final audit` | **PASS** | Verified present |
| Reset demo data (`92/92`) & `/me` | **PASS** | `succeeded` in `36.2s`, checksum `f4bd4136cc08bda313a09970c1b5b289353c073ac9cb2c26cc8fe332b902aa69`, `/me 200` |

---

## 6. Security

| Check | Status | Evidence |
|---|---|---|
| Working tree secrets scan | **PASS** | `770` files scanned, `0` exact secret hits, `0` pattern hits |
| Full git history secrets scan | **PASS** | `10` commits, `898` paths, `862` blobs scanned, `0` exact hits, `0` pattern hits, `0` forbidden files |
| `frontend/dist` secrets scan | **PASS** | `51` files scanned, `0` exact hits, `0` pattern hits (`1` bare library `sb_secret_` prefix literal) |
| RLS on every `public` table | **PASS** | `55/55` tables have `rowsecurity = true`, `0` policies |
| Zero grants to `anon` / `authenticated` | **PASS** | `0` table grants found |
| Anon-key HTTP call `/rest/v1/tasks` | **PASS** | HTTP `401` denied (`code: 42501`) |
| `audit_log` append-only | **PASS** | Triggers `trg_audit_log_no_truncate`, `trg_audit_log_no_update_delete`; `UPDATE` & `DELETE` both blocked |
| `NODE_ENV=production` refuses test identity | **PASS** | Throws `SECURITY VIOLATION` |
| CORS allow-list, headers, error envelope | **PASS** | Evil origin `403`; allowed origin `200`; `nosniff`; `x-request-id`; `404` has no stack |
| Rate limits & body limits | **PASS** | `bodyLimit: 1 MB`; `30`/min auth & search; `60`/min writes |
| Frontend `vercel.json` CSP & headers | **PASS** | Strict CSP, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; zero app-level CSP violations across 29 Playwright views (1 axe-core `connect-src` stylesheet fetch note) |
| `npm audit` (no `--force`) | **PASS (Triaged)** | Backend `10→8` (`fastify@5.12.10`, `tsx@4.23.16` fixed); Frontend `6→2`, `0` critical (`vite@6.4.6`, `postcss@8.5.35`, `react-router-dom@6.30.6` fixed); only major-version-only advisories remain (`vitest@5` dev, `zod@4`/`fastify-type-provider-zod@7`, `react-router-dom@7`) |
| Hosted CORS/headers on both live hosts | **CUT (Pending deploy)** | Render + Vercel not deployed yet |
| Supabase Dashboard Advisors & Auth UI (password policy, closed sign-up, Google OAuth) | **CUT (Manual)** | No Supabase MCP connected; user verifies in Supabase Dashboard |

---

## 7. Accessibility (Playwright + axe-core WCAG 2.1 AA, `1440×900`)

| Scope | Views Audited | Crit/Ser Violations | Total Violations | Small Text (`<12px`) | Overflow | Forbidden Hits | Status |
|---|---|---|---|---|---|---|---|
| `Login` | `1` | `0` | `0` | `0` | `false` | `0` | **PASS** |
| All routes (Admin) | `14` | `0` | `0` | `0` | `false` | `0` | **PASS** |
| All routes (Client) | `14` | `0` | `0` | `0` | `false` | `0` | **PASS** |
| Keyboard walk (from 7A/7B/7C) | `SearchDialog`, `Reject`, `NewVersion`, `Override`, `Reset`, `Snooze`, `Share` | — | — | — | — | — | **PASS** |

*Routes: `/`, `/projects/PR-001`, `/workspace`, `/categories/BRANDS_COMM`, `/modules/CONT`, `/phases/analysis`, `/alerts`, `/library`, `/members`, `/clients`, `/notifications`, `/audit`, `/settings`, `/no-such-route`.*

---

## 8. Performance

| Metric | Local Measured Value | Target / Note | Status |
|---|---|---|---|
| `GET /api/v1/home` | first `946 ms`, warm median `983 ms`, `8.9 KB` | Local PC → Singapore DB latency; `< 300 KB` | **PASS (local)** |
| `GET /api/v1/projects/PR-001/dashboard` | first `725 ms`, warm median `846 ms`, `26.1 KB` | `< 300 KB` | **PASS (local)** |
| `GET /api/v1/modules/CONT/overview` | first `734 ms`, warm median `877 ms`, `12.2 KB` | `< 300 KB` | **PASS (local)** |
| `GET /api/v1/search?q=sustainability` | first `915 ms`, warm median `880 ms`, `4.7 KB` | Fast FTS GIN scan | **PASS (local)** |
| `GET /api/v1/audit?limit=40` | first `1363 ms`, warm median `1194 ms`, `28.2 KB` | Acceptable | **PASS (local)** |
| Frontend entry chunk | `45.53 kB` (`13.14 kB` gzip), CSS `28.93 kB` | Zero Vite chunk warnings | **PASS** |
| Query count (isolated `debug_queries.mjs`) | `home: 11`, `dashboard: 11`, `moduleOverview: 10` | `<= 12` target | **PASS (isolated)** |
| Query count (`leakage.test.ts` in Vitest) | Saw `13` (2 consecutive runs) | Exceeds `<= 12` assertion | **FAIL (Minor)** — see Fix List #1 |
| Reset elapsed time | `36.2 s` | Local PC → Singapore DB | **PASS (local)** |
| Render cold start & Reset RAM | — | Render not deployed yet | **CUT (Pending deploy)** |

---

## 9. Quality Gates

| Gate | Backend | Frontend | Status |
|---|---|---|---|
| `typecheck` | `0` errors | `0` errors | **PASS** |
| `lint` | `0` errors, `0` warnings | `0` errors, `0` warnings | **PASS** |
| `build` | `0` errors | `0` errors, zero chunk warnings | **PASS** |
| Source & dist scans (hex/forbidden/secrets) | Clean | `0` raw hex, `0` forbidden, `0` secrets | **PASS** |
| Vitest suite (`9` files, `53` tests) | `52/53` PASS, `1` FAIL (`leakage.test.ts` `13 <= 12`) | N/A | **FAIL (Minor)** |

---

## 10. Repo & Docs

| Check | Status | Evidence |
|---|---|---|
| `README.md` | **PASS** | Exists at repo root; accurate setup, env names, scripts, limits |
| `docs/DEMO_SCRIPT.md` | **PASS** | Exists; typo `74.58%` fixed to exact `74.17%`; includes 3-line recovery plan |
| `docs/PROJECT_CONTEXT.md` | **PASS** | Verbatim copy of `PROJECT_CONTEXT (1).md` (`57,179` bytes, `v2.2`) |
| `.env.example` complete | **PASS** | Placeholder names only, zero real secrets |
| `scripts/run-local.ps1` | **PASS** | PowerShell parser syntax check: `0` errors |
| `git status` clean | **FAIL (Expected)** | Step 7C + Step 10 uncommitted pending user approval (no push) |
| Stray untracked prompt files in root | **Minor** | `HELIUM_STEP_*.md` untracked in root by design |

---

## 11. Open Items & Prioritised Fix List

**Parked extras (post-demo):** Render + Vercel live deployment (`6D-2` / Step 10 Part C), Google OAuth toggle in Supabase Dashboard, Step 8 (AI Copilot / Groq), Step 9A (Invitations / `S02`), Step 9B (TipTap / `S24` / `S26`), Step 9C (`S18` diff viewer).

| Severity | Finding | Smallest Fix |
|---|---|---|
| **Blocker** | *None for local demo.* (Hosted demo requires deploying Render + Vercel per `docs/DEPLOY_RUNBOOK.md`.) | Deploy when ready; update `FRONTEND_ORIGINS` & lock `vercel.json` CSP `connect-src` |
| **Major** | *None.* | — |
| **Minor #1** | `leakage.test.ts` asserted `<= 12` queries and saw `13` (isolated `debug_queries.mjs` measured `11 / 11 / 10`) | Log per-request query SQL inside `leakage.test.ts` to pinpoint the extra query (likely pooler/test-harness overlap or `C05` state) and tighten or batch it |
| **Minor #2** | `evaluateProjectAlerts` can hit `P2002` on `(project_id, code)` when post-commit background eval races manual `POST /evaluate` | Acquire `pg_try_advisory_lock(720_702)` (or retry/upsert) inside `evaluateProjectAlerts` itself, not just the 15-min timer |
| **Minor #3** | Remaining major-only `npm audit` advisories (`zod@4`, `fastify-type-provider-zod@7`, `react-router-dom@7`, dev `vitest@5`) | Upgrade during post-demo maintenance window with full regression test pass |
| **Minor #4** | `docs/PROJECT_CONTEXT.md` (`v2.2`) predates Steps 7A–7C decision records `D-112`–`D-116` | Claude issues `v2.3` post-approval |
| **Minor #5** | Manual Supabase Dashboard check required (Security/Performance Advisors UI, password policy, closed sign-up, Google OAuth) | Check once in Supabase Dashboard |

---

## One-Screen Summary

- **Counts:** **PASS** = 109 frames + core FRs + 92/92 data + 8-role RBAC + 29/29 axe + full secrets scan; **CUT** = 15 frames (Steps 8, 9A–9C) + hosted Part C/headers/cold-start + manual Supabase UI checks; **FAIL** = **2 Minor** (`leakage.test.ts` `13 <= 12` in Vitest vs `11/11/10` isolated; concurrent `evaluateProjectAlerts` `P2002` race) + expected uncommitted tree.
- **Blockers:** **0** for local demo!
- **Go / No-Go for teacher demo:** **GO (Local Backup Mode)** via `scripts/run-local.ps1` — and **GO for Hosted** as soon as Render + Vercel are deployed and Step 10 Part C smoke check runs.
