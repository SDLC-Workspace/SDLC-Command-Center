# Content Management System Requirements Specification

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P2-01 |
| Module | CMS - Content Management System |
| Phase | Analysis (Requirements Gathering) |
| Version | 1.0 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-01 |
| Last updated | 2026-06-19 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REQ-001 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-06-01 | Sarah Johnson | First draft |
| 0.9 | 2026-06-08 | Sarah Johnson | Review draft; reviewed by Alex Morgan |
| 1.0 | 2026-06-19 | Sarah Johnson | Approved |


## Functional requirements
| ID | Requirement | Priority | Business req. | Acceptance criteria | Added (if later) |
|---|---|---|---|---|---|
| FR-CMS-01 | Provide content types Page, Press Release, Brand, Leader, Report and Menu with validated fields. | Must | BR-02 | Each type can be created, edited and fetched through the API with field validation errors shown inline. |  |
| FR-CMS-02 | Support draft, under review, scheduled and published states with optional scheduled publish time. | Must | BR-07 | An editor submits a draft; a publisher approves; scheduled items go live within 5 minutes of the set time. |  |
| FR-CMS-03 | Media library stores images and PDFs with required alt text and automatic renditions (480, 960, 1920 px). | Must | BR-02 | Upload without alt text is rejected unless 'decorative' is ticked; three renditions are generated. |  |
| FR-CMS-04 | Keep every saved version of an entry and allow rollback to any version. | Should | BR-07 | Rollback restores field values and records who rolled back and when. |  |
| FR-CMS-05 | Generate preview links for unpublished entries that expire after 24 hours. | Should | BR-02 | Preview link shows the draft on the real page template; expired link returns 410. |  |
| FR-CMS-06 | Editors sign in through the client identity provider using SAML 2.0. | Must | BR-07 | Valid IdP assertion creates a session; tampered or expired assertions are rejected. |  |
| FR-CMS-07 | Role-based access with Viewer, Editor, Publisher and Admin roles. | Must | BR-07 | Each role can perform only the actions in the permission table; denied actions return 403. |  |
| FR-CMS-08 | MFA is required for every sign-in (enforced by the IdP). | Must | BR-07 | Sign-in without the MFA claim in the assertion is rejected. |  |
| FR-CMS-09 | Sessions expire after 30 minutes of inactivity. | Must | BR-07 | After 30 idle minutes the next request redirects to sign-in. |  |
| FR-CMS-10 | Audit log records sign-ins, failed sign-ins and role changes for 12 months. | Should | BR-07 | Admins can filter the log by user and date and export it as CSV. |  |


## Non-functional requirements that apply
| ID | Area | Requirement |
|---|---|---|
| NFR-05 | Security | OWASP ASVS level 2 controls; no open Critical or High security findings at any release. |
| NFR-07 | Content latency | Published or scheduled content visible on the live site within 5 minutes. |
| NFR-08 | Maintainability | 80% unit-test line coverage on the API; linting and type checks enforced in CI on every pull request. |

## User stories
| ID | Story | Requirements |
|---|---|---|
| US-CMS-01 | As an editor I want to schedule a press release so it goes live at the embargo time. | FR-CMS-02 |
| US-CMS-02 | As a publisher I want to see what changed between versions before approving. | FR-CMS-02, FR-CMS-04 |
| US-CMS-03 | As an editor I want to preview a draft on the real page before submitting it. | FR-CMS-05 |
| US-CMS-04 | As a PepsiCo admin I want editors to use their company login so leavers lose access automatically. | FR-CMS-06, FR-CMS-08 |
| US-CMS-05 | As a privacy lead I want to see who changed whose role and when. | FR-CMS-10 |

## Business rules
- Only Publishers and Admins can publish.
- An image cannot be saved without alt text unless marked decorative.
- Scheduled items publish at the set time in US Eastern time.
- Role changes need an Admin and are logged.
- Accounts with no sign-in for 90 days are disabled automatically.

## Assumptions
- PepsiCo provides 12 named editors and 3 publishers before R1.
- Existing content is migrated by PepsiCo editors; IBM provides an import script for press releases only.
- PepsiCo IT provides IdP metadata and test accounts by 1 July (sample IdP in the demo).
