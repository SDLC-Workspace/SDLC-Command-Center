# Tasks: Sustainability

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

5 tasks.

### PCW-T078 - Sustainability dashboard and report library design

| Field | Value |
|---|---|
| Task ID | PCW-T078 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Corporate Information |
| Module | SUST - Sustainability |
| SDLC phase | P3 Design |
| Assigned to | Emily Carter |
| Reviewer / approver | Alex Morgan |
| Priority | Medium |
| Status | Completed |
| Start | 2026-08-10 |
| Due | 2026-09-18 |
| Completed | 2026-09-18 |
| Estimated effort | 32 h |
| Actual effort | 30 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-08-05 |
| Last updated | 2026-09-18 |

**Description.** Design pillar pages, charts with data tables and the report library.

**Acceptance criteria.** Designs approved by Laura Bennett.

**Deliverables.** Sustainability UI design specification

**Completion note.** Delivered chart designs with colour-blind-safe palette and direct labels; approved on 25 Sept.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-05 | To Do | Alex Morgan | Task created |
| 2026-08-10 | In Progress | Emily Carter | Work started |
| 2026-09-18 | Completed | Emily Carter | Delivered chart designs with colour-blind-safe palette and direct labels; approved on 25 Sept. |

---

### PCW-T079 - Pillar overview pages (Agriculture, Water, Packaging, Climate)

| Field | Value |
|---|---|
| Task ID | PCW-T079 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Corporate Information |
| Module | SUST - Sustainability |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | Completed |
| Start | 2026-09-28 |
| Due | 2026-10-23 |
| Completed | 2026-10-22 |
| Estimated effort | 24 h |
| Actual effort | 22 h |
| Dependencies | None |
| Requirements | FR-SUST-01 |
| Created | 2026-09-23 |
| Last updated | 2026-10-22 |

**Description.** Four pillar pages with CMS-managed content.

**Acceptance criteria.** Four pillar pages live in staging.

**Deliverables.** pcw-frontend#139 merged

**Completion note.** Four pillar pages built from CMS content with goal banners and progress summaries.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-23 | To Do | Alex Morgan | Task created |
| 2026-09-28 | In Progress | Olivia Martin | Work started |
| 2026-10-21 | Under Review | Olivia Martin | Submitted for review by David Wilson |
| 2026-10-22 | Completed | Olivia Martin | Four pillar pages built from CMS content with goal banners and progress summaries. |

---

### PCW-T080 - Metrics charts with accessible data tables

| Field | Value |
|---|---|
| Task ID | PCW-T080 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Corporate Information |
| Module | SUST - Sustainability |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Michael Brown |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Blocked |
| Start | 2026-10-26 |
| Due | 2026-12-04 |
| Completed | - |
| Estimated effort | 32 h |
| Actual effort | 14 h |
| Dependencies | None |
| Requirements | FR-SUST-02 |
| Created | 2026-10-21 |
| Last updated | 2026-11-27 |

**Description.** Charts per pillar with synchronised data table alternative.

**Acceptance criteria.** Chart and table show identical real values.

**Deliverables.** pcw-frontend#158

**Blocker explanation.** Waiting for the FY2025 sample ESG dataset from PepsiCo (Nadia Farouk), due 27 Nov. Nadia expects it by 15 Dec (CMT-013). Alex Morgan shared the phase-behind-plan alert with the client.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-21 | To Do | Alex Morgan | Task created |
| 2026-10-26 | In Progress | Michael Brown | Work started |
| 2026-11-27 | Blocked | Michael Brown | Waiting for the FY2025 sample ESG dataset from PepsiCo (Nadia Farouk), due 27 Nov. Nadia expects it by 15 Dec (CMT-013). Alex Morgan shared the phase-behind-plan alert with the client. |

**Comments**

| ID | Date | Author | Visibility | Comment | Reply to |
|---|---|---|---|---|---|
| CMT-011 | 2026-11-27 | Michael Brown (IBM) | Internal | Blocked: chart component is ready but cannot be finished or tested without the FY2025 sample dataset. |  |

---

### PCW-T081 - Report library with year filter and PDF metadata

| Field | Value |
|---|---|
| Task ID | PCW-T081 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Corporate Information |
| Module | SUST - Sustainability |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | In Progress |
| Start | 2026-11-23 |
| Due | 2026-12-11 |
| Completed | - |
| Estimated effort | 16 h |
| Actual effort | 10 h |
| Dependencies | None |
| Requirements | FR-SUST-03 |
| Created | 2026-11-18 |
| Last updated | 2026-11-23 |

**Description.** List reports with year filter and file details.

**Acceptance criteria.** Year filter works; each PDF shows size and date.

**Deliverables.** pcw-frontend#161

**Progress update.** Library list and year filter work; adding PDF size and page count from CMS metadata. Pull request opened for early review.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-18 | To Do | Alex Morgan | Task created |
| 2026-11-23 | In Progress | Olivia Martin | Work started |

---

### PCW-T082 - Metric source and reporting-year footnotes

| Field | Value |
|---|---|
| Task ID | PCW-T082 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Corporate Information |
| Module | SUST - Sustainability |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Michael Brown |
| Reviewer / approver | Sarah Johnson |
| Priority | Medium |
| Status | Not Started |
| Start | 2026-12-14 |
| Due | 2026-12-18 |
| Completed | - |
| Estimated effort | 8 h |
| Actual effort | 0 h |
| Dependencies | PCW-T080 |
| Requirements | FR-SUST-04 |
| Created | 2026-12-04 |
| Last updated | 2026-12-04 |

**Description.** Footnote component driven by API source fields.

**Acceptance criteria.** No metric renders without a footnote.

**Deliverables.** SourceFootnote component

**Plan.** Starts when real metric data is available.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-12-04 | Not Started | Alex Morgan | Task created |

---
