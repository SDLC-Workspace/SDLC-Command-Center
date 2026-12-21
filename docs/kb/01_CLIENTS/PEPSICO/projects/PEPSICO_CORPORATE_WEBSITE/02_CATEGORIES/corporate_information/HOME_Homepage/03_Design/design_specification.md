# Homepage Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-HOME-P3-01 |
| Module | HOME - Homepage |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-07-06 |
| Last updated | 2026-08-14 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-06 | Emily Carter | First draft |
| 0.9 | 2026-07-13 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-08-14 | Emily Carter | Approved |


## Design overview
Single aggregation call (cached 60 s at the gateway). Hero images served as 480/960/1920 renditions; LCP budget 2.5 s enforced in CI.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-HOME-01 | HeroCarousel | Up to three slides, muted autoplay video with pause, poster frame. | FR-HOME-01 |
| DC-HOME-02 | BrandStrip | Responsive grid 8/4/2 columns. | FR-HOME-02 |
| DC-HOME-03 | NewsTeaser | Three cards from Press Release type. | FR-HOME-03 |
| DC-HOME-04 | ImpactStats | Three KPI tiles from CMS. | FR-HOME-04 |

## API endpoints used or provided
- `GET /api/v1/pages/home`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
