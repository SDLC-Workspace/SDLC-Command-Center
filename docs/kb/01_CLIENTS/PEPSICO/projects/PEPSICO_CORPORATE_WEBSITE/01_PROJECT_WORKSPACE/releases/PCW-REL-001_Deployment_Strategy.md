# PCW-REL-001 Deployment Strategy

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-REL-001 |
| Version | 1.0 |
| Author | Noah Wilson |
| Reviewer | David Wilson |
| Created | 2026-07-27 |
| Last updated | 2026-08-14 |
| Approval status | Approved by David Wilson; acknowledged by Alex Morgan on 2026-08-14 |
| Scope | Project-level (shared; modules reference it) |
| Links | See body |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-08-14 | Noah Wilson | Approved |

## Environments
| Environment | Purpose | Deploy trigger |
|---|---|---|
| Development | Developer integration | Every merge to main |
| Staging | QA, UAT and release rehearsal | Every merge to main |
| Production | Live site | Manual approval by PM and DevOps |

## Pipeline
Build, lint, type check, unit tests, axe checks, LCP budget, security scan, container build, deploy to staging, smoke tests, manual approval, blue/green deploy to production, post-deploy smoke tests.

## Database migrations
Forward-only, backwards-compatible migrations run before the new version receives traffic. A restore point is created immediately before every production migration.

## Rollback
Blue/green switch back within 5 minutes. If a migration prevents rollback, restore from the pre-release backup (rehearsed on staging before R1).

## Release windows
Weekday 07:00-09:00 US Eastern, no releases on Fridays or during content freezes.

## Approvals
PM sign-off plus client acknowledgment recorded on the Deployment phase of each module.
