# PCW-RSK-001 Risk Register

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-RSK-001 |
| Version | 1.6 |
| Author | Alex Morgan |
| Reviewer | Rachel Kim |
| Created | 2026-05-22 |
| Last updated | 2026-12-08 |
| Approval status | Reviewed monthly at steering; internal only (D-20) |
| Scope | Project-level (shared; modules reference it) |
| Links | Related: risk alerts. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-05-29 | Alex Morgan | Baseline: 6 risks |
| 1.6 | 2026-12-08 | Alex Morgan | 10 risks; RSK-03 and RSK-09 realised |

**Visibility: internal only** (D-20). Score = probability x impact (Low 1, Medium 2, High 3).

| ID | Risk | Probability | Impact | Score | Owner | Mitigation | Status | Modules | Raised |
|---|---|---|---|---|---|---|---|---|---|
| RSK-01 | Late client content (ESG dataset, history timeline) delays page completion | High | High | 9 | Alex Morgan | Content calendar agreed with PepsiCo; weekly content check in client status call; build with sample data where allowed. | Open (realised on Sustainability) | SUST, ABOUT | 2026-05-29 |
| RSK-02 | Product data feed arrives with inconsistent formats | Medium | High | 6 | David Wilson | Schema validation on ingestion; quarantine rejected rows; feed contract agreed in Design. | Open | API, PROD | 2026-06-05 |
| RSK-03 | Late privacy requirements change approved scope | Medium | High | 6 | Alex Morgan | Privacy review by Hannah Lee at Analysis approval; change requests assessed within 5 working days. | Open (realised via CR-004) | CONT | 2026-06-05 |
| RSK-08 | Holiday period (18 Dec - 4 Jan) slows client approvals | High | Medium | 6 | Alex Morgan | Approval requests sent before 15 Dec; named deputies for Laura Bennett and Marcus Reed. | Open | SRCH, CONT, SUST | 2026-11-27 |
| RSK-04 | Accessibility defects found late in Testing | Medium | Medium | 4 | Sophia Taylor | axe checks in CI on every pull request; designer contrast checks before design approval. | Mitigated | HOME, NAV, ABOUT | 2026-06-05 |
| RSK-06 | Backend knowledge concentrated in one developer | Medium | Medium | 4 | Alex Morgan | Olivia Martin pairs on CMS and API work; architecture notes kept current. | Open | CMS, API, NEWS, CONT | 2026-07-24 |
| RSK-07 | Search relevance acceptance is subjective | Medium | Medium | 4 | Sarah Johnson | Agree 30 benchmark queries with expected top results before UAT. | Open | SRCH | 2026-08-28 |
| RSK-09 | Scheduled publishing runs late under load | Medium | Medium | 4 | Daniel Thomas | Investigate scheduler polling and row locks (INC-CMS-01); manual publish as workaround. | Open (realised as INC-CMS-01) | CMS | 2026-12-04 |
| RSK-05 | Editor sign-in depends on the client identity provider | Low | High | 3 | Grace Miller | One break-glass admin account with hardware-key MFA, stored in the client vault; quarterly test. | Mitigated | CMS | 2026-06-19 |
| RSK-10 | Large hero media slows the homepage | Low | Medium | 2 | Michael Brown | Image renditions, video poster frames and LCP budget in CI. | Closed | HOME | 2026-07-10 |

## Open rule-engine alerts linked to these risks
| Alert | Rule | Reference | Severity | State |
|---|---|---|---|---|
| AL-002 | SRS_CHANGED_AFTER_DESIGN_APPROVAL | CONT-P2 | High | Acknowledged |
| AL-003 | PR_IDLE | PROD-P4 | Medium | Open |
| AL-004 | PHASE_BEHIND_PLAN | SUST-P4 | High | Assigned |
| AL-005 | REQUIREMENT_WITHOUT_TEST | FR-NEWS-05 | Medium | Assigned |
| AL-006 | PHASE_BEHIND_PLAN | CONT-P2 | High | Acknowledged |
| AL-007 | PHASE_BEHIND_PLAN | SRCH-P3 | Medium | Snoozed |

Full alert detail: 07_REPORTS/risk_alerts.md.
