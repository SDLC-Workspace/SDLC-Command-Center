# About PepsiCo Release and Deployment Record

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | DOC-ABOUT-P6-01 |
| Module | ABOUT - About PepsiCo |
| Phase | Deployment |
| Version | 0.5 |
| Author | Noah Wilson |
| Reviewer | David Wilson |
| Created | 2026-11-30 |
| Last updated | 2026-12-10 |
| Approval status | Draft; not yet submitted for approval |
| Project-level documents referenced | PCW-REL-001, PCW-REL-002 |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-30 | Noah Wilson | First draft |


## Release
REL-R1.1 - R1.1 About PepsiCo; date 2026-12-14; status Scheduled. About PepsiCo, moved out of R1 by CR-002 after revised timeline content.

## Deployment strategy and environments
Follows PCW-REL-001: staging rehearsal, manual approval, blue/green deployment to production, post-deployment smoke test. Rollback by switching back to the previous environment within 5 minutes.

## Release checklist
- [x] Release notes approved by Alex Morgan
- [x] Content freeze confirmed with Marcus Reed
- [x] Staging verification complete
- [x] Rollback plan reviewed by David Wilson
- [ ] Production deployment (T043)
- [ ] Production smoke test (T044)
- [ ] Client acknowledgment recorded

## Release notes
About PepsiCo with Leadership profiles replaces the legacy About and Leadership pages. Legacy URLs redirect (301).

## Production verification
Planned for 14 Dec 2026 (T044): all sections, timeline keyboard path, map list parity, redirects.

## Approvals
PM sign-off and client acknowledgment: pending.
