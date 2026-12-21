# Task Register

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

95 tasks. Statuses: Not Started, To Do, In Progress, Under Review, Blocked, Completed, On Hold (definitions in the data dictionary). Full records are in the per-module task files in this folder.

| Task | Module | Phase | Title | Assignee | Reviewer | Priority | Status | Start | Due | Completed |
|---|---|---|---|---|---|---|---|---|---|---|
| PCW-T001 | Content Management System | P1 | Define CMS content model scope | Sarah Johnson | Alex Morgan | High | Completed | 2026-05-18 | 2026-05-27 | 2026-05-27 |
| PCW-T002 | Content Management System | P3 | Design content types and editorial workflow | David Wilson | Sarah Johnson | High | Completed | 2026-06-22 | 2026-07-17 | 2026-07-16 |
| PCW-T003 | Content Management System | P4 | Implement content types (Page, Press Release, Brand, Leader, Report, Menu) | Daniel Thomas | David Wilson | Critical | Completed | 2026-07-27 | 2026-08-21 | 2026-08-20 |
| PCW-T004 | Content Management System | P4 | Draft-review-publish workflow with scheduled publishing | Daniel Thomas | David Wilson | High | Completed | 2026-08-24 | 2026-09-18 | 2026-09-17 |
| PCW-T005 | Content Management System | P4 | Media library with mandatory alt text and image renditions | Olivia Martin | David Wilson | High | Completed | 2026-08-24 | 2026-09-18 | 2026-09-17 |
| PCW-T006 | Content Management System | P4 | PostgreSQL schema, migrations and nightly backups | James Anderson | David Wilson | High | Completed | 2026-07-27 | 2026-08-14 | 2026-08-13 |
| PCW-T007 | Content Management System | P5 | Execute CMS functional and workflow test cases | Ethan Davis | Sophia Taylor | High | Completed | 2026-09-28 | 2026-10-16 | 2026-10-15 |
| PCW-T008 | Content Management System | P5 | Penetration test of the CMS admin surface | Grace Miller | Sophia Taylor | Critical | Completed | 2026-10-05 | 2026-10-23 | 2026-10-22 |
| PCW-T009 | Content Management System | P6 | Production database migration and content freeze for R1 | Noah Wilson | David Wilson | Critical | Completed | 2026-11-09 | 2026-11-14 | 2026-11-14 |
| PCW-T010 | Content Management System | P7 | Investigate scheduled-publishing delay (INC-CMS-01) | Daniel Thomas | David Wilson | High | In Progress | 2026-12-07 | 2026-12-16 | - |
| PCW-T011 | Content Management System | P2 | Confirm SSO and role requirements with PepsiCo IT | Sarah Johnson | Alex Morgan | High | Completed | 2026-06-01 | 2026-06-12 | 2026-06-12 |
| PCW-T012 | Content Management System | P4 | Integrate SAML 2.0 SSO with the client identity provider | Daniel Thomas | Grace Miller | Critical | Completed | 2026-07-27 | 2026-08-21 | 2026-08-20 |
| PCW-T013 | Content Management System | P4 | Role-based access control: Viewer, Editor, Publisher, Admin | Olivia Martin | David Wilson | Critical | Completed | 2026-08-24 | 2026-09-11 | 2026-09-10 |
| PCW-T014 | Content Management System | P4 | Admin audit log for sign-ins and role changes | James Anderson | Grace Miller | High | Completed | 2026-08-24 | 2026-09-11 | 2026-09-11 |
| PCW-T015 | Content Management System | P5 | Security testing of sessions, RBAC and SSO assertions | Grace Miller | Sophia Taylor | Critical | Completed | 2026-09-28 | 2026-10-23 | 2026-10-22 |
| PCW-T016 | Content Management System | P5 | Functional tests for role permissions | Ethan Davis | Sophia Taylor | High | Completed | 2026-10-19 | 2026-10-27 | 2026-10-27 |
| PCW-T018 | Global Navigation | P3 | Navigation information architecture and mega-menu wireframes | Emily Carter | Alex Morgan | High | Completed | 2026-06-29 | 2026-07-24 | 2026-07-23 |
| PCW-T019 | Global Navigation | P4 | Implement responsive homepage navigation (header and mega menu) | Michael Brown | David Wilson | Critical | Completed | 2026-08-03 | 2026-08-28 | 2026-08-27 |
| PCW-T020 | Global Navigation | P4 | Mobile navigation drawer with focus trap | Michael Brown | David Wilson | High | Completed | 2026-08-31 | 2026-09-11 | 2026-09-11 |
| PCW-T021 | Global Navigation | P4 | Footer, breadcrumbs, legal links and skip-to-content link | Olivia Martin | David Wilson | Medium | Completed | 2026-09-07 | 2026-09-18 | 2026-09-17 |
| PCW-T022 | Global Navigation | P4 | Menu API: CMS menu tree endpoint | Daniel Thomas | David Wilson | High | Completed | 2026-08-10 | 2026-08-21 | 2026-08-21 |
| PCW-T023 | Global Navigation | P5 | Cross-browser and keyboard navigation testing | Ethan Davis | Sophia Taylor | High | Completed | 2026-10-05 | 2026-10-23 | 2026-10-22 |
| PCW-T024 | Global Navigation | P7 | Hotfix: mega menu flicker on Safari (INC-NAV-01) | Michael Brown | David Wilson | High | Completed | 2026-11-18 | 2026-11-19 | 2026-11-19 |
| PCW-T025 | Homepage | P1 | Homepage objectives and KPI baseline | Alex Morgan | Rachel Kim | Medium | Completed | 2026-05-25 | 2026-06-03 | 2026-06-03 |
| PCW-T026 | Homepage | P2 | Homepage stakeholder workshop and user stories | Sarah Johnson | Alex Morgan | High | Completed | 2026-06-08 | 2026-06-26 | 2026-06-25 |
| PCW-T027 | Homepage | P3 | Homepage high-fidelity designs (desktop, tablet, mobile) | Emily Carter | Alex Morgan | High | Completed | 2026-07-06 | 2026-08-07 | 2026-08-06 |
| PCW-T028 | Homepage | P4 | Implement HeroCarousel with pause control | Michael Brown | David Wilson | High | Completed | 2026-08-17 | 2026-09-04 | 2026-09-04 |
| PCW-T029 | Homepage | P4 | Implement BrandStrip, NewsTeaser and ImpactStats components | Olivia Martin | David Wilson | Medium | Completed | 2026-08-31 | 2026-09-18 | 2026-09-18 |
| PCW-T030 | Homepage | P4 | Homepage aggregation endpoint with 60-second cache | Daniel Thomas | David Wilson | High | Completed | 2026-08-24 | 2026-09-11 | 2026-09-10 |
| PCW-T031 | Homepage | P4 | Image optimisation and LCP tuning | Michael Brown | David Wilson | High | Completed | 2026-09-21 | 2026-10-07 | 2026-10-07 |
| PCW-T032 | Homepage | P5 | Validate homepage responsiveness | Ethan Davis | Sophia Taylor | High | Completed | 2026-10-12 | 2026-10-23 | 2026-10-22 |
| PCW-T033 | Homepage | P5 | Accessibility audit of homepage (WCAG 2.1 AA) | Sophia Taylor | Alex Morgan | High | Completed | 2026-10-19 | 2026-10-30 | 2026-10-29 |
| PCW-T034 | Homepage | P6 | Homepage production verification after R1 | Ethan Davis | Sophia Taylor | High | Completed | 2026-11-16 | 2026-11-16 | 2026-11-16 |
| PCW-T035 | Homepage | P7 | Iteration 2: replace hero carousel with a single video banner (CR-005) | Emily Carter | Alex Morgan | Medium | Not Started | 2027-01-04 | 2027-01-22 | - |
| PCW-T036 | About PepsiCo | P2 | Requirements for history timeline and presence map | Sarah Johnson | Alex Morgan | Medium | Completed | 2026-06-15 | 2026-07-10 | 2026-07-09 |
| PCW-T037 | About PepsiCo | P3 | Timeline and map interaction design | Emily Carter | Alex Morgan | Medium | Completed | 2026-07-20 | 2026-08-21 | 2026-08-20 |
| PCW-T038 | About PepsiCo | P4 | Build keyboard-operable history timeline | Olivia Martin | David Wilson | High | Completed | 2026-08-31 | 2026-09-25 | 2026-09-24 |
| PCW-T039 | About PepsiCo | P4 | Global presence map with accessible region list | Michael Brown | David Wilson | Medium | Completed | 2026-09-28 | 2026-10-09 | 2026-10-09 |
| PCW-T040 | About PepsiCo | P4 | Load revised timeline content and cross-links (CR-002) | Olivia Martin | Sarah Johnson | Medium | Completed | 2026-10-21 | 2026-10-30 | 2026-10-29 |
| PCW-T041 | About PepsiCo | P5 | Execute About PepsiCo test cases and retest timeline fixes | Ethan Davis | Sophia Taylor | High | Completed | 2026-11-02 | 2026-11-25 | 2026-11-25 |
| PCW-T042 | About PepsiCo | P6 | Prepare R1.1 release checklist and release notes | Noah Wilson | Alex Morgan | High | Completed | 2026-11-30 | 2026-12-09 | 2026-12-09 |
| PCW-T043 | About PepsiCo | P6 | Deploy R1.1 to production | Noah Wilson | David Wilson | Critical | To Do | 2026-12-14 | 2026-12-14 | - |
| PCW-T044 | About PepsiCo | P6 | Production smoke test of About PepsiCo | Ethan Davis | Sophia Taylor | High | To Do | 2026-12-14 | 2026-12-15 | - |
| PCW-T045 | About PepsiCo | P3 | Leadership profile grid and bio page design | Emily Carter | Alex Morgan | Medium | Completed | 2026-07-27 | 2026-08-26 | 2026-08-25 |
| PCW-T046 | About PepsiCo | P4 | Build Leadership grid grouped by Executive Committee and Board | Michael Brown | David Wilson | Medium | Completed | 2026-08-31 | 2026-09-25 | 2026-09-25 |
| PCW-T047 | About PepsiCo | P4 | Leader profile page with structured data | Michael Brown | David Wilson | Medium | Completed | 2026-09-28 | 2026-10-14 | 2026-10-14 |
| PCW-T048 | About PepsiCo | P4 | CMS validation for Leader type: required alt text and sort order | Daniel Thomas | David Wilson | Medium | Completed | 2026-10-05 | 2026-10-16 | 2026-10-16 |
| PCW-T049 | About PepsiCo | P5 | Execute Leadership test cases | Ethan Davis | Sophia Taylor | High | Completed | 2026-11-02 | 2026-11-19 | 2026-11-19 |
| PCW-T050 | About PepsiCo | P5 | Prepare About and Leadership UAT pack and request client approval | Sophia Taylor | Alex Morgan | High | Completed | 2026-11-25 | 2026-11-26 | 2026-11-26 |
| PCW-T051 | News & Media | P4 | News listing with topic and year filters | Olivia Martin | David Wilson | High | Completed | 2026-09-07 | 2026-10-02 | 2026-10-01 |
| PCW-T052 | News & Media | P4 | Article page with share links and related articles | Michael Brown | David Wilson | High | Completed | 2026-09-28 | 2026-10-23 | 2026-10-23 |
| PCW-T053 | News & Media | P4 | Media kit downloads with usage-terms acknowledgement | Daniel Thomas | David Wilson | High | Completed | 2026-10-12 | 2026-11-06 | 2026-11-05 |
| PCW-T054 | News & Media | P4 | RSS 2.0 feed for press releases | Daniel Thomas | David Wilson | Medium | Completed | 2026-10-26 | 2026-11-11 | 2026-11-11 |
| PCW-T055 | News & Media | P5 | Write and execute News & Media test cases | Ethan Davis | Sophia Taylor | High | In Progress | 2026-11-16 | 2026-12-11 | - |
| PCW-T056 | News & Media | P5 | Fix RSS pubDate time zone defect (DEF-NEWS-02) | Daniel Thomas | David Wilson | High | In Progress | 2026-12-08 | 2026-12-14 | - |
| PCW-T057 | News & Media | P5 | Add test case for press contact block (FR-NEWS-05) | Ethan Davis | Sophia Taylor | Medium | To Do | 2026-12-14 | 2026-12-16 | - |
| PCW-T058 | API Integration | P3 | API gateway design and OpenAPI 3.1 specification | David Wilson | Grace Miller | Critical | Completed | 2026-07-13 | 2026-08-14 | 2026-08-14 |
| PCW-T059 | API Integration | P4 | Content aggregation endpoints with Redis caching | Daniel Thomas | David Wilson | Critical | Completed | 2026-08-24 | 2026-09-25 | 2026-09-24 |
| PCW-T060 | API Integration | P4 | Product catalogue ingestion from the client data feed (sample) | James Anderson | David Wilson | High | Completed | 2026-09-14 | 2026-10-23 | 2026-10-23 |
| PCW-T061 | API Integration | P4 | ESG metrics endpoint | James Anderson | David Wilson | High | Completed | 2026-10-19 | 2026-11-06 | 2026-11-06 |
| PCW-T062 | API Integration | P4 | Contact submission endpoint with CRM forwarding adapter (mock) | Daniel Thomas | Grace Miller | High | Completed | 2026-10-26 | 2026-11-13 | 2026-11-12 |
| PCW-T063 | API Integration | P4 | Rate limiting and API key management | Noah Wilson | Grace Miller | High | Completed | 2026-10-12 | 2026-10-30 | 2026-10-30 |
| PCW-T064 | API Integration | P5 | Contract tests for all endpoints | Ethan Davis | Sophia Taylor | High | In Progress | 2026-11-16 | 2026-12-11 | - |
| PCW-T065 | API Integration | P5 | Load test: p95 latency under 300 ms at 200 req/s | Noah Wilson | Sophia Taylor | High | Completed | 2026-11-23 | 2026-12-04 | 2026-12-03 |
| PCW-T066 | API Integration | P5 | Fix product feed import rejecting UTF-8 BOM (DEF-API-01) | James Anderson | David Wilson | Medium | In Progress | 2026-12-07 | 2026-12-15 | - |
| PCW-T067 | API Integration | P5 | API security test: auth, rate limit and injection | Grace Miller | Sophia Taylor | Critical | Completed | 2026-11-16 | 2026-12-02 | 2026-12-02 |
| PCW-T068 | Product Listing & Details | P3 | Product listing filters and card design | Emily Carter | Alex Morgan | High | Completed | 2026-08-03 | 2026-09-11 | 2026-09-10 |
| PCW-T069 | Product Listing & Details | P4 | Brand grid with pagination (24 per page) | Michael Brown | David Wilson | High | Completed | 2026-09-21 | 2026-10-16 | 2026-10-16 |
| PCW-T070 | Product Listing & Details | P4 | Category and region filters with URL state | Michael Brown | David Wilson | High | Under Review | 2026-10-19 | 2026-11-27 | - |
| PCW-T071 | Product Listing & Details | P4 | Sort options and empty-state handling | Olivia Martin | David Wilson | Medium | In Progress | 2026-11-30 | 2026-12-16 | - |
| PCW-T072 | Product Listing & Details | P4 | Integrate listing with the products endpoint | Olivia Martin | David Wilson | High | To Do | 2026-12-14 | 2026-12-18 | - |
| PCW-T073 | Product Listing & Details | P3 | Rework nutrition panel for regional formats (CR-003) | Emily Carter | David Wilson | High | Completed | 2026-10-12 | 2026-10-23 | 2026-10-23 |
| PCW-T074 | Product Listing & Details | P4 | Brand detail page template with variants | Olivia Martin | David Wilson | High | Completed | 2026-09-21 | 2026-10-30 | 2026-10-29 |
| PCW-T075 | Product Listing & Details | P4 | Nutrition panel component (US and EU formats) | Olivia Martin | David Wilson | High | In Progress | 2026-11-02 | 2026-12-16 | - |
| PCW-T076 | Product Listing & Details | P4 | Allergen statement and where-to-buy outbound link | Michael Brown | David Wilson | Medium | Completed | 2026-11-09 | 2026-11-20 | 2026-11-20 |
| PCW-T077 | Product Listing & Details | P4 | Related brands block | Michael Brown | David Wilson | Low | To Do | 2026-12-14 | 2026-12-18 | - |
| PCW-T078 | Sustainability | P3 | Sustainability dashboard and report library design | Emily Carter | Alex Morgan | Medium | Completed | 2026-08-10 | 2026-09-18 | 2026-09-18 |
| PCW-T079 | Sustainability | P4 | Pillar overview pages (Agriculture, Water, Packaging, Climate) | Olivia Martin | David Wilson | Medium | Completed | 2026-09-28 | 2026-10-23 | 2026-10-22 |
| PCW-T080 | Sustainability | P4 | Metrics charts with accessible data tables | Michael Brown | David Wilson | High | Blocked | 2026-10-26 | 2026-12-04 | - |
| PCW-T081 | Sustainability | P4 | Report library with year filter and PDF metadata | Olivia Martin | David Wilson | Medium | In Progress | 2026-11-23 | 2026-12-11 | - |
| PCW-T082 | Sustainability | P4 | Metric source and reporting-year footnotes | Michael Brown | Sarah Johnson | Medium | Not Started | 2026-12-14 | 2026-12-18 | - |
| PCW-T083 | Search | P2 | Search requirements and content-type priorities | Sarah Johnson | Alex Morgan | Medium | Completed | 2026-07-20 | 2026-08-21 | 2026-08-21 |
| PCW-T084 | Search | P3 | Search results page design and relevance rules | Emily Carter | Alex Morgan | Medium | Completed | 2026-08-31 | 2026-11-27 | 2026-11-27 |
| PCW-T085 | Search | P3 | Search architecture: OpenSearch index and sync from CMS | David Wilson | Grace Miller | Medium | Completed | 2026-10-05 | 2026-11-20 | 2026-11-20 |
| PCW-T086 | Search | P4 | Spike: index CMS content into OpenSearch | Daniel Thomas | David Wilson | Medium | In Progress | 2026-12-07 | 2026-12-18 | - |
| PCW-T087 | Contact Us | P2 | Update SRS for consent, retention notice and regional routing (CR-004) | Sarah Johnson | Alex Morgan | High | Under Review | 2026-12-02 | 2026-12-15 | - |
| PCW-T088 | Contact Us | P3 | Contact form design with topic routing | Emily Carter | Alex Morgan | High | Completed | 2026-08-31 | 2026-10-30 | 2026-10-29 |
| PCW-T089 | Contact Us | P3 | Form processing and anti-spam design | David Wilson | Grace Miller | High | Completed | 2026-09-14 | 2026-11-13 | 2026-11-13 |
| PCW-T090 | Contact Us | P2 | Impact assessment of CR-004 on the approved design | David Wilson | Alex Morgan | High | In Progress | 2026-12-07 | 2026-12-15 | - |
| PCW-T091 | Project workspace | P1 | Prepare project charter and governance model | Alex Morgan | Rachel Kim | High | Completed | 2026-05-04 | 2026-05-15 | 2026-05-14 |
| PCW-T092 | Project workspace | P1 | Baseline budget, resource plan and master timeline | Alex Morgan | Rachel Kim | High | Completed | 2026-05-15 | 2026-05-22 | 2026-05-22 |
| PCW-T093 | Project workspace | P1 | Feasibility study | David Wilson | Alex Morgan | High | Completed | 2026-05-04 | 2026-05-20 | 2026-05-19 |
| PCW-T094 | Content Management System | P4 | Set up CI/CD pipeline and Dev/Staging/Prod environments | Noah Wilson | David Wilson | High | Completed | 2026-07-27 | 2026-08-14 | 2026-08-13 |
| PCW-T095 | Content Management System | P7 | Bulk alt-text report for editors (MR-CMS-01) | Olivia Martin | David Wilson | Low | On Hold | 2027-01-05 | 2027-01-15 | - |
| PCW-T097 | Contact Us | P2 | Contact Us requirements (SRS v1.2) | Sarah Johnson | Alex Morgan | High | Completed | 2026-07-20 | 2026-08-21 | 2026-08-20 |
