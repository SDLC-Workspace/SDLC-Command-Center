# Data Dictionary and Formulas

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

## Statuses (tasks and phases)
| Status | Meaning |
|---|---|
| Not Started | Not yet scheduled for work: the phase has not begun or prerequisites are not met. |
| To Do | Ready, assigned and scheduled to start next. |
| In Progress | Work is under way; a progress update is required. |
| Under Review | Work is submitted and awaiting a reviewer or approver. |
| Blocked | Cannot proceed; a blocker explanation is required. |
| Completed | Done; a completion date and note are required (phases: all exit criteria met and approvals recorded). |
| On Hold | Deliberately paused by decision; a reason is required. |

This longer set follows the user's task prompt and replaces the earlier platform set (D-09: Not Started, In Progress, In Review/Awaiting Approval, Blocked, Completed). 'Under Review' replaces 'In Review/Awaiting Approval'; the UI documents need aligning (D-46).

## Derived flags (not statuses)
- **Delayed:** phases 1-6 whose planned end date is before the knowledge-base date and which are not Completed.
- **At Risk:** not Delayed, but Blocked, or having an overdue open task, or an open High-severity alert.

## Formulas
- **Phase progress (phases 1-6)** = exit criteria met / 4.
- **Module progress** = sum of criteria met over phases 1-6 / 24.
- **Maintenance** is shown as health (4 of 4 checks Healthy, 3 Attention, 2 or fewer Critical), not a percentage (U-09).
- **Category progress** = average of its modules. **Project progress** = average of all modules.
- **Overdue task:** due date before the knowledge-base date and status not Completed or On Hold.
- **Budget utilisation** = spent / approved budget.
- These are demonstration formulas and must be checked against ARCHITECTURE.md section 14.

## Record ID patterns
| Pattern | Meaning |
|---|---|
| CL-nnn / PR-nnn / CAT-nn | Client, project, category |
| HOME, ABOUT, SUST, PROD, NEWS, CONT, NAV, SRCH, CMS, API | Module IDs |
| MOD-Pn | Phase n of a module |
| PCW-Tnnn | Task |
| FR-MOD-nn / US-MOD-nn / DC-MOD-nn | Requirement, user story, design component |
| TC-MOD-nn / DEF-MOD-nn | Test case, defect |
| DOC-MOD-Pn-nn / PCW-xxx-nnn | Module phase document / project-level document |
| APR-MOD-nn / AL-nnn / CMT-nnn / COM-nn | Approval, alert, comment, meeting |
| REL-... / CR-nnn / DEC-nn / RSK-nn / INC-... / MR-... | Release, change request, decision, risk, incident, maintenance request |

## Phase approval rules (D-10)
Analysis, Design, Testing: client approval (optional multi-approver). Planning, Deployment: PM sign-off plus client acknowledgment. Development, Maintenance: internal.

## Visibility (D-13, D-20)
Comments are Internal or Client-visible. Budget, risks, alerts, defects and code details are internal unless shared.
