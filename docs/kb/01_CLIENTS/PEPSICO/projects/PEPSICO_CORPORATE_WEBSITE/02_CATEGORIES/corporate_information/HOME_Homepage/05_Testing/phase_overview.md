# Homepage - Testing: Phase Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module | HOME - Homepage |
| Phase | P5 Testing |
| Status | Completed |
| Derived flags | None |
| Progress | 100.0% |
| Planned | 2026-10-12 to 2026-11-06 |
| Actual | 2026-10-12 to 2026-11-06 |
| Approval rule (D-10) | Client approval (UAT) |

## Objective
Verify the module meets its requirements and works reliably.

## Exit criteria
- [x] Test plan approved by the QA Lead
- [x] Every requirement has a passing test
- [x] No open Critical or High defects
- [x] Client UAT approval

## Approvals
| ID | Type | Approver | Action | Requested | Decided | Note |
|---|---|---|---|---|---|---|
| APR-HOME-06 | Client approval | Laura Bennett | Approved | 2026-11-05 | 2026-11-06 | UAT approved. |

## Tasks
| Task | Title | Assignee | Reviewer | Status | Due | Completed |
|---|---|---|---|---|---|---|
| PCW-T032 | Validate homepage responsiveness | Ethan Davis | Sophia Taylor | Completed | 2026-10-23 | 2026-10-22 |
| PCW-T033 | Accessibility audit of homepage (WCAG 2.1 AA) | Sophia Taylor | Alex Morgan | Completed | 2026-10-30 | 2026-10-29 |

Task file with full records: 04_TASKS/HOME_tasks.md

## Documents
| ID | Title | Version | Approval status | File |
|---|---|---|---|---|
| DOC-HOME-P5-01 | Homepage Test Plan, Cases and Results | 1.0 | Approved (see phase approvals) | test_plan_cases_and_results.md |

## Dependencies
Module dependencies: NAV (Global Navigation): Completed in this phase; CMS (Content Management System): Completed in this phase.

## Comments and review feedback
| ID | Date | Author | Visibility | Comment | Reply to |
|---|---|---|---|---|---|
| CMT-008 | 2026-10-15 | Ethan Davis (IBM) | Internal | Hero video autoplays without a pause control, which fails WCAG 2.2.2. Logged DEF-HOME-03 as High. |  |
| CMT-010 | 2026-11-12 | Sophia Taylor (IBM) | Internal | QA recommends GO for R1: 100% of R1 test cases passed, all defects closed. |  |

## Status history
| Date | Status | Note |
|---|---|---|
| 2026-10-12 | In Progress | Phase started |
| 2026-11-05 | Under Review | Submitted for approval |
| 2026-11-06 | Completed | Exit criteria met and approval recorded |
