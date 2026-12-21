# PepsiCo Corporate Website Development: Project Overview

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

IBM is modernising PepsiCo's corporate website: usability, accessibility, performance, content management, security, responsiveness and maintainability. Status at 2026-12-11: **Active, 73.8% complete** across ten modules, R1 live since 2026-11-16, R1.1 due 2026-12-14.

## Hierarchy
```
PepsiCo (client CL-001)
  PepsiCo Corporate Website Development (PR-001)
    Corporate Information
      Homepage (HOME) - 7 phases
      About PepsiCo (ABOUT) - 7 phases
      Sustainability (SUST) - 7 phases
    Brands & Communication
      Product Listing & Details (PROD) - 7 phases
      News & Media (NEWS) - 7 phases
      Contact Us (CONT) - 7 phases
    User Experience
      Global Navigation (NAV) - 7 phases
      Search (SRCH) - 7 phases
    Platform & Infrastructure
      Content Management System (CMS) - 7 phases
      API Integration (API) - 7 phases
```

## Releases
| Release | Date | Status | Modules |
|---|---|---|---|
| REL-R1 | 2026-11-16 | Released | CMS, NAV, HOME |
| REL-R1.0.1 | 2026-11-19 | Released | NAV |
| REL-R1.1 | 2026-12-14 | Scheduled | ABOUT |
| REL-R2 | 2027-01-25 | Planned | NEWS, API, PROD, SUST |
| REL-R3 | 2027-02-22 | Planned | SRCH, CONT |

## Where the stories are
- **Delivered and live:** Homepage, Global Navigation, CMS (with editor access control): all in Maintenance.
- **Deployment:** About PepsiCo (R1.1 on 14 Dec, moved from R1 by CR-002).
- **Testing:** News & Media (open High defect, requirement without a test) and API Integration.
- **Development:** Product Listing & Details (design reopened by CR-003; idle pull request), Sustainability (blocked on client ESG data).
- **Design / Analysis:** Search (design awaiting client approval; early spike under soft gating), Contact Us (approved SRS invalidated by CR-004).

## Folder guide
`01_PROJECT_WORKSPACE` shared documents | `02_CATEGORIES` categories, modules and phases | `03_TEAM` | `04_TASKS` | `05_ACTIVITY_HISTORY` | `06_DEPENDENCIES` | `07_REPORTS` | `08_CHANGE_LOG`.
