import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import { useAuditLogQuery } from '../api/queries';
import type { AuditEntryDto } from '../api/types';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  EmptyState,
  ErrorState,
  NeutralChip,
  PermissionDeniedState,
  SelectField,
  Skeleton,
  SkeletonCard,
  SlideOver,
  StatusChip,
  TableBodyRow,
  TableCell,
  TableHeaderCell,
  TableHeadRow,
  TableShell,
  TextField,
} from '../components/ui';
import type { WorkStatus } from '../lib/format';

const WORK_STATUSES = new Set<string>([
  'not_started',
  'to_do',
  'in_progress',
  'under_review',
  'blocked',
  'completed',
  'on_hold',
]);

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 16);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function StatusOrValue({ val }: { val: unknown }) {
  if (typeof val === 'string' && WORK_STATUSES.has(val)) {
    return <StatusChip status={val as WorkStatus} />;
  }
  return <span className="font-ui-14 text-ink">{val === null || val === undefined ? '—' : String(val)}</span>;
}

/**
 * S27 Audit log (Figma 171:3127).
 * Platform Admin sees all projects (+ IP & user-agent); PM sees own projects; all other roles get 403.
 */
export function AuditLogPage() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [actor, setActor] = useState('all');
  const [projectId, setProjectId] = useState('all');
  const [action, setAction] = useState('all');
  const [selected, setSelected] = useState<AuditEntryDto | null>(null);

  const query = useAuditLogQuery({
    from: from || undefined,
    to: to || undefined,
    actor: actor !== 'all' ? actor : undefined,
    projectId: projectId !== 'all' ? projectId : undefined,
    action: action !== 'all' ? action : undefined,
    limit: 50,
  });

  if (query.isLoading && !query.data) {
    return (
      <WorkspaceLayout mode="home" activeNav="audit" title="Audit log">
        <div className="flex w-full flex-col gap-[var(--space-24)]">
          <Skeleton className="h-[48px] w-[220px]" />
          <SkeletonCard rows={6} />
        </div>
      </WorkspaceLayout>
    );
  }

  if (query.isError) {
    const isDenied = query.error.status === 403 || query.error.status === 404;
    return (
      <WorkspaceLayout mode="home" activeNav="audit" title="Audit log">
        {isDenied ? (
          <PermissionDeniedState onBack={() => navigate('/')} />
        ) : (
          <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />
        )}
      </WorkspaceLayout>
    );
  }

  const data = query.data!;
  const items = data.items;
  const activeEntry = selected ?? null;
  const beforeStatus = activeEntry?.before?.status;
  const afterStatus = activeEntry?.after?.status;
  const hasStatusDiff = typeof beforeStatus === 'string' || typeof afterStatus === 'string';

  return (
    <WorkspaceLayout mode="home" activeNav="audit" title="Audit log">
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <div className="flex flex-col gap-[var(--space-4)]">
          <h1 className="font-h1 text-ink">Audit log</h1>
          <p className="font-ui-16 text-secondary">Who changed what, and when.</p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2 lg:grid-cols-5">
          <TextField
            id="audit-from"
            type="date"
            label="From date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <TextField
            id="audit-to"
            type="date"
            label="To date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
          <SelectField
            label="User"
            value={actor}
            onValueChange={setActor}
            options={[{ value: 'all', label: 'All users' }, ...data.filters.actors]}
          />
          <SelectField
            label="Project"
            value={projectId}
            onValueChange={setProjectId}
            options={[
              { value: 'all', label: 'All projects' },
              ...data.filters.projects.map((p) => ({ value: p.id, label: p.name })),
            ]}
          />
          <SelectField
            label="Action"
            value={action}
            onValueChange={setAction}
            options={[{ value: 'all', label: 'All actions' }, ...data.filters.actions]}
          />
        </div>

        {items.length === 0 ? (
          <EmptyState title="No audit entries found." description="Adjust the filters to see more entries." />
        ) : (
          <TableShell>
            <thead>
              <TableHeadRow>
                <TableHeaderCell>Time</TableHeaderCell>
                <TableHeaderCell>Actor</TableHeaderCell>
                <TableHeaderCell>Action</TableHeaderCell>
                <TableHeaderCell>Item</TableHeaderCell>
                <TableHeaderCell>Project</TableHeaderCell>
              </TableHeadRow>
            </thead>
            <tbody>
              {items.map((entry) => {
                const isSelected = activeEntry?.id === entry.id;
                return (
                  <TableBodyRow
                    key={entry.id}
                    className={`cursor-pointer ${isSelected ? 'bg-success-tint' : 'hover:bg-hover'}`}
                  >
                    <TableCell className={isSelected ? 'border-l-[3px] border-l-success' : ''}>
                      <button
                        type="button"
                        onClick={() => setSelected(entry)}
                        className="w-full text-left font-ui-14 text-ink tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        {formatTimestamp(entry.createdAt)}
                      </button>
                    </TableCell>
                    <TableCell>
                      <button type="button" onClick={() => setSelected(entry)} className="flex flex-col text-left">
                        <span className="font-ui-14 font-medium text-ink">
                          {entry.isSystem ? 'System' : entry.actorMaskedEmail ?? entry.actorLabel}
                        </span>
                        {entry.actingAsName && (
                          <span className="font-ui-12 text-secondary">acting as {entry.actingAsName}</span>
                        )}
                      </button>
                    </TableCell>
                    <TableCell>
                      <button
                        type="button"
                        onClick={() => setSelected(entry)}
                        className="text-left font-ui-14 text-ink"
                      >
                        {entry.actionLabel}
                      </button>
                    </TableCell>
                    <TableCell>
                      <button type="button" onClick={() => setSelected(entry)} className="text-left font-ui-14 text-ink">
                        {entry.itemLabel}
                      </button>
                    </TableCell>
                    <TableCell>
                      <button type="button" onClick={() => setSelected(entry)} className="text-left font-ui-14 text-secondary">
                        {entry.projectName ?? 'Platform'}
                      </button>
                    </TableCell>
                  </TableBodyRow>
                );
              })}
            </tbody>
          </TableShell>
        )}
      </div>

      <SlideOver
        open={Boolean(activeEntry)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={activeEntry?.actionLabel ?? 'Audit entry'}
        footer={
          <Button variant="secondary" onClick={() => setSelected(null)}>
            Close
          </Button>
        }
      >
        {activeEntry && (
          <div className="flex flex-col gap-[var(--space-24)]">
            <div className="grid grid-cols-2 gap-[var(--space-16)] rounded-card border border-solid border-border bg-section p-[var(--space-16)]">
              <div className="flex flex-col gap-[2px]">
                <span className="font-ui-12 text-secondary">Time</span>
                <span className="font-ui-14 font-medium text-ink tabular-nums">
                  {formatTimestamp(activeEntry.createdAt)}
                </span>
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-ui-12 text-secondary">Actor</span>
                <span className="font-ui-14 font-medium text-ink">
                  {activeEntry.isSystem ? 'System' : activeEntry.actorMaskedEmail ?? activeEntry.actorLabel}
                </span>
                {activeEntry.actingAsName && (
                  <span className="font-ui-12 text-secondary">acting as {activeEntry.actingAsName}</span>
                )}
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-ui-12 text-secondary">Item</span>
                <span className="font-ui-14 font-medium text-ink">{activeEntry.itemLabel}</span>
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-ui-12 text-secondary">Project</span>
                <span className="font-ui-14 font-medium text-ink">{activeEntry.projectName ?? 'Platform'}</span>
              </div>
            </div>

            {activeEntry.reason && (
              <div className="flex flex-col gap-[4px]">
                <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Reason</span>
                <p className="font-ui-14 text-ink">{activeEntry.reason}</p>
              </div>
            )}

            {hasStatusDiff ? (
              <div className="flex flex-col gap-[var(--space-8)]">
                <span className="font-ui-20 text-ink">Status change</span>
                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[8px] rounded-card border border-solid border-border bg-page p-[var(--space-16)]">
                    <span className="font-ui-12 text-secondary">Before</span>
                    <StatusOrValue val={beforeStatus} />
                  </div>
                  <div className="flex flex-col gap-[8px] rounded-card border border-solid border-border bg-page p-[var(--space-16)]">
                    <span className="font-ui-12 text-secondary">After</span>
                    <StatusOrValue val={afterStatus} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">Before</span>
                  <pre className="overflow-x-auto rounded-control border border-solid border-border bg-section p-[12px] font-ui-12 text-ink">
                    {activeEntry.before ? JSON.stringify(activeEntry.before, null, 2) : '—'}
                  </pre>
                </div>
                <div className="flex flex-col gap-[6px]">
                  <span className="font-ui-12 uppercase tracking-[0.04em] text-secondary">After</span>
                  <pre className="overflow-x-auto rounded-control border border-solid border-border bg-section p-[12px] font-ui-12 text-ink">
                    {activeEntry.after ? JSON.stringify(activeEntry.after, null, 2) : '—'}
                  </pre>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-[var(--space-8)]">
              <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                <span className="font-ui-12 text-secondary">Request ID</span>
                <NeutralChip label={activeEntry.requestId ?? 'Unavailable'} />
              </div>
              {data.isAdminView && (activeEntry.ip || activeEntry.userAgent) && (
                <div className="flex flex-col gap-[4px] rounded-control border border-solid border-border bg-section p-[12px] font-ui-12 text-secondary">
                  {activeEntry.ip && <span>IP: {activeEntry.ip}</span>}
                  {activeEntry.userAgent && <span className="break-all">User agent: {activeEntry.userAgent}</span>}
                </div>
              )}
            </div>

            <div className="flex items-center gap-[10px] rounded-card border border-solid border-border bg-section p-[var(--space-16)] font-ui-14 text-secondary">
              <Info size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
              <span>Entries cannot be edited or deleted.</span>
            </div>
          </div>
        )}
      </SlideOver>
    </WorkspaceLayout>
  );
}
