# Homepage Release and Deployment Record

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-HOME-P6-01 |
| Module | HOME - Homepage |
| Phase | Deployment |
| Version | 1.0 |
| Author | Noah Wilson |
| Reviewer | David Wilson |
| Created | 2026-11-09 |
| Last updated | 2026-11-16 |
| Approval status | Approved (see phase approvals) |
| Project-level documents referenced | PCW-REL-001, PCW-REL-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-09 | Noah Wilson | First draft |
| 0.9 | 2026-11-16 | Noah Wilson | Review draft; reviewed by David Wilson |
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
New homepage live. Brand tiles link to legacy brand pages until R2. Lighthouse performance 94, accessibility 100.

## Production verification
Production verification 16 Nov (T034): hero, brand strip, news teaser and tiles correct on desktop, tablet, mobile.

## Approvals
PM sign-off and client acknowledgment: recorded (see phase approvals).
