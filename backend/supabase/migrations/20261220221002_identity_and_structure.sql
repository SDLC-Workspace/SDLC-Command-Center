-- Migration 0002: Identity, access, clients, projects, and structure (D-77, D-04, D-47)
-- users = real Supabase Auth accounts (id = auth.users.id, documented, no FK into auth schema so resets stay clean)
-- people = 18 KB personas + any invited/created person (nullable auth_user_id -> users.id)

CREATE TABLE public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  display_name text NOT NULL,
  avatar_url text,
  is_platform_admin boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'invited', 'disabled')),
  time_zone text NOT NULL DEFAULT 'UTC',
  active_persona_id uuid,
  last_seen_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  deleted_at timestamptz
);

COMMENT ON COLUMN public.users.id IS 'Matches auth.users.id for real Supabase Auth accounts. No cross-schema FK so demo/reset workflows remain clean.';

CREATE TABLE public.people (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  display_name text NOT NULL,
  email text NOT NULL UNIQUE,
  organisation_name text,
  job_title text,
  platform_side text NOT NULL DEFAULT 'vendor'
    CHECK (platform_side IN ('vendor', 'client')),
  default_role_label text,
  avatar_url text,
  auth_user_id uuid UNIQUE REFERENCES public.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  deleted_at timestamptz
);

ALTER TABLE public.users
  ADD CONSTRAINT fk_users_active_persona
  FOREIGN KEY (active_persona_id) REFERENCES public.people(id) ON DELETE SET NULL;

CREATE TABLE public.clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  industry text,
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'inactive', 'archived')),
  relationship_owner_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  contact_name text,
  contact_email text,
  notes text,
  is_stub boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1
);

CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid NOT NULL REFERENCES public.clients(id) ON DELETE RESTRICT,
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  vendor_name text,
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('planning', 'active', 'on_hold', 'delivered', 'archived')),
  start_date date,
  target_end_date date,
  hypercare_end_date date,
  closure_report_date date,
  vendor_sponsor_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  client_sponsor_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  project_manager_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  contract_summary text,
  budget_total_usd numeric(14, 2),
  time_zone text NOT NULL DEFAULT 'UTC',
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_stub boolean NOT NULL DEFAULT false,
  is_sample_data boolean NOT NULL DEFAULT true,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1
);

CREATE TABLE public.project_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  person_id uuid NOT NULL REFERENCES public.people(id) ON DELETE RESTRICT,
  role text NOT NULL
    CHECK (role IN ('project_manager', 'developer', 'tester', 'designer', 'client_approver', 'client_viewer')),
  module_restricted boolean NOT NULL DEFAULT false,
  phase_rights jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'removed')),
  invited_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  joined_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  removed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (project_id, person_id)
);

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  code text,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  code text,
  name text NOT NULL,
  description text,
  purpose text,
  priority text,
  target_release_code text,
  scope_in text,
  scope_out text,
  health text CHECK (health IS NULL OR health IN ('Healthy', 'Attention', 'Critical', 'Unknown')),
  owner_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  current_iteration integer NOT NULL DEFAULT 1 CHECK (current_iteration >= 1),
  planned_start date,
  planned_end date,
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, code)
);

CREATE TABLE public.member_module_access (
  project_member_id uuid NOT NULL REFERENCES public.project_members(id) ON DELETE CASCADE,
  module_id uuid NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  PRIMARY KEY (project_member_id, module_id)
);

CREATE TABLE public.invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  email text NOT NULL,
  role text NOT NULL
    CHECK (role IN ('project_manager', 'developer', 'tester', 'designer', 'client_approver', 'client_viewer')),
  module_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  invited_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  accepted_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  version integer NOT NULL DEFAULT 1
);

CREATE TABLE public.module_dependencies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  from_module_id uuid NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  to_module_id uuid NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'depends_on' CHECK (kind IN ('depends_on')),
  note text,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CHECK (from_module_id <> to_module_id),
  UNIQUE (from_module_id, to_module_id, kind)
);

CREATE TABLE public.structure_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  scope text NOT NULL DEFAULT 'system' CHECK (scope IN ('system', 'custom')),
  structure jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz
);

CREATE TABLE public.environments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  kind text NOT NULL CHECK (kind IN ('dev', 'staging', 'prod')),
  url text NOT NULL,
  notes text,
  embeddable boolean,
  checked_at timestamptz,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);
