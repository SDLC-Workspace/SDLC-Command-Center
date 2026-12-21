import { LABELS } from '../../config/labels';
import type { PhaseName } from '../../lib/format';

export const PHASE_FULL_TITLES: Record<PhaseName, string> = {
  planning: 'Planning',
  analysis: 'Analysis (Requirements Gathering)',
  design: 'Design',
  development: 'Development (Implementation)',
  testing: 'Testing',
  deployment: 'Deployment',
  maintenance: 'Maintenance',
};

export const TAB_LABELS: Record<string, string> = {
  // Common tabs
  overview: LABELS.overview,
  tasks: LABELS.tasksTab, // D-90
  criteria: 'Exit criteria',
  discussion: 'Discussion',
  approvals: 'Approvals',
  history: 'History',

  // Planning
  scope: 'Scope and goals',
  timeline: 'Timeline and milestones',
  budget: 'Budget',
  feasibility: 'Feasibility',
  resources: 'Resources',
  deliverables: 'Deliverables',

  // Analysis
  stakeholder_inputs: 'Stakeholder inputs',
  requirements: 'Requirements register',
  srs: 'SRS',

  // Design
  design_gallery: 'Design gallery',
  architecture: 'Architecture and data design',
  design_elements: 'Design elements and traceability',

  // Development
  implementation: 'Implementation',
  code_and_builds: 'Code and builds',
  environments: 'Environments',

  // Testing
  test_cases: 'Test plan and cases',
  test_runs: 'Test runs and reports',
  defects: 'Defects',
  coverage: 'Coverage matrix',
  uat: 'UAT',

  // Deployment
  releases: 'Releases',
  checklist: 'Deployment checklist',
  release_notes: 'Release notes',

  // Maintenance
  incidents: 'Incidents',
  change_requests: 'Change requests',
  monitoring: 'Monitoring and health',
  release_history: 'Release history',
};

export function getTabLabel(tabKey: string, phase?: PhaseName): string {
  if (tabKey === 'environments' && phase === 'development') return 'Dev environment';
  return TAB_LABELS[tabKey] ?? tabKey.replace(/_/g, ' ');
}
