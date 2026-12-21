# PCW-REL-002 Release Management Plan

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-REL-002 |
| Version | 1.1 |
| Author | Alex Morgan |
| Reviewer | Noah Wilson |
| Created | 2026-06-05 |
| Last updated | 2026-10-21 |
| Approval status | Approved by Rachel Kim; acknowledged by Laura Bennett on 2026-10-21 |
| Scope | Project-level (shared; modules reference it) |
| Links | See body |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-06-05 | Alex Morgan | Three waves R1-R3 |
| 1.1 | 2026-10-21 | Alex Morgan | R1.1 added (CR-002) |

## Principles
Releases are small and frequent (DEC-03). Every release needs: all included modules with Testing complete, no open Critical/High defects, release notes, a rehearsed rollback and a recorded go/no-go. Hotfixes follow the same checklist in compressed form.

## Release schedule and history
| Release | Name | Date | Status | Modules | Summary |
|---|---|---|---|---|---|
| REL-R1 | R1 Foundation | 2026-11-16 | Released | Content Management System, Global Navigation, Homepage | First public release: CMS with editor sign-in, global navigation and the new homepage. Remaining legacy pages stay reachable through redirects. |
| REL-R1.0.1 | R1.0.1 Hotfix | 2026-11-19 | Released | Global Navigation | Hotfix for INC-NAV-01 (mega menu flicker in Safari 17). |
| REL-R1.1 | R1.1 About PepsiCo | 2026-12-14 | Scheduled | About PepsiCo | About PepsiCo, moved out of R1 by CR-002 after revised timeline content. |
| REL-R2 | R2 Content and Products | 2027-01-25 | Planned | News & Media, API Integration, Product Listing & Details, Sustainability | News & Media, Sustainability, Product Listing & Details and the full API layer. |
| REL-R3 | R3 Search and Contact | 2027-02-22 | Planned | Search, Contact Us | Site search and the Contact Us form. Final release of the build phase. |

## R1 checklist record
| Step | Owner | Result |
|---|---|---|
| Release notes approved | Alex Morgan | Done 2026-11-10 |
| Test results reviewed (no open Critical/High) | Sophia Taylor | Done 2026-11-12 |
| Go/no-go with PepsiCo | Laura Bennett, Hannah Lee | GO 2026-11-12 (COM-07) |
| Rollback rehearsed on staging | Noah Wilson | Done 2026-11-12 |
| Production migration and content freeze | Noah Wilson | Done 2026-11-14 |
| Deployment | Noah Wilson | Done 2026-11-16 07:00 ET |
| Production verification | Ethan Davis | Done 2026-11-16 |

Per-module deployment evidence is in each module's Deployment phase.
