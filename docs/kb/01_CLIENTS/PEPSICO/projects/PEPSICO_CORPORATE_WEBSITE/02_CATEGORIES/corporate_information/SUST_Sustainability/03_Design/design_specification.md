# Sustainability Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-SUST-P3-01 |
| Module | SUST - Sustainability |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-08-10 |
| Last updated | 2026-09-25 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-08-10 | Emily Carter | First draft |
| 0.9 | 2026-08-17 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-09-25 | Emily Carter | Approved |


## Design overview
Charts use a colour-blind-safe palette and patterns; values are labelled directly. Metrics endpoint is provided by the API Integration module.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-SUST-01 | PillarPage | Template with goal banner, progress summary, links. | FR-SUST-01 |
| DC-SUST-02 | MetricChart | Bar and line charts with synchronised data table. | FR-SUST-02 |
| DC-SUST-03 | ReportLibrary | Year filter and PDF cards. | FR-SUST-03 |
| DC-SUST-04 | SourceFootnote | Standard footnote component fed by API source fields. | FR-SUST-04 |

## API endpoints used or provided
- `GET /api/v1/esg/metrics?pillar=&year=`
- `GET /api/v1/reports?year=`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
