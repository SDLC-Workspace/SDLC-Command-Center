export interface StructureTemplateCategoryDef {
  name: string;
  description?: string | null;
  modules: Array<{
    name: string;
    description?: string | null;
    priority?: 'Critical' | 'High' | 'Medium' | 'Low' | null;
  }>;
}

export interface SystemStructureTemplateDef {
  name: string;
  description: string;
  categories: StructureTemplateCategoryDef[];
}

export interface SystemDocumentTemplateDef {
  code: string;
  docType: 'feasibility_report' | 'srs' | 'design_summary' | 'test_plan' | 'release_notes';
  name: string;
  usedFor: string;
  description: string;
  markdown: string;
}

/**
 * Canonical system structure templates matching Figma S26-Templates-_-1440 (171:2498).
 * - Web application: 3 categories, 10 modules
 * - Mobile app: 4 categories, 12 modules
 */
export const SYSTEM_STRUCTURE_TEMPLATES: ReadonlyArray<SystemStructureTemplateDef> = [
  {
    name: 'Web application',
    description: 'For browser-based products.',
    categories: [
      {
        name: 'Core Experience',
        description: 'Public entry points and primary navigation flows.',
        modules: [
          { name: 'Landing & Home', priority: 'High' },
          { name: 'Navigation & Search', priority: 'High' },
          { name: 'User Profiles', priority: 'Medium' },
        ],
      },
      {
        name: 'Product Workflows',
        description: 'Interactive business workflows and reporting screens.',
        modules: [
          { name: 'Dashboard & Analytics', priority: 'High' },
          { name: 'Forms & Submissions', priority: 'High' },
          { name: 'Notifications', priority: 'Medium' },
          { name: 'Admin Console', priority: 'Medium' },
        ],
      },
      {
        name: 'Platform & Ops',
        description: 'Identity, API integrations, and production reliability.',
        modules: [
          { name: 'Authentication & RBAC', priority: 'Critical' },
          { name: 'API & Integrations', priority: 'High' },
          { name: 'Monitoring & Backups', priority: 'Medium' },
        ],
      },
    ],
  },
  {
    name: 'Mobile app',
    description: 'For mobile products.',
    categories: [
      {
        name: 'Onboarding & Access',
        description: 'First-run experience, authentication, and permissions.',
        modules: [
          { name: 'Splash & Onboarding', priority: 'High' },
          { name: 'Sign-In & Biometrics', priority: 'Critical' },
          { name: 'Permissions & Consent', priority: 'High' },
        ],
      },
      {
        name: 'Core Features',
        description: 'Primary customer journeys inside the mobile shell.',
        modules: [
          { name: 'Home Feed', priority: 'High' },
          { name: 'Search & Filters', priority: 'High' },
          { name: 'Detail & Actions', priority: 'High' },
        ],
      },
      {
        name: 'Engagement',
        description: 'Retention, offline sync, and messaging capabilities.',
        modules: [
          { name: 'Push Notifications', priority: 'Medium' },
          { name: 'Offline Storage & Sync', priority: 'High' },
          { name: 'In-App Support', priority: 'Low' },
        ],
      },
      {
        name: 'Release & Quality',
        description: 'Telemetry, crash reporting, and store release readiness.',
        modules: [
          { name: 'Analytics & Crashlytics', priority: 'Medium' },
          { name: 'Beta Distribution', priority: 'Medium' },
          { name: 'App Store Compliance', priority: 'High' },
        ],
      },
    ],
  },
];

/**
 * Canonical 5 system document templates matching Figma S26-Templates-_-Document-templates (171:2627).
 * Markdown placeholders prepare for Step 9D generation.
 */
