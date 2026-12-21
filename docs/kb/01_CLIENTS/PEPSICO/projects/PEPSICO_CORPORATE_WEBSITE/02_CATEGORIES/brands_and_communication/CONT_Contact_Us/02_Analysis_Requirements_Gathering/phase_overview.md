# Contact Us - Analysis (Requirements Gathering): Phase Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Module | CONT - Contact Us |
| Phase | P2 Analysis (Requirements Gathering) |
| Status | Under Review |
| Derived flags | Delayed |
| Progress | 75.0% |
| Planned | 2026-07-20 to 2026-08-28 |
| Actual | 2026-07-20 to - |
| Approval rule (D-10) | Client approval |

## Objective
Understand business needs and turn stakeholder expectations into clear, testable requirements.

## Exit criteria
- [x] Functional requirements documented
- [x] Non-functional requirements referenced
- [x] Every requirement has acceptance criteria
- [ ] Client approval of requirements

## Approvals
| ID | Type | Approver | Action | Requested | Decided | Note |
|---|---|---|---|---|---|---|
| APR-CONT-03 | Client approval | Laura Bennett | Approved | 2026-08-28 | 2026-08-28 | Approval for SRS v1.2. |
| APR-CONT-04 | Client approval | Hannah Lee | Approved | 2026-08-28 | 2026-08-28 | Approval for SRS v1.2 (privacy review). |
| APR-CONT-06 | Client approval | Alex Morgan | Invalidated | 2026-12-02 | 2026-12-02 | Both approvals invalidated: SRS edited to v1.3 for CR-004. |
| APR-CONT-07 | Client approval | Laura Bennett | Pending | 2026-12-03 | - | Awaiting decision. |
| APR-CONT-08 | Client approval | Hannah Lee | Pending | 2026-12-03 | - | Awaiting decision. |

## Tasks
| Task | Title | Assignee | Reviewer | Status | Due | Completed |
|---|---|---|---|---|---|---|
| PCW-T097 | Contact Us requirements (SRS v1.2) | Sarah Johnson | Alex Morgan | Completed | 2026-08-21 | 2026-08-20 |
| PCW-T087 | Update SRS for consent, retention notice and regional routing (CR-004) | Sarah Johnson | Alex Morgan | Under Review | 2026-12-15 | - |
| PCW-T090 | Impact assessment of CR-004 on the approved design | David Wilson | Alex Morgan | In Progress | 2026-12-15 | - |

Task file with full records: 04_TASKS/CONT_tasks.md

## Documents
| ID | Title | Version | Approval status | File |
|---|---|---|---|---|
| DOC-CONT-P2-01 | Contact Us Requirements Specification | 1.3 (draft) | v1.2 approved 2026-08-28; v1.3 pending approval since 2026-12-03 (CR-004) | requirements_specification.md |

## Dependencies
Module dependencies: API (API Integration): Completed in this phase.

## Comments and review feedback
| ID | Date | Author | Visibility | Comment | Reply to |
|---|---|---|---|---|---|
| CMT-014 | 2026-12-02 | Hannah Lee (PepsiCo) | Client-visible | Before build, the form must capture explicit consent, show the retention period and route EU enquiries to the EU privacy inbox. |  |
| CMT-015 | 2026-12-03 | Sarah Johnson (IBM) | Client-visible | SRS updated with FR-CONT-05 and FR-CONT-06 and resubmitted for approval. Design impact assessment due 15 Dec. | CMT-014 |

## Status history
| Date | Status | Note |
|---|---|---|
| 2026-07-20 | In Progress | Requirements started |
| 2026-08-26 | Under Review | Requirements submitted for client approval |
| 2026-08-28 | Completed | Approved by Laura Bennett and Hannah Lee |
| 2026-12-02 | Under Review | Approval invalidated after SRS edit (CR-004); returned to review with reason recorded |
