# Content Management System Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P3-01 |
| Module | CMS - Content Management System |
| Phase | Design |
| Version | 1.0 |
| Author | David Wilson |
| Reviewer | Alex Morgan |
| Created | 2026-06-22 |
| Last updated | 2026-07-24 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-22 | David Wilson | First draft |
| 0.9 | 2026-06-29 | David Wilson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-07-24 | David Wilson | Approved |


## Design overview
The CMS runs as its own service with a PostgreSQL schema `cms`. Editors reach it only after SSO; assertions are validated against the IdP certificate pinned in configuration, and there are no local passwords except one break-glass account protected by a hardware key (DEC-04). Published entries trigger a revalidation webhook to the frontend so pages refresh without a full rebuild.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-CMS-01 | Content model | Six content types with shared SEO and audit fields; references between Brand and Report. | FR-CMS-01 |
| DC-CMS-02 | Editorial workflow | State machine draft -> under review -> scheduled/published; publish job polls every 5 minutes. | FR-CMS-02 |
| DC-CMS-03 | Media pipeline | Upload to object storage, rendition worker, alt-text validator. | FR-CMS-03 |
| DC-CMS-04 | Versioning service | Append-only version table; rollback writes a new version. | FR-CMS-04 |
| DC-CMS-05 | Preview gateway | Signed preview tokens (24 h) bypass the API cache. | FR-CMS-05 |
| DC-CMS-06 | SSO adapter | SAML service-provider module validating signature, audience, expiry and MFA claim. | FR-CMS-06, FR-CMS-08 |
| DC-CMS-07 | Permission table | Static role-to-action map checked in API middleware; deny by default. | FR-CMS-07 |
| DC-CMS-08 | Session manager | Server-side sessions in Redis with 30-minute sliding expiry. | FR-CMS-09 |
| DC-CMS-09 | Audit log | Append-only table with 12-month retention job. | FR-CMS-10 |

## API endpoints used or provided
- `GET /cms/v1/entries/{type}?status=published`
- `POST /cms/v1/entries/{type}`
- `POST /cms/v1/entries/{id}/transition`
- `GET /cms/v1/entries/{id}/versions`
- `POST /cms/v1/preview-links`
- `GET /auth/saml/login`
- `POST /auth/saml/acs`
- `POST /auth/logout`
- `GET /admin/v1/audit-log`
- `PUT /admin/v1/users/{id}/role`
## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
