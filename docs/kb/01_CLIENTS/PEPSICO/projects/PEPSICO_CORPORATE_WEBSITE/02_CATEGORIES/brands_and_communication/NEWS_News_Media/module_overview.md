# News & Media (NEWS): Module Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module ID | NEWS |
| Category | CAT-02 Brands & Communication |
| Owner | Daniel Thomas |
| Priority | High |
| Current phase | Testing (In Progress) |
| Overall progress (phases 1-6) | 70.8% |
| Maintenance health | Not started |
| Release | REL-R2 (2027-01-25, Planned) |
| Client approver(s) | Marcus Reed |
| Depends on | CMS (Content Management System) |
| Depended on by | SRCH (Search) |

## Description
Press release listing and articles, media kit downloads, RSS feed and press contact details.

## Purpose
Give journalists timely news and ready-to-use media resources.

## Scope
**In:** News listing with topic and year filters; Article page with share links and related articles; Media kit downloads with usage terms; RSS 2.0 feed; Press contact block.

**Out:** Live blog; Video hosting (embeds only).

## Phases (each module has its own seven phases)
| Phase | Status | Progress | Planned | Actual | Flag |
|---|---|---|---|---|---|
| P1 Planning | Completed | 100.0% | 06-08 to 06-19 | 06-08 to 06-19 |  |
| P2 Analysis (Requirements Gathering) | Completed | 100.0% | 06-22 to 07-24 | 06-22 to 07-24 |  |
| P3 Design | Completed | 100.0% | 07-27 to 09-04 | 07-27 to 09-04 |  |
| P4 Development (Implementation) | Completed | 100.0% | 09-07 to 11-13 | 09-07 to 11-13 |  |
| P5 Testing | In Progress | 25.0% | 11-16 to 12-18 | - |  |
| P6 Deployment | Not Started | 0.0% | 2027-01-18 to 2027-01-25 | - |  |
| P7 Maintenance | Not Started | - | 2027-01-25 to 2027-05-31 | - |  |

## Task distribution
| Status | Tasks |
|---|---|
| To Do | 1 |
| In Progress | 2 |
| Completed | 4 |

Total 7 tasks, estimated 141 h, actual 133 h.

## Pending approvals
_None._

## Open alerts
| Alert | Rule | Severity | State | Message |
|---|---|---|---|---|
| AL-005 | REQUIREMENT_WITHOUT_TEST | Medium | Assigned | FR-NEWS-05 has no linked test case while News & Media is in Testing. |

## Milestones and deadlines
| Item | Date |
|---|---|
| Testing planned end | 2026-12-18 |
| Deployment planned end | 2027-01-25 |
| Release REL-R2 | 2027-01-25 |

## Recent activity
| Date | Type | Actor | Event | Visibility |
|---|---|---|---|---|
| 2026-12-09 | Alert | Alex Morgan | AL-005 REQUIREMENT_WITHOUT_TEST on FR-NEWS-05: Assigned | Internal |
| 2026-12-08 | Task | Daniel Thomas | Fix RSS pubDate time zone defect (DEF-NEWS-02): In Progress. | Internal |
| 2026-12-08 | Comment | Ethan Davis | On NEWS-P5: RSS pubDate is written in server local time without an offset; feed validators reject it. | Internal |
| 2026-12-03 | Task | Alex Morgan | Fix RSS pubDate time zone defect (DEF-NEWS-02): To Do. | Internal |
| 2026-11-17 | Task | Alex Morgan | Add test case for press contact block (FR-NEWS-05): To Do. | Internal |
| 2026-11-17 | Alert | Rule engine | AL-005 REQUIREMENT_WITHOUT_TEST on FR-NEWS-05: Raised | Internal |
| 2026-11-16 | Task | Ethan Davis | Write and execute News & Media test cases: In Progress. | Internal |
| 2026-11-16 | Phase | Alex Morgan | News & Media / Testing: In Progress. Phase started | Internal |

## Documents
| ID | Title | Phase | Version |
|---|---|---|---|
| DOC-NEWS-P1-01 | News & Media Scope and Plan | Planning | 1.0 |
| DOC-NEWS-P2-01 | News & Media Requirements Specification | Analysis (Requirements Gathering) | 1.0 |
| DOC-NEWS-P3-01 | News & Media Design Specification | Design | 1.0 |
| DOC-NEWS-P4-01 | News & Media Implementation Notes and Code Review Record | Development (Implementation) | 1.0 |
| DOC-NEWS-P5-01 | News & Media Test Plan, Cases and Results | Testing | 0.5 |
