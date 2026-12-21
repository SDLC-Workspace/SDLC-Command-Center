import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useAlertDetailQuery,
  useHomeQuery,
  useProjectAlertsQuery,
  useProjectStructureQuery,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { AiLabel } from '../components/shell/AiLabel';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  SearchField,
  SelectField,
  SeverityChip,
  Skeleton,
  SkeletonCard,
  SlideOver,
  SwitchField,
  VisibilityChip,
} from '../components/ui';
import { LABELS } from '../config/labels';
import { formatShortDate, getPhaseLabel, pluralize } from '../lib/format';

/**
 * S19 Alerts / 1440 (+ client view & Alert detail slide-over).
 * Figma nodes: 144:3311, 144:3650, 144:4000.
 */
export function AlertsPage() {
  const { projectId: routeProjectId } = useParams<{ projectId?: string }>();
  const navigate = useNavigate();
  const { me } = useAuth();
  const isClientView = me?.uiMode === 'client';

  const homeQuery = useHomeQuery();
  const detailedProjects = (homeQuery.data?.projects ?? []).filter((p) => !p.isStub);
  const [chosenProject, setChosenProject] = useState<string | null>(null);
  const projectId = routeProjectId ?? chosenProject ?? detailedProjects[0]?.code ?? undefined;

  const structQuery = useProjectStructureQuery(projectId);
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('all');
  const [status, setStatus] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [ruleFilter, setRuleFilter] = useState('all');
  const [assignedToMe, setAssignedToMe] = useState(false);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  const alertsQuery = useProjectAlertsQuery(projectId, {
    severity: severity !== 'all' ? severity : undefined,
    status: status !== 'all' ? status : undefined,
    module: moduleFilter !== 'all' ? moduleFilter : undefined,
    rule: ruleFilter !== 'all' ? ruleFilter : undefined,
    assignedToMe: assignedToMe ? true : undefined,
  });

  const detailQuery = useAlertDetailQuery(selectedAlertId ?? undefined, Boolean(selectedAlertId));

  if ((homeQuery.isLoading && !projectId) || (alertsQuery.isLoading && !alertsQuery.data)) {
    return (
      <WorkspaceLayout mode={projectId ? 'project' : 'home'} projectId={projectId} title="Alerts">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[200px]" />
          <SkeletonCard rows={5} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (alertsQuery.isError) {
    const isDenied = alertsQuery.error.status === 403 || alertsQuery.error.status === 404;
    return (
      <WorkspaceLayout mode={projectId ? 'project' : 'home'} projectId={projectId} title="Alerts">
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={alertsQuery.error.requestId} onRetry={() => void alertsQuery.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const allItems = alertsQuery.data?.items ?? [];
  const severityOrder = { high: 0, medium: 1, low: 2 } as const;
  const filtered = [...allItems]
    .filter((a) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      const hay = `${a.title} ${a.clientText ?? ''} ${a.moduleName ?? ''} ${a.ruleKey ?? ''}`.toLowerCase();
      return hay.includes(q);
    })
    .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const moduleOptions = (structQuery.data?.categories ?? []).flatMap((c) =>
    c.modules.map((m) => ({ value: m.code ?? m.id, label: m.name }))
  );
  const rules = [...new Set(allItems.map((a) => a.ruleKey).filter((r): r is string => Boolean(r)))];
  const detail = detailQuery.data;

  return (
    <WorkspaceLayout
      mode={projectId ? 'project' : 'home'}
      projectId={projectId}
      title="Alerts"
      breadcrumbs={[
        ...(structQuery.data ? [{ label: structQuery.data.project.name, to: `/projects/${encodeURIComponent(structQuery.data.project.code)}` }] : []),
        { label: 'Alerts' },
      ]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">Alerts</h1>
            <p className="font-ui-16 text-secondary">
              {isClientView
                ? 'Shared delivery notices for your project.'
                : 'Problems found by the project rules.'}
            </p>
          </div>
          {!routeProjectId && detailedProjects.length > 1 && (
            <div className="w-[240px]">
              <SelectField
                ariaLabel="Select project"
                value={projectId ?? ''}
                onValueChange={(v) => setChosenProject(v)}
                options={detailedProjects.map((p) => ({ value: p.code, label: p.name }))}
              />
            </div>
          )}
        </div>

        {!isClientView && (
          <div className="flex flex-wrap items-center gap-[12px]">
            <div className="min-w-[200px] flex-1">
              <SearchField
                ariaLabel="Search alerts"
                placeholder="Search alerts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="w-[150px]">
              <SelectField
                ariaLabel="Filter by severity"
                value={severity}
                onValueChange={setSeverity}
                options={[
                  { value: 'all', label: 'All severities' },
                  { value: 'high', label: 'High' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'low', label: 'Low' },
                ]}
              />
            </div>
            <div className="w-[150px]">
              <SelectField
                ariaLabel="Filter by status"
                value={status}
                onValueChange={setStatus}
                options={[
                  { value: 'all', label: 'All statuses' },
                  { value: 'open', label: 'Open' },
                  { value: 'acknowledged', label: 'Acknowledged' },
                  { value: 'snoozed', label: 'Snoozed' },
                  { value: 'resolved', label: 'Resolved' },
                ]}
              />
            </div>
            <div className="w-[170px]">
              <SelectField
                ariaLabel="Filter by module"
                value={moduleFilter}
                onValueChange={setModuleFilter}
                options={[{ value: 'all', label: 'All modules' }, ...moduleOptions]}
              />
            </div>
            {rules.length > 0 && (
              <div className="w-[170px]">
                <SelectField
                  ariaLabel="Filter by rule"
                  value={ruleFilter}
                  onValueChange={setRuleFilter}
                  options={[
                    { value: 'all', label: 'All rules' },
                    ...rules.map((r) => ({ value: r, label: r })),
                  ]}
                />
              </div>
            )}
            <SwitchField
              id="assigned-to-me"
              label="Assigned to me"
              checked={assignedToMe}
              onCheckedChange={setAssignedToMe}
            />
          </div>
        )}

        <p className="font-ui-14 text-secondary tabular-nums">{pluralize(filtered.length, 'alert')}</p>

        {filtered.length === 0 ? (
          <EmptyState
            title="No alerts found."
            description={
              isClientView
                ? 'There are no shared delivery notices right now.'
                : 'No alerts match your current filters.'
            }
          />
        ) : (
          <div className="flex flex-col gap-[12px]">
            {filtered.map((alert) => {
              const displayTitle = isClientView
                ? alert.clientText ?? LABELS.redactedAlertFallback
                : alert.title;
              return (
                <button
                  key={alert.id}
                  type="button"
                  onClick={() => setSelectedAlertId(alert.id)}
                  className={`flex w-full flex-col items-start gap-[var(--space-8)] rounded-card border border-solid border-border p-[var(--space-16)] text-left transition-colors hover:bg-section focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                    alert.status === 'resolved' ? 'bg-section' : 'bg-page'
                  }`}
                >
                  {isClientView ? (
                    <span className="font-ui-16 font-medium text-ink">{displayTitle}</span>
                  ) : (
                    <>
                      <div className="flex w-full flex-wrap items-center justify-between gap-[var(--space-8)]">
                        <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                          <SeverityChip severity={alert.severity} />
                          <NeutralChip label={alert.status} />
                          {alert.sharedWithClient && <VisibilityChip visibility="shared" />}
                          {!alert.sharedWithClient && <VisibilityChip visibility="internal" />}
                        </div>
                        <span className="font-ui-12 text-secondary tabular-nums">
                          {formatShortDate(alert.raisedDate)}
                        </span>
                      </div>
                      <span className="font-ui-16 font-medium text-ink">{displayTitle}</span>
                      <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                        {alert.moduleName && <NeutralChip label={alert.moduleName} />}
                        {alert.phase && <NeutralChip label={getPhaseLabel(alert.phase)} />}
                        {alert.ruleKey && <NeutralChip label={alert.ruleKey} />}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <SlideOver
        open={Boolean(selectedAlertId)}
        onOpenChange={(open) => {
          if (!open) setSelectedAlertId(null);
        }}
        title="Alert detail"
        footer={
          <Button variant="secondary" onClick={() => setSelectedAlertId(null)}>
            Close
          </Button>
        }
      >
        {detailQuery.isLoading ? (
          <SkeletonCard rows={5} />
        ) : detailQuery.isError ? (
          <ErrorState requestId={detailQuery.error.requestId} onRetry={() => void detailQuery.refetch()} />
        ) : detail ? (
          isClientView ? (
            <div className="flex flex-col gap-[var(--space-16)]">
              <p className="font-ui-16 font-medium text-ink">
                {detail.clientText ?? LABELS.redactedAlertFallback}
              </p>
              <span className="font-ui-12 text-secondary tabular-nums">
                Date: {formatShortDate(detail.raisedDate)}
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-[var(--space-24)]">
              <div className="flex flex-col gap-[var(--space-8)]">
                <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                  <SeverityChip severity={detail.severity} />
                  <NeutralChip label={detail.status} />
                  <VisibilityChip visibility={detail.sharedWithClient ? 'shared' : 'internal'} />
                </div>
                <h3 className="font-title-24 text-ink">{detail.title}</h3>
                <span className="font-ui-12 text-secondary tabular-nums">
                  {detail.code ?? ''} · Raised {formatShortDate(detail.raisedDate)}
                  {detail.assigneeName ? ` · Assigned to ${detail.assigneeName}` : ''}
                </span>
              </div>

              {(detail.moduleName || detail.phase || detail.ruleKey) && (
                <div className="flex flex-col gap-[var(--space-8)]">
                  <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Affected items</span>
                  <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                    {detail.moduleName && <NeutralChip label={detail.moduleName} />}
                    {detail.phase && <NeutralChip label={getPhaseLabel(detail.phase)} />}
                    {detail.ruleKey && <NeutralChip label={detail.ruleKey} />}
                  </div>
                </div>
              )}

              {detail.recommendedAction && (
                <div className="flex flex-col gap-[var(--space-4)]">
                  <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Recommended next step</span>
                  <p className="font-ui-14 text-ink">{detail.recommendedAction}</p>
                </div>
              )}

              {/* Grey AI explanation slot (Preview, no calls) */}
              <div className="flex items-center gap-[12px] rounded-control border border-solid border-border bg-section p-[12px]">
                <AiLabel label={LABELS.aiBadge} />
                <span className="font-ui-14 text-secondary">AI explanation coming soon</span>
              </div>

              {/* Inert lifecycle actions (enabled/disabled by permissions, Step 7A wires writes) */}
              <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Acknowledge
                </Button>
                <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Snooze
                </Button>
                <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Assign
                </Button>
                <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                  Resolve
                </Button>
                {detail.permissions.canShare && (
                  <Button variant="secondary" size="s" tooltip={LABELS.writeDisabledTooltip} aria-disabled="true">
                    Share with client
                  </Button>
                )}
              </div>

              {detail.events.length > 0 && (
                <div className="flex flex-col gap-[var(--space-8)] border-t border-solid border-border pt-[var(--space-16)]">
                  <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Event history</span>
                  <div className="flex flex-col divide-y divide-border">
                    {detail.events.map((ev) => (
                      <div key={ev.id} className="flex items-start justify-between gap-[12px] py-[8px] font-ui-14">
                        <div className="flex flex-col gap-[2px]">
                          <span className="text-ink">
                            <strong>{ev.actorLabel ?? 'System'}</strong> · {ev.eventType.replace(/_/g, ' ')}
                          </span>
                          {ev.note && <span className="font-ui-12 text-secondary">{ev.note}</span>}
                        </div>
                        <span className="shrink-0 font-ui-12 text-secondary tabular-nums">
                          {formatShortDate(ev.eventDate)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : null}
      </SlideOver>
    </WorkspaceLayout>
  );
}
