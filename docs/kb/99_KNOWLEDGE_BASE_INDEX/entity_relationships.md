# Entity Relationships

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

```mermaid
erDiagram
  PLATFORM ||--o{ CLIENT : has
  CLIENT ||--o{ PROJECT : has
  PROJECT ||--o{ CATEGORY : has
  CATEGORY ||--o{ MODULE : has
  MODULE ||--|{ PHASE : has_7
  PHASE ||--o{ TASK : has
  PHASE ||--o{ DOCUMENT : has
  PHASE ||--o{ APPROVAL : needs
  MODULE }o--o{ MODULE : depends_on
  BUSINESS_REQ ||--o{ FUNCTIONAL_REQ : refined_by
  FUNCTIONAL_REQ ||--o{ TEST_CASE : verified_by
  TEST_CASE ||--o{ DEFECT : raises
  MODULE }o--|| RELEASE : shipped_in
  PROJECT ||--o{ CHANGE_REQUEST : has
```

| From | Relationship | To |
|---|---|---|
| Platform | has many | Client |
| Client | has many | Project |
| Project | has many | Category |
| Category | has many | Module |
| Module | has exactly 7 | Phase |
| Phase | has many | Task |
| Phase | has many | Document / Approval / Comment |
| Module | depends on | Module |
| Business requirement | refined by | Functional requirement (per module) |
| Functional requirement | realised by | Design component / Task |
| Functional requirement | verified by | Test case |
| Test case | may raise | Defect |
| Module | released in | Release |
| Maintenance record | traces to | Task / Requirement |
| Change request | affects | Module and phase approval |
| Alert | refers to | Module phase or requirement |
