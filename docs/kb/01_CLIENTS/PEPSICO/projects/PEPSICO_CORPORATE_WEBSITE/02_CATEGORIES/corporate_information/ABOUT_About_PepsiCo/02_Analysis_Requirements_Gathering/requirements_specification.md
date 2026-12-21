# About PepsiCo Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-ABOUT-P2-01 |
| Module | ABOUT - About PepsiCo |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-15 |
| Last updated | 2026-07-17 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-15 | Sarah Johnson | First draft |
| 0.9 | 2026-06-22 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-07-17 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-ABOUT-01 | Company overview and mission sections editable in the CMS. | Must | BR-02 | Editor updates a section and it is live within 5 minutes. |  |
| FR-ABOUT-02 | Interactive history timeline filterable by decade and fully keyboard operable. | Must | BR-02 | Arrow keys move between entries; decade filter updates the list; focus is visible. |  |
| FR-ABOUT-03 | Global presence map with an equivalent region list for screen readers and no-script users. | Must | BR-02 | List shows the same regions as the map; each region links to its detail. |  |
| FR-ABOUT-04 | Cross-links from About to Sustainability and Contact Us. | Should | BR-01 | Links present and working on desktop and mobile. |  |
| FR-ABOUT-05 | Leadership grid grouped as Executive Committee and Board with photo, name and title. | Must | BR-02 | Groups render in CMS order; long titles wrap without truncation. |  |
| FR-ABOUT-06 | Leadership profile page with biography and structured data (schema.org Person). | Should | BR-02 | Profile shows bio; structured data validates. |  |
| FR-ABOUT-07 | Leader photos require alt text and leaders are ordered by a CMS sort field. | Must | BR-02 | Save fails without alt text; changing sort order changes the grid order. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-03 | Compatibility | Responsive from 360 px to 1920 px. Latest two versions of Chrome, Edge, Firefox and Safari (macOS and iOS). |
| NFR-07 | Content latency | Published or scheduled content visible on the live site within 5 minutes. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-ABOUT-01 | As a visitor I want to see how PepsiCo grew over time. | FR-ABOUT-02 |
| US-ABOUT-02 | As a screen-reader user I want the map information as a list. | FR-ABOUT-03 |
| US-ABOUT-03 | As a journalist I want to find who is on the Executive Committee and read their bios. | FR-ABOUT-05, FR-ABOUT-06 |
| US-ABOUT-04 | As an editor I want to reorder leaders without a developer. | FR-ABOUT-07 |

## Business rules
- Every leader photo requires alt text.
- Leaders are ordered by the CMS sort field, not alphabetically.

## Assumptions
- Leadership photos and bios are supplied by Corporate Communications as sample content.
- History text is final only after Legal review (see CR-002).
