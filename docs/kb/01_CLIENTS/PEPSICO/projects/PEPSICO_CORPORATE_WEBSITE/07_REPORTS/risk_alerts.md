# Risk Alerts (rule engine output)

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

Alerts are produced by deterministic rules (D-18 and the AI split: rules are not AI). PR and build rules use mock integration data in this phase. The AI-phrased explanation below is mock text standing in for the future AI service. Lifecycle: Open > Acknowledged > Assigned > Snoozed > Resolved; internal by default with an explicit share-with-client flag (D-20).

| ID | Rule | Severity | Reference | Raised | State | Assignee | Shared with client | Message | Suggested next step | AI explanation (mock) |
|---|---|---|---|---|---|---|---|---|---|---|
| AL-001 | MAIN_BUILD_FAILING | High | API-P5 | 2026-11-24 | Resolved | Daniel Thomas | No | pcw-api main branch build failed 3 runs in a row (mock CI data). | Check the failing test stage and fix before more merges. | The main branch build failed several times in a row, which blocks safe merging. |
| AL-002 | SRS_CHANGED_AFTER_DESIGN_APPROVAL | High | CONT-P2 | 2026-12-02 | Acknowledged | David Wilson | Yes | Contact Us SRS changed on 2 Dec after Design was approved on 20 Nov (FR-CONT-05, FR-CONT-06 added). | Assess design impact and decide whether to reopen Design. | The requirements changed after the design was approved, so the approved design may no longer cover what the client now needs. |
| AL-003 | PR_IDLE | Medium | PROD-P4 | 2026-12-09 | Open | - | No | Pull request pcw-frontend#162 (T070) has had no review activity for more than 5 days (mock repository data). | Assign or complete the review; T072 depends on it. | A pull request has had no review activity for several days and is holding up dependent work. |
| AL-004 | PHASE_BEHIND_PLAN | High | SUST-P4 | 2026-12-05 | Assigned | Alex Morgan | Yes | Sustainability Development (Implementation) was planned to finish on 2026-12-04; it is 7 days past plan with 1 of 4 exit criteria met (status Blocked). | Review open tasks and approvals; replan or escalate. | This phase is past its planned end date. Check the open tasks and approvals listed below and decide whether to replan or escalate. |
| AL-005 | REQUIREMENT_WITHOUT_TEST | Medium | FR-NEWS-05 | 2026-11-17 | Assigned | Sophia Taylor | No | FR-NEWS-05 has no linked test case while News & Media is in Testing. | Create and link a test case (see T057). | Testing has started but this requirement has no linked test case, so its behaviour is not being verified. |
| AL-006 | PHASE_BEHIND_PLAN | High | CONT-P2 | 2026-12-02 | Acknowledged | Alex Morgan | No | Contact Us Analysis (Requirements Gathering) was planned to finish on 2026-08-28; it is 105 days past plan with 3 of 4 exit criteria met (status Under Review). | Review open tasks and approvals; replan or escalate. | This phase is past its planned end date. Check the open tasks and approvals listed below and decide whether to replan or escalate. |
| AL-007 | PHASE_BEHIND_PLAN | Medium | SRCH-P3 | 2026-12-05 | Snoozed | Alex Morgan | No | Search Design was planned to finish on 2026-12-04; it is 7 days past plan with 3 of 4 exit criteria met (status Under Review). | Review open tasks and approvals; replan or escalate. | This phase is past its planned end date. Check the open tasks and approvals listed below and decide whether to replan or escalate. |

## Lifecycle history
| Alert | Date | Event | By |
|---|---|---|---|
| AL-001 | 2026-11-24 | Raised | Rule engine |
| AL-001 | 2026-11-24 | Assigned | Alex Morgan |
| AL-001 | 2026-11-25 | Resolved | Daniel Thomas |
| AL-002 | 2026-12-02 | Raised | Rule engine |
| AL-002 | 2026-12-03 | Acknowledged | Alex Morgan |
| AL-002 | 2026-12-03 | Shared with client | Alex Morgan |
| AL-003 | 2026-12-09 | Raised | Rule engine |
| AL-004 | 2026-12-05 | Raised | Rule engine |
| AL-004 | 2026-12-07 | Assigned | Alex Morgan |
| AL-004 | 2026-12-07 | Shared with client | Alex Morgan |
| AL-005 | 2026-11-17 | Raised | Rule engine |
| AL-005 | 2026-12-09 | Assigned | Alex Morgan |
| AL-006 | 2026-12-02 | Raised | Rule engine |
| AL-006 | 2026-12-03 | Acknowledged | Alex Morgan |
| AL-007 | 2026-12-05 | Raised | Rule engine |
| AL-007 | 2026-12-07 | Acknowledged | Alex Morgan |
| AL-007 | 2026-12-10 | Snoozed until 2026-12-14 | Alex Morgan |
