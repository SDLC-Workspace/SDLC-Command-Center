# API Integration Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-API-P2-01 |
| Module | API - API Integration |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-08 |
| Last updated | 2026-07-10 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-08 | Sarah Johnson | First draft |
| 0.9 | 2026-06-15 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-07-10 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-API-01 | Aggregation endpoints return page-ready content for each page template. | Must | BR-01 | Each page endpoint returns all blocks in one call, p95 under 300 ms. |  |
| FR-API-02 | Ingest the nightly product feed and serve /products and /products/{slug}. | Must | BR-03 | Valid rows load; invalid rows are quarantined with a reason; endpoint reflects the latest successful load. |  |
| FR-API-03 | Serve ESG metrics by pillar and year with source references. | Must | BR-05 | Every metric value includes source and reporting year. |  |
| FR-API-04 | Accept contact submissions, validate them and forward through a CRM adapter. | Must | BR-06 | Valid submission returns 202 and is stored; invalid returns 422 with field errors. |  |
| FR-API-05 | Cache responses in Redis and rate-limit public endpoints. | Must | BR-01 | Cache hit ratio above 80% on page endpoints; more than 60 requests/min per IP to /contact returns 429. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-05 | Security | OWASP ASVS level 2 controls; no open Critical or High security findings at any release. |
| NFR-08 | Maintainability | 80% unit-test line coverage on the API; linting and type checks enforced in CI on every pull request. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-API-01 | As a frontend developer I want one call per page so pages load fast. | FR-API-01 |
| US-API-02 | As a brand manager I want product data on the site to match the source feed by the next morning. | FR-API-02 |
| US-API-03 | As a sustainability manager I want every published figure to show its source. | FR-API-03 |

## Business rules
- Feed rows that fail validation are quarantined, never partially loaded.
- Public endpoints are read-only except POST /contact.

## Assumptions
- Product data arrives as a nightly JSON/CSV feed (sample feed for the demo).
- CRM endpoint will be provided after R3; until then a mock adapter stores submissions.
