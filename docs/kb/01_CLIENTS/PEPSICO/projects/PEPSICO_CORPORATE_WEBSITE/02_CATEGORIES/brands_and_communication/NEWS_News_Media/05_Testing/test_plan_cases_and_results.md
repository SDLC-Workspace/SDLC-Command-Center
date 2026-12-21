# News & Media Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NEWS-P5-01 |
| Module | NEWS - News & Media |
| Phase | Testing |
| Version | 0.5 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-11-16 |
| Last updated | 2026-12-10 |
| Approval status | Draft; not yet submitted for approval |
| Project-level documents referenced | PCW-QA-001, PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-16 | Sophia Taylor | First draft |


## Test plan
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-01, NFR-02, NFR-07). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-NEWS-01 | News filters and ordering | Functional | FR-NEWS-01 | Ethan Davis | 2026-11-18 | Pass |
| TC-NEWS-02 | Article share links and related articles | Functional | FR-NEWS-02 | Ethan Davis | 2026-11-21 | Pass |
| TC-NEWS-03 | Media kit usage-terms gate | Functional | FR-NEWS-03 | Ethan Davis | 2026-11-24 | Fail |
| TC-NEWS-04 | RSS feed validates | Functional | FR-NEWS-04 | Ethan Davis | 2026-11-27 | Fail |
| TC-NEWS-05 | Accessibility and responsive check of news templates | Accessibility | FR-NEWS-01, FR-NEWS-02 | Sophia Taylor | 2026-11-30 | Pass |
| TC-NEWS-06 | Media kit file integrity (checksums) | Functional | FR-NEWS-03 | Ethan Davis | - | Not Run |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-NEWS-02 | RSS pubDate written without time zone offset; validators reject the feed | High | P1 | In Progress | TC-NEWS-04 | Ethan Davis | Daniel Thomas | 2026-12-07 | - |
| DEF-NEWS-01 | Media kit download starts before usage terms are acknowledged (keyboard path) | Medium | P2 | Open | TC-NEWS-03 | Ethan Davis | Olivia Martin | 2026-12-02 | - |
| DEF-NEWS-03 | Share link copy button silent on Safari | Low | P3 | Closed | TC-NEWS-02 | Ethan Davis | Michael Brown | 2026-11-24 | 2026-11-30 |

## Results summary
6 test cases: 3 passed, 2 failed, 1 not run. 3 defects logged, 1 closed, open Critical/High: DEF-NEWS-02.

Requirements without a linked test case: FR-NEWS-05.

## QA position
Test plan approved by Sophia Taylor; execution in progress; UAT not yet requested.
