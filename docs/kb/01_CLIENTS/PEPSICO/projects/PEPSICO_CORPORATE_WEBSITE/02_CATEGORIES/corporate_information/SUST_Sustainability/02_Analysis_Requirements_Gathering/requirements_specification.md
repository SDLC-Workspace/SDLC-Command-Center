# Sustainability Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-SUST-P2-01 |
| Module | SUST - Sustainability |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-07-06 |
| Last updated | 2026-08-07 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-06 | Sarah Johnson | First draft |
| 0.9 | 2026-07-13 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-08-07 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-SUST-01 | Overview page for each sustainability pillar with goal, progress summary and links. | Must | BR-05 | Four pillar pages with CMS-managed content. |  |
| FR-SUST-02 | Metrics charts per pillar with an accessible data table alternative. | Must | BR-05 | Chart and table show identical values; table reachable by keyboard. |  |
| FR-SUST-03 | Report library with year filter and PDF file details (size, pages, date). | Should | BR-05 | Filter by year; each PDF shows size and date. |  |
| FR-SUST-04 | Each metric shows its source and reporting year in a footnote. | Must | BR-05 | No metric renders without a footnote; missing source blocks publishing in CMS. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-SUST-01 | As an analyst I want every figure to show its source and year. | FR-SUST-04 |
| US-SUST-02 | As a screen-reader user I want the chart values as a table. | FR-SUST-02 |
| US-SUST-03 | As a journalist I want to download last year's sustainability report. | FR-SUST-03 |

## Business rules
- No metric is shown without source and reporting year.
- Charts always have a data-table alternative.

## Assumptions
- PepsiCo supplies the FY2025 sample metric dataset by 27 Nov (late; see RSK-01).