export const SYSTEM_DOCUMENT_TEMPLATES: ReadonlyArray<SystemDocumentTemplateDef> = [
  {
    code: 'TPL-DOC-FEASIBILITY',
    docType: 'feasibility_report',
    name: 'Feasibility report',
    usedFor: 'Planning · Feasibility assessment',
    description: 'Structured assessment of technical, operational, schedule, and budget viability.',
    markdown: [
      '# Feasibility Report — {{project.name}}',
      '',
      '**Client:** {{client.name}}  ',
      '**Module:** {{module.name}}  ',
      '**Prepared on:** {{demoDate}}',
      '',
      '## 1. Executive Summary',
      '{{summary}}',
      '',
      '## 2. Business Objectives & Scope',
      '{{scope}}',
      '',
      '## 3. Technical Feasibility',
      '{{technical_assessment}}',
      '',
      '## 4. Schedule & Milestone Plan',
      '{{milestones_table}}',
      '',
      '## 5. Risks & Mitigations',
      '{{risks_table}}',
      '',
      '## 6. Exit Criteria Readiness',
      '{{exit_criteria_table}}',
    ].join('\n'),
  },
  {
    code: 'TPL-DOC-SRS',
    docType: 'srs',
    name: 'SRS',
    usedFor: 'Analysis · Requirements specification',
    description: 'Software Requirements Specification covering functional, non-functional, and acceptance criteria.',
    markdown: [
      '# Software Requirements Specification — {{project.name}}',
      '',
      '**Client:** {{client.name}}  ',
      '**Module:** {{module.name}}  ',
      '**Template version:** {{template.version}}',
      '',
      '## 1. Purpose & Audience',
      '{{purpose}}',
      '',
      '## 2. Functional Requirements',
      '{{requirements_table}}',
      '',
      '## 3. User Stories',
      '{{user_stories_table}}',
      '',
      '## 4. Non-Functional Requirements',
      '{{nfr_table}}',
      '',
      '## 5. Traceability & Open Questions',
      '{{open_questions}}',
      '',
      '## 6. Approval Sign-Off',
      '{{approvals_table}}',
    ].join('\n'),
  },
  {
    code: 'TPL-DOC-DESIGN',
    docType: 'design_summary',
    name: 'Design summary',
    usedFor: 'Design · Design handoff',
    description: 'UI/UX flows, system components, accessibility notes, and Figma design handoff references.',
    markdown: [
      '# Design Summary — {{project.name}}',
      '',
      '**Module:** {{module.name}}  ',
      '**Prepared on:** {{demoDate}}',
      '',
      '## 1. Overview & User Flows',
      '{{overview}}',
      '',
      '## 2. Design Assets & Links',
      '{{design_elements_table}}',
      '',
      '## 3. Key Architecture & Decisions',
      '{{decisions_table}}',
      '',
      '## 4. Accessibility & Responsive Notes',
      '{{accessibility_notes}}',
      '',
      '## 5. Open Design Feedback',
      '{{comments_summary}}',
    ].join('\n'),
  },
  {
    code: 'TPL-DOC-TESTPLAN',
    docType: 'test_plan',
    name: 'Test plan',
    usedFor: 'Testing · Test planning and coverage',
    description: 'Verification strategy, requirement coverage, test cases, defects, and release exit gates.',
    markdown: [
      '# Test Plan — {{project.name}}',
      '',
      '**Module:** {{module.name}}  ',
      '**Prepared on:** {{demoDate}}',
      '',
      '## 1. Test Scope & Strategy',
      '{{strategy}}',
      '',
      '## 2. Requirement Coverage Matrix',
      '{{coverage_table}}',
      '',
      '## 3. Test Cases',
      '{{test_cases_table}}',
      '',
      '## 4. Open Defects',
      '{{defects_table}}',
      '',
      '## 5. Exit Criteria & Sign-Off',
      '{{exit_criteria_table}}',
    ].join('\n'),
  },
  {
    code: 'TPL-DOC-RELEASE',
    docType: 'release_notes',
    name: 'Release notes',
    usedFor: 'Deployment · Release communication',
    description: 'Stakeholder-facing summary of features delivered, resolved defects, deployment notes, and known issues.',
    markdown: [
      '# Release Notes — {{project.name}}',
      '',
      '**Module:** {{module.name}}  ',
      '**Release:** {{release.code}}  ',
      '**Date:** {{demoDate}}',
      '',
      '## 1. Highlights',
      '{{highlights}}',
      '',
      '## 2. Completed Requirements & Changes',
      '{{requirements_table}}',
      '',
      '## 3. Resolved Defects',
      '{{defects_table}}',
      '',
      '## 4. Deployment & Environment Links',
      '{{environments_table}}',
      '',
      '## 5. Known Issues & Rollback Plan',
      '{{rollback_notes}}',
    ].join('\n'),
  },
];
