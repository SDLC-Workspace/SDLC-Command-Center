import { useQuery } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/shell/AppShell';

interface HealthResponse {
  status: string;
  service: string;
  demoDate: string;
  timestamp: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

function WorkspacePlaceholder() {
  const { data, isLoading, isError } = useQuery<HealthResponse>({
    queryKey: ['health'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
    retry: 1,
  });

  return (
    <div className="flex min-h-[520px] w-full flex-1 flex-col items-start justify-between border border-dashed border-border-input p-[var(--space-16)]">
      <div className="flex flex-col gap-[var(--space-8)]">
        <span className="font-ui-12 text-secondary">Workspace</span>
        <h1 className="font-h1 text-ink">Step 2 Shell Verified</h1>
        <p className="font-ui-16 max-w-[640px] text-secondary">
          Exact Figma shell frame (tokens, Newsreader + Inter, downloaded Figma SVG icons,
          240px sidebar, 72px top bar, 48px workspace padding). Database schema and PepsiCo x IBM
          knowledge base seeding come in Steps 3 and 4.
        </p>
      </div>

      <div className="flex items-center gap-[var(--space-8)] rounded-card border border-solid border-border bg-section px-[var(--space-16)] py-[var(--space-8)]">
        <span className="font-ui-12 text-secondary">Backend /api/v1/health:</span>
        {isLoading && <span className="font-ui-14 text-secondary">Checking...</span>}
        {isError && (
          <span className="font-ui-14 text-danger-text">Not reachable (start backend on :4000)</span>
        )}
        {data && (
          <span className="font-ui-14 text-success-text">
            {data.status} · demoDate {data.demoDate}
          </span>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const shellUser = {
    name: 'Not signed in',
    roleLabel: 'Auth wired in Step 5',
    initials: '--',
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="*"
          element={
            <AppShell
              mode="home"
              title="Home"
              activeNav="home"
              user={shellUser}
              demoDateLabel="Demo date: Dec 11, 2026"
            >
              <WorkspacePlaceholder />
            </AppShell>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
