import { useNavigate, useParams } from 'react-router-dom';
import { WorkspaceLayout } from '../components/shell/WorkspaceLayout';
import { EmptyState } from '../components/ui';
import { LABELS } from '../config/labels';

export function ComingSoonPage({
  title,
  nav,
}: {
  title: string;
  nav?: 'project-workspace' | 'library' | 'settings';
}) {
  const { projectId } = useParams<{ projectId?: string }>();
  const navigate = useNavigate();
  return (
    <WorkspaceLayout
      mode={projectId ? 'project' : 'home'}
      projectId={projectId}
      activeNav={nav}
      title={title}
      breadcrumbs={[{ label: title }]}
    >
      <div className="flex w-full flex-col gap-[var(--space-24)]">
        <h1 className="font-h1 text-ink">{title}</h1>
        <EmptyState
          title={LABELS.comingIn6CTitle}
          description={LABELS.comingIn6CBody}
          actionLabel="Back to Home"
          onAction={() => navigate('/')}
        />
      </div>
    </WorkspaceLayout>
  );
}

