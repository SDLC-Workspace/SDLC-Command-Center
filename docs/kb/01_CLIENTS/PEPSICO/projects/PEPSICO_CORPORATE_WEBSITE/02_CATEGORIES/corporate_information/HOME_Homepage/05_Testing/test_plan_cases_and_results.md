# Homepage Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-HOME-P5-01 |
| Module | HOME - Homepage |
| Phase | Testing |
| Version | 1.0 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-10-12 |
| Last updated | 2026-11-06 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-QA-001, PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-10-12 | Sophia Taylor | First draft |
| 0.9 | 2026-10-19 | Sophia Taylor | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-11-06 | Sophia Taylor | Approved |


## Test plan
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-01, NFR-02, NFR-03, NFR-07). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-HOME-01 | Hero renders slides and CTA | Functional | FR-HOME-01 | Ethan Davis | 2026-10-14 | Pass |
| TC-HOME-02 | CMS hero change live within 5 minutes | Integration | FR-HOME-01 | Ethan Davis | 2026-10-17 | Pass |
| TC-HOME-03 | Brand strip links and order | Functional | FR-HOME-02 | Ethan Davis | 2026-10-20 | Pass |
| TC-HOME-04 | News teaser order and status filter | Functional | FR-HOME-03 | Ethan Davis | 2026-10-23 | Pass |
| TC-HOME-05 | Impact tiles from CMS | Functional | FR-HOME-04 | Ethan Davis | 2026-10-26 | Pass |
| TC-HOME-06 | Responsive layouts 360/768/1440 px | Responsive | FR-HOME-01, FR-HOME-02, FR-HOME-03, FR-HOME-04 | Ethan Davis | 2026-10-29 | Pass |
| TC-HOME-07 | Automated and manual accessibility check | Accessibility | FR-HOME-01, FR-HOME-02, FR-HOME-03, FR-HOME-04 | Sophia Taylor | 2026-11-01 | Pass |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-HOME-03 | Hero video autoplays without pause control (WCAG 2.2.2) | High | P1 | Closed | TC-HOME-07 | Sophia Taylor | Michael Brown | 2026-10-15 | 2026-10-20 |
| DEF-HOME-01 | Hero CTA overlaps headline at 768 px | Medium | P2 | Closed | TC-HOME-06 | Ethan Davis | Michael Brown | 2026-10-14 | 2026-10-16 |
| DEF-HOME-02 | Spacing between brand strip and news teaser too small on mobile | Low | P3 | Closed | TC-HOME-06 | Ethan Davis | Olivia Martin | 2026-10-14 | 2026-10-15 |

## Results summary
7 test cases: 7 passed, 0 failed, 0 not run. 3 defects logged, 3 closed, open Critical/High: none.

## QA position
Test plan approved by Sophia Taylor; client UAT approved (see phase approvals).
