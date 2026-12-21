# PCW-DEC-001 Decision Register

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-DEC-001 |
| Version | 1.4 |
| Author | Alex Morgan |
| Reviewer | Rachel Kim |
| Created | 2026-05-22 |
| Last updated | 2026-12-08 |
| Approval status | Maintained by the PM |
| Scope | Project-level (shared; modules reference it) |
| Links | See body |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.4 | 2026-12-08 | Alex Morgan | DEC-11 added |

| ID | Date | Topic | Decision | Rationale | Decided by | Status |
|---|---|---|---|---|---|---|
| DEC-01 | 2026-05-22 | Headless CMS | Use a self-hosted open-source headless CMS (Strapi 5) instead of a page-builder CMS. | Separates content from presentation, gives an API for all pages and keeps licence cost low. Trade-off: editors lose drag-and-drop layout. | David Wilson, approved by Laura Bennett | Accepted |
| DEC-02 | 2026-05-27 | Frontend framework | Next.js (React, TypeScript) with static generation and on-demand revalidation. | Fast first load (NFR-01) and fresh content within 5 minutes (NFR-07) without rebuilding the whole site. | David Wilson | Accepted |
| DEC-03 | 2026-06-05 | Release in waves | Ship in releases R1, R2 and R3 instead of one launch. | Earlier value and lower launch risk; the legacy site keeps serving pages not yet released. | Alex Morgan, acknowledged by Laura Bennett | Accepted |
| DEC-04 | 2026-06-19 | Editor authentication | Editors sign in only through the client identity provider (SAML 2.0); no local passwords except one break-glass account. | Central joiner/leaver control and MFA from the client's IdP. | Grace Miller, approved by Hannah Lee | Accepted |
| DEC-05 | 2026-07-24 | Data stores | Managed PostgreSQL 16 for CMS and API data; Redis for response caching. | Mature, well-supported, fits the team's skills. | David Wilson | Accepted |
| DEC-06 | 2026-08-14 | Branching strategy | Trunk-based development with short-lived feature branches and one release branch per wave. | Small, reviewable pull requests and a clean way to stabilise each release. | David Wilson | Accepted |
| DEC-07 | 2026-08-28 | Search engine | OpenSearch for site search instead of the CMS built-in search. | Typo tolerance, grouping by content type and analytics (FR-SRCH-03, FR-SRCH-06). | David Wilson | Accepted |
| DEC-08 | 2026-10-09 | Approve CR-003 | Reopen Product Details Design to support US and EU nutrition formats. | Regulatory accuracy outweighs a two-week design delay; Development continues on unaffected components. | Alex Morgan, approved by Laura Bennett | Accepted |
| DEC-09 | 2026-10-21 | Approve CR-002 | Move About PepsiCo from R1 to a separate R1.1 release. | Revised history content needed legal review; R1 date protected. | Alex Morgan, approved by Marcus Reed | Accepted |
| DEC-10 | 2026-12-04 | Approve CR-005 | Replace the homepage hero carousel with a single video banner as Maintenance iteration 2. | Analytics show 4% of visitors reach slide 2; one strong message performs better. | Alex Morgan, approved by Laura Bennett | Accepted |
| DEC-11 | 2026-12-08 | Search overlap | Start a Search indexing spike before Search Design approval (soft-gating overlap accepted). | Protects the R3 date; the spike builds infrastructure only, no user interface. | Alex Morgan | Accepted |
