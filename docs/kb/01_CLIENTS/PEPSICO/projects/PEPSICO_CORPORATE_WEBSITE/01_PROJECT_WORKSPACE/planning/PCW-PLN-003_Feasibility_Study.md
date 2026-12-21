# PCW-PLN-003 Feasibility Study

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-PLN-003 |
| Version | 1.0 |
| Author | David Wilson |
| Reviewer | Alex Morgan |
| Created | 2026-05-04 |
| Last updated | 2026-05-19 |
| Approval status | Approved by Alex Morgan; acknowledged by Laura Bennett on 2026-05-20 |
| Scope | Project-level (shared; modules reference it) |
| Links | Related: PCW-PLN-002, PCW-ARC-001. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-05-04 | David Wilson | Draft |
| 1.0 | 2026-05-19 | David Wilson | Final after risk workshop |

## Technical feasibility
Feasible. Headless CMS (Strapi 5), Next.js front end, PostgreSQL 16 and Redis are mature technologies the team has used. Integration with the client identity provider uses standard SAML 2.0. The product feed is the largest unknown (format and quality) and is handled by validation and quarantine.

## Operational feasibility
PepsiCo editors need about two half-day training sessions. IBM provides runbooks; PepsiCo owns content. A six-person core team plus part-time specialists can deliver in nine months.

## Financial feasibility
Total estimated cost USD 1,480,000 including 10% contingency. Estimated three-year cost of ownership is lower than option B because there are no page-builder licences.

## Schedule feasibility
Three release waves keep each release small. The critical path runs through CMS, API and Product pages.

## Conclusion
Feasible with six identified risks, all with owners and mitigations (PCW-RSK-001).
