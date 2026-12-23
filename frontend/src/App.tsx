import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthProvider';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Skeleton, SkeletonCard } from './components/ui';
import { NotFoundPage } from './pages/ErrorPages';
import { ForbiddenPage } from './pages/ForbiddenPage';
import { LoginPage } from './pages/LoginPage';
import { SetPasswordPage } from './pages/SetPasswordPage';

const AcceptInvitationPage = lazy(() =>
  import('./pages/AcceptInvitationPage').then((m) => ({ default: m.AcceptInvitationPage }))
);

// Route-level code splitting (Step 6C Part C.1)
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProjectDashboardPage = lazy(() =>
  import('./pages/ProjectDashboardPage').then((m) => ({ default: m.ProjectDashboardPage }))
);
const ProjectWorkspacePage = lazy(() =>
  import('./pages/ProjectWorkspacePage').then((m) => ({ default: m.ProjectWorkspacePage }))
);
const CategoryDashboardPage = lazy(() =>
  import('./pages/CategoryDashboardPage').then((m) => ({ default: m.CategoryDashboardPage }))
);
const ModuleOverviewPage = lazy(() =>
  import('./pages/ModuleOverviewPage').then((m) => ({ default: m.ModuleOverviewPage }))
);
const PhaseWorkspacePage = lazy(() =>
  import('./pages/PhaseWorkspacePage').then((m) => ({ default: m.PhaseWorkspacePage }))
);
const AlertsPage = lazy(() => import('./pages/AlertsPage').then((m) => ({ default: m.AlertsPage })));
const DocumentLibraryPage = lazy(() =>
  import('./pages/DocumentLibraryPage').then((m) => ({ default: m.DocumentLibraryPage }))
);
const MembersPage = lazy(() => import('./pages/MembersPage').then((m) => ({ default: m.MembersPage })));
const ClientsPage = lazy(() => import('./pages/ClientsPage').then((m) => ({ default: m.ClientsPage })));
const ClientDashboardPage = lazy(() =>
  import('./pages/ClientDashboardPage').then((m) => ({ default: m.ClientDashboardPage }))
);
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const TemplatesPage = lazy(() => import('./pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage })));
const NotificationsPage = lazy(() =>
  import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);
const AuditLogPage = lazy(() => import('./pages/AuditLogPage').then((m) => ({ default: m.AuditLogPage })));

function RouteFallback() {
  return (
    <main className="flex min-h-screen w-full flex-col gap-[var(--space-24)] bg-page p-[var(--space-48)]">
      <Skeleton className="h-[48px] w-[280px]" />
      <SkeletonCard rows={5} />
    </main>
  );
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, sessionReady, me, meLoading, accessDenied } = useAuth();
  const location = useLocation();

  if (accessDenied) {
    return <Navigate to="/403" replace />;
  }
  if (!sessionReady || meLoading) {
    return <RouteFallback />;
  }
  if (!session || !me) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return <Suspense fallback={<RouteFallback />}>{children}</Suspense>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/set-password" element={<SetPasswordPage />} />
            <Route
              path="/accept-invitation"
              element={
                <Suspense fallback={<RouteFallback />}>
                  <AcceptInvitationPage />
                </Suspense>
              }
            />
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
              path="/clients"
              element={
                <ProtectedRoute>
                  <ClientsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/notifications"
              element={
                <ProtectedRoute>
                  <NotificationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/audit"
              element={
                <ProtectedRoute>
                  <AuditLogPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/clients/:clientId"
              element={
                <ProtectedRoute>
                  <ClientDashboardPage />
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
                  <ProjectWorkspacePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:projectId/members"
              element={
                <ProtectedRoute>
                  <MembersPage />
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
                  <PhaseWorkspacePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:projectId/alerts"
              element={
                <ProtectedRoute>
                  <AlertsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:projectId/library"
              element={
                <ProtectedRoute>
                  <DocumentLibraryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/alerts"
              element={
                <ProtectedRoute>
                  <AlertsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/library"
              element={
                <ProtectedRoute>
                  <DocumentLibraryPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/templates"
              element={
                <ProtectedRoute>
                  <TemplatesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            {/* S29 Error / 404 catch-all */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
