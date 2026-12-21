# Tasks: Global Navigation

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

7 tasks.

### PCW-T018 - Navigation information architecture and mega-menu wireframes

| Field | Value |
|---|---|
| Task ID | PCW-T018 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P3 Design |
| Assigned to | Emily Carter |
| Reviewer / approver | Alex Morgan |
| Priority | High |
| Status | Completed |
| Start | 2026-06-29 |
| Due | 2026-07-24 |
| Completed | 2026-07-23 |
| Estimated effort | 32 h |
| Actual effort | 34 h |
| Dependencies | None |
| Requirements | - |
| Created | 2026-06-24 |
| Last updated | 2026-07-23 |

**Description.** Define top-level sections, menu depth and mobile behaviour.

**Acceptance criteria.** Wireframes approved by Laura Bennett.

**Deliverables.** Navigation wireframes and IA map

**Completion note.** Five top-level sections and two-level depth agreed with Laura. Wireframes cover desktop, tablet and mobile drawer.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-06-24 | To Do | Alex Morgan | Task created |
| 2026-06-29 | In Progress | Emily Carter | Work started |
| 2026-07-23 | Completed | Emily Carter | Five top-level sections and two-level depth agreed with Laura. Wireframes cover desktop, tablet and mobile drawer. |

---

### PCW-T019 - Implement responsive homepage navigation (header and mega menu)

| Field | Value |
|---|---|
| Task ID | PCW-T019 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Michael Brown |
| Reviewer / approver | David Wilson |
| Priority | Critical |
| Status | Completed |
| Start | 2026-08-03 |
| Due | 2026-08-28 |
| Completed | 2026-08-27 |
| Estimated effort | 40 h |
| Actual effort | 44 h |
| Dependencies | PCW-T018 |
| Requirements | FR-NAV-01 |
| Created | 2026-07-29 |
| Last updated | 2026-08-27 |

**Description.** Build the header with disclosure-pattern mega menu for desktop and tablet.

**Acceptance criteria.** Menu works with mouse, keyboard and touch; passes axe.

**Deliverables.** pcw-frontend#102 merged

**Completion note.** Implemented responsive navigation with desktop and mobile layouts. Added dropdown interactions and verified the component across supported screen sizes. Submitted the changes for review.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-07-29 | To Do | Alex Morgan | Task created |
| 2026-08-03 | In Progress | Michael Brown | Work started |
| 2026-08-25 | Review feedback | David Wilson | Use disclosure buttons instead of role=menu; resolved by Michael on 26 Aug. |
| 2026-08-26 | Under Review | Michael Brown | Submitted for review by David Wilson |
| 2026-08-27 | Completed | Michael Brown | Implemented responsive navigation with desktop and mobile layouts. Added dropdown interactions and verified the component across supported screen sizes. Submitted the changes for review. |

**Comments**

| ID | Date | Author | Visibility | Comment | Reply to |
|---|---|---|---|---|---|
| CMT-006 | 2026-08-25 | David Wilson (IBM) | Internal | Review feedback: render top-level items as disclosure buttons, not role=menu. Screen readers announce it more predictably. |  |
| CMT-007 | 2026-08-26 | Michael Brown (IBM) | Internal | Changed to disclosure buttons with aria-expanded and re-requested review. | CMT-006 |

---

### PCW-T022 - Menu API: CMS menu tree endpoint

| Field | Value |
|---|---|
| Task ID | PCW-T022 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Daniel Thomas |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-08-10 |
| Due | 2026-08-21 |
| Completed | 2026-08-21 |
| Estimated effort | 16 h |
| Actual effort | 16 h |
| Dependencies | None |
| Requirements | FR-NAV-01 |
| Created | 2026-08-05 |
| Last updated | 2026-08-21 |

**Description.** Expose the CMS Menu type as /api/v1/menu with caching.

**Acceptance criteria.** Menu changes appear within 5 minutes.

**Deliverables.** pcw-api#08 merged

**Completion note.** Endpoint merged with CMS webhook invalidation; verified a menu change appears in under 2 minutes.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-05 | To Do | Alex Morgan | Task created |
| 2026-08-10 | In Progress | Daniel Thomas | Work started |
| 2026-08-20 | Under Review | Daniel Thomas | Submitted for review by David Wilson |
| 2026-08-21 | Completed | Daniel Thomas | Endpoint merged with CMS webhook invalidation; verified a menu change appears in under 2 minutes. |

---

### PCW-T020 - Mobile navigation drawer with focus trap

| Field | Value |
|---|---|
| Task ID | PCW-T020 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Michael Brown |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-08-31 |
| Due | 2026-09-11 |
| Completed | 2026-09-11 |
| Estimated effort | 24 h |
| Actual effort | 26 h |
| Dependencies | PCW-T019 |
| Requirements | FR-NAV-02 |
| Created | 2026-08-26 |
| Last updated | 2026-09-11 |

**Description.** Off-canvas drawer below 1024 px with Escape to close.

