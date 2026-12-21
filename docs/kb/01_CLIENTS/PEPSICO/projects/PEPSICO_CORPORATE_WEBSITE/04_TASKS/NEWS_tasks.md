# Tasks: News & Media

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

7 tasks.

### PCW-T051 - News listing with topic and year filters

| Field | Value |
|---|---|
| Task ID | PCW-T051 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-09-07 |
| Due | 2026-10-02 |
| Completed | 2026-10-01 |
| Estimated effort | 32 h |
| Actual effort | 30 h |
| Dependencies | None |
| Requirements | FR-NEWS-01 |
| Created | 2026-09-02 |
| Last updated | 2026-10-01 |

**Description.** Listing with filters and pagination.

**Acceptance criteria.** Filters combine; 12 items per page.

**Deliverables.** pcw-frontend#115 merged

**Completion note.** Listing and filters built; empty and error states included.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-02 | To Do | Alex Morgan | Task created |
| 2026-09-07 | In Progress | Olivia Martin | Work started |
| 2026-09-30 | Under Review | Olivia Martin | Submitted for review by David Wilson |
| 2026-10-01 | Completed | Olivia Martin | Listing and filters built; empty and error states included. |

---

### PCW-T052 - Article page with share links and related articles

| Field | Value |
|---|---|
| Task ID | PCW-T052 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Michael Brown |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-09-28 |
| Due | 2026-10-23 |
| Completed | 2026-10-23 |
| Estimated effort | 28 h |
| Actual effort | 32 h |
| Dependencies | None |
| Requirements | FR-NEWS-02, FR-NEWS-05 |
| Created | 2026-09-23 |
| Last updated | 2026-10-23 |

**Description.** Article template, share bar, related articles and press contact block.

**Acceptance criteria.** Share links open correct targets; contact block visible.

**Deliverables.** pcw-frontend#133 merged

**Completion note.** Article template merged with share bar, related items and the press contact block.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-23 | To Do | Alex Morgan | Task created |
| 2026-09-28 | Reassigned | Alex Morgan | From Olivia Martin to Michael Brown. Olivia moved to the listing and the PDET rework; Michael took the article page. |
| 2026-09-28 | In Progress | Michael Brown | Work started |
| 2026-10-22 | Under Review | Michael Brown | Submitted for review by David Wilson |
| 2026-10-23 | Completed | Michael Brown | Article template merged with share bar, related items and the press contact block. |

---

### PCW-T053 - Media kit downloads with usage-terms acknowledgement

| Field | Value |
|---|---|
| Task ID | PCW-T053 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-10-12 |
| Due | 2026-11-06 |
| Completed | 2026-11-05 |
| Estimated effort | 24 h |
| Actual effort | 26 h |
| Dependencies | None |
| Requirements | FR-NEWS-03 |
| Created | 2026-10-07 |
| Last updated | 2026-11-05 |

**Description.** File cards with a terms gate.

**Acceptance criteria.** Download starts only after terms are accepted.

**Deliverables.** pcw-frontend#141 merged

**Completion note.** Media kit built with a terms checkbox gate and file metadata. Keyboard path later found faulty in testing.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-07 | To Do | Alex Morgan | Task created |
| 2026-10-12 | In Progress | Daniel Thomas | Work started |
| 2026-11-04 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-11-05 | Completed | Daniel Thomas | Media kit built with a terms checkbox gate and file metadata. Keyboard path later found faulty in testing. |

---

### PCW-T054 - RSS 2.0 feed for press releases

| Field | Value |
|---|---|
| Task ID | PCW-T054 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | Completed |
| Start | 2026-10-26 |
| Due | 2026-11-11 |
| Completed | 2026-11-11 |
| Estimated effort | 12 h |
| Actual effort | 12 h |
| Dependencies | None |
| Requirements | FR-NEWS-04 |
| Created | 2026-10-21 |
| Last updated | 2026-11-11 |

**Description.** Server-generated feed from the Press Release type (CR-001).

**Acceptance criteria.** Feed validates with a standard validator.

**Deliverables.** pcw-api#27 merged

**Completion note.** Feed generated with title, link, description and pubDate. Time zone handling later found faulty (DEF-NEWS-02).

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-21 | To Do | Alex Morgan | Task created |
| 2026-10-26 | In Progress | Daniel Thomas | Work started |
| 2026-11-10 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-11-11 | Completed | Daniel Thomas | Feed generated with title, link, description and pubDate. Time zone handling later found faulty (DEF-NEWS-02). |

---

### PCW-T055 - Write and execute News & Media test cases

| Field | Value |
|---|---|
| Task ID | PCW-T055 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | In Progress |
| Start | 2026-11-16 |
| Due | 2026-12-11 |
| Completed | - |
| Estimated effort | 36 h |
| Actual effort | 30 h |
| Dependencies | PCW-T051, PCW-T052, PCW-T053, PCW-T054 |
| Requirements | - |
| Created | 2026-11-11 |
| Last updated | 2026-11-16 |

**Description.** Author and run test cases for all news features.

**Acceptance criteria.** All cases executed; defects logged.

**Deliverables.** News test execution report

**Progress update.** Executed 5 of 6 cases; logged 3 defects (media-kit keyboard path, RSS time zone, Safari share button). Remaining case: media kit file integrity, after fix.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-11 | To Do | Alex Morgan | Task created |
| 2026-11-16 | In Progress | Ethan Davis | Work started |

---

### PCW-T056 - Fix RSS pubDate time zone defect (DEF-NEWS-02)

| Field | Value |
|---|---|
| Task ID | PCW-T056 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P5 Testing |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | In Progress |
| Start | 2026-12-08 |
| Due | 2026-12-14 |
| Completed | - |
| Estimated effort | 6 h |
| Actual effort | 3 h |
| Dependencies | None |
| Requirements | FR-NEWS-04 |
| Created | 2026-12-03 |
| Last updated | 2026-12-08 |

**Description.** Write pubDate in RFC 822 format with the correct offset.

**Acceptance criteria.** Feed passes the validator.

**Deliverables.** pcw-api#32

**Progress update.** Reproduced and fixed offset handling locally; adding a unit test across daylight saving boundaries before review.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-12-03 | To Do | Alex Morgan | Task created |
| 2026-12-08 | In Progress | Daniel Thomas | Work started |

---

### PCW-T057 - Add test case for press contact block (FR-NEWS-05)

| Field | Value |
|---|---|
| Task ID | PCW-T057 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Brands & Communication |
| Module | NEWS - News & Media |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | Medium |
| Status | To Do |
| Start | 2026-12-14 |
| Due | 2026-12-16 |
| Completed | - |
| Estimated effort | 3 h |
| Actual effort | 0 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-11-17 |
| Last updated | 2026-11-17 |

**Description.** Close the requirement-without-test gap flagged by the rule engine.

**Acceptance criteria.** Test case exists, is linked to FR-NEWS-05 and passes.

**Deliverables.** Test case TC-NEWS-07

**Plan.** Assigned after alert on 17 Nov; scheduled for next week.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-17 | To Do | Alex Morgan | Task created |

---
