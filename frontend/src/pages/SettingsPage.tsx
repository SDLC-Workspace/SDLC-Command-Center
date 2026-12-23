import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutTemplate, RotateCcw } from 'lucide-react';
import {
  useNotificationPreferencesQuery,
  useResetDemoStatusQuery,
  useStartResetDemoMutation,
  useUpdateNotificationPreferencesMutation,
  useUpdateProfileMutation,
} from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  InlineBanner,
  ModalDialog,
  SelectField,
  SurfaceCard,
  SwitchField,
  TextField,
  useToast,
} from '../components/ui';
import { LABELS } from '../config/labels';

const TIME_ZONE_OPTIONS = [
  { value: 'UTC', label: '(UTC+00:00) UTC' },
  { value: 'Asia/Kolkata', label: '(UTC+05:30) Kolkata' },
  { value: 'Asia/Singapore', label: '(UTC+08:00) Singapore' },
  { value: 'Asia/Dubai', label: '(UTC+04:00) Dubai' },
  { value: 'Asia/Tokyo', label: '(UTC+09:00) Tokyo' },
  { value: 'Europe/London', label: '(UTC+00:00) London' },
  { value: 'Europe/Berlin', label: '(UTC+01:00) Berlin' },
  { value: 'Europe/Paris', label: '(UTC+01:00) Paris' },
  { value: 'America/New_York', label: '(UTC-05:00) New York' },
  { value: 'America/Chicago', label: '(UTC-06:00) Chicago' },
  { value: 'America/Denver', label: '(UTC-07:00) Denver' },
  { value: 'America/Los_Angeles', label: '(UTC-08:00) Los Angeles' },
  { value: 'Australia/Sydney', label: '(UTC+10:00) Sydney' },
];

type PrefKey = 'approvals' | 'mentions' | 'assigned_tasks' | 'alerts' | 'replies';

const DEFAULT_PREFS: Record<PrefKey, boolean> = {
  approvals: true,
  mentions: true,
  assigned_tasks: true,
  alerts: true,
  replies: true,
};

/**
 * S28 Settings / 1440 (Figma 173:3007).
 * Includes editable Profile (PATCH /me/profile), 5 Notification toggles (PUT /me/notification-preferences),
 * Account Sign out, and Admin-only (no active persona) Reset demo data card (D-112).
 */
