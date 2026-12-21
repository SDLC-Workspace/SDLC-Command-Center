# Content Management System Release and Deployment Record

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-CMS-P6-01 |
| Module | CMS - Content Management System |
| Phase | Deployment |
| Version | 1.0 |
| Author | Noah Wilson |
| Reviewer | David Wilson |
| Created | 2026-11-02 |
| Last updated | 2026-11-16 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REL-001, PCW-REL-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-02 | Noah Wilson | First draft |
| 0.9 | 2026-11-09 | Noah Wilson | Review draft; reviewed by David Wilson |
| 1.0 | 2026-11-16 | Noah Wilson | Approved |


## Release
REL-R1 - R1 Foundation; date 2026-11-16; status Released. First public release: CMS with editor sign-in, global navigation and the new homepage. Remaining legacy pages stay reachable through redirects.

## Deployment strategy and environments
Follows PCW-REL-001: staging rehearsal, manual approval, blue/green deployment to production, post-deployment smoke test. Rollback by switching back to the previous environment within 5 minutes.

## Release checklist
- [x] Release notes approved
- [x] Staging verification complete
- [x] Rollback plan reviewed
- [x] Production database migration (if any)
- [x] Deployed to production
- [x] Production verification passed
- [x] Client acknowledgment recorded

## Release notes
CMS and editor SSO available to 12 editors and 3 publishers. Press release archive imported (1,284 items). Break-glass account handed to PepsiCo IT vault on 13 Nov. Known limitation: bulk editing not available.

## Production verification
Smoke test 16 Nov 08:10 ET: SSO sign-in with 3 PepsiCo accounts (Editor, Publisher, Admin), create draft, schedule, publish, rollback - all passed. Backup restore rehearsed on staging 12 Nov.

## Approvals
PM sign-off and client acknowledgment: recorded (see phase approvals).
