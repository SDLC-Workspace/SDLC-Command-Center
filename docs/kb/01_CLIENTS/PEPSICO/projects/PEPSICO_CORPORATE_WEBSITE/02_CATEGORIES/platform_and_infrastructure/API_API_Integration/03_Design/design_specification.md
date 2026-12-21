# API Integration Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-API-P3-01 |
| Module | API - API Integration |
| Phase | Design |
| Version | 1.0 |
| Author | David Wilson |
| Reviewer | Alex Morgan |
| Created | 2026-07-13 |
| Last updated | 2026-08-21 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-13 | David Wilson | First draft |
| 0.9 | 2026-07-20 | David Wilson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-08-21 | David Wilson | Approved |


## Design overview
All public traffic passes through the CDN to the gateway. The gateway is the only component that talks to the CMS database read replica and the product schema. Preview requests carry a signed token and skip the cache (architecture review feedback, COM-04).

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-API-01 | Gateway | NestJS service with OpenAPI 3.1 contract, versioned under /api/v1. | FR-API-01, FR-API-05 |
| DC-API-02 | Feed ingester | Nightly job: download, validate against JSON schema, quarantine, upsert. | FR-API-02 |
| DC-API-03 | ESG module | Read model of metrics by pillar/year with source table. | FR-API-03 |
| DC-API-04 | Contact pipeline | Validation, rate limit, store, forward through adapter interface. | FR-API-04 |
| DC-API-05 | Cache layer | Redis with tag-based invalidation from CMS webhooks. | FR-API-05 |

## API endpoints used or provided
- `GET /api/v1/pages/{slug}`
- `GET /api/v1/products`
- `GET /api/v1/products/{slug}`
- `GET /api/v1/esg/metrics?pillar=&year=`
- `POST /api/v1/contact`
- `GET /api/v1/menu`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
