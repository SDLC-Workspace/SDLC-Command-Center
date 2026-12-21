# Global Navigation Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NAV-P3-01 |
| Module | NAV - Global Navigation |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-06-29 |
| Last updated | 2026-07-31 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-29 | Emily Carter | First draft |
| 0.9 | 2026-07-06 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-07-31 | Emily Carter | Approved |


## Design overview
Disclosure pattern (buttons with aria-expanded) rather than ARIA menu roles, following architecture review advice. Header height 72 px desktop, 56 px mobile.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-NAV-01 | SiteHeader / MegaMenu | Disclosure-pattern menu fed by GET /api/v1/menu. | FR-NAV-01 |
| DC-NAV-02 | MobileDrawer | Off-canvas panel with focus trap. | FR-NAV-02 |
| DC-NAV-03 | SiteFooter | Static legal links plus CMS-managed social links. | FR-NAV-03 |
| DC-NAV-04 | SkipLink and Breadcrumbs | Shared layout components. | FR-NAV-04, FR-NAV-05 |

## API endpoints used or provided
- `GET /api/v1/menu`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
