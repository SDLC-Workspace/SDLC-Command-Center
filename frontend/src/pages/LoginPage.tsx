import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { consumeReturnTo, saveReturnTo, useAuth } from '../auth/AuthProvider';
import { Banner } from '../components/shell/Banner';
import { LABELS } from '../config/labels';

/**
 * Exact Figma frame: S01 Login / 1440 (151:5641), error (151:5709), loading (151:5789).
 * D-74: Microsoft button removed; Google OAuth + email/password + Forgot password only.
 */
export function LoginPage() {
  const { session, me, accessDenied, signInWithPassword, signInWithGoogle, requestPasswordReset } = useAuth();
  const location = useLocation();
  const navState = location.state as { from?: string; infoMessage?: string } | null;
  const returnTo = navState?.from ?? '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(navState?.infoMessage ?? null);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (returnTo && returnTo !== '/login') {
      saveReturnTo(returnTo);
    }
  }, [returnTo]);

  if (accessDenied) {
    return <Navigate to="/403" replace />;
  }

  if (session && me) {
    const dest = consumeReturnTo();
    return <Navigate to={dest} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg(LABELS.loginErrorDefault);
      emailRef.current?.focus();
      return;
    }
    setSubmitting(true);
    const { error } = await signInWithPassword(email, password);
    setSubmitting(false);
    if (error) {
      setErrorMsg(LABELS.loginErrorDefault);
    }
  };

  const handleGoogle = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);
    const { error } = await signInWithGoogle(returnTo);
    if (error) {
      setSubmitting(false);
      setErrorMsg(LABELS.loginErrorDefault);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim()) {
      setErrorMsg('Enter your email address first, then click Forgot password.');
      emailRef.current?.focus();
      return;
    }
    setSubmitting(true);
    await requestPasswordReset(email);
    setSubmitting(false);
    // Neutral message regardless of whether the account exists
    setInfoMsg(LABELS.forgotPasswordSent);
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-page lg:flex-row">
      {/* Left brand & introduction pane (node 151:5642) */}
      <section className="relative flex flex-1 flex-col justify-center bg-page px-[var(--space-32)] py-[var(--space-48)] lg:px-[72px]">
        <p className="font-title-24 mb-[var(--space-32)] text-success-text lg:absolute lg:left-[72px] lg:top-[48px] lg:mb-0">
          {LABELS.appName}
        </p>
        <div className="flex w-full flex-col items-start gap-[20px]">
          <h1 className="font-display-serif max-w-[540px] text-ink">
            Every phase, in plain sight.
          </h1>
          <p className="font-ui-16 max-w-[448px] text-secondary">
            Follow progress, approvals and risks across every phase of your project.
          </p>
        </div>
      </section>

      {/* Right authentication pane (node 151:5647) */}
      <section className="flex flex-1 items-center justify-center bg-section px-[var(--space-24)] py-[var(--space-48)]">
        <div className="flex w-full max-w-[440px] flex-col items-start gap-[20px] rounded-dialog border border-solid border-border bg-page p-[var(--space-32)]">
          <h2 className="font-h3 text-ink">Sign in</h2>

          {errorMsg && <Banner tone="danger" message={errorMsg} focusOnMount />}
          {infoMsg && <Banner tone="neutral" message={infoMsg} focusOnMount />}

          {/* Single sign-on options (Microsoft removed per D-74) */}
          <div className="flex w-full flex-col gap-[var(--space-8)]">
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogle}
              className={`flex h-[40px] w-full items-center justify-center rounded-control px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                submitting
                  ? 'cursor-not-allowed bg-hover text-disabled'
                  : 'bg-button-secondary text-ink hover:bg-button-secondary-hover'
              }`}
            >
              Continue with Google
            </button>
          </div>

          {/* Divider (node 151:5669) */}
          <div className="flex w-full items-center gap-[12px]">
            <div className="h-px flex-1 bg-border" />
            <span className="font-ui-12 text-secondary">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Email sign-in form (node 151:5673) */}
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[20px]" noValidate>
            <div className="flex w-full flex-col gap-[12px]">
              <div className="flex w-full flex-col gap-[var(--space-8)]">
                <label
                  htmlFor="login-email"
                  className={`font-ui text-[16px] font-medium leading-[24px] ${
                    submitting ? 'text-disabled' : 'text-ink'
                  }`}
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={submitting}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`h-[40px] w-full rounded-control border border-solid px-[var(--space-16)] font-ui-16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    submitting
                      ? 'cursor-not-allowed border-disabled bg-hover text-disabled'
                      : 'border-border-input bg-page text-ink'
                  }`}
                />
              </div>

              <div className="flex w-full flex-col gap-[var(--space-8)]">
                <label
                  htmlFor="login-password"
                  className={`font-ui text-[16px] font-medium leading-[24px] ${
                    submitting ? 'text-disabled' : 'text-ink'
                  }`}
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  disabled={submitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`h-[40px] w-full rounded-control border border-solid px-[var(--space-16)] font-ui-16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    submitting
                      ? 'cursor-not-allowed border-disabled bg-hover text-disabled'
                      : 'border-border-input bg-page text-ink'
                  }`}
                />
              </div>

              <div className="flex w-full justify-end">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleForgotPassword}
                  className={`flex h-[32px] items-center justify-center rounded-control px-[12px] font-ui text-[14px] font-medium leading-[20px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    submitting ? 'cursor-not-allowed text-disabled' : 'text-ink hover:bg-hover'
                  }`}
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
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
                  <span className="sr-only">Signing in</span>
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <div className="flex w-full justify-center">
            <p className="font-ui-12 text-secondary">{LABELS.inviteOnlyNote}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
