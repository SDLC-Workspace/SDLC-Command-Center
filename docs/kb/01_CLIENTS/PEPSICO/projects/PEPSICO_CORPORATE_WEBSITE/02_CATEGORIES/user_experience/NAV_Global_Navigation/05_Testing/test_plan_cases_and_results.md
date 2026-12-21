# Global Navigation Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NAV-P5-01 |
| Module | NAV - Global Navigation |
| Phase | Testing |
| Version | 1.0 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-10-05 |
| Last updated | 2026-10-30 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-QA-001, PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-10-05 | Sophia Taylor | First draft |
| 0.9 | 2026-10-12 | Sophia Taylor | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-10-30 | Sophia Taylor | Approved |


## Test plan
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-01, NFR-02, NFR-03). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-NAV-01 | Menu renders CMS structure | Functional | FR-NAV-01 | Ethan Davis | 2026-10-07 | Pass |
| TC-NAV-02 | Drawer focus trap and Escape | Accessibility | FR-NAV-02 | Sophia Taylor | 2026-10-10 | Pass |
| TC-NAV-03 | Footer links on all templates | Functional | FR-NAV-03 | Ethan Davis | 2026-10-13 | Pass |
| TC-NAV-04 | Skip link first in tab order | Accessibility | FR-NAV-04 | Sophia Taylor | 2026-10-16 | Pass |
| TC-NAV-05 | Breadcrumb trail correctness | Functional | FR-NAV-05 | Ethan Davis | 2026-10-19 | Pass |
| TC-NAV-06 | Cross-browser check (8 browser/OS pairs) | Compatibility | FR-NAV-01, FR-NAV-02 | Ethan Davis | 2026-10-22 | Pass |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-NAV-01 | Mega menu closes when moving pointer diagonally | Medium | P2 | Closed | TC-NAV-01 | Ethan Davis | Michael Brown | 2026-10-09 | 2026-10-13 |
| DEF-NAV-02 | Drawer scroll locked on iOS after rotation | Medium | P2 | Closed | TC-NAV-02 | Sophia Taylor | Michael Brown | 2026-10-14 | 2026-10-19 |

## Results summary
6 test cases: 6 passed, 0 failed, 0 not run. 2 defects logged, 2 closed, open Critical/High: none.

## QA position
Test plan approved by Sophia Taylor; client UAT approved (see phase approvals).
