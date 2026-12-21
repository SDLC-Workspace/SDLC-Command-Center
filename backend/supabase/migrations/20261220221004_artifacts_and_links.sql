-- Migration 0004: Generic artifacts, immutable versions, traceability links, and document chunks (D-60)

CREATE TABLE public.artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  phase_instance_id uuid REFERENCES public.phase_instances(id) ON DELETE SET NULL,
  code text,
  type text NOT NULL CHECK (type IN (
    'business_requirement',
    'nonfunctional_requirement',
    'requirement',
    'user_story',
    'stakeholder_input',
    'design_element',
    'implementation_item',
    'test_case',
    'test_run',
    'defect',
    'build',
    'pull_request',
    'release',
    'incident',
    'change_request',
    'document',
    'file',
    'link',
    'design_file'
  )),
  key text NOT NULL,
  title text NOT NULL,
  status text,
  priority text,
  severity text,
  owner_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  origin text NOT NULL DEFAULT 'manual'
    CHECK (origin IN ('manual', 'uploaded', 'generated', 'integration')),
  current_version_id uuid,
  external_ref jsonb,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  archived_at timestamptz,
  version integer NOT NULL DEFAULT 1,
  UNIQUE (project_id, type, key),
  UNIQUE (project_id, code)
);

ALTER TABLE public.exit_criteria
  ADD CONSTRAINT fk_exit_criteria_evidence_artifact
  FOREIGN KEY (evidence_artifact_id) REFERENCES public.artifacts(id) ON DELETE SET NULL;

CREATE TABLE public.artifact_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artifact_id uuid NOT NULL REFERENCES public.artifacts(id) ON DELETE CASCADE,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  version_no integer NOT NULL CHECK (version_no >= 1),
  version_label text,
  kind text NOT NULL DEFAULT 'editor_doc'
    CHECK (kind IN ('uploaded_file', 'editor_doc', 'external_link', 'figma_link', 'environment_url', 'markdown_doc')),
  storage_key text,
  mime_type text,
  size_bytes bigint CHECK (size_bytes IS NULL OR size_bytes >= 0),
  checksum text,
  content_markdown text,
  editor_json jsonb,
  rendered_html text,
  url text,
  change_note text,
  note text,
  effective_date date,
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (artifact_id, version_no)
);

ALTER TABLE public.artifacts
  ADD CONSTRAINT fk_artifacts_current_version
  FOREIGN KEY (current_version_id) REFERENCES public.artifact_versions(id) ON DELETE SET NULL;

CREATE TABLE public.artifact_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  from_artifact_id uuid NOT NULL REFERENCES public.artifacts(id) ON DELETE CASCADE,
  to_artifact_id uuid NOT NULL REFERENCES public.artifacts(id) ON DELETE CASCADE,
  link_type text NOT NULL CHECK (link_type IN (
    'derived_from',
    'satisfied_by',
    'implemented_by',
    'verifies',
    'executed_in',
    'raised_by',
    'fixes',
    'released_in',
    'caused_by',
    'blocks',
    'depends_on',
    'documents',
    'covers',
    'included_in'
  )),
  created_by uuid REFERENCES public.people(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CHECK (from_artifact_id <> to_artifact_id),
  UNIQUE (from_artifact_id, to_artifact_id, link_type)
);

-- Task-to-requirement link table (bridges tasks table to requirement artifacts)
-- Note: task <-> requirement links cannot live in artifact_links directly because tasks
-- live in public.tasks, not public.artifacts. Keeping task_artifact_links avoids orphan refs.
CREATE TABLE public.task_artifact_links (
  task_id uuid NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  artifact_id uuid NOT NULL REFERENCES public.artifacts(id) ON DELETE CASCADE,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  link_type text NOT NULL DEFAULT 'covers' CHECK (link_type IN ('covers', 'implements', 'documents', 'verifies')),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (task_id, artifact_id, link_type)
);

CREATE TABLE public.document_chunks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artifact_version_id uuid NOT NULL REFERENCES public.artifact_versions(id) ON DELETE CASCADE,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE RESTRICT,
  module_id uuid REFERENCES public.modules(id) ON DELETE SET NULL,
  heading_path text NOT NULL DEFAULT '',
  chunk_index integer NOT NULL CHECK (chunk_index >= 0),
  text text NOT NULL,
  visibility text NOT NULL DEFAULT 'internal' CHECK (visibility IN ('internal', 'shared')),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (artifact_version_id, chunk_index)
);
