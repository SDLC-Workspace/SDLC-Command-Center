# Tasks: API Integration

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

10 tasks.

### PCW-T058 - API gateway design and OpenAPI 3.1 specification

| Field | Value |
|---|---|
| Task ID | PCW-T058 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P3 Design |
| Assigned to | David Wilson |
| Reviewer / approver | Grace Miller |
| Priority | Critical |
| Status | Completed |
| Start | 2026-07-13 |
| Due | 2026-08-14 |
| Completed | 2026-08-14 |
| Estimated effort | 40 h |
| Actual effort | 42 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-07-08 |
| Last updated | 2026-08-14 |

**Description.** Specify all endpoints, caching and security.

**Acceptance criteria.** Specification reviewed and approved.

**Deliverables.** OpenAPI 3.1 file

**Completion note.** Specification complete with caching rules and security scheme. Architecture board feedback applied.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-08 | To Do | Alex Morgan | Task created |
| 2026-07-13 | In Progress | David Wilson | Work started |
| 2026-08-14 | Completed | David Wilson | Specification complete with caching rules and security scheme. Architecture board feedback applied. |

---

### PCW-T059 - Content aggregation endpoints with Redis caching

| Field | Value |
|---|---|
| Task ID | PCW-T059 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | Critical |
| Status | Completed |
| Start | 2026-08-24 |
| Due | 2026-09-25 |
| Completed | 2026-09-24 |
| Estimated effort | 48 h |
| Actual effort | 50 h |
| Dependencies | None |
| Requirements | FR-API-01, FR-API-05 |
| Created | 2026-08-19 |
| Last updated | 2026-09-24 |

**Description.** Page-ready endpoints with tag-based cache invalidation.

**Acceptance criteria.** p95 under 300 ms; preview bypasses cache.

**Deliverables.** pcw-api#12 merged

**Completion note.** Aggregation endpoints and Redis cache delivered; p95 120 ms under 200 requests/s on staging.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-19 | To Do | Alex Morgan | Task created |
| 2026-08-24 | In Progress | Daniel Thomas | Work started |
| 2026-09-23 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-09-24 | Completed | Daniel Thomas | Aggregation endpoints and Redis cache delivered; p95 120 ms under 200 requests/s on staging. |

---

### PCW-T060 - Product catalogue ingestion from the client data feed (sample)

| Field | Value |
|---|---|
| Task ID | PCW-T060 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | James Anderson |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-09-14 |
| Due | 2026-10-23 |
| Completed | 2026-10-23 |
| Estimated effort | 48 h |
| Actual effort | 58 h |
| Dependencies | None |
| Requirements | FR-API-02 |
| Created | 2026-09-09 |
| Last updated | 2026-10-23 |

**Description.** Nightly import with schema validation and quarantine.

**Acceptance criteria.** Valid rows load; invalid rows quarantined with reason.

**Deliverables.** pcw-api#19 merged

**Completion note.** Ingester built with JSON schema validation and a quarantine table. Took longer because of inconsistent sample feed fields.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-09 | To Do | Alex Morgan | Task created |
| 2026-09-14 | In Progress | James Anderson | Work started |
| 2026-10-22 | Under Review | James Anderson | Submitted for review by David Wilson |
| 2026-10-23 | Completed | James Anderson | Ingester built with JSON schema validation and a quarantine table. Took longer because of inconsistent sample feed fields. |

---

### PCW-T063 - Rate limiting and API key management

| Field | Value |
|---|---|
| Task ID | PCW-T063 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Noah Wilson |
| Reviewer / approver | Grace Miller |
| Priority | High |
| Status | Completed |
| Start | 2026-10-12 |
| Due | 2026-10-30 |
| Completed | 2026-10-30 |
| Estimated effort | 16 h |
| Actual effort | 18 h |
| Dependencies | None |
| Requirements | FR-API-05 |
| Created | 2026-10-07 |
| Last updated | 2026-10-30 |

