# Project Dashboard

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

Derived from the underlying task, phase, alert and budget records on 2026-12-11. Formulas are in 99_KNOWLEDGE_BASE_INDEX/data_dictionary.md.

## Overall progress
**73.8%** (average of 10 module progress values).

## Phase-wise progress (average across modules)
| Phase | Progress |
|---|---|
| Planning | 100.0% |
| Analysis (Requirements Gathering) | 97.5% |
| Design | 97.5% |
| Development (Implementation) | 67.5% |
| Testing | 47.5% |
| Deployment | 32.5% |

Maintenance is reported as health: Homepage, Navigation and CMS are live (CMS Attention, others Healthy).

## Category-wise progress
| Category | Progress |
|---|---|
| Corporate Information | 80.6% |
| Brands & Communication | 58.3% |
| User Experience | 72.9% |
| Platform & Infrastructure | 87.5% |

## Module-wise progress
| ID | Module | Progress | Current phase | Status |
|---|---|---|---|---|
| HOME | Homepage | 100.0% | Maintenance | In Progress |
| ABOUT | About PepsiCo | 87.5% | Deployment | In Progress |
| SUST | Sustainability | 54.2% | Development (Implementation) | Blocked |
| PROD | Product Listing & Details | 58.3% | Development (Implementation) | In Progress |
| NEWS | News & Media | 70.8% | Testing | In Progress |
| CONT | Contact Us | 45.8% | Analysis (Requirements Gathering) | Under Review |
| NAV | Global Navigation | 100.0% | Maintenance | In Progress |
| SRCH | Search | 45.8% | Design | Under Review |
| CMS | Content Management System | 100.0% | Maintenance | In Progress |
| API | API Integration | 75.0% | Testing | In Progress |

## Tasks
| Status | Count |
|---|---|
| Not Started | 2 |
| To Do | 5 |
| In Progress | 10 |
| Under Review | 2 |
| Blocked | 1 |
| Completed | 74 |
| On Hold | 1 |
| **Total** | 95 |

Completed 74; in progress 10; overdue 2 (PCW-T080, PCW-T070); blocked 1 (PCW-T080).

## Upcoming deadlines (next 14 days)
| Task | Title | Module | Assignee | Status | Due |
|---|---|---|---|---|---|
| PCW-T081 | Report library with year filter and PDF metadata | Sustainability | Olivia Martin | In Progress | 2026-12-11 |
| PCW-T055 | Write and execute News & Media test cases | News & Media | Ethan Davis | In Progress | 2026-12-11 |
| PCW-T064 | Contract tests for all endpoints | API Integration | Ethan Davis | In Progress | 2026-12-11 |
| PCW-T043 | Deploy R1.1 to production | About PepsiCo | Noah Wilson | To Do | 2026-12-14 |
| PCW-T056 | Fix RSS pubDate time zone defect (DEF-NEWS-02) | News & Media | Daniel Thomas | In Progress | 2026-12-14 |
| PCW-T044 | Production smoke test of About PepsiCo | About PepsiCo | Ethan Davis | To Do | 2026-12-15 |
| PCW-T066 | Fix product feed import rejecting UTF-8 BOM (DEF-API-01) | API Integration | James Anderson | In Progress | 2026-12-15 |
| PCW-T087 | Update SRS for consent, retention notice and regional routing (CR-004) | Contact Us | Sarah Johnson | Under Review | 2026-12-15 |
| PCW-T090 | Impact assessment of CR-004 on the approved design | Contact Us | David Wilson | In Progress | 2026-12-15 |
| PCW-T010 | Investigate scheduled-publishing delay (INC-CMS-01) | Content Management System | Daniel Thomas | In Progress | 2026-12-16 |
| PCW-T075 | Nutrition panel component (US and EU formats) | Product Listing & Details | Olivia Martin | In Progress | 2026-12-16 |
| PCW-T071 | Sort options and empty-state handling | Product Listing & Details | Olivia Martin | In Progress | 2026-12-16 |
| PCW-T057 | Add test case for press contact block (FR-NEWS-05) | News & Media | Ethan Davis | To Do | 2026-12-16 |
| PCW-T082 | Metric source and reporting-year footnotes | Sustainability | Michael Brown | Not Started | 2026-12-18 |
| PCW-T072 | Integrate listing with the products endpoint | Product Listing & Details | Olivia Martin | To Do | 2026-12-18 |
| PCW-T077 | Related brands block | Product Listing & Details | Michael Brown | To Do | 2026-12-18 |
| PCW-T086 | Spike: index CMS content into OpenSearch | Search | Daniel Thomas | In Progress | 2026-12-18 |

