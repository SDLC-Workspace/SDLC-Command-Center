# News & Media Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NEWS-P3-01 |
| Module | NEWS - News & Media |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-07-27 |
| Last updated | 2026-09-04 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-27 | Emily Carter | First draft |
| 0.9 | 2026-08-03 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-09-04 | Emily Carter | Approved |


## Design overview
Terms acceptance is stored in session storage only; no personal data collected. RSS feed added by CR-001.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-NEWS-01 | NewsList | Filter bar, list and pagination. | FR-NEWS-01 |
| DC-NEWS-02 | ArticlePage | Article body, share bar, related articles, press contact block. | FR-NEWS-02, FR-NEWS-05 |
| DC-NEWS-03 | MediaKit | File cards with terms-acceptance gate. | FR-NEWS-03 |
| DC-NEWS-04 | RssFeed | Server-generated RSS 2.0 from the Press Release type. | FR-NEWS-04 |

## API endpoints used or provided
- `GET /api/v1/news?topic=&year=&page=`
- `GET /api/v1/news/{slug}`
- `GET /api/v1/media-kit`
- `GET /feeds/press-releases.xml`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
