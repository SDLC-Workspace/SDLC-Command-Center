-- Migration 0005: Approvals (supports KB Pending, Approved, Acknowledged, Rejected, Invalidated, Withdrawn)

CREATE TABLE public.approval_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  phase_instance_id uuid NOT NULL REFERENCES public.phase_instances(id) ON DELETE RESTRICT,
  artifact_version_id uuid REFERENCES public.artifact_versions(id) ON DELETE SET NULL,
  code text,
  kind text NOT NULL DEFAULT 'approval'
    CHECK (kind IN ('approval', 'acknowledgment', 'internal_review')),
  approval_type_label text,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'acknowledged', 'rejected', 'invalidated', 'withdrawn')),
  required_rule text NOT NULL DEFAULT 'any_one'
    CHECK (required_rule IN ('any_one', 'all', 'n_of_m')),
  required_count integer NOT NULL DEFAULT 1 CHECK (required_count >= 1),
  visibility text NOT NULL DEFAULT 'shared' CHECK (visibility IN ('internal', 'shared')),
  requested_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  requested_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  requested_date date,
  decided_at timestamptz,
  decided_date date,
  closed_at timestamptz,
  note text,
  invalidated_reason text,
  invalidated_by_version_id uuid REFERENCES public.artifact_versions(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.approval_approvers (
  approval_request_id uuid NOT NULL REFERENCES public.approval_requests(id) ON DELETE CASCADE,
  person_id uuid NOT NULL REFERENCES public.people(id) ON DELETE RESTRICT,
  replaced_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  PRIMARY KEY (approval_request_id, person_id)
);

CREATE TABLE public.approval_decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  approval_request_id uuid NOT NULL REFERENCES public.approval_requests(id) ON DELETE CASCADE,
  approver_id uuid NOT NULL REFERENCES public.people(id) ON DELETE RESTRICT,
  decision text NOT NULL CHECK (decision IN ('approve', 'acknowledge', 'reject')),
  comment text,
  decided_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  decided_date date,
  CHECK (decision <> 'reject' OR (comment IS NOT NULL AND length(btrim(comment)) > 0))
);
