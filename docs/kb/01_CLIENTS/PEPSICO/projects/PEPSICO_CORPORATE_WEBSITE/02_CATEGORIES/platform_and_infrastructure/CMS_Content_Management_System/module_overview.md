# Content Management System (CMS): Module Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module ID | CMS |
| Category | CAT-04 Platform & Infrastructure |
| Owner | Daniel Thomas |
| Priority | Critical |
| Current phase | Maintenance (In Progress) |
| Overall progress (phases 1-6) | 100.0% |
| Maintenance health | Attention |
| Release | REL-R1 (2026-11-16, Released) |
| Client approver(s) | Laura Bennett, Hannah Lee (multi-approver for Analysis and Testing) |
| Depends on | None |
| Depended on by | HOME (Homepage), ABOUT (About PepsiCo), SUST (Sustainability), PROD (Product Listing & Details), NEWS (News & Media), NAV (Global Navigation), SRCH (Search), API (API Integration) |

## Description
Headless CMS that PepsiCo editors use to create, review, schedule and publish all website content, including editor sign-in through PepsiCo's identity provider, role-based access and an admin audit log (the former Authentication & Admin scope, merged into this module).

## Purpose
Let non-technical editors publish accurate content without developers, while making sure only approved people can change content and every privileged action is traceable.

## Scope
**In:** Content types for every page module; Draft, review and publish workflow with scheduling; Media library with mandatory alt text; Version history and rollback; Preview links for unpublished content; SAML 2.0 single sign-on with MFA; Four editor roles; Idle session timeout; Admin audit log.

**Out:** Translation workflow (single-language site); Digital asset management beyond the website; Public visitor accounts; Editor training videos (PepsiCo to produce).

## Phases (each module has its own seven phases)
| Phase | Status | Progress | Planned | Actual | Flag |
|---|---|---|---|---|---|
| P1 Planning | Completed | 100.0% | 05-18 to 05-29 | 05-18 to 05-29 |  |
| P2 Analysis (Requirements Gathering) | Completed | 100.0% | 06-01 to 06-19 | 06-01 to 06-19 |  |
| P3 Design | Completed | 100.0% | 06-22 to 07-24 | 06-22 to 07-24 |  |
| P4 Development (Implementation) | Completed | 100.0% | 07-27 to 09-25 | 07-27 to 09-25 |  |
| P5 Testing | Completed | 100.0% | 09-28 to 10-30 | 09-28 to 10-30 |  |
| P6 Deployment | Completed | 100.0% | 11-02 to 11-16 | 11-02 to 11-16 |  |
| P7 Maintenance | In Progress | Attention | 11-16 to 2027-05-31 | - |  |

## Task distribution
| Status | Tasks |
|---|---|
| In Progress | 1 |
| Completed | 16 |
| On Hold | 1 |

Total 18 tasks, estimated 592 h, actual 581 h.

## Pending approvals
_None._

## Open alerts
_None._

## Milestones and deadlines
| Item | Date |
|---|---|
| Release REL-R1 | 2026-11-16 |

## Recent activity
| Date | Type | Actor | Event | Visibility |
|---|---|---|---|---|
| 2026-12-07 | Task | Daniel Thomas | Investigate scheduled-publishing delay (INC-CMS-01): In Progress. | Internal |
| 2026-12-05 | Comment | Daniel Thomas | On CMS-P7: INC-CMS-01: scheduler polls every 5 minutes and a long publish transaction holds a row lock; together they explain delays of up to 9 minutes. | Internal |
| 2026-12-04 | Incident | Noah Wilson | INC-CMS-01 (P3): Scheduled publishing up to 9 minutes late | Internal |
| 2026-12-02 | Task | Alex Morgan | Investigate scheduled-publishing delay (INC-CMS-01): To Do. | Internal |
| 2026-12-01 | Maintenance request | Grace Miller | MR-CMS-02: Apply framework security release to admin service | Internal |
| 2026-11-27 | Task | Alex Morgan | Bulk alt-text report for editors (MR-CMS-01): On Hold. | Internal |
| 2026-11-27 | Task | Alex Morgan | Bulk alt-text report for editors (MR-CMS-01): To Do. | Internal |
| 2026-11-25 | Maintenance request | Kevin Ortiz | MR-CMS-01: Report of images missing meaningful alt text | Client-visible |

## Documents
| ID | Title | Phase | Version |
|---|---|---|---|
| DOC-CMS-P1-01 | Content Management System Scope and Plan | Planning | 1.0 |
| DOC-CMS-P2-01 | Content Management System Requirements Specification | Analysis (Requirements Gathering) | 1.0 |
| DOC-CMS-P3-01 | Content Management System Design Specification | Design | 1.0 |
| DOC-CMS-P4-01 | Content Management System Implementation Notes and Code Review Record | Development (Implementation) | 1.0 |
| DOC-CMS-P5-01 | Content Management System Test Plan, Cases and Results | Testing | 1.0 |
| DOC-CMS-P6-01 | Content Management System Release and Deployment Record | Deployment | 1.0 |
| DOC-CMS-P7-01 | Content Management System Maintenance Report | Maintenance | 1.0 |
