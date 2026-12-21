# Sustainability (SUST): Module Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module ID | SUST |
| Category | CAT-01 Corporate Information |
| Owner | Olivia Martin |
| Priority | High |
| Current phase | Development (Implementation) (Blocked) |
| Overall progress (phases 1-6) | 54.2% |
| Maintenance health | Not started |
| Release | REL-R2 (2027-01-25, Planned) |
| Client approver(s) | Laura Bennett |
| Depends on | CMS (Content Management System), API (API Integration) |
| Depended on by | None |

## Description
Sustainability goals by pillar, progress metrics with sources and a library of sustainability reports.

## Purpose
Make progress transparent and verifiable for investors, NGOs and the public.

## Scope
**In:** Pillar overview pages (Agriculture, Water, Packaging, Climate); Metrics charts with accessible data tables; Report library with year filter; Source and reporting-year footnotes on every metric.

**Out:** Producing the ESG data (PepsiCo reporting team); Interactive scenario tools.

## Phases (each module has its own seven phases)
| Phase | Status | Progress | Planned | Actual | Flag |
|---|---|---|---|---|---|
| P1 Planning | Completed | 100.0% | 06-22 to 07-03 | 06-22 to 07-03 |  |
| P2 Analysis (Requirements Gathering) | Completed | 100.0% | 07-06 to 08-07 | 07-06 to 08-07 |  |
| P3 Design | Completed | 100.0% | 08-10 to 09-25 | 08-10 to 09-25 |  |
| P4 Development (Implementation) | Blocked | 25.0% | 09-28 to 12-04 | - | Delayed |
| P5 Testing | Not Started | 0.0% | 2027-01-04 to 2027-01-15 | - |  |
| P6 Deployment | Not Started | 0.0% | 2027-01-18 to 2027-01-25 | - |  |
| P7 Maintenance | Not Started | - | 2027-01-25 to 2027-05-31 | - |  |

## Task distribution
| Status | Tasks |
|---|---|
| Not Started | 1 |
| In Progress | 1 |
| Blocked | 1 |
| Completed | 2 |

Total 5 tasks, estimated 112 h, actual 76 h.

## Pending approvals
_None._

## Open alerts
| Alert | Rule | Severity | State | Message |
|---|---|---|---|---|
| AL-004 | PHASE_BEHIND_PLAN | High | Assigned | Sustainability Development (Implementation) was planned to finish on 2026-12-04; it is 7 days past plan with 1 of 4 exit criteria met (status Blocked). |

## Milestones and deadlines
| Item | Date |
|---|---|
| Development (Implementation) planned end | 2026-12-04 |
| Testing planned end | 2027-01-15 |
| Deployment planned end | 2027-01-25 |
| Release REL-R2 | 2027-01-25 |

## Recent activity
| Date | Type | Actor | Event | Visibility |
|---|---|---|---|---|
| 2026-12-07 | Alert | Alex Morgan | AL-004 PHASE_BEHIND_PLAN on SUST-P4: Shared with client | Client-visible |
| 2026-12-07 | Alert | Alex Morgan | AL-004 PHASE_BEHIND_PLAN on SUST-P4: Assigned | Internal |
| 2026-12-05 | Alert | Rule engine | AL-004 PHASE_BEHIND_PLAN on SUST-P4: Raised | Internal |
| 2026-12-04 | Task | Alex Morgan | Metric source and reporting-year footnotes: Not Started. | Internal |
| 2026-12-01 | Comment | Nadia Farouk | On SUST-P4: Finance review of the figures is taking longer than planned. Expected by 15 Dec. | Client-visible |
| 2026-11-27 | Phase | Alex Morgan | Sustainability / Development (Implementation): Blocked. Blocked by an external dependency (see blocked task) | Internal |
| 2026-11-27 | Task | Michael Brown | Metrics charts with accessible data tables: Blocked. Waiting for the FY2025 sample ESG dataset from PepsiCo (Nadia Farouk), due 27 Nov. Nadia expects it by 15 Dec (CMT-013). Alex Morgan shared the phase-behind-plan alert with the client. | Internal |
| 2026-11-27 | Comment | Alex Morgan | On SUST-P4: We are still waiting for the FY2025 metric dataset. Without it the charts cannot be completed and Development will slip past 4 Dec. | Client-visible |

## Documents
| ID | Title | Phase | Version |
|---|---|---|---|
| DOC-SUST-P1-01 | Sustainability Scope and Plan | Planning | 1.0 |
| DOC-SUST-P2-01 | Sustainability Requirements Specification | Analysis (Requirements Gathering) | 1.0 |
| DOC-SUST-P3-01 | Sustainability Design Specification | Design | 1.0 |
| DOC-SUST-P4-01 | Sustainability Implementation Notes and Code Review Record | Development (Implementation) | 0.5 |
