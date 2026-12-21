# Contact Us Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CONT-P2-01 |
| Module | CONT - Contact Us |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.3 (draft) |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-07-20 |
| Last updated | 2026-12-03 |
| Approval status | v1.2 approved 2026-08-28; v1.3 pending approval since 2026-12-03 (CR-004) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-07-20 | Sarah Johnson | First draft |
| 0.9 | 2026-07-27 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.3 | 2026-12-03 | Sarah Johnson | CR-004: consent, retention notice, regional routing |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-CONT-01 | Visitor selects an enquiry topic and the form routes to the matching PepsiCo inbox. | Must | BR-06 | Each of 6 topics routes to its configured inbox. |  |
| FR-CONT-02 | Server-side validation of all fields with accessible error messages. | Must | BR-06 | Invalid input returns 422; errors are announced to screen readers. |  |
| FR-CONT-03 | Spam protection without a visual puzzle (honeypot, rate limit, token). | Must | BR-06 | Automated submissions are rejected; real users are not challenged. |  |
| FR-CONT-04 | Confirmation email sent to the visitor with a reference number. | Should | BR-06 | Email arrives within 2 minutes and shows the reference. |  |
| FR-CONT-05 | Form captures explicit consent and shows the 24-month retention notice before submission. | Must | BR-06 | Submit is disabled until consent is ticked; notice text matches the privacy policy. | 2026-12-02 |
| FR-CONT-06 | Enquiries from EU countries are routed to the EU privacy inbox. | Must | BR-06 | A test enquiry with country Germany arrives in the EU inbox only. | 2026-12-02 |

Requirements FR-CONT-05 and FR-CONT-06 were added on 2026-12-02 through CR-004 after the SRS (v1.2) was approved. The edit invalidated that approval (D-11).

## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-05 | Security | OWASP ASVS level 2 controls; no open Critical or High security findings at any release. |
| NFR-06 | Privacy | Explicit consent before collecting personal data; enquiry data retained for 24 months, then deleted. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-CONT-01 | As a consumer I want my enquiry to reach the right team the first time. | FR-CONT-01 |
| US-CONT-02 | As a privacy lead I want to know consent was given before data is stored. | FR-CONT-05 |
| US-CONT-03 | As a screen-reader user I want clear errors when the form fails. | FR-CONT-02 |

## Business rules
- No submission is stored without explicit consent (from CR-004).
- Enquiry data is deleted after 24 months.

## Assumptions
- Routing table (topic and country to inbox) supplied by PepsiCo before Development.
- CRM forwarding uses the mock adapter until R3.
