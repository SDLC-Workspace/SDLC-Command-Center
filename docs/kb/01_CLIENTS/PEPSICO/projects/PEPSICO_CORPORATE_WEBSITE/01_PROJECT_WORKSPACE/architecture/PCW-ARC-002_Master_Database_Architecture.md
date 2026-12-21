# PCW-ARC-002 Master Database Architecture

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-ARC-002 |
| Version | 1.0 |
| Author | James Anderson |
| Reviewer | David Wilson |
| Created | 2026-07-06 |
| Last updated | 2026-07-24 |
| Approval status | Approved by David Wilson on 2026-07-24 |
| Scope | Project-level (shared; modules reference it) |
| Links | Related: PCW-ARC-001. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.9 | 2026-07-17 | James Anderson | Review draft |
| 1.0 | 2026-07-24 | James Anderson | Approved |

## Databases
| Schema | Purpose | Key tables |
|---|---|---|
| `cms` | Editorial content, workflow, media metadata, versions | entry, entry_version, media_asset, preview_token |
| `access` | Users, roles, sessions, audit | user_account, role_assignment, session, audit_event |
| `catalogue` | Product feed data | product, variant, nutrition_value, allergen, feed_import, feed_quarantine |
| `esg` | Sustainability metrics | metric, metric_value, metric_source |
| `contact` | Enquiries | enquiry, routing_rule (retention job deletes after 24 months) |

## Rules
- Every table has created/updated timestamps and, where content is edited, the editor's user id.
- Entry versions are append-only; rollback writes a new version.
- Personal data exists only in `contact.enquiry` and `access.user_account`; both have retention jobs.
- Nightly backups keep 35 days; point-in-time recovery 7 days.

## Main relationships
entry 1-n entry_version; product 1-n variant; variant 1-n nutrition_value; metric 1-n metric_value; metric_value n-1 metric_source; enquiry n-1 routing_rule.