export function SettingsPage() {
  const { me, signOut } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const isAdminNoPersona = Boolean(me?.isPlatformAdmin && !me.actingAs && !me.persona);
  const prefsQ = useNotificationPreferencesQuery(true);
  const updateProfileMut = useUpdateProfileMutation();
  const updatePrefsMut = useUpdateNotificationPreferencesMutation();
  const statusQ = useResetDemoStatusQuery(isAdminNoPersona);
  const startReset = useStartResetDemoMutation();

  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [tzDraft, setTzDraft] = useState<string | null>(null);
  const [prefsDraft, setPrefsDraft] = useState<Partial<Record<PrefKey, boolean>>>({});
  const [resetOpen, setResetOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const prevStatus = useRef<string | undefined>(undefined);

  const displayName = nameDraft ?? me?.user.displayName ?? '';
  const timeZone = tzDraft ?? me?.user.timeZone ?? 'UTC';
  const serverPrefs: Record<PrefKey, boolean> = { ...DEFAULT_PREFS };
  if (prefsQ.data?.items) {
    for (const item of prefsQ.data.items) {
      serverPrefs[item.category] = item.enabled;
    }
  }
  const prefs: Record<PrefKey, boolean> = { ...serverPrefs, ...prefsDraft };

  useEffect(() => {
    const cur = statusQ.data?.status;
    if (prevStatus.current === 'running' && cur === 'succeeded') {
      const rec = statusQ.data?.reconciliation;
      showToast(
        rec
          ? `Demo data reset complete (${rec.passed}/${rec.totalChecks} checks passed).`
          : 'Demo data reset complete.',
        'success'
      );
      void qc.invalidateQueries();
    } else if (prevStatus.current === 'running' && cur === 'failed') {
      showToast(statusQ.data?.error ?? 'Demo data reset failed.', 'error');
    }
    prevStatus.current = cur;
  }, [qc, showToast, statusQ.data]);

  const trimmedName = displayName.trim();
  const nameInvalid = trimmedName.length < 2 || trimmedName.length > 80;
  const hasPersona = Boolean(prefsQ.data?.hasPersona);
  const saving = updateProfileMut.isPending || updatePrefsMut.isPending;

  const handleSave = async () => {
    if (nameInvalid) {
      showToast('Display name must be between 2 and 80 characters.', 'error');
      return;
    }
    try {
      await updateProfileMut.mutateAsync({ displayName: trimmedName, timeZone });
      if (hasPersona) {
        await updatePrefsMut.mutateAsync({ preferences: prefs });
      }
      setNameDraft(null);
      setTzDraft(null);
      setPrefsDraft({});
      showToast('Settings saved.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not save settings.', 'error');
    }
  };

  const handleStartReset = async () => {
    if (confirmText !== 'RESET') return;
    try {
      await startReset.mutateAsync({ confirmation: 'RESET' });
      setResetOpen(false);
      setConfirmText('');
      showToast('Demo data reset started. This usually takes 20–40 seconds.', 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not start reset.', 'error');
    }
  };

  const resetStatus = statusQ.data?.status ?? 'idle';
  const isRunning = resetStatus === 'running' || startReset.isPending;
  const prefItems = prefsQ.data?.items ?? [
    { category: 'approvals' as PrefKey, label: 'Approvals', description: 'Approval requests and decisions.', enabled: true },
    { category: 'mentions' as PrefKey, label: 'Mentions', description: 'When someone mentions you.', enabled: true },
    { category: 'assigned_tasks' as PrefKey, label: 'Assigned tasks', description: 'Due-soon tasks and phase status changes.', enabled: true },
    { category: 'alerts' as PrefKey, label: 'Alerts', description: 'Alerts from projects you can access.', enabled: true },
    { category: 'replies' as PrefKey, label: 'Replies', description: 'New replies in conversations you started.', enabled: true },
  ];

  return (
    <WorkspaceLayout mode="home" activeNav="settings" title={LABELS.settings}>
      <div className="flex w-full max-w-[820px] flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{LABELS.settings}</h1>
            <p className="font-ui-16 text-secondary">Profile, notification preferences, and account controls.</p>
          </div>
          <Button variant="primary" disabled={nameInvalid || saving} onClick={() => void handleSave()}>
            {saving ? 'Saving...' : 'Save changes'}
          </Button>
        </div>

        <SurfaceCard title="Profile" padding="md">
          <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-3">
            <TextField
              id="settings-name"
              label="Name"
              value={displayName}
              onChange={(e) => setNameDraft(e.target.value)}
              error={nameInvalid ? 'Enter 2–80 characters.' : undefined}
            />
            <TextField
              id="settings-email"
              label="Email (read-only)"
              value={me?.user.email ?? ''}
              readOnly
              disabled
            />
            <SelectField
              label="Time zone"
              value={timeZone}
              onValueChange={setTzDraft}
              options={TIME_ZONE_OPTIONS}
            />
          </div>
          <p className="font-ui-12 text-secondary">
            Role: {me?.persona ? me.persona.roleLabel ?? me.persona.name : LABELS.platformAdminRole}
            {me?.actingAs ? ' (viewing as persona)' : ''}
          </p>
        </SurfaceCard>

        <SurfaceCard title="Notifications" padding="md">
          {!hasPersona && (
            <InlineBanner
              tone="info"
              message="Switch to a persona to manage notification preferences."
            />
          )}
          <div className="flex flex-col divide-y divide-border">
            {prefItems.map((item) => (
              <div key={item.category} className="flex items-center justify-between gap-[var(--space-16)] py-[12px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="font-ui-14 font-medium text-ink">{item.label}</span>
                  <span className="font-ui-12 text-secondary">{item.description}</span>
                </div>
                <SwitchField
                  id={`pref-${item.category}`}
                  label=""
                  ariaLabel={item.label}
                  checked={prefs[item.category]}
                  disabled={!hasPersona}
                  onCheckedChange={(checked) => setPrefsDraft((prev) => ({ ...prev, [item.category]: checked }))}
                />
              </div>
            ))}
          </div>
        </SurfaceCard>

        {me?.uiMode !== 'client' && (
          <SurfaceCard title="Templates" padding="md">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
              <p className="font-ui-14 text-secondary">
                Reuse project structures, standard Markdown document templates, and phase exit criteria defaults.
              </p>
              <Link
                to="/templates"
                className="inline-flex h-[40px] shrink-0 items-center gap-[var(--space-8)] rounded-control bg-button-secondary px-[var(--space-16)] font-ui-14 font-medium text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              >
                <LayoutTemplate size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Open templates</span>
              </Link>
            </div>
          </SurfaceCard>
        )}

        <SurfaceCard title="Account" padding="md">
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-16)]">
            <p className="font-ui-14 text-secondary">End your session on this device.</p>
            <Button
              variant="secondary"
              onClick={async () => {
                await signOut();
                navigate('/login');
              }}
            >
              {LABELS.signOut}
            </Button>
          </div>
        </SurfaceCard>

        {/* Deviation (D-112): Admin-only Reset demo data card (no Figma frame in S28) */}
        {isAdminNoPersona && (
          <SurfaceCard title="Reset demo data" padding="md">
            <div className="flex flex-col gap-[var(--space-16)]">
              <p className="font-ui-14 text-secondary">
                Restores all tasks, exit criteria, comments, approvals, alerts, documents, and milestones back to the
                committed PepsiCo × IBM seed bundle. Accounts, allow-list, persona links, audit log, and project
                structure IDs are preserved.
              </p>

              {resetStatus === 'running' && (
                <InlineBanner
                  tone="info"
                  message="Resetting demo data and running the 92-check reconciliation..."
                />
              )}
              {resetStatus === 'succeeded' && statusQ.data?.reconciliation && (
                <InlineBanner
                  tone="info"
                  message={`Last reset succeeded: ${statusQ.data.reconciliation.passed}/${statusQ.data.reconciliation.totalChecks} reconciliation checks passed.`}
                />
              )}
              {resetStatus === 'failed' && statusQ.data?.error && (
                <InlineBanner tone="danger" message={`Last reset failed: ${statusQ.data.error}`} />
              )}

              <div>
                <Button
                  variant="secondary"
                  leadingIcon={<RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />}
                  disabled={isRunning}
                  onClick={() => {
                    setConfirmText('');
                    setResetOpen(true);
                  }}
                >
                  {isRunning ? 'Resetting...' : 'Reset demo data'}
                </Button>
              </div>
            </div>
          </SurfaceCard>
        )}
      </div>

      <ModalDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset demo data?"
        description="This permanently discards live edits to tasks, criteria, comments, approvals, and alerts, and reloads the committed seed bundle. Audit log entries remain intact."
        footer={
          <>
            <Button variant="secondary" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={confirmText !== 'RESET' || isRunning}
              onClick={() => void handleStartReset()}
            >
              {isRunning ? 'Starting...' : 'Confirm reset'}
            </Button>
          </>
        }
      >
        <TextField
          id="reset-confirm-input"
          label="Type RESET to confirm"
          placeholder="RESET"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          autoComplete="off"
        />
      </ModalDialog>
    </WorkspaceLayout>
  );
}
