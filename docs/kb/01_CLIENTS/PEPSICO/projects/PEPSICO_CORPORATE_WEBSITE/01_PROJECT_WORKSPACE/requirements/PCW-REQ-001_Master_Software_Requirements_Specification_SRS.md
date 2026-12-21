# PCW-REQ-001 Master Software Requirements Specification (SRS)

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

| Field | Value |
|---|---|
| Document ID | PCW-REQ-001 |
| Version | 1.2 |
| Author | Sarah Johnson |
| Reviewer | Alex Morgan |
| Created | 2026-06-01 |
| Last updated | 2026-10-09 |
| Approval status | Approved v1.2 by Laura Bennett, Hannah Lee and Marcus Reed on 2026-10-09. Draft v1.3 (CR-004) is under review. |
| Scope | Project-level (shared; modules reference it) |
| Links | Modules: all. Related: module requirement specifications, PCW-QA-001. |

## Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-06-26 | Sarah Johnson | Approved: 8 business and 8 non-functional requirements |
| 1.1 | 2026-07-15 | Sarah Johnson | CR-001: RSS feed (FR-NEWS-04) |
| 1.2 | 2026-10-09 | Sarah Johnson | CR-003: regional nutrition formats (FR-PROD-07) |

## Business requirements
| ID | Business requirement |
|---|---|
| BR-01 | Give investors, journalists, job seekers and consumers one easy-to-navigate corporate website. |
| BR-02 | Let the communications team tell the company story (about, leadership) without developer help. |
| BR-03 | Show the brand portfolio with accurate product, nutrition and allergen information. |
| BR-04 | Give journalists timely news and downloadable media resources. |
| BR-05 | Report sustainability progress transparently, with sourced and dated metrics. |
| BR-06 | Route visitor enquiries to the right team while meeting privacy obligations. |
| BR-07 | Keep content administration secure and auditable. |
| BR-08 | Help visitors find any content quickly through search. |

## Non-functional requirements (apply to all modules unless a module states otherwise)
| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Performance | Largest Contentful Paint at or under 2.5 s (75th percentile, mobile 4G). API p95 latency at or under 300 ms at 200 requests/s. |
| NFR-02 | Accessibility | WCAG 2.1 AA. No serious or critical automated (axe) violations; manual keyboard and screen-reader checks on every page template. |
| NFR-03 | Compatibility | Responsive from 360 px to 1920 px. Latest two versions of Chrome, Edge, Firefox and Safari (macOS and iOS). |
| NFR-04 | Availability | 99.9% monthly availability for public pages; planned maintenance outside 06:00-22:00 US Eastern. |
| NFR-05 | Security | OWASP ASVS level 2 controls; no open Critical or High security findings at any release. |
| NFR-06 | Privacy | Explicit consent before collecting personal data; enquiry data retained for 24 months, then deleted. |
| NFR-07 | Content latency | Published or scheduled content visible on the live site within 5 minutes. |
| NFR-08 | Maintainability | 80% unit-test line coverage on the API; linting and type checks enforced in CI on every pull request. |

