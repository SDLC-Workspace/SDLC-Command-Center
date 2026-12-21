import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthProvider';
import { AppShell } from './components/shell/AppShell';
import { getInitials } from './lib/api';
import { LABELS } from './lib/labels';
import { ForbiddenPage } from './pages/ForbiddenPage';
import { LoginPage } from './pages/LoginPage';
import { SetPasswordPage } from './pages/SetPasswordPage';

function formatDemoDateLabel(isoDate: string | undefined): string {
  if (!isoDate) return 'Demo date: Dec 11, 2026';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return `Demo date: ${isoDate}`;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `Demo date: ${months[m - 1]} ${d}, ${y}`;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, sessionReady, me, meLoading, accessDenied } = useAuth();
  const location = useLocation();

  if (accessDenied) {
    return <Navigate to="/403" replace />;
  }
  if (!sessionReady || meLoading) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center bg-page">
        <p className="font-ui-14 text-secondary">Loading...</p>
      </main>
    );
  }
  if (!session || !me) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return <>{children}</>;
}

function AuthenticatedShell() {
  const { me, switchPersona } = useAuth();

  if (!me) return null;

  const displayName = me.persona?.name ?? me.user.displayName;
  const roleLabel = me.persona?.roleLabel ?? me.memberships[0]?.role ?? LABELS.platformAdminRole;
  const uiModeLabel = me.uiMode === 'client' ? LABELS.clientView : LABELS.teamView;

  const actingBanner =
    me.actingAs && me.persona
      ? {
          message: `Viewing as ${me.persona.name}, ${roleLabel}.`,
          onReturn: () => {
            void switchPersona(null);
          },
        }
      : null;

  return (
    <AppShell
      mode="home"
      title="Home"
      activeNav="home"
      user={{
        name: displayName,
        roleLabel,
        initials: getInitials(displayName),
      }}
      uiModeLabel={uiModeLabel}
      demoDateLabel={formatDemoDateLabel(me.demoDate)}
      actingBanner={actingBanner}
    >
      {/* Empty dashed placeholder from S-shell / 1440 (screens come in Step 6) */}
      <div className="flex min-h-[520px] w-full flex-1 border border-dashed border-border-input p-[var(--space-16)]" />
    </AppShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/set-password" element={<SetPasswordPage />} />
          <Route path="/403" element={<ForbiddenPage />} />
          <Route
            path="*"
            element={
              <ProtectedRoute>
                <AuthenticatedShell />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
