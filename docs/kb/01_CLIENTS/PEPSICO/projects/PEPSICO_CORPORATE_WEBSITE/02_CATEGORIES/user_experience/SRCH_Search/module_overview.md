# Search (SRCH): Module Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module ID | SRCH |
| Category | CAT-03 User Experience |
| Owner | Olivia Martin |
| Priority | Medium |
| Current phase | Design (Under Review) |
| Overall progress (phases 1-6) | 45.8% |
| Maintenance health | Not started |
| Release | REL-R3 (2027-02-22, Planned) |
| Client approver(s) | Laura Bennett |
| Depends on | CMS (Content Management System), API (API Integration), NEWS (News & Media), PROD (Product Listing & Details) |
| Depended on by | None |

## Description
Site-wide search across pages, brands and news with typo tolerance and editor analytics.

## Purpose
Help visitors find content quickly and show editors what people look for.

## Scope
**In:** Header search box with suggestions; Results grouped by type; Typo tolerance; Filters by type and date; Zero-results suggestions; Search analytics for editors.

**Out:** Search of external investor site; Voice search.

## Phases (each module has its own seven phases)
| Phase | Status | Progress | Planned | Actual | Flag |
|---|---|---|---|---|---|
| P1 Planning | Completed | 100.0% | 07-06 to 07-17 | 07-06 to 07-17 |  |
| P2 Analysis (Requirements Gathering) | Completed | 100.0% | 07-20 to 08-28 | 07-20 to 08-28 |  |
| P3 Design | Under Review | 75.0% | 08-31 to 12-04 | - | Delayed |
| P4 Development (Implementation) | In Progress | 0.0% | 12-07 to 2027-01-29 | - |  |
| P5 Testing | Not Started | 0.0% | 2027-02-01 to 2027-02-12 | - |  |
| P6 Deployment | Not Started | 0.0% | 2027-02-15 to 2027-02-22 | - |  |
| P7 Maintenance | Not Started | - | 2027-02-22 to 2027-05-31 | - |  |

## Task distribution
| Status | Tasks |
|---|---|
| In Progress | 1 |
| Completed | 3 |

Total 4 tasks, estimated 92 h, actual 92 h.

## Pending approvals
| ID | Phase | Approver | Requested |
|---|---|---|---|
| APR-SRCH-04 | Design | Laura Bennett | 2026-12-02 |

## Open alerts
| Alert | Rule | Severity | State | Message |
|---|---|---|---|---|
| AL-007 | PHASE_BEHIND_PLAN | Medium | Snoozed | Search Design was planned to finish on 2026-12-04; it is 7 days past plan with 3 of 4 exit criteria met (status Under Review). |

## Milestones and deadlines
| Item | Date |
|---|---|
| Design planned end | 2026-12-04 |
| Development (Implementation) planned end | 2027-01-29 |
| Testing planned end | 2027-02-12 |
| Release REL-R3 | 2027-02-22 |

## Recent activity
| Date | Type | Actor | Event | Visibility |
|---|---|---|---|---|
| 2026-12-10 | Comment | Laura Bennett | On SRCH-P3: I will review the search design on Monday 14 Dec. | Client-visible |
| 2026-12-10 | Alert | Alex Morgan | AL-007 PHASE_BEHIND_PLAN on SRCH-P3: Snoozed until 2026-12-14 | Internal |
| 2026-12-08 | Decision | Alex Morgan | DEC-11: Start a Search indexing spike before Search Design approval (soft-gating overlap accepted). | Internal |
| 2026-12-08 | Comment | Alex Morgan | On SRCH-P4: Starting the indexing spike before design approval. Overlap warning accepted; spike is infrastructure only. | Internal |
| 2026-12-07 | Phase | Alex Morgan | Search / Development (Implementation): In Progress. Phase started | Internal |
| 2026-12-07 | Task | Daniel Thomas | Spike: index CMS content into OpenSearch: In Progress. | Internal |
| 2026-12-07 | Alert | Alex Morgan | AL-007 PHASE_BEHIND_PLAN on SRCH-P3: Acknowledged | Internal |
| 2026-12-05 | Alert | Rule engine | AL-007 PHASE_BEHIND_PLAN on SRCH-P3: Raised | Internal |

## Documents
| ID | Title | Phase | Version |
|---|---|---|---|
| DOC-SRCH-P1-01 | Search Scope and Plan | Planning | 1.0 |
| DOC-SRCH-P2-01 | Search Requirements Specification | Analysis (Requirements Gathering) | 1.0 |
| DOC-SRCH-P3-01 | Search Design Specification | Design | 0.9 |
| DOC-SRCH-P4-01 | Search Implementation Notes and Code Review Record | Development (Implementation) | 0.5 |
