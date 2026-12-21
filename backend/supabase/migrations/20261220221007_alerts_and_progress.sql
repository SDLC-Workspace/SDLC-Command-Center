-- Migration 0007: Alert rules, alerts, alert lifecycle events, and progress snapshots

CREATE TABLE public.alert_rule_configs (
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  rule_key text NOT NULL,
  enabled boolean NOT NULL DEFAULT true,
  params jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (project_id, rule_key)
);

CREATE TABLE public.alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  phase_instance_id uuid REFERENCES public.phase_instances(id) ON DELETE SET NULL,
  code text,
  rule_key text NOT NULL,
  fingerprint text NOT NULL,
  subject_ref text,
  severity text NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  status text NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'acknowledged', 'snoozed', 'resolved')),
  title text NOT NULL,
  detail jsonb NOT NULL DEFAULT '{}'::jsonb,
  recommended_action text,
  assigned_to uuid REFERENCES public.people(id) ON DELETE SET NULL,
  snoozed_until timestamptz,
  shared_with_client boolean NOT NULL DEFAULT false,
  client_text text,
  ai_text text,
  raised_date date,
  first_detected_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  last_evaluated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  clear_streak integer NOT NULL DEFAULT 0 CHECK (clear_streak >= 0),
  resolved_at timestamptz,
  resolved_reason text CHECK (resolved_reason IS NULL OR resolved_reason IN ('user', 'auto')),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.alert_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  alert_id uuid NOT NULL REFERENCES public.alerts(id) ON DELETE CASCADE,
  event_date date NOT NULL,
  event_type text NOT NULL,
  actor_label text,
  actor_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  note text,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE public.progress_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  scope_type text NOT NULL CHECK (scope_type IN ('phase_instance', 'module', 'category', 'project')),
  scope_id uuid NOT NULL,
  value numeric(5, 2) CHECK (value IS NULL OR (value >= 0 AND value <= 100)),
  health text CHECK (health IS NULL OR health IN ('Healthy', 'Attention', 'Critical', 'Unknown')),
  components jsonb NOT NULL DEFAULT '{}'::jsonb,
  computed_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);
