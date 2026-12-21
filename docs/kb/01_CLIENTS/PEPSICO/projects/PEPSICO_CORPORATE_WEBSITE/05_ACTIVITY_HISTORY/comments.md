# Comments and Review Feedback

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

Internal IBM comments are labelled Internal; messages visible to PepsiCo are labelled Client-visible (D-13).

| ID | Date | Author | Org | Visibility | Reference | Comment | Reply to |
|---|---|---|---|---|---|---|---|
| CMT-001 | 2026-06-12 | Laura Bennett | PepsiCo | Client-visible | HOME-P2 | Please make sure the hero can carry video as well as images. Brand teams will want campaign films. |  |
| CMT-002 | 2026-06-15 | Sarah Johnson | IBM | Client-visible | HOME-P2 | Captured in FR-HOME-01: image or video, up to three slides. Video autoplays muted with a visible pause control. | CMT-001 |
| CMT-003 | 2026-07-29 | David Wilson | IBM | Internal | API-P3 | Architecture review: cache aggregation responses at the gateway, not in the frontend, otherwise preview links will show stale drafts. |  |
| CMT-004 | 2026-08-06 | Laura Bennett | PepsiCo | Client-visible | HOME-P3 | Approve with one change: increase contrast on the brand strip captions. |  |
| CMT-005 | 2026-08-10 | Emily Carter | IBM | Client-visible | HOME-P3 | Caption colour changed to #1F1F1F on white. Updated frames are in the design specification v1.0. | CMT-004 |
| CMT-006 | 2026-08-25 | David Wilson | IBM | Internal | T019 | Review feedback: render top-level items as disclosure buttons, not role=menu. Screen readers announce it more predictably. |  |
| CMT-007 | 2026-08-26 | Michael Brown | IBM | Internal | T019 | Changed to disclosure buttons with aria-expanded and re-requested review. | CMT-006 |
| CMT-008 | 2026-10-15 | Ethan Davis | IBM | Internal | HOME-P5 | Hero video autoplays without a pause control, which fails WCAG 2.2.2. Logged DEF-HOME-03 as High. |  |
| CMT-009 | 2026-10-20 | Marcus Reed | PepsiCo | Client-visible | ABOUT-P5 | Legal needs revised wording for several timeline entries. Please hold the page from R1. |  |
| CMT-010 | 2026-11-12 | Sophia Taylor | IBM | Internal | HOME-P5 | QA recommends GO for R1: 100% of R1 test cases passed, all defects closed. |  |
| CMT-011 | 2026-11-27 | Michael Brown | IBM | Internal | T080 | Blocked: chart component is ready but cannot be finished or tested without the FY2025 sample dataset. |  |
| CMT-012 | 2026-11-27 | Alex Morgan | IBM | Client-visible | SUST-P4 | We are still waiting for the FY2025 metric dataset. Without it the charts cannot be completed and Development will slip past 4 Dec. |  |
| CMT-013 | 2026-12-01 | Nadia Farouk | PepsiCo | Client-visible | SUST-P4 | Finance review of the figures is taking longer than planned. Expected by 15 Dec. | CMT-012 |
| CMT-014 | 2026-12-02 | Hannah Lee | PepsiCo | Client-visible | CONT-P2 | Before build, the form must capture explicit consent, show the retention period and route EU enquiries to the EU privacy inbox. |  |
| CMT-015 | 2026-12-03 | Sarah Johnson | IBM | Client-visible | CONT-P2 | SRS updated with FR-CONT-05 and FR-CONT-06 and resubmitted for approval. Design impact assessment due 15 Dec. | CMT-014 |
| CMT-016 | 2026-12-08 | Michael Brown | IBM | Internal | T070 | Reminder: PR #162 is still waiting for review and blocks the listing integration (T072). |  |
| CMT-017 | 2026-12-09 | David Wilson | IBM | Internal | T070 | Will review on 11 Dec after the API contract-test triage. | CMT-016 |
| CMT-018 | 2026-11-26 | Sophia Taylor | IBM | Client-visible | ABOUT-P5 | UAT pack for About PepsiCo and Leadership sent to Marcus Reed: all 9 test cases passed, 3 defects fixed and verified. Awaiting sign-off. |  |
| CMT-019 | 2026-12-08 | Ethan Davis | IBM | Internal | NEWS-P5 | RSS pubDate is written in server local time without an offset; feed validators reject it. |  |
| CMT-020 | 2026-12-08 | Alex Morgan | IBM | Internal | SRCH-P4 | Starting the indexing spike before design approval. Overlap warning accepted; spike is infrastructure only. |  |
| CMT-021 | 2026-12-09 | James Anderson | IBM | Internal | T066 | Root cause: the CSV parser treats the UTF-8 byte-order mark as part of the first column name. Fix and regression test in progress. |  |
| CMT-022 | 2026-12-10 | Laura Bennett | PepsiCo | Client-visible | SRCH-P3 | I will review the search design on Monday 14 Dec. |  |
| CMT-023 | 2026-12-05 | Daniel Thomas | IBM | Internal | CMS-P7 | INC-CMS-01: scheduler polls every 5 minutes and a long publish transaction holds a row lock; together they explain delays of up to 9 minutes. |  |
| CMT-024 | 2026-11-25 | Daniel Thomas | IBM | Internal | API-P5 | Main build fixed: the Redis test container was starting after the test runner. Added a health-check wait. |  |
