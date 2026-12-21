# Tasks: Content Management System

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

18 tasks.

### PCW-T001 - Define CMS content model scope

| Field | Value |
|---|---|
| Task ID | PCW-T001 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P1 Planning |
| Assigned to | Sarah Johnson |
| Reviewer / approver | Alex Morgan |
| Priority | High |
| Status | Completed |
| Start | 2026-05-18 |
| Due | 2026-05-27 |
| Completed | 2026-05-27 |
| Estimated effort | 16 h |
| Actual effort | 14 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-05-13 |
| Last updated | 2026-05-27 |

**Description.** Agree which content types and workflows the CMS must support.

**Acceptance criteria.** Scope statement approved by PM.

**Deliverables.** CMS scope statement

**Completion note.** Scope agreed: six content types, a four-state workflow and SSO-only access. Out-of-scope items recorded.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-05-13 | To Do | Alex Morgan | Task created |
| 2026-05-18 | In Progress | Sarah Johnson | Work started |
| 2026-05-27 | Completed | Sarah Johnson | Scope agreed: six content types, a four-state workflow and SSO-only access. Out-of-scope items recorded. |

---

### PCW-T011 - Confirm SSO and role requirements with PepsiCo IT

| Field | Value |
|---|---|
| Task ID | PCW-T011 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P2 Analysis (Requirements Gathering) |
| Assigned to | Sarah Johnson |
| Reviewer / approver | Alex Morgan |
| Priority | High |
| Status | Completed |
| Start | 2026-06-01 |
| Due | 2026-06-12 |
| Completed | 2026-06-12 |
| Estimated effort | 12 h |
| Actual effort | 14 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-05-27 |
| Last updated | 2026-06-12 |

**Description.** Workshop with Hannah Lee's team to settle IdP details and roles.

**Acceptance criteria.** SSO and roles documented and agreed.

**Deliverables.** SRS section CMS-F06 to F10

**Completion note.** Confirmed SAML 2.0 with MFA at the IdP and four roles. Added 30-minute idle timeout and 12-month audit log after the privacy review.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-05-27 | To Do | Alex Morgan | Task created |
| 2026-06-01 | In Progress | Sarah Johnson | Work started |
| 2026-06-12 | Completed | Sarah Johnson | Confirmed SAML 2.0 with MFA at the IdP and four roles. Added 30-minute idle timeout and 12-month audit log after the privacy review. |

---

### PCW-T002 - Design content types and editorial workflow

| Field | Value |
|---|---|
| Task ID | PCW-T002 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P3 Design |
| Assigned to | David Wilson |
| Reviewer / approver | Sarah Johnson |
| Priority | High |
| Status | Completed |
| Start | 2026-06-22 |
| Due | 2026-07-17 |
| Completed | 2026-07-16 |
| Estimated effort | 40 h |
| Actual effort | 44 h |
| Dependencies | PCW-T011 |
| Requirements | - |
| Created | 2026-06-17 |
| Last updated | 2026-07-16 |

**Description.** Define fields, relations and the draft-to-publish state machine.

**Acceptance criteria.** Design reviewed by the architecture board.

**Deliverables.** CMS design specification v1.1

**Completion note.** Content model and workflow documented and reviewed in the architecture board on 28 July; scheduler design added.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-06-17 | To Do | Alex Morgan | Task created |
| 2026-06-22 | In Progress | David Wilson | Work started |
| 2026-07-16 | Completed | David Wilson | Content model and workflow documented and reviewed in the architecture board on 28 July; scheduler design added. |

---

### PCW-T003 - Implement content types (Page, Press Release, Brand, Leader, Report, Menu)

| Field | Value |
|---|---|
| Task ID | PCW-T003 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | Critical |
| Status | Completed |
| Start | 2026-07-27 |
| Due | 2026-08-21 |
| Completed | 2026-08-20 |
| Estimated effort | 64 h |
| Actual effort | 70 h |
| Dependencies | None |
| Requirements | FR-CMS-01 |
| Created | 2026-07-22 |
| Last updated | 2026-08-20 |

**Description.** Build the six content types with validation.

**Acceptance criteria.** All types create, edit and fetch with validation errors.

**Deliverables.** pcw-cms#21 merged