**Acceptance criteria.** Focus stays inside the open drawer; Escape returns focus.

**Deliverables.** pcw-frontend#109 merged

**Completion note.** Drawer implemented with focus trap, scroll lock and return-focus. Tested on iOS and Android emulators.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-08-26 | To Do | Alex Morgan | Task created |
| 2026-08-31 | In Progress | Michael Brown | Work started |
| 2026-09-10 | Under Review | Michael Brown | Submitted for review by David Wilson |
| 2026-09-11 | Completed | Michael Brown | Drawer implemented with focus trap, scroll lock and return-focus. Tested on iOS and Android emulators. |

---

### PCW-T021 - Footer, breadcrumbs, legal links and skip-to-content link

| Field | Value |
|---|---|
| Task ID | PCW-T021 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P4 Development (Implementation) |
| Assigned to | Olivia Martin |
| Reviewer / approver | David Wilson |
| Priority | Medium |
| Status | Completed |
| Start | 2026-09-07 |
| Due | 2026-09-18 |
| Completed | 2026-09-17 |
| Estimated effort | 12 h |
| Actual effort | 10 h |
| Dependencies | None |
| Requirements | FR-NAV-03, FR-NAV-04, FR-NAV-05 |
| Created | 2026-09-02 |
| Last updated | 2026-09-17 |

**Description.** Shared layout components used by every template.

**Acceptance criteria.** Legal links on every page; skip link first in tab order.

**Deliverables.** pcw-frontend#112 merged

**Completion note.** Footer, breadcrumbs and skip link delivered as layout components. Breadcrumbs follow the menu hierarchy.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-02 | To Do | Alex Morgan | Task created |
| 2026-09-07 | In Progress | Olivia Martin | Work started |
| 2026-09-16 | Under Review | Olivia Martin | Submitted for review by David Wilson |
| 2026-09-17 | Completed | Olivia Martin | Footer, breadcrumbs and skip link delivered as layout components. Breadcrumbs follow the menu hierarchy. |

---

### PCW-T023 - Cross-browser and keyboard navigation testing

| Field | Value |
|---|---|
| Task ID | PCW-T023 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P5 Testing |
| Assigned to | Ethan Davis |
| Reviewer / approver | Sophia Taylor |
| Priority | High |
| Status | Completed |
| Start | 2026-10-05 |
| Due | 2026-10-23 |
| Completed | 2026-10-22 |
| Estimated effort | 30 h |
| Actual effort | 32 h |
| Dependencies | PCW-T019, PCW-T020, PCW-T021 |
| Requirements | - |
| Created | 2026-09-30 |
| Last updated | 2026-10-22 |

**Description.** Test the navigation on 8 browser/OS pairs with keyboard and screen reader.

**Acceptance criteria.** No open High defects; keyboard path verified.

**Deliverables.** Cross-browser test report

**Completion note.** Tested on 8 pairs. Logged two Medium defects (diagonal pointer close, iOS rotation scroll lock); both fixed and verified.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-09-30 | To Do | Alex Morgan | Task created |
| 2026-10-05 | In Progress | Ethan Davis | Work started |
| 2026-10-21 | Under Review | Ethan Davis | Submitted for review by Sophia Taylor |
| 2026-10-22 | Completed | Ethan Davis | Tested on 8 pairs. Logged two Medium defects (diagonal pointer close, iOS rotation scroll lock); both fixed and verified. |

---

### PCW-T024 - Hotfix: mega menu flicker on Safari (INC-NAV-01)

| Field | Value |
|---|---|
| Task ID | PCW-T024 |
| Client | PepsiCo (CL-001) |
| Project | PepsiCo Corporate Website Development (PR-001) |
| Category | User Experience |
| Module | NAV - Global Navigation |
| SDLC phase | P7 Maintenance |
| Assigned to | Michael Brown |
| Reviewer / approver | David Wilson |
| Priority | High |
| Status | Completed |
| Start | 2026-11-18 |
| Due | 2026-11-19 |
| Completed | 2026-11-19 |
| Estimated effort | 6 h |
| Actual effort | 7 h |
| Dependencies | PCW-T023 |
| Requirements | FR-NAV-01 |
| Created | 2026-11-13 |
| Last updated | 2026-11-19 |

**Description.** Remove the CSS transition conflict in Safari 17.

**Acceptance criteria.** No flicker on Safari 17 and 16.

**Deliverables.** REL-R1.0.1

**Completion note.** Replaced the transform transition with opacity and added a Safari regression test. Hotfix deployed 19 Nov and verified.

**Activity timeline and status history**

| Date | Event | By | Note |
|---|---|---|---|
| 2026-11-13 | To Do | Alex Morgan | Task created |
| 2026-11-18 | In Progress | Michael Brown | Work started |
| 2026-11-19 | Completed | Michael Brown | Replaced the transform transition with opacity and added a Safari regression test. Hotfix deployed 19 Nov and verified. |

---
