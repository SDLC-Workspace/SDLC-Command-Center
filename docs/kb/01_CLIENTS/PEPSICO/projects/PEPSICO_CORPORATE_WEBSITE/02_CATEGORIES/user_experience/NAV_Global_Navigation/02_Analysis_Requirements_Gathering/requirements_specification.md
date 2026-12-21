# Global Navigation Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-NAV-P2-01 |
| Module | NAV - Global Navigation |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-01 |
| Last updated | 2026-06-26 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-01 | Sarah Johnson | First draft |
| 0.9 | 2026-06-08 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-06-26 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-NAV-01 | Header mega menu built from the CMS Menu type with five top-level sections. | Must | BR-01 | Menu changes in the CMS appear within 5 minutes; every page reachable in two clicks. |  |
| FR-NAV-02 | Mobile drawer below 1024 px with focus trap and Escape to close. | Must | BR-01 | Keyboard focus stays in the open drawer; Escape closes it and returns focus to the toggle. |  |
| FR-NAV-03 | Footer with legal links, social links and corporate address. | Must | BR-01 | Privacy, terms and cookie links present on every page. |  |
| FR-NAV-04 | Skip-to-content link as the first focusable element. | Must | BR-01 | First Tab press shows the link; activating it moves focus to main content. |  |
| FR-NAV-05 | Breadcrumbs on every page below the homepage. | Should | BR-01 | Breadcrumb trail matches the menu hierarchy and uses aria-current. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-03 | Compatibility | Responsive from 360 px to 1920 px. Latest two versions of Chrome, Edge, Firefox and Safari (macOS and iOS). |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-NAV-01 | As a journalist I want to reach News from any page in one click. | FR-NAV-01 |
| US-NAV-02 | As a keyboard user I want to skip the menu and go straight to the content. | FR-NAV-04 |
| US-NAV-03 | As a mobile visitor I want a menu that fits my screen. | FR-NAV-02 |

## Business rules
- Menu depth is at most two levels.
- Legal links (privacy, terms, cookies) always appear in the footer.

## Assumptions
- Five top-level sections agreed in COM-02.
