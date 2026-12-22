import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { useResetDemoStatusQuery, useStartResetDemoMutation } from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import {
  Button,
  InlineBanner,
  ModalDialog,
  SurfaceCard,
  TextField,
  useToast,
} from '../components/ui';
import { LABELS } from '../config/labels';

/**
 * S28 Settings / 1440 (minimal shell for Step 7A; full preferences come in Step 7C).
 * Deviation (D-112): adds Admin-only (no active persona) "Reset demo data" card with RESET confirmation dialog.
 */
export function SettingsPage() {
  const { me, signOut } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const isAdminNoPersona = Boolean(me?.isPlatformAdmin && !me.actingAs && !me.persona);
  const statusQ = useResetDemoStatusQuery(isAdminNoPersona);
  const startReset = useStartResetDemoMutation();

  const [resetOpen, setResetOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const prevStatus = useRef<string | undefined>(undefined);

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

  return (
    <WorkspaceLayout mode="home" activeNav="settings" title={LABELS.settings}>
      <div className="flex w-full max-w-[820px] flex-col gap-[var(--space-24)]">
        <div className="flex flex-wrap items-start justify-between gap-[var(--space-16)]">
          <div className="flex flex-col gap-[var(--space-4)]">
            <h1 className="font-h1 text-ink">{LABELS.settings}</h1>
            <p className="font-ui-16 text-secondary">Account details and demo controls.</p>
          </div>
          <Button variant="primary" disabled tooltip="Notification and profile preferences arrive in Step 7C.">
            Save changes
          </Button>
        </div>

        <SurfaceCard title="Profile" padding="md">
          <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2">
            <TextField
              id="settings-name"
              label="Name"
              value={me?.persona?.name ?? me?.user.displayName ?? ''}
              readOnly
              disabled
            />
            <TextField
              id="settings-email"
              label="Email (read-only)"
              value={me?.user.email ?? ''}
              readOnly
              disabled
            />
          </div>
          <p className="font-ui-12 text-secondary">
            Role: {me?.persona ? me.persona.roleLabel ?? me.persona.name : LABELS.platformAdminRole}
            {me?.actingAs ? ' (viewing as persona)' : ''}
          </p>
        </SurfaceCard>

        <SurfaceCard title="Notifications" padding="md">
          <p className="font-ui-14 text-secondary">Notification preferences will be configurable in Step 7C.</p>
        </SurfaceCard>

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
