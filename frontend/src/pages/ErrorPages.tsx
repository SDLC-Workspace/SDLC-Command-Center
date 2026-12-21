import { useNavigate } from 'react-router-dom';
import { LABELS } from '../config/labels';
import { Button } from '../components/ui';

function ErrorShell({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-page px-[var(--space-24)] py-[var(--space-48)] text-center">
      <div className="flex max-w-[460px] flex-col items-center gap-[var(--space-16)]">
        <p className="font-title-24 text-success-text">{LABELS.appName}</p>
        <div className="flex flex-col gap-[var(--space-8)]">
          <h1 className="font-h3 text-ink">{title}</h1>
          <p className="font-ui-14 text-secondary">{description}</p>
        </div>
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      </div>
    </main>
  );
}

/** S29 Error / 404 (Figma 173:3120). */
export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <ErrorShell
      title="We can't find that page."
      description="The page may have moved or the link may be out of date."
      actionLabel="Back to home"
      onAction={() => navigate('/')}
    />
  );
}

/** S29 Error / 500 (Figma 173:3122). */
export function ServerErrorPage({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorShell
      title="Something went wrong."
      description="An unexpected error occurred. Try reloading the page."
      actionLabel="Reload page"
      onAction={onRetry ?? (() => window.location.reload())}
    />
  );
}

/** S29 Error / offline (Figma 173:3124). */
export function OfflinePage({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorShell
      title="You're offline."
      description="Check your internet connection and try again."
      actionLabel="Retry"
      onAction={onRetry ?? (() => window.location.reload())}
    />
  );
}
