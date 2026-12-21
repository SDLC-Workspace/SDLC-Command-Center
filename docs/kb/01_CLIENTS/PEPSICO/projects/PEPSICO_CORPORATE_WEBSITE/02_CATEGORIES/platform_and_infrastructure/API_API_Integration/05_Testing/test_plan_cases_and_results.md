# API Integration Test Plan, Cases and Results

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-API-P5-01 |
| Module | API - API Integration |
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
Scope: all functional requirements of this module plus applicable non-functional requirements (NFR-01, NFR-05, NFR-08). Approach and levels follow PCW-QA-001. Environments: staging with production-like data. Tools: manual execution, automated axe checks, contract tests, load tests where listed. Entry: build passing on main. Exit: every requirement passes, no open Critical/High defects, client UAT approval.

## Test cases and results
| ID | Title | Type | Requirements | Tester | Executed | Result |
|---|---|---|---|---|---|---|
| TC-API-01 | Page endpoints return complete blocks | Integration | FR-API-01 | Ethan Davis | 2026-11-18 | Pass |
| TC-API-02 | Product feed ingestion with quarantine | Integration | FR-API-02 | Ethan Davis | 2026-11-21 | Fail |
| TC-API-03 | ESG metrics with sources | Integration | FR-API-03 | Ethan Davis | 2026-11-24 | Pass |
| TC-API-04 | Contact submission validation and forwarding | Integration | FR-API-04 | Ethan Davis | 2026-11-27 | Pass |
| TC-API-05 | Cache hit ratio and 429 on rate limit | Performance | FR-API-05 | Noah Wilson | 2026-11-30 | Pass |
| TC-API-06 | Load test p95 under 300 ms at 200 req/s | Performance | FR-API-01 | Noah Wilson | 2026-12-03 | Pass |
| TC-API-07 | API security test (auth, injection, rate limit) | Security | FR-API-04, FR-API-05 | Grace Miller | 2026-12-06 | Pass |
| TC-API-08 | Consumer contract tests for product pages | Contract | FR-API-02 | Ethan Davis | - | Not Run |

## Defects
| ID | Title | Severity | Priority | Status | Test case | Reported by | Assigned to | Found | Fixed |
|---|---|---|---|---|---|---|---|---|---|
| DEF-API-01 | Feed import rejects files that start with a UTF-8 byte-order mark | Medium | P2 | In Progress | TC-API-02 | Ethan Davis | James Anderson | 2026-12-04 | - |
| DEF-API-02 | 429 response missing Retry-After header | Low | P3 | Closed | TC-API-05 | Noah Wilson | Noah Wilson | 2026-11-20 | 2026-11-23 |

## Results summary
8 test cases: 6 passed, 1 failed, 1 not run. 2 defects logged, 1 closed, open Critical/High: none.

## QA position
Test plan approved by Sophia Taylor; execution in progress; UAT not yet requested.
