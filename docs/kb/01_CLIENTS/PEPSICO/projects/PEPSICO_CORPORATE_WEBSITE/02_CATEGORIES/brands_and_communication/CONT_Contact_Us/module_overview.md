# Contact Us (CONT): Module Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module ID | CONT |
| Category | CAT-02 Brands & Communication |
| Owner | Daniel Thomas |
| Priority | High |
| Current phase | Analysis (Requirements Gathering) (Under Review) |
| Overall progress (phases 1-6) | 45.8% |
| Maintenance health | Not started |
| Release | REL-R3 (2027-02-22, Planned) |
| Client approver(s) | Laura Bennett, Hannah Lee (multi-approver for Analysis and Testing) |
| Depends on | API (API Integration) |
| Depended on by | None |

## Description
Enquiry form that routes visitors' messages to the right PepsiCo team, with privacy consent and spam protection.

## Purpose
Give visitors one clear channel and make sure enquiries reach the right inbox without breaching privacy rules.

## Scope
**In:** Contact form with topic routing; Server-side validation; Spam protection; Confirmation email; Consent and retention notice (CR-004); Regional routing (CR-004).

**Out:** Live chat; Telephone support lines.

## Phases (each module has its own seven phases)
| Phase | Status | Progress | Planned | Actual | Flag |
|---|---|---|---|---|---|
| P1 Planning | Completed | 100.0% | 07-06 to 07-17 | 07-06 to 07-17 |  |
| P2 Analysis (Requirements Gathering) | Under Review | 75.0% | 07-20 to 08-28 | - | Delayed |
| P3 Design | Completed | 100.0% | 08-31 to 11-20 | 08-31 to 11-20 |  |
| P4 Development (Implementation) | Not Started | 0.0% | 2027-01-04 to 2027-01-29 | - |  |
| P5 Testing | Not Started | 0.0% | 2027-02-01 to 2027-02-12 | - |  |
| P6 Deployment | Not Started | 0.0% | 2027-02-15 to 2027-02-22 | - |  |
| P7 Maintenance | Not Started | - | 2027-02-22 to 2027-05-31 | - |  |

## Task distribution
| Status | Tasks |
|---|---|
| In Progress | 1 |
| Under Review | 1 |
| Completed | 3 |

Total 5 tasks, estimated 78 h, actual 76 h.

## Pending approvals
| ID | Phase | Approver | Requested |
|---|---|---|---|
| APR-CONT-07 | Analysis (Requirements Gathering) | Laura Bennett | 2026-12-03 |
| APR-CONT-08 | Analysis (Requirements Gathering) | Hannah Lee | 2026-12-03 |

## Open alerts
| Alert | Rule | Severity | State | Message |
|---|---|---|---|---|
| AL-002 | SRS_CHANGED_AFTER_DESIGN_APPROVAL | High | Acknowledged | Contact Us SRS changed on 2 Dec after Design was approved on 20 Nov (FR-CONT-05, FR-CONT-06 added). |
| AL-006 | PHASE_BEHIND_PLAN | High | Acknowledged | Contact Us Analysis (Requirements Gathering) was planned to finish on 2026-08-28; it is 105 days past plan with 3 of 4 exit criteria met (status Under Review). |

## Milestones and deadlines
| Item | Date |
|---|---|
| Analysis (Requirements Gathering) planned end | 2026-08-28 |
| Development (Implementation) planned end | 2027-01-29 |
| Testing planned end | 2027-02-12 |
| Release REL-R3 | 2027-02-22 |

## Recent activity
| Date | Type | Actor | Event | Visibility |
|---|---|---|---|---|
| 2026-12-07 | Task | David Wilson | Impact assessment of CR-004 on the approved design: In Progress. | Internal |
| 2026-12-03 | Task | Sarah Johnson | Update SRS for consent, retention notice and regional routing (CR-004): Under Review. | Internal |
| 2026-12-03 | Comment | Sarah Johnson | On CONT-P2: SRS updated with FR-CONT-05 and FR-CONT-06 and resubmitted for approval. Design impact assessment due 15 Dec. | Client-visible |
| 2026-12-03 | Alert | Alex Morgan | AL-006 PHASE_BEHIND_PLAN on CONT-P2: Acknowledged | Internal |
| 2026-12-03 | Alert | Alex Morgan | AL-002 SRS_CHANGED_AFTER_DESIGN_APPROVAL on CONT-P2: Shared with client | Client-visible |
| 2026-12-03 | Alert | Alex Morgan | AL-002 SRS_CHANGED_AFTER_DESIGN_APPROVAL on CONT-P2: Acknowledged | Internal |
| 2026-12-02 | Task | Alex Morgan | Impact assessment of CR-004 on the approved design: To Do. | Internal |
| 2026-12-02 | Task | Sarah Johnson | Update SRS for consent, retention notice and regional routing (CR-004): In Progress. | Internal |

## Documents
| ID | Title | Phase | Version |
|---|---|---|---|
| DOC-CONT-P1-01 | Contact Us Scope and Plan | Planning | 1.0 |
| DOC-CONT-P2-01 | Contact Us Requirements Specification | Analysis (Requirements Gathering) | 1.3 (draft) |
| DOC-CONT-P3-01 | Contact Us Design Specification | Design | 1.0 |
