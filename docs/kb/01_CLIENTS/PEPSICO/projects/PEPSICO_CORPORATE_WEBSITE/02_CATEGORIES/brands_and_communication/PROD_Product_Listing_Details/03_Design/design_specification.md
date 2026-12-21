# Product Listing & Details Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-PROD-P3-01 |
| Module | PROD - Product Listing & Details |
| Phase | Design |
| Version | 1.1 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-08-03 |
| Last updated | 2026-10-23 |
| Approval status | Re-approved by Laura Bennett on 2026-10-23 after CR-003 (v1.0 approved 2026-09-18) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-08-03 | Emily Carter | First draft |
| 0.9 | 2026-08-10 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-10-23 | Emily Carter | Approved |
| 1.1 | 2026-10-23 | Emily Carter | CR-003: regional nutrition panel |


## Design overview
Design v1.1 after CR-003: the nutrition panel is a table with a region toggle defaulting from the visitor's locale. Allergen text uses bold ingredients to meet local labelling guidance supplied by PepsiCo.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-PROD-01 | BrandGrid | Card grid 4/3/2/1 columns with filter bar. | FR-PROD-01, FR-PROD-04 |
| DC-PROD-02 | Pagination and sort | Server-rendered pages with URL state. | FR-PROD-02, FR-PROD-03, FR-PROD-05 |
| DC-PROD-03 | BrandDetail | Hero, description, variant selector. | FR-PROD-06 |
| DC-PROD-04 | NutritionPanel | Two layouts (US, EU) driven by region and per-variant data. | FR-PROD-07 |
| DC-PROD-05 | AllergenNotice | Standard notice component above the panel. | FR-PROD-08 |
| DC-PROD-06 | WhereToBuy and RelatedBrands | Outbound link and related card row. | FR-PROD-09, FR-PROD-10 |

## API endpoints used or provided
- `GET /api/v1/products?category=&region=&sort=&page=`
- `GET /api/v1/products/{slug}`
## Reopening record
Design was approved on 2026-09-18, reopened on 2026-10-12 for CR-003 (approval invalidated, reason recorded) and re-approved on 2026-10-23 as v1.1.

## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
