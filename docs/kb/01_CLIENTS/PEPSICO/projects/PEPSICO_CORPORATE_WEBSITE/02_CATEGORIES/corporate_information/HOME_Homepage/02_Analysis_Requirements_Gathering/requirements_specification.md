# Homepage Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-HOME-P2-01 |
| Module | HOME - Homepage |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-08 |
| Last updated | 2026-07-03 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-08 | Sarah Johnson | First draft |
| 0.9 | 2026-06-15 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-07-03 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-HOME-01 | Hero area with image or video, headline and call to action; up to three slides managed in the CMS. | Must | BR-02 | Editor changes a slide and it is live within 5 minutes; video has pause control. |  |
| FR-HOME-02 | Featured brands strip with eight brand tiles linking to brand pages. | Must | BR-03 | Eight tiles shown; order set in CMS; each link works. |  |
| FR-HOME-03 | Latest news teaser with the three most recent press releases. | Must | BR-04 | Newest first; only published items. |  |
| FR-HOME-04 | Three sustainability highlight tiles editable in the CMS. | Should | BR-05 | Each tile shows value, label and a link to Sustainability. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-03 | Compatibility | Responsive from 360 px to 1920 px. Latest two versions of Chrome, Edge, Firefox and Safari (macOS and iOS). |
| NFR-07 | Content latency | Published or scheduled content visible on the live site within 5 minutes. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-HOME-01 | As a first-time visitor I want to understand what PepsiCo stands for immediately. | FR-HOME-01 |
| US-HOME-02 | As a content editor I want to change the hero without a developer. | FR-HOME-01 |
| US-HOME-03 | As a journalist I want the latest news on the homepage. | FR-HOME-03 |
| US-HOME-04 | As a consumer I want to jump to a brand I know. | FR-HOME-02 |

## Business rules
- Hero video always has a poster image and a pause control.
- News teaser shows only published press releases.

## Assumptions
- Until Product Details launches in R2, brand tiles link to brand pages on the legacy site.
