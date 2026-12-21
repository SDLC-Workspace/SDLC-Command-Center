# Module Dependencies

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Module | Depends on | Reason | Dependency released | Module release |
|---|---|---|---|---|
| Homepage | Global Navigation | Shared header and footer | REL-R1 (Released) | REL-R1 |
| Homepage | Content Management System | Hero, news teaser and tile content | REL-R1 (Released) | REL-R1 |
| About PepsiCo | Content Management System | Page and Leader content types | REL-R1 (Released) | REL-R1.1 |
| About PepsiCo | Global Navigation | Shared header and breadcrumbs | REL-R1 (Released) | REL-R1.1 |
| Sustainability | Content Management System | Pillar and report content | REL-R1 (Released) | REL-R2 |
| Sustainability | API Integration | ESG metrics endpoint | REL-R2 (Planned) | REL-R2 |
| Product Listing & Details | API Integration | Product catalogue endpoints | REL-R2 (Planned) | REL-R2 |
| Product Listing & Details | Content Management System | Brand content | REL-R1 (Released) | REL-R2 |
| News & Media | Content Management System | Press Release content type | REL-R1 (Released) | REL-R2 |
| Contact Us | API Integration | Contact submission endpoint and CRM adapter | REL-R2 (Planned) | REL-R3 |
| Global Navigation | Content Management System | Menu content type | REL-R1 (Released) | REL-R1 |
| Search | Content Management System | Indexed content | REL-R1 (Released) | REL-R3 |
| Search | API Integration | Search endpoints | REL-R2 (Planned) | REL-R3 |
| Search | News & Media | News items in results | REL-R2 (Planned) | REL-R3 |
| Search | Product Listing & Details | Brands in results | REL-R2 (Planned) | REL-R3 |
| API Integration | Content Management System | Content source | REL-R1 (Released) | REL-R2 |

No module is released before a module it depends on (validation V05). Shared project-level documents are referenced by many modules instead of being copied.
