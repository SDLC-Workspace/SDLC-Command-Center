# About PepsiCo Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-ABOUT-P5-01 |
| Module | ABOUT - About PepsiCo |
| Phase | Testing |
| Version | 1.0 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-11-02 |
| Last updated | 2026-11-27 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-QA-001, PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-02 | Sophia Taylor | First draft |
| 0.9 | 2026-11-09 | Sophia Taylor | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-11-27 | Sophia Taylor | Approved |


## Test plan
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-02, NFR-03, NFR-07). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-ABOUT-01 | Overview and mission editable and live in 5 minutes | Integration | FR-ABOUT-01 | Ethan Davis | 2026-11-04 | Pass |
| TC-ABOUT-02 | Timeline keyboard operation | Accessibility | FR-ABOUT-02 | Sophia Taylor | 2026-11-07 | Pass |
| TC-ABOUT-03 | Timeline decade filter | Functional | FR-ABOUT-02 | Ethan Davis | 2026-11-10 | Pass |
| TC-ABOUT-04 | Presence map and list parity | Functional | FR-ABOUT-03 | Ethan Davis | 2026-11-13 | Pass |
| TC-ABOUT-05 | Cross-links work | Functional | FR-ABOUT-04 | Ethan Davis | 2026-11-16 | Pass |
| TC-ABOUT-06 | Leadership grid grouping and wrapping | Functional | FR-ABOUT-05 | Ethan Davis | 2026-11-19 | Pass |
| TC-ABOUT-07 | Leader profile and structured data | Functional | FR-ABOUT-06 | Ethan Davis | 2026-11-22 | Pass |
| TC-ABOUT-08 | Alt text required and sort order | Functional | FR-ABOUT-07 | Ethan Davis | 2026-11-25 | Pass |
| TC-ABOUT-09 | Responsive and accessibility pass, all About templates | Accessibility | FR-ABOUT-01, FR-ABOUT-02, FR-ABOUT-03, FR-ABOUT-04, FR-ABOUT-05, FR-ABOUT-06, FR-ABOUT-07 | Sophia Taylor | 2026-11-03 | Pass |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-ABOUT-01 | History timeline arrows not reachable by keyboard | High | P1 | Closed | TC-ABOUT-02 | Sophia Taylor | Olivia Martin | 2026-11-05 | 2026-11-10 |
| DEF-ABOUT-03 | Long job titles truncated in leadership cards | Medium | P2 | Closed | TC-ABOUT-06 | Ethan Davis | Michael Brown | 2026-11-12 | 2026-11-16 |
| DEF-ABOUT-02 | Map tooltip clipped in Safari | Low | P3 | Closed | TC-ABOUT-04 | Ethan Davis | Michael Brown | 2026-11-09 | 2026-11-12 |

## Results summary
9 test cases: 9 passed, 0 failed, 0 not run. 3 defects logged, 3 closed, open Critical/High: none.

## QA position
Test plan approved by Sophia Taylor; client UAT approved (see phase approvals).
