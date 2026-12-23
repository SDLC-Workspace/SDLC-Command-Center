/**
 * Centralized UI wording labels (D-90, D-95, Step 6 §0.3).
 * Keep all Figma wording adjustments here so changes stay one-line edits.
 */
export const LABELS = {
  appName: 'SDLC Command Center',
  appSubtitle: 'PROJECT WORKSPACE',
  footerRight: 'PepsiCo × IBM · Sample data',

  // Navigation & renamed tabs (D-90: Activities -> Tasks)
  tasksTab: 'Tasks',
  homeTitle: 'Home',
  projectDashboard: 'Project dashboard',
  projectWorkspace: 'Project workspace',
  documentLibrary: 'Document library',
  settings: 'Settings',
  overview: 'Overview',

  // View modes & auth
  teamView: 'Team view',
  clientView: 'Client view',
  accessDeniedTitle: 'This account has not been given access.',
  backToLogin: 'Back to login',
  loginErrorDefault: "We couldn't sign you in. Check your email and password.",
  forgotPasswordSent: "If that account exists, we've sent password reset instructions.",
  returnToAccount: 'Return to my account',
  platformAdminRole: 'Platform Admin',
  inviteOnlyNote: 'Access is by invitation only.',
  signOut: 'Sign out',

  // Read-only / Preview states (Step 6 §0.6; updated Step 9A carry-over)
  writeDisabledTooltip: 'Coming soon',
  copilotLabel: 'Copilot',
  aiBadge: 'AI',
  copilotPreviewText: 'Sample answers. AI is not connected yet.',
  comingIn6BTitle: 'Phase workspace arrives in Step 6B',
  comingIn6BBody: 'This phase route is wired. Detailed phase tabs and document views are coming in the next part.',
  comingIn6CTitle: 'This screen arrives in Step 6C',
  comingIn6CBody: 'Use Home, Project dashboard, Category dashboard, or Module overview for now.',
  archivedBanner: 'This module is archived and read-only.',
  offlineBanner: 'Showing saved data. Check your connection and try again.',
  noDataReason: 'No items have been recorded for this project yet.',
  noSharedItemsReason: 'No client-visible items are available here.',
  redactedAlertFallback: 'Shared delivery notice — contact your project manager for details.',

  // 7 Status labels (D-46, D-95)
  statusLabels: {
    not_started: 'Not started',
    to_do: 'To do',
    in_progress: 'In progress',
    under_review: 'Under review',
    blocked: 'Blocked',
    completed: 'Completed',
    on_hold: 'On hold',
  },
  flagLabels: {
    delayed: 'Delayed',
    at_risk: 'At risk',
    not_applicable: 'Not applicable',
  },
  phaseLabels: {
    planning: 'Planning',
    analysis: 'Analysis',
    design: 'Design',
    development: 'Development',
    testing: 'Testing',
    deployment: 'Deployment',
    maintenance: 'Maintenance',
  },
  phaseShortLabels: {
    planning: 'Plan',
    analysis: 'Analysis',
    design: 'Design',
    development: 'Dev',
    testing: 'Test',
    deployment: 'Deploy',
    maintenance: 'Maint',
  },
  roleLabels: {
    platform_admin: 'Platform Admin',
    project_manager: 'Project Manager',
    developer: 'Developer',
    tester: 'Tester/QA',
    designer: 'Designer',
    client_approver: 'Client Approver',
    client_viewer: 'Client Viewer',
  },
} as const;
