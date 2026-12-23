import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAcceptInvitationMutation, useLookupInvitationQuery } from '../api/queries';
import { useAuth } from '../auth/AuthProvider';
import { Banner } from '../components/shell/Banner';
import { RoleChip } from '../components/ui';
import { LABELS } from '../config/labels';
import { ApiError } from '../lib/api';
import { formatShortDate } from '../lib/format';

const MIN_PASSWORD_LENGTH = 10;

function maskEmailLikeBackend(email: string): string {
  const trimmed = email.trim().toLowerCase();
  const at = trimmed.indexOf('@');
  if (at <= 0) return '***';
  return `${trimmed[0]}***@${trimmed.slice(at + 1)}`;
}

/**
 * S02 Accept invitation / 1440 (+ expired 151:5920, wrong email 151:6002).
 * Figma nodes: 151:5863, 151:5920, 151:6002.
 */
export function AcceptInvitationPage() {
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') ?? '').trim();
  const navigate = useNavigate();
  const { session, signInWithGoogle, signOut } = useAuth();

  const lookupQuery = useLookupInvitationQuery(token);
  const acceptMut = useAcceptInvitationMutation();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [googleBusy, setGoogleBusy] = useState(false);

  const lookup = lookupQuery.data;
  const signedInEmail = session?.user?.email?.trim().toLowerCase() ?? null;
  const isWrongEmail =
    Boolean(lookup?.state === 'valid' && signedInEmail && lookup.maskedEmail) &&
    maskEmailLikeBackend(signedInEmail!) !== lookup!.maskedEmail;

  const handleGoogle = async () => {
    setFormError(null);
    setGoogleBusy(true);
    const returnTo = `/accept-invitation?token=${encodeURIComponent(token)}`;
    const { error } = await signInWithGoogle(returnTo);
    if (error) {
      setGoogleBusy(false);
      setFormError('Could not start Google sign-in. Try setting a password instead.');
    }
  };

  const handleSignOutSwitch = async () => {
    await signOut();
  };

  const handleAcceptPassword = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (password.length < MIN_PASSWORD_LENGTH) {
      setFormError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
      return;
    }
    if (password !== confirm) {
      setFormError('Passwords do not match.');
      return;
    }

    acceptMut.mutate(
      { token, password },
      {
        onSuccess: (res) => {
          navigate('/login', {
            replace: true,
            state: { infoMessage: res.message || 'Invitation accepted. Sign in with your email and password.' },
          });
        },
        onError: (err) => {
          setFormError(err instanceof ApiError ? err.message : 'Could not accept invitation. Please try again.');
        },
      }
    );
  };

  const renderCardBody = () => {
    if (!token) {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message="This invitation link is invalid. Ask your project manager for a new one."
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {LABELS.backToLogin}
          </Link>
        </div>
      );
    }

    if (lookupQuery.isLoading) {
      return <p className="font-ui-14 text-secondary">Checking your invitation...</p>;
    }

    if (lookupQuery.isError || !lookup) {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message="We couldn't verify this invitation right now. Please try again."
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {LABELS.backToLogin}
          </Link>
        </div>
      );
    }

    if (lookup.state === 'expired') {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message={`This invitation has expired. Ask ${lookup.invitedByName ?? 'your project manager'} to send a new one.`}
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {LABELS.backToLogin}
          </Link>
        </div>
      );
    }

    if (lookup.state === 'revoked') {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message="This invitation has been revoked. Ask your project manager for a new one."
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {LABELS.backToLogin}
          </Link>
        </div>
      );
    }

    if (lookup.state === 'used') {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="neutral"
            message="This invitation has already been accepted. Sign in to open your workspace."
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-ink px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-page transition-colors hover:bg-ink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Go to sign in
          </Link>
        </div>
      );
    }

    if (lookup.state === 'invalid') {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message="This invitation link is invalid. Ask your project manager for a new one."
            focusOnMount
          />
          <Link
            to="/login"
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {LABELS.backToLogin}
          </Link>
        </div>
      );
    }

    // Wrong-email variant (Figma 151:6002)
    if (isWrongEmail) {
      return (
        <div className="flex w-full flex-col gap-[var(--space-16)]">
          <Banner
            tone="danger"
            message={`This invitation was sent to a different email address (${lookup.maskedEmail ?? 'another account'}). Sign in with that address.`}
            focusOnMount
          />
          <button
            type="button"
            onClick={() => void handleSignOutSwitch()}
            className="flex h-[40px] w-full items-center justify-center rounded-control bg-ink px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-page transition-colors hover:bg-ink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Sign out and switch account
          </button>
        </div>
      );
    }

    // Default valid invitation state (Figma 151:5863)
    return (
      <div className="flex w-full flex-col gap-[20px]">
        <dl className="flex w-full flex-col gap-[var(--space-8)] rounded-card border border-solid border-border bg-section p-[var(--space-16)] font-ui-14">
          <div className="flex items-center justify-between gap-[12px]">
            <dt className="text-secondary">Project</dt>
            <dd className="text-right font-medium text-ink">{lookup.projectName ?? lookup.projectCode ?? '—'}</dd>
          </div>
          {lookup.role && (
            <div className="flex items-center justify-between gap-[12px]">
              <dt className="text-secondary">Role</dt>
              <dd>
                <RoleChip role={lookup.role} />
              </dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-[12px]">
            <dt className="text-secondary">Invited by</dt>
            <dd className="text-right text-ink">{lookup.invitedByName ?? 'Platform Admin'}</dd>
          </div>
          <div className="flex items-center justify-between gap-[12px]">
            <dt className="text-secondary">Expires</dt>
            <dd className="text-right text-ink">{lookup.expiresAt ? formatShortDate(lookup.expiresAt) : '—'}</dd>
          </div>
          <div className="flex items-center justify-between gap-[12px]">
            <dt className="text-secondary">Email</dt>
            <dd className="text-right text-ink">{lookup.maskedEmail ?? '—'}</dd>
          </div>
          {lookup.inviteeName && (
            <div className="flex items-center justify-between gap-[12px]">
              <dt className="text-secondary">Name</dt>
              <dd className="text-right text-ink">{lookup.inviteeName}</dd>
            </div>
          )}
        </dl>

        {formError && <Banner tone="danger" message={formError} focusOnMount />}

        <button
          type="button"
          disabled={googleBusy || acceptMut.isPending}
          onClick={() => void handleGoogle()}
          className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:text-disabled"
        >
          {googleBusy ? 'Opening Google...' : 'Continue with Google'}
        </button>

        <div className="flex w-full items-center gap-[12px]">
          <div className="h-px flex-1 bg-border" />
          <span className="font-ui-12 text-secondary">or set a password</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={handleAcceptPassword} className="flex w-full flex-col gap-[12px]" noValidate>
          <div className="flex w-full flex-col gap-[var(--space-8)]">
            <label htmlFor="accept-password" className="font-ui text-[16px] font-medium leading-[24px] text-ink">
              New password
            </label>
            <input
              id="accept-password"
              type="password"
              autoComplete="new-password"
              minLength={MIN_PASSWORD_LENGTH}
              required
              disabled={acceptMut.isPending}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[40px] w-full rounded-control border border-solid border-border-input bg-page px-[var(--space-16)] font-ui-16 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
            <span className="font-ui-12 text-secondary">Minimum {MIN_PASSWORD_LENGTH} characters.</span>
          </div>

          <div className="flex w-full flex-col gap-[var(--space-8)]">
            <label htmlFor="accept-confirm" className="font-ui text-[16px] font-medium leading-[24px] text-ink">
              Confirm password
            </label>
            <input
              id="accept-confirm"
              type="password"
              autoComplete="new-password"
              minLength={MIN_PASSWORD_LENGTH}
              required
              disabled={acceptMut.isPending}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="h-[40px] w-full rounded-control border border-solid border-border-input bg-page px-[var(--space-16)] font-ui-16 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
          </div>

          <button
            type="submit"
            disabled={acceptMut.isPending}
            className="mt-[var(--space-8)] flex h-[40px] w-full items-center justify-center rounded-control bg-ink px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-page transition-colors hover:bg-ink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {acceptMut.isPending ? 'Saving...' : 'Accept invitation'}
          </button>
        </form>

        <div className="flex w-full justify-center">
          <Link to="/login" className="font-ui-12 text-secondary hover:text-ink">
            {LABELS.backToLogin}
          </Link>
        </div>
      </div>
    );
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-page lg:flex-row">
      <section className="relative flex flex-1 flex-col justify-center bg-page px-[var(--space-32)] py-[var(--space-48)] lg:px-[72px]">
        <p className="font-title-24 mb-[var(--space-32)] text-success-text lg:absolute lg:left-[72px] lg:top-[48px] lg:mb-0">
          {LABELS.appName}
        </p>
        <div className="flex w-full flex-col items-start gap-[20px]">
          <h1 className="font-display-serif max-w-[540px] text-ink">Every phase, in plain sight.</h1>
          <p className="font-ui-16 max-w-[448px] text-secondary">
            Follow progress, approvals and risks across every phase of your project.
          </p>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center bg-section px-[var(--space-24)] py-[var(--space-48)]">
        <div className="flex w-full max-w-[440px] flex-col items-start gap-[20px] rounded-dialog border border-solid border-border bg-page p-[var(--space-32)]">
          <h2 className="font-h3 text-ink">You&apos;ve been invited.</h2>
          {renderCardBody()}
        </div>
      </section>
    </main>
  );
}