## Functional requirements by module
Full wording and acceptance criteria are in each module's Analysis document. Counts below are derived from those documents.
| Module ID | Module | Requirements | Must | Should/Could | Specification |
|---|---|---|---|---|---|
| HOME | Homepage | 4 | 3 | 1 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/corporate_information/HOME_Homepage/02_Analysis_Requirements_Gathering/requirements_specification.md |
| ABOUT | About PepsiCo | 7 | 5 | 2 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/corporate_information/ABOUT_About_PepsiCo/02_Analysis_Requirements_Gathering/requirements_specification.md |
| SUST | Sustainability | 4 | 3 | 1 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/corporate_information/SUST_Sustainability/02_Analysis_Requirements_Gathering/requirements_specification.md |
| PROD | Product Listing & Details | 10 | 6 | 4 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/brands_and_communication/PROD_Product_Listing_Details/02_Analysis_Requirements_Gathering/requirements_specification.md |
| NEWS | News & Media | 5 | 4 | 1 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/brands_and_communication/NEWS_News_Media/02_Analysis_Requirements_Gathering/requirements_specification.md |
| CONT | Contact Us | 6 | 5 | 1 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/brands_and_communication/CONT_Contact_Us/02_Analysis_Requirements_Gathering/requirements_specification.md |
| NAV | Global Navigation | 5 | 4 | 1 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/user_experience/NAV_Global_Navigation/02_Analysis_Requirements_Gathering/requirements_specification.md |
| SRCH | Search | 6 | 2 | 4 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/user_experience/SRCH_Search/02_Analysis_Requirements_Gathering/requirements_specification.md |
| CMS | Content Management System | 10 | 7 | 3 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/platform_and_infrastructure/CMS_Content_Management_System/02_Analysis_Requirements_Gathering/requirements_specification.md |
| API | API Integration | 5 | 5 | 0 | 01_CLIENTS/PEPSICO/projects/PEPSICO_CORPORATE_WEBSITE/02_CATEGORIES/platform_and_infrastructure/API_API_Integration/02_Analysis_Requirements_Gathering/requirements_specification.md |

Total functional requirements: **62**.

## Business-to-functional coverage
| BR | Business requirement | Functional requirements |
|---|---|---|
| BR-01 | Give investors, journalists, job seekers and consumers one easy-to-navigate corporate website. | FR-ABOUT-04, FR-NAV-01, FR-NAV-02, FR-NAV-03, FR-NAV-04, FR-NAV-05, FR-API-01, FR-API-05 |
| BR-02 | Let the communications team tell the company story (about, leadership) without developer help. | FR-HOME-01, FR-ABOUT-01, FR-ABOUT-02, FR-ABOUT-03, FR-ABOUT-05, FR-ABOUT-06, FR-ABOUT-07, FR-SRCH-06, FR-CMS-01, FR-CMS-03, FR-CMS-05 |
| BR-03 | Show the brand portfolio with accurate product, nutrition and allergen information. | FR-HOME-02, FR-PROD-01, FR-PROD-02, FR-PROD-03, FR-PROD-04, FR-PROD-05, FR-PROD-06, FR-PROD-07, FR-PROD-08, FR-PROD-09, FR-PROD-10, FR-API-02 |
| BR-04 | Give journalists timely news and downloadable media resources. | FR-HOME-03, FR-NEWS-01, FR-NEWS-02, FR-NEWS-03, FR-NEWS-04, FR-NEWS-05 |
| BR-05 | Report sustainability progress transparently, with sourced and dated metrics. | FR-HOME-04, FR-SUST-01, FR-SUST-02, FR-SUST-03, FR-SUST-04, FR-API-03 |
| BR-06 | Route visitor enquiries to the right team while meeting privacy obligations. | FR-CONT-01, FR-CONT-02, FR-CONT-03, FR-CONT-04, FR-CONT-05, FR-CONT-06, FR-API-04 |
| BR-07 | Keep content administration secure and auditable. | FR-CMS-02, FR-CMS-04, FR-CMS-06, FR-CMS-07, FR-CMS-08, FR-CMS-09, FR-CMS-10 |
| BR-08 | Help visitors find any content quickly through search. | FR-SRCH-01, FR-SRCH-02, FR-SRCH-03, FR-SRCH-04, FR-SRCH-05 |

## Constraints and assumptions
Single-language site. Product, ESG and routing data are supplied by PepsiCo on the dates in PCW-TML-001. Requirements added after approval follow the change process (PCW-CHG-001); an edit to an approved SRS invalidates its approval (D-11).

## Pending change
Version 1.3 adds FR-CONT-05 and FR-CONT-06 (CR-004) and is awaiting approval by Laura Bennett and Hannah Lee.
