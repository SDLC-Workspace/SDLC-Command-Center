# Content Management System Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P5-01 |
| Module | CMS - Content Management System |
| Phase | Testing |
| Version | 1.0 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-09-28 |
| Last updated | 2026-10-30 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-QA-001, PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-09-28 | Sophia Taylor | First draft |
| 0.9 | 2026-10-05 | Sophia Taylor | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-10-30 | Sophia Taylor | Approved |


## Test plan
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-05, NFR-07, NFR-08). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-CMS-01 | Create, edit and fetch each content type | Functional | FR-CMS-01 | Ethan Davis | 2026-09-30 | Pass |
| TC-CMS-02 | Workflow transitions and role checks | Functional | FR-CMS-02 | Ethan Davis | 2026-10-03 | Pass |
| TC-CMS-03 | Scheduled publish within 5 minutes | Functional | FR-CMS-02 | Ethan Davis | 2026-10-06 | Pass |
| TC-CMS-04 | Alt text required on upload | Functional | FR-CMS-03 | Ethan Davis | 2026-10-09 | Pass |
| TC-CMS-05 | Rendition sizes generated | Functional | FR-CMS-03 | Ethan Davis | 2026-10-12 | Pass |
| TC-CMS-06 | Version rollback | Functional | FR-CMS-04 | Ethan Davis | 2026-10-15 | Pass |
| TC-CMS-07 | Preview link expiry | Security | FR-CMS-05 | Grace Miller | 2026-10-18 | Pass |
| TC-CMS-08 | Admin surface penetration test | Security | FR-CMS-02, FR-CMS-05 | Grace Miller | 2026-10-21 | Pass |
| TC-CMS-09 | Valid SSO sign-in | Functional | FR-CMS-06 | Ethan Davis | 2026-10-24 | Pass |
| TC-CMS-10 | Tampered assertion rejected | Security | FR-CMS-06 | Grace Miller | 2026-10-27 | Pass |
| TC-CMS-11 | Role permission matrix | Functional | FR-CMS-07 | Ethan Davis | 2026-09-28 | Pass |
| TC-CMS-12 | Missing MFA claim rejected | Security | FR-CMS-08 | Grace Miller | 2026-10-01 | Pass |
| TC-CMS-13 | Idle timeout at 30 minutes | Functional | FR-CMS-09 | Ethan Davis | 2026-10-04 | Pass |
| TC-CMS-14 | Audit log filter and export | Functional | FR-CMS-10 | Ethan Davis | 2026-10-07 | Pass |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-CMS-02 | Preview link still worked 2 minutes after expiry (cache) | High | P1 | Closed | TC-CMS-07 | Grace Miller | Daniel Thomas | 2026-10-14 | 2026-10-16 |
| DEF-CMS-04 | Publisher could delete media assets (should be Admin only) | High | P1 | Closed | TC-CMS-11 | Ethan Davis | Olivia Martin | 2026-10-02 | 2026-10-06 |
| DEF-CMS-01 | Scheduled item published 1 minute early due to timezone rounding | Medium | P2 | Closed | TC-CMS-03 | Ethan Davis | Daniel Thomas | 2026-10-08 | 2026-10-12 |
| DEF-CMS-03 | Rollback did not restore media references | Medium | P2 | Closed | TC-CMS-06 | Ethan Davis | Olivia Martin | 2026-10-19 | 2026-10-22 |
| DEF-CMS-05 | Audit CSV export missing time zone | Low | P3 | Closed | TC-CMS-14 | Ethan Davis | James Anderson | 2026-10-08 | 2026-10-09 |

## Results summary
14 test cases: 14 passed, 0 failed, 0 not run. 5 defects logged, 5 closed, open Critical/High: none.

## QA position
Test plan approved by Sophia Taylor; client UAT approved (see phase approvals).
