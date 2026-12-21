# About PepsiCo Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-ABOUT-P3-01 |
| Module | ABOUT - About PepsiCo |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-07-20 |
| Last updated | 2026-08-28 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-20 | Emily Carter | First draft |
| 0.9 | 2026-07-27 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-08-28 | Emily Carter | Approved |


## Design overview
Timeline entries are collapsed by default to keep the page short; the map never relies on colour alone. Leader photos use a 4:5 crop with focal point set in the CMS.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-ABOUT-01 | Content blocks | Overview and mission blocks from CMS Page type. | FR-ABOUT-01 |
| DC-ABOUT-02 | Timeline | Disclosure list with decade filter; roving tabindex for arrow keys. | FR-ABOUT-02 |
| DC-ABOUT-03 | Presence map | Lightweight SVG map with a parallel region list. | FR-ABOUT-03 |
| DC-ABOUT-04 | Cross-link band | Shared call-out component. | FR-ABOUT-04 |
| DC-ABOUT-05 | LeaderGrid | Two grouped grids using the Leader content type. | FR-ABOUT-05, FR-ABOUT-07 |
| DC-ABOUT-06 | LeaderProfile | Profile template with Person structured data. | FR-ABOUT-06 |

## API endpoints used or provided
- `GET /api/v1/pages/about`
- `GET /api/v1/leaders`
- `GET /api/v1/leaders/{slug}`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
