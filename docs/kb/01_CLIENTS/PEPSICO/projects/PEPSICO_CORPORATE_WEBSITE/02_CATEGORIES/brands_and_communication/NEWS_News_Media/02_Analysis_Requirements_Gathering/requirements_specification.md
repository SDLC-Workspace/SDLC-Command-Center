# News & Media Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NEWS-P2-01 |
| Module | NEWS - News & Media |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-22 |
| Last updated | 2026-07-24 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-22 | Sarah Johnson | First draft |
| 0.9 | 2026-06-29 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-07-24 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-NEWS-01 | News listing filterable by topic and year with 12 items per page. | Must | BR-04 | Filters combine; newest first. |  |
| FR-NEWS-02 | Article page with share links and up to three related articles. | Must | BR-04 | Share links open correct targets; related items share a topic. |  |
| FR-NEWS-03 | Media kit downloads (logos, photos) after accepting usage terms. | Must | BR-04 | Download starts only after the terms checkbox is ticked. |  |
| FR-NEWS-04 | RSS 2.0 feed of published press releases. | Should | BR-04 | Feed validates with a standard RSS validator. |  |
| FR-NEWS-05 | Press contact block on every news page. | Must | BR-04 | Contact name, email and phone appear on listing and article pages. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-07 | Content latency | Published or scheduled content visible on the live site within 5 minutes. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-NEWS-01 | As a journalist I want to download approved logos without emailing the press office. | FR-NEWS-03 |
| US-NEWS-02 | As a journalist I want an RSS feed so I see releases immediately. | FR-NEWS-04 |
| US-NEWS-03 | As a reader I want related articles after reading one. | FR-NEWS-02 |

## Business rules
- Embargoed items are never listed before their publish time.
- Media kit files require acceptance of usage terms before download.

## Assumptions
- Press releases are authored in the CMS Press Release type.
