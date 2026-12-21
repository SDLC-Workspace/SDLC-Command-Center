-- Migration 0008: Dedicated governance & operations tables (D-60)
-- Releases, change requests, incidents, and pull requests are stored in public.artifacts.
-- All governance tables default visibility = 'internal' (budget, risks, meetings hidden from clients by default, D-20).

CREATE TABLE public.risks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  code text,
  title text NOT NULL,
  probability text NOT NULL CHECK (probability IN ('Low', 'Medium', 'High')),
  impact text NOT NULL CHECK (impact IN ('Low', 'Medium', 'High')),
  score smallint NOT NULL CHECK (score BETWEEN 1 AND 9),
  owner_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  mitigation text,
  status text NOT NULL DEFAULT 'Open',
  raised_date date,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.risk_modules (
  risk_id uuid NOT NULL REFERENCES public.risks(id) ON DELETE CASCADE,
  module_id uuid NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  PRIMARY KEY (risk_id, module_id)
);

CREATE TABLE public.decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  code text,
  decision_date date,
  topic text NOT NULL,
  decision text NOT NULL,
  rationale text,
  decided_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'Accepted',
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.budget_lines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  code text,
  area text NOT NULL,
  category_label text,
  planned_usd numeric(14, 2) NOT NULL DEFAULT 0,
  spent_usd numeric(14, 2) NOT NULL DEFAULT 0,
  committed_usd numeric(14, 2) NOT NULL DEFAULT 0,
  notes text,
  sort_order integer NOT NULL DEFAULT 0,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.meeting_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  code text,
  title text NOT NULL,
  meeting_date date,
  kind text,
  summary text,
  actions text,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.meeting_participants (
  meeting_id uuid NOT NULL REFERENCES public.meeting_records(id) ON DELETE CASCADE,
  person_id uuid NOT NULL REFERENCES public.people(id) ON DELETE CASCADE,
  PRIMARY KEY (meeting_id, person_id)
);

CREATE TABLE public.slo_measures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  code text,
  metric_name text NOT NULL,
  target_value text NOT NULL,
  actual_value text,
  status text,
  measured_on date,
  notes text,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.maintenance_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  code text,
  title text NOT NULL,
  request_type text,
  priority text,
  status text NOT NULL DEFAULT 'Open',
  requested_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  assigned_to uuid REFERENCES public.people(id) ON DELETE SET NULL,
  requested_date date,
  resolved_date date,
  description text,
  resolution_note text,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);
