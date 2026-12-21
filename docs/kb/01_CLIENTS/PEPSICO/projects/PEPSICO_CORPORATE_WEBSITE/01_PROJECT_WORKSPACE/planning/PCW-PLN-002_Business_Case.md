# PCW-PLN-002 Business Case

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-PLN-002 |
| Version | 1.0 |
| Author | Alex Morgan |
| Reviewer | Rachel Kim |
| Created | 2026-05-06 |
| Last updated | 2026-05-18 |
| Approval status | Approved by Laura Bennett on 2026-05-18 |
| Scope | Project-level (shared; modules reference it) |
| Links | Related: PCW-PLN-003, PCW-RSK-001. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-05-06 | Alex Morgan | Draft |
| 1.0 | 2026-05-18 | Alex Morgan | Approved after benefits review |

## Problem
The legacy site is slow on mobile (sample baseline LCP 4.6 s), fails parts of WCAG 2.1 AA, and every content change needs a developer ticket (sample average 6 working days).

## Options considered
| Option | Cost (sample) | Result |
|---|---|---|
| A. Patch the legacy site | USD 420,000 | Does not fix architecture or editing speed |
| B. Rebuild on a page-builder CMS | USD 1,150,000 | Faster to build, limited API reuse, licence fees |
| C. Headless CMS with a custom front end (chosen) | USD 1,480,000 | Best performance, reuse of content through an API, no licence fees |

## Expected benefits (sample estimates)
- Page speed: LCP from 4.6 s to 2.5 s or better.
- Editing: content changes from about 6 working days to same day, without a developer.
- Accessibility: from partial to WCAG 2.1 AA, reducing legal and reputational risk.
- Maintenance: single repository set and automated deployment.

## Risks and dependencies
Late client content, product data quality and privacy changes (see PCW-RSK-001).

## Recommendation
Proceed with Option C in three release waves.
