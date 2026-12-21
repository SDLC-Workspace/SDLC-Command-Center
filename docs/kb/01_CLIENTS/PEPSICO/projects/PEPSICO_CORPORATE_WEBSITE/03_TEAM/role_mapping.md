# Role Mapping (job title to platform role)

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

The platform has seven roles (D-19), assigned per project: Platform Admin, Project Manager, Developer, Tester/QA, Designer, Client Approver, Client Viewer/Stakeholder.

| Person | Job title | Platform role | Note |
|---|---|---|---|
| Rachel Kim | Delivery Director | Platform Admin | Platform Admin for the whole platform; IBM sponsor of this engagement. |
| Alex Morgan | Project Manager | Project Manager |  |
| Sarah Johnson | Business Analyst | Project Manager | Holds the Project Manager role so she can author and edit requirements; she does not give PM sign-offs (those are Alex Morgan's). |
| David Wilson | Solution Architect | Developer | Developer role plus technical reviewer for design and code; gives the internal Development sign-off. |
| Emily Carter | UI/UX Designer | Designer |  |
| Michael Brown | Frontend Developer | Developer |  |
| Daniel Thomas | Backend Developer | Developer |  |
| Olivia Martin | Full Stack Developer | Developer |  |
| James Anderson | Database Engineer | Developer |  |
| Sophia Taylor | QA Lead | Tester/QA |  |
| Ethan Davis | QA Engineer | Tester/QA |  |
| Noah Wilson | DevOps Engineer | Developer | Developer role covering CI/CD, environments and releases. |
| Grace Miller | Security Engineer | Tester/QA | Tester/QA role for security testing; security reviewer on Authentication, API and Contact Us. |
| Laura Bennett | Director, Global Digital Experience | Client Approver |  |
| Hannah Lee | Privacy & Information Security Lead | Client Approver |  |
| Marcus Reed | Senior Manager, Corporate Communications | Client Approver |  |
| Kevin Ortiz | Brand Content Manager | Client Viewer/Stakeholder |  |
| Nadia Farouk | Sustainability Reporting Manager | Client Viewer/Stakeholder |  |

## Visibility defaults (D-20)
Internal items are hidden from client roles unless shared: internal comments, risk alerts, budget, defects and code-level details. Client Approvers approve Analysis, Design and Testing (UAT); Planning and Deployment need PM sign-off plus client acknowledgment; Development and Maintenance are internal.
