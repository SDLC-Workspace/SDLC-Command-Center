import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { Banner } from '../components/shell/Banner';
import { LABELS } from '../config/labels';

const MIN_PASSWORD_LENGTH = 10;

/**
 * Landing screen for Supabase recovery / password-setup links.
 * Deviation: no standalone Figma frame exists; built from S01 card pattern & existing form controls.
 */
export function SetPasswordPage() {
  const { session, sessionReady, updatePassword } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (password.length < MIN_PASSWORD_LENGTH) {
      setErrorMsg(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
      return;
    }
    if (password !== confirm) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const { error } = await updatePassword(password);
    setSubmitting(false);

    if (error) {
      setErrorMsg("We couldn't update your password. Request a new setup link and try again.");
      return;
    }

    setSuccessMsg('Password saved. Redirecting you to the app...');
    window.setTimeout(() => navigate('/', { replace: true }), 900);
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-page lg:flex-row">
      <section className="relative flex flex-1 flex-col justify-center bg-page px-[var(--space-32)] py-[var(--space-48)] lg:px-[72px]">
        <p className="font-title-24 mb-[var(--space-32)] text-success-text lg:absolute lg:left-[72px] lg:top-[48px] lg:mb-0">
          {LABELS.appName}
        </p>
        <div className="flex w-full flex-col items-start gap-[20px]">
          <h1 className="font-display-serif max-w-[540px] text-ink">Set your password.</h1>
          <p className="font-ui-16 max-w-[448px] text-secondary">
            Choose a password of at least {MIN_PASSWORD_LENGTH} characters to access your workspace.
          </p>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center bg-section px-[var(--space-24)] py-[var(--space-48)]">
        <div className="flex w-full max-w-[440px] flex-col items-start gap-[20px] rounded-dialog border border-solid border-border bg-page p-[var(--space-32)]">
          <h2 className="font-h3 text-ink">Set password</h2>

          {errorMsg && <Banner tone="danger" message={errorMsg} focusOnMount />}
          {successMsg && <Banner tone="neutral" message={successMsg} focusOnMount />}

          {!sessionReady ? (
            <p className="font-ui-14 text-secondary">Verifying your link...</p>
          ) : !session ? (
            <div className="flex w-full flex-col gap-[var(--space-16)]">
              <Banner
                tone="danger"
                message="This password setup link is invalid or expired. Ask an administrator for a new link."
              />
              <Link
                to="/login"
                className="flex h-[40px] w-full items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {LABELS.backToLogin}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[20px]" noValidate>
              <div className="flex w-full flex-col gap-[12px]">
                <div className="flex w-full flex-col gap-[var(--space-8)]">
                  <label htmlFor="new-password" className="font-ui text-[16px] font-medium leading-[24px] text-ink">
                    New password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={MIN_PASSWORD_LENGTH}
                    required
                    disabled={submitting || Boolean(successMsg)}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-[40px] w-full rounded-control border border-solid border-border-input bg-page px-[var(--space-16)] font-ui-16 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  />
                  <span className="font-ui-12 text-secondary">Minimum {MIN_PASSWORD_LENGTH} characters.</span>
                </div>

                <div className="flex w-full flex-col gap-[var(--space-8)]">
                  <label htmlFor="confirm-password" className="font-ui text-[16px] font-medium leading-[24px] text-ink">
                    Confirm password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={MIN_PASSWORD_LENGTH}
                    required
                    disabled={submitting || Boolean(successMsg)}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="h-[40px] w-full rounded-control border border-solid border-border-input bg-page px-[var(--space-16)] font-ui-16 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || Boolean(successMsg)}
                aria-busy={submitting}
                className="relative flex h-[40px] w-full items-center justify-center rounded-control bg-ink px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-page transition-colors hover:bg-ink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {submitting ? (
                  <>
                    <img
                      src="/assets/icons/lucide-loader-circle.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="animate-spin"
                    />
                    <span className="sr-only">Saving password</span>
                  </>
                ) : (
                  'Save password'
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
