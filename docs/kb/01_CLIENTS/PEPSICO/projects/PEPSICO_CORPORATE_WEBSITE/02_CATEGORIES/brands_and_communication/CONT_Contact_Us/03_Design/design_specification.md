# Contact Us Design Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CONT-P3-01 |
| Module | CONT - Contact Us |
| Phase | Design |
| Version | 1.0 |
| Author | Emily Carter |
| Reviewer | David Wilson |
| Created | 2026-08-31 |
| Last updated | 2026-11-20 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-ARC-001, PCW-ARC-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-08-31 | Emily Carter | First draft |
| 0.9 | 2026-09-07 | Emily Carter | Review draft; reviewed by David Wilson |
| 1.0 | 2026-11-20 | Emily Carter | Approved |


## Design overview
Design v1.0 approved 2026-11-20 (before CR-004). It has no consent checkbox, retention notice or country field; the impact assessment (T090) will decide whether Design reopens.

## Components and design elements
| ID | Name | Description | Requirements covered |
|---|---|---|---|
| DC-CONT-01 | ContactForm | Fields, topic selector, accessible inline errors. | FR-CONT-01, FR-CONT-02 |
| DC-CONT-02 | Submission pipeline | Rate limit, honeypot, signed token, storage, forwarding adapter. | FR-CONT-03, FR-CONT-01 |
| DC-CONT-03 | Confirmation email template | Plain-text and HTML with reference number. | FR-CONT-04 |

## API endpoints used or provided
- `POST /api/v1/contact`
## Impact of CR-004
The approved design (v1.0, 2026-11-20) does not cover FR-CONT-05 (consent and retention notice) or FR-CONT-06 (regional routing). Task T090 assesses the impact; alert AL-002 tracks it.

## Architecture and data references
System context: PCW-ARC-001. Data model: PCW-ARC-002. Security: SSO, RBAC, rate limiting and signed preview tokens as described in PCW-ARC-001.