**Completion note.** Implemented all six content types with field validation and shared SEO fields. Added unit tests; 3 review comments resolved before merge.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-22 | To Do | Alex Morgan | Task created |
| 2026-07-27 | In Progress | Daniel Thomas | Work started |
| 2026-08-19 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-08-20 | Completed | Daniel Thomas | Implemented all six content types with field validation and shared SEO fields. Added unit tests; 3 review comments resolved before merge. |

---

### PCW-T006 - PostgreSQL schema, migrations and nightly backups

| Field | Value |
|---|---|
| Task ID | PCW-T006 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | James Anderson |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-07-27 |
| Due | 2026-08-14 |
| Completed | 2026-08-13 |
| Estimated effort | 32 h |
| Actual effort | 30 h |
| Dependencies | None |
| Requirements | FR-CMS-04 |
| Created | 2026-07-22 |
| Last updated | 2026-08-13 |

**Description.** Create the CMS schema, migration scripts and backup job.

**Acceptance criteria.** Migrations run cleanly; backup and restore tested.

**Deliverables.** Schema migrations, backup runbook

**Completion note.** Schema and migrations delivered. Nightly backups keep 35 days; test restore to staging took 11 minutes.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-22 | To Do | Alex Morgan | Task created |
| 2026-07-27 | In Progress | James Anderson | Work started |
| 2026-08-12 | Under Review | James Anderson | Submitted for review by David Wilson |
| 2026-08-13 | Completed | James Anderson | Schema and migrations delivered. Nightly backups keep 35 days; test restore to staging took 11 minutes. |

---

### PCW-T012 - Integrate SAML 2.0 SSO with the client identity provider

| Field | Value |
|---|---|
| Task ID | PCW-T012 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | Grace Miller |
| Priority | Critical |
| Status | Completed |
| Start | 2026-07-27 |
| Due | 2026-08-21 |
| Completed | 2026-08-20 |
| Estimated effort | 40 h |
| Actual effort | 46 h |
| Dependencies | None |
| Requirements | FR-CMS-06, FR-CMS-08, FR-CMS-09 |
| Created | 2026-07-22 |
| Last updated | 2026-08-20 |

**Description.** Build the SAML adapter with MFA claim, idle timeout and signature checks.

**Acceptance criteria.** Valid assertions sign in; tampered, expired or MFA-less assertions are rejected.

**Deliverables.** pcw-cms#25 merged

**Completion note.** SSO working against the sample IdP. Added clock-skew tolerance of 2 minutes and a 30-minute sliding session. Security review by Grace passed with two comments fixed.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-22 | To Do | Alex Morgan | Task created |
| 2026-07-27 | In Progress | Daniel Thomas | Work started |
| 2026-08-19 | Under Review | Daniel Thomas | Submitted for review by Grace Miller |
| 2026-08-20 | Completed | Daniel Thomas | SSO working against the sample IdP. Added clock-skew tolerance of 2 minutes and a 30-minute sliding session. Security review by Grace passed with two comments fixed. |

---

### PCW-T094 - Set up CI/CD pipeline and Dev/Staging/Prod environments

| Field | Value |
|---|---|
| Task ID | PCW-T094 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Noah Wilson |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-07-27 |
| Due | 2026-08-14 |
| Completed | 2026-08-13 |
| Estimated effort | 56 h |
| Actual effort | 54 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-07-22 |
| Last updated | 2026-08-13 |

**Description.** Create build, test and deploy pipelines for all repositories.

**Acceptance criteria.** Pipeline builds, tests and deploys to staging on merge.

**Deliverables.** Pipeline definitions, environment runbook

**Completion note.** Pipelines running for pcw-cms, pcw-api and pcw-frontend. Staging deploys on merge; production needs approval. Lint, type and axe checks run on every pull request.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-22 | To Do | Alex Morgan | Task created |
| 2026-07-27 | In Progress | Noah Wilson | Work started |
| 2026-08-12 | Under Review | Noah Wilson | Submitted for review by David Wilson |
| 2026-08-13 | Completed | Noah Wilson | Pipelines running for pcw-cms, pcw-api and pcw-frontend. Staging deploys on merge; production needs approval. Lint, type and axe checks run on every pull request. |

---

### PCW-T004 - Draft-review-publish workflow with scheduled publishing