**Description.** Per-IP limits and keys for internal clients.

**Acceptance criteria.** More than 60 requests/min to /contact returns 429.

**Deliverables.** pcw-api#23 merged

**Completion note.** Limits and key rotation delivered. Added Retry-After header after a QA remark.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-07 | To Do | Alex Morgan | Task created |
| 2026-10-12 | In Progress | Noah Wilson | Work started |
| 2026-10-29 | Under Review | Noah Wilson | Submitted for review by Grace Miller |
| 2026-10-30 | Completed | Noah Wilson | Limits and key rotation delivered. Added Retry-After header after a QA remark. |

---

### PCW-T061 - ESG metrics endpoint

| Field | Value |
|---|---|
| Task ID | PCW-T061 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | James Anderson |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-10-19 |
| Due | 2026-11-06 |
| Completed | 2026-11-06 |
| Estimated effort | 20 h |
| Actual effort | 18 h |
| Dependencies | None |
| Requirements | FR-API-03 |
| Created | 2026-10-14 |
| Last updated | 2026-11-06 |

**Description.** Endpoint for pillar metrics with sources.

**Acceptance criteria.** Every metric includes source and reporting year.

**Deliverables.** pcw-api#26 merged

**Completion note.** Endpoint delivered with sample metrics; real FY2025 dataset still pending from PepsiCo.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-14 | To Do | Alex Morgan | Task created |
| 2026-10-19 | In Progress | James Anderson | Work started |
| 2026-11-05 | Under Review | James Anderson | Submitted for review by David Wilson |
| 2026-11-06 | Completed | James Anderson | Endpoint delivered with sample metrics; real FY2025 dataset still pending from PepsiCo. |

---

### PCW-T062 - Contact submission endpoint with CRM forwarding adapter (mock)

| Field | Value |
|---|---|
| Task ID | PCW-T062 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | Grace Miller |
| Priority | High |
| Status | Completed |
| Start | 2026-10-26 |
| Due | 2026-11-13 |
| Completed | 2026-11-12 |
| Estimated effort | 24 h |
| Actual effort | 24 h |
| Dependencies | None |
| Requirements | FR-API-04 |
| Created | 2026-10-21 |
| Last updated | 2026-11-12 |

**Description.** Validation, rate limit, storage and mock forwarding.

**Acceptance criteria.** Valid submission returns 202; invalid returns 422.

**Deliverables.** pcw-api#28 merged

**Completion note.** Endpoint merged with adapter interface; mock stores submissions. Will be extended for consent and regional routing under CR-004.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-10-21 | To Do | Alex Morgan | Task created |
| 2026-10-26 | In Progress | Daniel Thomas | Work started |
| 2026-11-11 | Under Review | Daniel Thomas | Submitted for review by Grace Miller |
| 2026-11-12 | Completed | Daniel Thomas | Endpoint merged with adapter interface; mock stores submissions. Will be extended for consent and regional routing under CR-004. |

---

### PCW-T064 - Contract tests for all endpoints

| Field | Value |
|---|---|
| Task ID | PCW-T064 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | In Progress |
| Start | 2026-11-16 |
| Due | 2026-12-11 |
| Completed | - |
| Estimated effort | 32 h |
| Actual effort | 26 h |
| Dependencies | PCW-T059, PCW-T060, PCW-T061, PCW-T062, PCW-T063 |
| Requirements | - |
| Created | 2026-11-11 |
| Last updated | 2026-11-16 |

**Description.** Run contract tests generated from the OpenAPI file.

**Acceptance criteria.** All endpoints pass contract tests.

**Deliverables.** Contract test report

**Progress update.** Ran 112 contract checks; 111 pass. Consumer contract tests for product pages not run until the feed defect is fixed.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-11 | To Do | Alex Morgan | Task created |
| 2026-11-16 | In Progress | Ethan Davis | Work started |

