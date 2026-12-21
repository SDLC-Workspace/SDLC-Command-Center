# Tasks: Search

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

4 tasks.

### PCW-T083 - Search requirements and content-type priorities

| Field | Value |
|---|---|
| Task ID | PCW-T083 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | SRCH - Search |
| SDLC phase | P2 Analysis (Requirements Gathering) |
| Assigned to | Sarah Johnson |
| Reviewer / approver | Alex Morgan |
| Priority | Medium |
| Status | Completed |
| Start | 2026-07-20 |
| Due | 2026-08-21 |
| Completed | 2026-08-21 |
| Estimated effort | 20 h |
| Actual effort | 20 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-07-15 |
| Last updated | 2026-08-21 |

**Description.** Document search behaviour and ranking priorities with PepsiCo.

**Acceptance criteria.** Requirements approved by Laura Bennett.

**Deliverables.** Search requirements specification

**Completion note.** Six requirements agreed; 30 benchmark queries to be agreed before UAT (RSK-07).

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-15 | To Do | Alex Morgan | Task created |
| 2026-07-20 | In Progress | Sarah Johnson | Work started |
| 2026-08-21 | Completed | Sarah Johnson | Six requirements agreed; 30 benchmark queries to be agreed before UAT (RSK-07). |

---

### PCW-T084 - Search results page design and relevance rules

| Field | Value |
|---|---|
| Task ID | PCW-T084 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | SRCH - Search |
| SDLC phase | P3 Design |
| Assigned to | Emily Carter |
| Reviewer / approver | Alex Morgan |
| Priority | Medium |
| Status | Completed |
| Start | 2026-08-31 |
| Due | 2026-11-27 |
| Completed | 2026-11-27 |
| Estimated effort | 32 h |
| Actual effort | 40 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-08-26 |
| Last updated | 2026-11-27 |

**Description.** Design the box, results, filters and zero-results page.

**Acceptance criteria.** Design ready for client approval.

**Deliverables.** Search UI design specification v0.9

**Completion note.** Design complete after two iterations on grouping. Submitted to Laura Bennett 2 Dec.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-26 | To Do | Alex Morgan | Task created |
| 2026-08-31 | In Progress | Emily Carter | Work started |
| 2026-11-27 | Completed | Emily Carter | Design complete after two iterations on grouping. Submitted to Laura Bennett 2 Dec. |

---

### PCW-T085 - Search architecture: OpenSearch index and sync from CMS

| Field | Value |
|---|---|
| Task ID | PCW-T085 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | SRCH - Search |
| SDLC phase | P3 Design |
| Assigned to | David Wilson |
| Reviewer / approver | Grace Miller |
| Priority | Medium |
| Status | Completed |
| Start | 2026-10-05 |
| Due | 2026-11-20 |
| Completed | 2026-11-20 |
| Estimated effort | 24 h |
| Actual effort | 26 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-09-30 |
| Last updated | 2026-11-20 |

**Description.** Design the index mapping and webhook sync.

**Acceptance criteria.** Architecture reviewed by the board.

**Deliverables.** Search architecture note

**Completion note.** Index per content type with webhook sync within 5 minutes; draft content excluded.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-30 | To Do | Alex Morgan | Task created |
| 2026-10-05 | In Progress | David Wilson | Work started |
| 2026-11-20 | Completed | David Wilson | Index per content type with webhook sync within 5 minutes; draft content excluded. |

---

### PCW-T086 - Spike: index CMS content into OpenSearch

| Field | Value |
|---|---|
| Task ID | PCW-T086 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | SRCH - Search |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | In Progress |
| Start | 2026-12-07 |
| Due | 2026-12-18 |
| Completed | - |
| Estimated effort | 16 h |
| Actual effort | 6 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-12-02 |
| Last updated | 2026-12-07 |

**Description.** Infrastructure-only spike started during Design review (DEC-11).

**Acceptance criteria.** Sample of 200 entries indexed and queryable.

**Deliverables.** Spike branch and notes

**Progress update.** Index created and 80 entries synced. Working on the webhook retry path. No user interface work yet.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-12-02 | To Do | Alex Morgan | Task created |
| 2026-12-07 | In Progress | Daniel Thomas | Work started |

---
