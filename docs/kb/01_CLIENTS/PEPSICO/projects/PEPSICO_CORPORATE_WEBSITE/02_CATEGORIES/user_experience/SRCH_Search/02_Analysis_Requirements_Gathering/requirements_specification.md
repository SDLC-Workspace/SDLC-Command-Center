# Search Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-SRCH-P2-01 |
| Module | SRCH - Search |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-07-20 |
| Last updated | 2026-08-28 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-20 | Sarah Johnson | First draft |
| 0.9 | 2026-07-27 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-08-28 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-SRCH-01 | Search box in header with suggestions after 3 characters. | Must | BR-08 | Up to 5 suggestions appear within 300 ms. |  |
| FR-SRCH-02 | Results grouped into Pages, Brands and News. | Must | BR-08 | Each group shows top 5 with a 'see all' link. |  |
| FR-SRCH-03 | Typo tolerance of one edit for words of 5+ letters. | Should | BR-08 | 'pepsico sustainabilty' returns Sustainability first. |  |
| FR-SRCH-04 | Filters by content type and publish date. | Should | BR-08 | Filters combine and are kept in the URL. |  |
| FR-SRCH-05 | Zero-results page suggests popular searches and contact options. | Should | BR-08 | Shows 5 popular queries and a link to Contact Us. |  |
| FR-SRCH-06 | Editors see top queries and zero-result queries for the last 30 days. | Could | BR-02 | Report available in CMS to Publishers and Admins. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-SRCH-01 | As a visitor I want to type a brand name and go straight to it. | FR-SRCH-01, FR-SRCH-02 |
| US-SRCH-02 | As an editor I want to know which searches return nothing so I can add content. | FR-SRCH-06 |

## Business rules
- Draft and expired content is never indexed.

## Assumptions
- Index refreshes from CMS webhooks within 5 minutes.
