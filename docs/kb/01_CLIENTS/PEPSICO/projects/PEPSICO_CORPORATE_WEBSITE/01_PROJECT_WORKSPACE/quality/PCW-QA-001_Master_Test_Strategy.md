# PCW-QA-001 Master Test Strategy

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-QA-001 |
| Version | 1.0 |
| Author | Sophia Taylor |
| Reviewer | Alex Morgan |
| Created | 2026-06-01 |
| Last updated | 2026-06-26 |
| Approval status | Approved by Alex Morgan; client approved with Master SRS on 2026-06-26 |
| Scope | Project-level (shared; modules reference it) |
| Links | See body |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.9 | 2026-06-15 | Sophia Taylor | Review draft |
| 1.0 | 2026-06-26 | Sophia Taylor | Approved |

## Test levels
Unit tests by developers (API coverage target 80%, NFR-08); component and integration tests in CI; system and regression tests by QA; user acceptance testing (UAT) by PepsiCo approvers.

## Test types per module
Functional, integration, regression, UI, cross-browser (latest two versions of Chrome, Edge, Firefox, Safari on macOS and iOS), responsive (360, 768, 1440 px), accessibility (axe plus keyboard and screen reader), security (OWASP ASVS L2 checks), performance (LCP and API load).

## Defect severity and priority
| Severity | Meaning | Release rule |
|---|---|---|
| Critical | Data loss, security breach, site down | Must be zero |
| High | Core feature broken or WCAG A failure | Must be zero |
| Medium | Feature impaired, workaround exists | Fix or approve deferral |
| Low | Cosmetic | May defer |
Priority P1 to P4 sets fix order. Fixed defects are retested and verified by a tester before closure.

## Entry and exit criteria
Entry: build passing on main, test plan approved by the QA Lead. Exit: every requirement has a passing test, no open Critical/High defects, client UAT approval.

## Traceability
Every test case links to at least one functional or non-functional requirement; see the traceability matrix.