## Team workload
| Person | Tasks | Open | Overdue | Remaining hours | Estimated hours | Actual hours |
|---|---|---|---|---|---|---|
| Alex Morgan | 3 | 0 | 0 | 0 | 96 | 98 |
| Sarah Johnson | 7 | 1 | 0 | 0 | 124 | 123 |
| David Wilson | 6 | 1 | 0 | 3 | 182 | 191 |
| Emily Carter | 10 | 1 | 0 | 24 | 292 | 282 |
| Michael Brown | 15 | 4 | 2 | 34 | 318 | 304 |
| Daniel Thomas | 13 | 3 | 0 | 20 | 342 | 344 |
| Olivia Martin | 14 | 4 | 0 | 26 | 338 | 292 |
| James Anderson | 5 | 1 | 0 | 4 | 130 | 130 |
| Sophia Taylor | 2 | 0 | 0 | 0 | 28 | 29 |
| Ethan Davis | 11 | 4 | 0 | 19 | 229 | 217 |
| Noah Wilson | 6 | 1 | 0 | 6 | 120 | 117 |
| Grace Miller | 3 | 0 | 0 | 0 | 96 | 100 |

## Budget utilisation (internal)
Budget 1,480,000; spent 906,000; utilisation 61.2%.

## Risks and issues
Open risks: RSK-01, RSK-02, RSK-03, RSK-06, RSK-07, RSK-08, RSK-09. Open alerts: AL-002, AL-003, AL-004, AL-005, AL-006, AL-007. Delayed phases: SUST-P4, CONT-P2, SRCH-P3. Open incidents: INC-CMS-01.

## Recent activity
| Date | Type | Actor | Event |
|---|---|---|---|
| 2026-12-10 | Client meeting | Laura Bennett | Weekly client status call |
| 2026-12-10 | Comment | Laura Bennett | On SRCH-P3: I will review the search design on Monday 14 Dec. |
| 2026-12-10 | Alert | Alex Morgan | AL-007 PHASE_BEHIND_PLAN on SRCH-P3: Snoozed until 2026-12-14 |
| 2026-12-09 | Task | Alex Morgan | Related brands block: To Do. |
| 2026-12-09 | Task | Alex Morgan | Integrate listing with the products endpoint: To Do. |
| 2026-12-09 | Task | Alex Morgan | Production smoke test of About PepsiCo: To Do. |
| 2026-12-09 | Task | Alex Morgan | Deploy R1.1 to production: To Do. |
| 2026-12-09 | Task | Noah Wilson | Prepare R1.1 release checklist and release notes: Completed. Checklist complete: release notes approved, staging verified, rollback reviewed by David Wilson. |
| 2026-12-09 | Internal meeting | Alex Morgan | Weekly delivery stand-up |
| 2026-12-09 | Comment | James Anderson | On T066: Root cause: the CSV parser treats the UTF-8 byte-order mark as part of the first column name. Fix and regression test in progress. |
| 2026-12-09 | Comment | David Wilson | On T070: Will review on 11 Dec after the API contract-test triage. |
| 2026-12-09 | Alert | Alex Morgan | AL-005 REQUIREMENT_WITHOUT_TEST on FR-NEWS-05: Assigned |