| Field | Value |
|---|---|
| Task ID | PCW-T004 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-08-24 |
| Due | 2026-09-18 |
| Completed | 2026-09-17 |
| Estimated effort | 48 h |
| Actual effort | 52 h |
| Dependencies | PCW-T003 |
| Requirements | FR-CMS-02, FR-CMS-05 |
| Created | 2026-08-19 |
| Last updated | 2026-09-17 |

**Description.** State machine, role checks and the scheduler job.

**Acceptance criteria.** Scheduled items go live within 5 minutes; preview links expire after 24 hours.

**Deliverables.** pcw-cms#34 merged

**Completion note.** Workflow, scheduler and 24-hour preview links implemented. Scheduler polls every 5 minutes. Handed to QA with a test data pack.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-19 | To Do | Alex Morgan | Task created |
| 2026-08-24 | In Progress | Daniel Thomas | Work started |
| 2026-09-16 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-09-17 | Completed | Daniel Thomas | Workflow, scheduler and 24-hour preview links implemented. Scheduler polls every 5 minutes. Handed to QA with a test data pack. |

---

### PCW-T005 - Media library with mandatory alt text and image renditions

| Field | Value |
|---|---|
| Task ID | PCW-T005 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-08-24 |
| Due | 2026-09-18 |
| Completed | 2026-09-17 |
| Estimated effort | 40 h |
| Actual effort | 38 h |
| Dependencies | None |
| Requirements | FR-CMS-03 |
| Created | 2026-08-19 |
| Last updated | 2026-09-17 |

**Description.** Upload pipeline, three renditions and alt-text validation.

**Acceptance criteria.** Alt text is required unless marked decorative; renditions generated.

**Deliverables.** pcw-cms#38 merged

**Completion note.** Media pipeline merged. Rendition worker produces 480, 960 and 1920 px versions within 10 seconds of upload.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-19 | To Do | Alex Morgan | Task created |
| 2026-08-24 | In Progress | Olivia Martin | Work started |
| 2026-09-16 | Under Review | Olivia Martin | Submitted for review by David Wilson |
| 2026-09-17 | Completed | Olivia Martin | Media pipeline merged. Rendition worker produces 480, 960 and 1920 px versions within 10 seconds of upload. |

---

### PCW-T013 - Role-based access control: Viewer, Editor, Publisher, Admin

| Field | Value |
|---|---|
| Task ID | PCW-T013 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | Critical |
| Status | Completed |
| Start | 2026-08-24 |
| Due | 2026-09-11 |
| Completed | 2026-09-10 |
| Estimated effort | 36 h |
| Actual effort | 34 h |
| Dependencies | PCW-T012 |
| Requirements | FR-CMS-07 |
| Created | 2026-08-19 |
| Last updated | 2026-09-10 |

**Description.** Implement the permission table as deny-by-default middleware.

**Acceptance criteria.** Every endpoint is checked against the permission table.

**Deliverables.** pcw-cms#31 merged

**Completion note.** RBAC middleware merged. New endpoints are denied unless explicitly mapped. 41 unit tests cover the role matrix.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-19 | To Do | Alex Morgan | Task created |
| 2026-08-24 | In Progress | Olivia Martin | Work started |
| 2026-09-09 | Under Review | Olivia Martin | Submitted for review by David Wilson |
| 2026-09-10 | Completed | Olivia Martin | RBAC middleware merged. New endpoints are denied unless explicitly mapped. 41 unit tests cover the role matrix. |

---

### PCW-T014 - Admin audit log for sign-ins and role changes

| Field | Value |
|---|---|
| Task ID | PCW-T014 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | James Anderson |
| Reviewer / approver | Grace Miller |
| Priority | High |
| Status | Completed |
| Start | 2026-08-24 |
| Due | 2026-09-11 |
| Completed | 2026-09-11 |
| Estimated effort | 24 h |
| Actual effort | 22 h |
| Dependencies | PCW-T012 |
| Requirements | FR-CMS-10 |
| Created | 2026-08-19 |
| Last updated | 2026-09-11 |

**Description.** Append-only log, CSV export and 12-month retention job.

**Acceptance criteria.** Admins filter and export the log; old rows are purged after 12 months.

**Deliverables.** pcw-cms#33 merged

