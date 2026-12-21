# Content Management System Maintenance Report

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P7-01 |
| Module | CMS - Content Management System |
| Phase | Maintenance |
| Version | 1.0 |
| Author | Daniel Thomas |
| Reviewer | Alex Morgan |
| Created | 2026-11-16 |
| Last updated | 2026-12-10 |
| Approval status | Living document, reviewed monthly |
| Project-level documents referenced | PCW-REL-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-16 | Daniel Thomas | First draft |


## Health
**Attention** (3 of 4 maintenance checks met). Maintenance is reported as health, not a percentage.

## Service-level objectives since release
| Objective | Target | Actual |
|---|---|---|
| Availability | 99.9% | 99.95% |
| Publish latency p95 | 5 min | 6.8 min (breach) |
| Editor sign-in success | 99.5% | 99.7% |

## Incidents
| ID | Date | Severity | Title | Status | Detail |
|---|---|---|---|---|---|
| INC-CMS-01 | 2026-12-04 | P3 | Scheduled publishing up to 9 minutes late | Investigating | Three scheduled items went live 6-9 minutes late. Workaround: publish manually. Fix in T010. |

## Maintenance and change requests
| ID | Raised | By | Request | Status | Triaged |
|---|---|---|---|---|---|
| MR-CMS-01 | 2026-11-25 | Kevin Ortiz | Report of images missing meaningful alt text | Triaged - on hold until iteration 2 is prioritised | 2026-11-27 |
| MR-CMS-02 | 2026-12-01 | Grace Miller | Apply framework security release to admin service | Completed 2026-12-03 | 2026-12-01 |

## Maintenance schedule
Monthly patch window: first Tuesday, 06:00-07:00 ET (next 2027-01-05). Quarterly access review with Hannah Lee (next 2027-01-15). Break-glass test due 2027-02-10.
