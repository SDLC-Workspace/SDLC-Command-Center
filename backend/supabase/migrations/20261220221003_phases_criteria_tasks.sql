-- Migration 0003: Phases, exit criteria, tasks (renamed from activities), and milestones (D-46, D-60)

CREATE TABLE public.phase_instances (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE RESTRICT,
  code text,
  phase text NOT NULL
    CHECK (phase IN ('planning', 'analysis', 'design', 'development', 'testing', 'deployment', 'maintenance')),
  phase_no smallint NOT NULL CHECK (phase_no BETWEEN 1 AND 7),
  iteration integer NOT NULL DEFAULT 1 CHECK (iteration >= 1),
  status text NOT NULL DEFAULT 'not_started'
    CHECK (status IN ('not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold')),
  blocked_reason text,
  note text,
  planned_start date,
  planned_end date,
  actual_start date,
  actual_end date,
  review_on date,
  blocked_on date,
  owner_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  is_skipped boolean NOT NULL DEFAULT false,
  skipped_reason text,
  reopened_count integer NOT NULL DEFAULT 0 CHECK (reopened_count >= 0),
  upstream_reopened boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (module_id, phase, iteration),
  UNIQUE (project_id, code)
);

CREATE TABLE public.phase_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  phase_instance_id uuid NOT NULL REFERENCES public.phase_instances(id) ON DELETE CASCADE,
  event_date date NOT NULL,
  status text,
  event_type text NOT NULL DEFAULT 'status_change',
  note text,
  actor_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE public.exit_criteria_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scope text NOT NULL DEFAULT 'system' CHECK (scope IN ('system', 'project')),
  project_id uuid REFERENCES public.projects(id) ON DELETE RESTRICT,
  phase text NOT NULL
    CHECK (phase IN ('planning', 'analysis', 'design', 'development', 'testing', 'deployment', 'maintenance')),
  title text NOT NULL,
  description text,
  kind text NOT NULL DEFAULT 'manual' CHECK (kind IN ('manual', 'approval', 'derived')),
  derivation_rule text,
  required boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE public.exit_criteria (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  phase_instance_id uuid NOT NULL REFERENCES public.phase_instances(id) ON DELETE CASCADE,
  source_template_id uuid REFERENCES public.exit_criteria_templates(id) ON DELETE SET NULL,
  code text,
  position smallint NOT NULL CHECK (position >= 1),
  text text NOT NULL,
  description text,
  kind text NOT NULL DEFAULT 'manual' CHECK (kind IN ('manual', 'approval', 'derived')),
  derivation_rule text,
  required boolean NOT NULL DEFAULT true,
  is_met boolean NOT NULL DEFAULT false,
  met_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  met_at timestamptz,
  met_source text CHECK (met_source IS NULL OR met_source IN ('manual', 'approval', 'derived')),
  evidence_note text,
  evidence_artifact_id uuid,
  override_reason text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (phase_instance_id, position),
  UNIQUE (project_id, code)
);

CREATE TABLE public.tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  phase_instance_id uuid NOT NULL REFERENCES public.phase_instances(id) ON DELETE RESTRICT,
  code text,
  title text NOT NULL,
  description text,
  assignee_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  reviewer_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  priority text,
  status text NOT NULL DEFAULT 'to_do'
    CHECK (status IN ('not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold')),
  start_date date,
  due_date date,
  completed_at date,
  est_hours numeric(8, 2),
  act_hours numeric(8, 2),
  acceptance text,
  deliverables text,
  note text,
  blocker text,
  hold_reason text,
  review_on date,
  blocked_on date,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.task_dependencies (
  task_id uuid NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  depends_on_task_id uuid NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CHECK (task_id <> depends_on_task_id),
  PRIMARY KEY (task_id, depends_on_task_id)
);

CREATE TABLE public.task_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  task_id uuid NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  event_date date NOT NULL,
  event_type text NOT NULL,
  note text,
  actor_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE public.task_checklist_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id uuid NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  text text NOT NULL,
  is_done boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE public.milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  phase_instance_id uuid REFERENCES public.phase_instances(id) ON DELETE SET NULL,
  code text,
  title text NOT NULL,
  due_date date NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'done', 'missed')),
  visibility text NOT NULL DEFAULT 'shared' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);
