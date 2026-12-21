# Content Management System Scope and Plan

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P1-01 |
| Module | CMS - Content Management System |
| Phase | Planning |
| Version | 1.0 |
| Author | Alex Morgan |
| Reviewer | Rachel Kim |
| Created | 2026-05-18 |
| Last updated | 2026-05-29 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-PLN-001, PCW-PLN-004 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-05-18 | Alex Morgan | First draft |
| 0.9 | 2026-05-25 | Alex Morgan | Review draft; reviewed by Rachel Kim |
| 1.0 | 2026-05-29 | Alex Morgan | Approved |


## Purpose
Let non-technical editors publish accurate content without developers, while making sure only approved people can change content and every privileged action is traceable.

## Description
Headless CMS that PepsiCo editors use to create, review, schedule and publish all website content, including editor sign-in through PepsiCo's identity provider, role-based access and an admin audit log (the former Authentication & Admin scope, merged into this module).

## In scope
- Content types for every page module
- Draft, review and publish workflow with scheduling
- Media library with mandatory alt text
- Version history and rollback
- Preview links for unpublished content
- SAML 2.0 single sign-on with MFA
- Four editor roles
- Idle session timeout
- Admin audit log

## Out of scope
- Translation workflow (single-language site)
- Digital asset management beyond the website
- Public visitor accounts
- Editor training videos (PepsiCo to produce)

## Owner, priority and release
Owner Daniel Thomas; priority Critical; target release REL-R1 (2026-11-16); client approver(s): Laura Bennett, Hannah Lee.

## Effort estimate (sample)
1,640 h: requirements 100 h, design 180 h, build 900 h, test 340 h, deploy 120 h.

## Dependencies
None

## Current planned schedule
| Phase | Planned start | Planned end |
|---|---|---|
| Planning | 2026-05-18 | 2026-05-29 |
| Analysis (Requirements Gathering) | 2026-06-01 | 2026-06-19 |
| Design | 2026-06-22 | 2026-07-24 |
| Development (Implementation) | 2026-07-27 | 2026-09-25 |
| Testing | 2026-09-28 | 2026-10-30 |
| Deployment | 2026-11-02 | 2026-11-16 |
| Maintenance | 2026-11-16 | 2027-05-31 |

## Success measures
Applicable non-functional requirements: NFR-05, NFR-07, NFR-08 (see PCW-REQ-001). Budget and risks are tracked at project level (PCW-BUD-001, PCW-RSK-001).