**Completion note.** Audit log delivered with filters and CSV export. Retention job tested on staging with back-dated rows.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-19 | To Do | Alex Morgan | Task created |
| 2026-08-24 | In Progress | James Anderson | Work started |
| 2026-09-10 | Under Review | James Anderson | Submitted for review by Grace Miller |
| 2026-09-11 | Completed | James Anderson | Audit log delivered with filters and CSV export. Retention job tested on staging with back-dated rows. |

---

### PCW-T007 - Execute CMS functional and workflow test cases

| Field | Value |
|---|---|
| Task ID | PCW-T007 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | Completed |
| Start | 2026-09-28 |
| Due | 2026-10-16 |
| Completed | 2026-10-15 |
| Estimated effort | 40 h |
| Actual effort | 42 h |
| Dependencies | PCW-T004, PCW-T005 |
| Requirements | - |
| Created | 2026-09-23 |
| Last updated | 2026-10-15 |

**Description.** Run functional, workflow and rollback test cases.

**Acceptance criteria.** All CMS test cases executed and defects logged.

**Deliverables.** Test execution report

**Completion note.** Executed 8 CMS cases. Logged 3 defects (preview expiry cache, early scheduled publish, rollback media references); all retested and verified by 22 Oct.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-23 | To Do | Alex Morgan | Task created |
| 2026-09-28 | In Progress | Ethan Davis | Work started |
| 2026-10-14 | Under Review | Ethan Davis | Submitted for review by Sophia Taylor |
| 2026-10-15 | Completed | Ethan Davis | Executed 8 CMS cases. Logged 3 defects (preview expiry cache, early scheduled publish, rollback media references); all retested and verified by 22 Oct. |

---

### PCW-T015 - Security testing of sessions, RBAC and SSO assertions

| Field | Value |
|---|---|
| Task ID | PCW-T015 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P5 Testing |
| Assigned to | Grace Miller |
| Reviewer / approver | Sophia Taylor |
| Priority | Critical |
| Status | Completed |
| Start | 2026-09-28 |
| Due | 2026-10-23 |
| Completed | 2026-10-22 |
| Estimated effort | 40 h |
| Actual effort | 40 h |
| Dependencies | PCW-T013, PCW-T014 |
| Requirements | - |
| Created | 2026-09-23 |
| Last updated | 2026-10-22 |

**Description.** Attempt session fixation, privilege escalation and assertion tampering.

**Acceptance criteria.** Security sign-off recorded.

**Deliverables.** Security test sign-off

**Completion note.** Found one High issue (Publisher could delete media). Fixed and retested; security sign-off given 22 Oct.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-23 | To Do | Alex Morgan | Task created |
| 2026-09-28 | In Progress | Grace Miller | Work started |
| 2026-10-21 | Under Review | Grace Miller | Submitted for review by Sophia Taylor |
| 2026-10-22 | Completed | Grace Miller | Found one High issue (Publisher could delete media). Fixed and retested; security sign-off given 22 Oct. |

---

### PCW-T008 - Penetration test of the CMS admin surface

| Field | Value |
|---|---|
| Task ID | PCW-T008 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P5 Testing |
| Assigned to | Grace Miller |
| Reviewer / approver | Sophia Taylor |
| Priority | Critical |
| Status | Completed |
| Start | 2026-10-05 |
| Due | 2026-10-23 |
| Completed | 2026-10-22 |
| Estimated effort | 32 h |
| Actual effort | 36 h |
| Dependencies | PCW-T013 |
| Requirements | - |
| Created | 2026-09-30 |
| Last updated | 2026-10-22 |

**Description.** Test authentication, authorisation, injection and upload handling.

**Acceptance criteria.** No open Critical/High security findings.

**Deliverables.** Penetration test report

**Completion note.** Tested admin and API surfaces. One High finding (preview cache) fixed and verified. No open Critical/High items.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-30 | To Do | Alex Morgan | Task created |
| 2026-10-05 | In Progress | Grace Miller | Work started |
| 2026-10-21 | Under Review | Grace Miller | Submitted for review by Sophia Taylor |
| 2026-10-22 | Completed | Grace Miller | Tested admin and API surfaces. One High finding (preview cache) fixed and verified. No open Critical/High items. |

---

### PCW-T016 - Functional tests for role permissions

