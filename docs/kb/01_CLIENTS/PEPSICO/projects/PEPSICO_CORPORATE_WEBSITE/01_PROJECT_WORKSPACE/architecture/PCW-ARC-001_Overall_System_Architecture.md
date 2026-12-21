# PCW-ARC-001 Overall System Architecture

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-ARC-001 |
| Version | 1.1 |
| Author | David Wilson |
| Reviewer | Grace Miller |
| Created | 2026-06-22 |
| Last updated | 2026-07-31 |
| Approval status | Approved by the architecture review board on 2026-07-31; acknowledged by Hannah Lee |
| Scope | Project-level (shared; modules reference it) |
| Links | Related: PCW-ARC-002, module design specifications. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-07-17 | David Wilson | Submitted to the architecture board |
| 1.1 | 2026-07-31 | David Wilson | Board feedback: gateway caching, no cache for previews, rate limiting before contact endpoint |

## Context
Visitors use a Next.js front end served through a CDN. Content comes from the headless CMS through the API gateway. Editors sign in through PepsiCo's identity provider.

```
Visitor -> CDN -> Next.js front end -> API gateway (cache, rate limit) -> CMS database (read replica)
                                                         |-> Product schema (nightly feed)
                                                         |-> Search index (OpenSearch, from R3)
Editor  -> SSO (SAML 2.0) -> CMS admin -> CMS database -> webhook -> revalidation + search sync
```

## Components
| Component | Technology (sample decision) | Owner |
|---|---|---|
| Front end | Next.js, React, TypeScript | Michael Brown |
| API gateway | NestJS, Node.js 20, OpenAPI 3.1 | David Wilson |
| CMS and access control | Strapi 5 with custom plugins | Daniel Thomas |
| Data | PostgreSQL 16 (managed), Redis | James Anderson |
| Search | OpenSearch | Olivia Martin |
| CI/CD and hosting | GitHub-style pipelines, managed Kubernetes | Noah Wilson |

## Quality attributes
Performance (NFR-01) comes from static generation, CDN and gateway caching. Security (NFR-05) comes from SSO with MFA, deny-by-default RBAC, rate limiting and signed preview tokens. Availability (NFR-04) uses two replicas of each service across two zones.

## Key decisions
DEC-01 (headless CMS), DEC-02 (Next.js), DEC-05 (data stores), DEC-07 (OpenSearch).
