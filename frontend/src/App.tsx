import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthProvider';
import { CategoryDashboardPage } from './pages/CategoryDashboardPage';
import { ComingSoonPage } from './pages/ComingSoonPage';
import { ForbiddenPage } from './pages/ForbiddenPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ModuleOverviewPage } from './pages/ModuleOverviewPage';
import { PhasePlaceholderPage } from './pages/PhasePlaceholderPage';
import { ProjectDashboardPage } from './pages/ProjectDashboardPage';
import { SetPasswordPage } from './pages/SetPasswordPage';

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

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/set-password" element={<SetPasswordPage />} />
          <Route path="/403" element={<ForbiddenPage />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId"
            element={
              <ProtectedRoute>
                <ProjectDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/workspace"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Project workspace" nav="project-workspace" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/categories/:categoryId"
            element={
              <ProtectedRoute>
                <CategoryDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/modules/:moduleId"
            element={
              <ProtectedRoute>
                <ModuleOverviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/modules/:moduleId/phases/:phase"
            element={
              <ProtectedRoute>
                <PhasePlaceholderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/alerts"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Alerts" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects/:projectId/library"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Document library" nav="library" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/alerts"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Alerts" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/library"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Document library" nav="library" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <ComingSoonPage title="Settings" nav="settings" />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
