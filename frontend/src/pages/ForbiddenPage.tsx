import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { LABELS } from '../config/labels';

/**
 * Exact Figma frame: S29 Error / 403 (173:3118).
 * Text matches Step 5A §6.1 with no hint about who has access.
 */
export function ForbiddenPage() {
  const { clearAccessDenied } = useAuth();
  const navigate = useNavigate();

  const handleBack = () => {
    clearAccessDenied();
    navigate('/login', { replace: true });
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-page px-[var(--space-24)]">
      <div className="flex flex-col items-center gap-[var(--space-24)] text-center">
        <p className="font-title-24 text-success-text">{LABELS.appName}</p>
        <div className="flex flex-col items-center gap-[var(--space-8)]">
          <h1 className="font-h3 text-ink">{LABELS.accessDeniedTitle}</h1>
        </div>
        <button
          type="button"
          onClick={handleBack}
          className="flex h-[40px] min-w-[144px] items-center justify-center rounded-control bg-button-secondary px-[var(--space-16)] font-ui text-[16px] font-medium leading-[24px] text-ink transition-colors hover:bg-button-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {LABELS.backToLogin}
        </button>
      </div>
    </main>
  );
}