| Field | Value |
|---|---|
| Task ID | PCW-T016 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | Completed |
| Start | 2026-10-19 |
| Due | 2026-10-27 |
| Completed | 2026-10-27 |
| Estimated effort | 20 h |
| Actual effort | 18 h |
| Dependencies | PCW-T013 |
| Requirements | - |
| Created | 2026-10-14 |
| Last updated | 2026-10-27 |

**Description.** Run the role-by-action matrix for every role.

**Acceptance criteria.** Every cell of the permission matrix verified.

**Deliverables.** Role matrix test results

**Completion note.** Verified 4 roles x 24 actions. One discrepancy (media delete) already logged and fixed.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-14 | To Do | Alex Morgan | Task created |
| 2026-10-19 | In Progress | Ethan Davis | Work started |
| 2026-10-26 | Under Review | Ethan Davis | Submitted for review by Sophia Taylor |
| 2026-10-27 | Completed | Ethan Davis | Verified 4 roles x 24 actions. One discrepancy (media delete) already logged and fixed. |

---

### PCW-T009 - Production database migration and content freeze for R1

| Field | Value |
|---|---|
| Task ID | PCW-T009 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P6 Deployment |
| Assigned to | Noah Wilson |
| Reviewer / approver | David Wilson |
| Priority | Critical |
| Status | Completed |
| Start | 2026-11-09 |
| Due | 2026-11-14 |
| Completed | 2026-11-14 |
| Estimated effort | 16 h |
| Actual effort | 18 h |
| Dependencies | PCW-T007, PCW-T008, PCW-T015, PCW-T016 |
| Requirements | - |
| Created | 2026-11-04 |
| Last updated | 2026-11-14 |

**Description.** Run migrations in production and coordinate the freeze window.

**Acceptance criteria.** Migration verified, freeze lifted, rollback point recorded.

**Deliverables.** Migration log

**Completion note.** Migrations applied in a 20-minute window on 14 Nov; pre-release backup taken and restore tested.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-04 | To Do | Alex Morgan | Task created |
| 2026-11-09 | In Progress | Noah Wilson | Work started |
| 2026-11-14 | Completed | Noah Wilson | Migrations applied in a 20-minute window on 14 Nov; pre-release backup taken and restore tested. |

---

### PCW-T010 - Investigate scheduled-publishing delay (INC-CMS-01)

| Field | Value |
|---|---|
| Task ID | PCW-T010 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P7 Maintenance |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | In Progress |
| Start | 2026-12-07 |
| Due | 2026-12-16 |
| Completed | - |
| Estimated effort | 16 h |
| Actual effort | 9 h |
| Dependencies | None |
| Requirements | FR-CMS-02 |
| Created | 2026-12-02 |
| Last updated | 2026-12-07 |

**Description.** Find why scheduled items publish up to 9 minutes late.

**Acceptance criteria.** Scheduled items go live within 5 minutes in 30 consecutive tests.

**Deliverables.** Fix and regression test

**Progress update.** Found that the scheduler polls every 5 minutes and long publish transactions hold a row lock. Testing a 1-minute poll with row-level locking on staging; fix expected 14 Dec.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-12-02 | To Do | Alex Morgan | Task created |
| 2026-12-07 | In Progress | Daniel Thomas | Work started |

---

### PCW-T095 - Bulk alt-text report for editors (MR-CMS-01)

| Field | Value |
|---|---|
| Task ID | PCW-T095 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | CMS - Content Management System |
| SDLC phase | P7 Maintenance |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | Low |
| Status | On Hold |
| Start | 2027-01-05 |
| Due | 2027-01-15 |
| Completed | - |
| Estimated effort | 20 h |
| Actual effort | 0 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-11-27 |
| Last updated | 2026-11-27 |

**Description.** Report listing images with missing or poor alt text.

**Acceptance criteria.** Report lists all images with missing alt text and exports CSV.

**Deliverables.** CMS report

**Hold reason.** Kept on hold until Alex Morgan and Kevin Ortiz agree the priority of iteration 2 requests (decision expected 2027-01-05).

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-27 | To Do | Alex Morgan | Task created |
| 2026-11-27 | On Hold | Alex Morgan | Kept on hold until Alex Morgan and Kevin Ortiz agree the priority of iteration 2 requests (decision expected 2027-01-05). |

---
