# Task Dependencies

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Task | Module | Depends on | Dependency status | Task status |
|---|---|---|---|---|
| PCW-T092 | PROJECT | PCW-T091 | Completed | Completed |
| PCW-T002 | CMS | PCW-T011 | Completed | Completed |
| PCW-T013 | CMS | PCW-T012 | Completed | Completed |
| PCW-T014 | CMS | PCW-T012 | Completed | Completed |
| PCW-T004 | CMS | PCW-T003 | Completed | Completed |
| PCW-T007 | CMS | PCW-T004 | Completed | Completed |
| PCW-T007 | CMS | PCW-T005 | Completed | Completed |
| PCW-T008 | CMS | PCW-T013 | Completed | Completed |
| PCW-T015 | CMS | PCW-T013 | Completed | Completed |
| PCW-T015 | CMS | PCW-T014 | Completed | Completed |
| PCW-T016 | CMS | PCW-T013 | Completed | Completed |
| PCW-T009 | CMS | PCW-T007 | Completed | Completed |
| PCW-T009 | CMS | PCW-T008 | Completed | Completed |
| PCW-T009 | CMS | PCW-T015 | Completed | Completed |
| PCW-T009 | CMS | PCW-T016 | Completed | Completed |
| PCW-T019 | NAV | PCW-T018 | Completed | Completed |
| PCW-T020 | NAV | PCW-T019 | Completed | Completed |
| PCW-T023 | NAV | PCW-T019 | Completed | Completed |
| PCW-T023 | NAV | PCW-T020 | Completed | Completed |
| PCW-T023 | NAV | PCW-T021 | Completed | Completed |
| PCW-T024 | NAV | PCW-T023 | Completed | Completed |
| PCW-T030 | HOME | PCW-T003 | Completed | Completed |
| PCW-T028 | HOME | PCW-T027 | Completed | Completed |
| PCW-T031 | HOME | PCW-T028 | Completed | Completed |
| PCW-T032 | HOME | PCW-T028 | Completed | Completed |
| PCW-T032 | HOME | PCW-T029 | Completed | Completed |
| PCW-T033 | HOME | PCW-T031 | Completed | Completed |
| PCW-T034 | HOME | PCW-T032 | Completed | Completed |
| PCW-T034 | HOME | PCW-T033 | Completed | Completed |
| PCW-T038 | ABOUT | PCW-T037 | Completed | Completed |
| PCW-T046 | ABOUT | PCW-T045 | Completed | Completed |
| PCW-T039 | ABOUT | PCW-T037 | Completed | Completed |
| PCW-T047 | ABOUT | PCW-T046 | Completed | Completed |
| PCW-T048 | ABOUT | PCW-T003 | Completed | Completed |
| PCW-T040 | ABOUT | PCW-T038 | Completed | Completed |
| PCW-T040 | ABOUT | PCW-T039 | Completed | Completed |
| PCW-T040 | ABOUT | PCW-T047 | Completed | Completed |
| PCW-T041 | ABOUT | PCW-T038 | Completed | Completed |
| PCW-T041 | ABOUT | PCW-T039 | Completed | Completed |
| PCW-T041 | ABOUT | PCW-T040 | Completed | Completed |
| PCW-T049 | ABOUT | PCW-T046 | Completed | Completed |
| PCW-T049 | ABOUT | PCW-T047 | Completed | Completed |
| PCW-T049 | ABOUT | PCW-T048 | Completed | Completed |
| PCW-T050 | ABOUT | PCW-T041 | Completed | Completed |
| PCW-T050 | ABOUT | PCW-T049 | Completed | Completed |
| PCW-T042 | ABOUT | PCW-T041 | Completed | Completed |
| PCW-T042 | ABOUT | PCW-T050 | Completed | Completed |
| PCW-T043 | ABOUT | PCW-T042 | Completed | To Do |
| PCW-T044 | ABOUT | PCW-T043 | To Do | To Do |
| PCW-T082 | SUST | PCW-T080 | Blocked | Not Started |
| PCW-T069 | PROD | PCW-T068 | Completed | Completed |
| PCW-T074 | PROD | PCW-T068 | Completed | Completed |
| PCW-T075 | PROD | PCW-T073 | Completed | In Progress |
| PCW-T072 | PROD | PCW-T060 | Completed | To Do |
| PCW-T072 | PROD | PCW-T070 | Under Review | To Do |
| PCW-T077 | PROD | PCW-T076 | Completed | To Do |
| PCW-T055 | NEWS | PCW-T051 | Completed | In Progress |
| PCW-T055 | NEWS | PCW-T052 | Completed | In Progress |
| PCW-T055 | NEWS | PCW-T053 | Completed | In Progress |
| PCW-T055 | NEWS | PCW-T054 | Completed | In Progress |
| PCW-T064 | API | PCW-T059 | Completed | In Progress |
| PCW-T064 | API | PCW-T060 | Completed | In Progress |
| PCW-T064 | API | PCW-T061 | Completed | In Progress |
| PCW-T064 | API | PCW-T062 | Completed | In Progress |
| PCW-T064 | API | PCW-T063 | Completed | In Progress |
| PCW-T067 | API | PCW-T063 | Completed | Completed |
| PCW-T065 | API | PCW-T059 | Completed | Completed |
| PCW-T088 | CONT | PCW-T097 | Completed | Completed |
| PCW-T089 | CONT | PCW-T097 | Completed | Completed |

Every dependent task starts after its dependency is completed, or has not started (validation V09).
