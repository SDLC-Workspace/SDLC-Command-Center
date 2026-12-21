# PCW-BUD-001 Project Budget

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-BUD-001 |
| Version | 1.2 |
| Author | Alex Morgan |
| Reviewer | Rachel Kim |
| Created | 2026-05-11 |
| Last updated | 2026-12-08 |
| Approval status | Baseline approved by Rachel Kim 2026-05-22; v1.2 updated 2026-12-08 (internal; budget is hidden from client users) |
| Scope | Project-level (shared; modules reference it) |
| Links | Visibility: internal only (D-20). |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-05-22 | Alex Morgan | Baseline |
| 1.1 | 2026-10-21 | Alex Morgan | CR-002 and CR-003 charged to contingency |
| 1.2 | 2026-12-08 | Alex Morgan | Actuals to end of November; CR-005 committed |

All amounts are fictional USD. **Visibility: internal only.**

## Budget by work area (to 2026-11-30)
| Work area | Budget | Spent to date | Remaining | Utilisation |
|---|---|---|---|---|
| Project management and governance | 140,000 | 96,000 | 44,000 | 68.6% |
| Business analysis and requirements | 120,000 | 108,000 | 12,000 | 90.0% |
| UX/UI design | 150,000 | 131,000 | 19,000 | 87.3% |
| Development | 560,000 | 371,000 | 189,000 | 66.2% |
| Quality assurance and security testing | 190,000 | 104,000 | 86,000 | 54.7% |
| DevOps, environments and deployment | 95,000 | 61,000 | 34,000 | 64.2% |
| Hypercare and maintenance (Nov 2026 - May 2027) | 90,000 | 11,000 | 79,000 | 12.2% |
| Contingency reserve (used by CR-002, CR-003) | 135,000 | 24,000 | 111,000 | 17.8% |

**Total budget 1,480,000; spent 906,000; remaining 574,000; utilisation 61.2%.**

## Change requests and contingency
| CR | Title | Module | Cost (USD) | Decision | Status |
|---|---|---|---|---|---|
| CR-001 | Add RSS feed to News & Media | NEWS | 0 | Approved | Implemented |
| CR-002 | Revised history timeline content for About PepsiCo | ABOUT | 6,000 | Approved | Implemented |
| CR-003 | Regional nutrition panel formats | PROD | 18,000 | Approved | In implementation |
| CR-004 | Consent, retention notice and regional routing for Contact Us | CONT | 22,000 | Pending | Impact assessment |
| CR-005 | Single video banner on homepage (iteration 2) | HOME | 14,000 | Approved | Planned |

Contingency reserve 135,000; spent 24,000 (CR-002 6,000 and CR-003 18,000); committed 14,000 (CR-005); pending decision 22,000 (CR-004). Contingency remaining if all are approved: 75,000.

## Forecast
Estimate at completion equals the approved budget unless CR-004 is approved and exceeds the remaining contingency; it does not. Utilisation (61%) is below delivery progress (74%) because Hypercare and Maintenance costs fall after R3.