---

### PCW-T067 - API security test: auth, rate limit and injection

| Field | Value |
|---|---|
| Task ID | PCW-T067 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P5 Testing |
| Assigned to | Grace Miller |
| Reviewer / approver | Sophia Taylor |
| Priority | Critical |
| Status | Completed |
| Start | 2026-11-16 |
| Due | 2026-12-02 |
| Completed | 2026-12-02 |
| Estimated effort | 24 h |
| Actual effort | 24 h |
| Dependencies | PCW-T063 |
| Requirements | - |
| Created | 2026-11-11 |
| Last updated | 2026-12-02 |

**Description.** Test API keys, limits and injection paths.

**Acceptance criteria.** No open Critical/High findings.

**Deliverables.** API security test report

**Completion note.** No Critical or High findings. One Low (missing Retry-After header) fixed and verified.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-11 | To Do | Alex Morgan | Task created |
| 2026-11-16 | In Progress | Grace Miller | Work started |
| 2026-12-01 | Under Review | Grace Miller | Submitted for review by Sophia Taylor |
| 2026-12-02 | Completed | Grace Miller | No Critical or High findings. One Low (missing Retry-After header) fixed and verified. |

---

### PCW-T065 - Load test: p95 latency under 300 ms at 200 req/s

| Field | Value |
|---|---|
| Task ID | PCW-T065 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P5 Testing |
| Assigned to | Noah Wilson |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | Completed |
| Start | 2026-11-23 |
| Due | 2026-12-04 |
| Completed | 2026-12-03 |
| Estimated effort | 16 h |
| Actual effort | 18 h |
| Dependencies | PCW-T059 |
| Requirements | - |
| Created | 2026-11-18 |
| Last updated | 2026-12-03 |

**Description.** Run load tests on the staging environment.

**Acceptance criteria.** p95 under 300 ms for 30 minutes at 200 req/s.

**Deliverables.** Load test report

**Completion note.** p95 142 ms and p99 260 ms at 200 req/s for 30 minutes; cache hit ratio 87%. Executed by DevOps because the performance environment is theirs; QA reviewed.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-18 | To Do | Alex Morgan | Task created |
| 2026-11-23 | In Progress | Noah Wilson | Work started |
| 2026-12-02 | Under Review | Noah Wilson | Submitted for review by Sophia Taylor |
| 2026-12-03 | Completed | Noah Wilson | p95 142 ms and p99 260 ms at 200 req/s for 30 minutes; cache hit ratio 87%. Executed by DevOps because the performance environment is theirs; QA reviewed. |

---

### PCW-T066 - Fix product feed import rejecting UTF-8 BOM (DEF-API-01)

| Field | Value |
|---|---|
| Task ID | PCW-T066 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | Platform & Infrastructure |
| Module | API - API Integration |
| SDLC phase | P5 Testing |
| Assigned to | James Anderson |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | In Progress |
| Start | 2026-12-07 |
| Due | 2026-12-15 |
| Completed | - |
| Estimated effort | 6 h |
| Actual effort | 2 h |
| Dependencies | None |
| Requirements | FR-API-02 |
| Created | 2026-12-02 |
| Last updated | 2026-12-09 |

**Description.** Strip the byte-order mark before parsing.

**Acceptance criteria.** Feed with and without BOM imports.

**Deliverables.** pcw-api#31

**Progress update.** Root cause found in the CSV parser. Fix written; adding regression tests for three BOM variants.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-12-02 | To Do | Alex Morgan | Task created |
| 2026-12-07 | In Progress | James Anderson | Work started |

**Comments**

| ID | Date | Author | Visibility | Comment | Reply to |
|---|---|---|---|---|---|
| CMT-021 | 2026-12-09 | James Anderson (IBM) | Internal | Root cause: the CSV parser treats the UTF-8 byte-order mark as part of the first column name. Fix and regression test in progress. |  |

---
