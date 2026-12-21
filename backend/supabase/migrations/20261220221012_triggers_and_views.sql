-- Migration 0012: Triggers (updated_at, version bump, append-only guards, consistency checks) & verification view

-- 1. updated_at triggers on all mutable tables with updated_at
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'users', 'people', 'clients', 'projects', 'project_members',
    'categories', 'modules', 'invitations', 'structure_templates', 'environments',
    'phase_instances', 'exit_criteria_templates', 'exit_criteria',
    'tasks', 'task_checklist_items', 'milestones',
    'artifacts', 'approval_requests', 'comments',
    'alert_rule_configs', 'alerts',
    'risks', 'decisions', 'budget_lines', 'meeting_records', 'slo_measures', 'maintenance_requests',
    'document_templates', 'copilot_conversations', 'ai_index_state', 'app_settings'
  ]
  LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();',
      tbl, tbl
    );
  END LOOP;
END;
$$;

-- 2. Optimistic concurrency version bump triggers on editable tables with version column
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'clients', 'projects', 'categories', 'modules', 'invitations',
    'phase_instances', 'exit_criteria', 'tasks', 'milestones',
    'artifacts', 'approval_requests', 'comments', 'alerts',
    'risks', 'decisions', 'budget_lines', 'meeting_records', 'slo_measures', 'maintenance_requests',
    'document_templates'
  ]
  LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%I_bump_version BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.bump_version();',
      tbl, tbl
    );
  END LOOP;
END;
$$;

-- 3. Strict append-only triggers on audit_log (NO bypass, even in reset mode)
CREATE TRIGGER trg_audit_log_no_update_delete
  BEFORE UPDATE OR DELETE ON public.audit_log
  FOR EACH ROW EXECUTE FUNCTION public.prevent_audit_mutation();

CREATE TRIGGER trg_audit_log_no_truncate
  BEFORE TRUNCATE ON public.audit_log
  FOR EACH STATEMENT EXECUTE FUNCTION public.prevent_audit_mutation();

-- 4. Append-only triggers (UPDATE always blocked; DELETE/TRUNCATE allowed ONLY when app.reset_mode='on')
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'artifact_versions', 'phase_events', 'task_events', 'activity_events', 'alert_events'
  ]
  LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%I_append_only_row BEFORE UPDATE OR DELETE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.prevent_append_only_mutation();',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE TRIGGER trg_%I_append_only_truncate BEFORE TRUNCATE ON public.%I FOR EACH STATEMENT EXECUTE FUNCTION public.prevent_append_only_mutation();',
      tbl, tbl
    );
  END LOOP;
END;
$$;

-- 5. Soft consistency triggers
CREATE OR REPLACE FUNCTION public.check_artifact_link_same_project()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  from_proj uuid;
  to_proj uuid;
BEGIN
  SELECT project_id INTO from_proj FROM public.artifacts WHERE id = NEW.from_artifact_id;
  SELECT project_id INTO to_proj FROM public.artifacts WHERE id = NEW.to_artifact_id;
  IF from_proj IS NULL OR to_proj IS NULL OR from_proj <> NEW.project_id OR to_proj <> NEW.project_id THEN
    RAISE EXCEPTION 'artifact_links must link artifacts within the same project_id'
      USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_artifact_links_same_project
  BEFORE INSERT OR UPDATE ON public.artifact_links
  FOR EACH ROW EXECUTE FUNCTION public.check_artifact_link_same_project();

CREATE OR REPLACE FUNCTION public.check_comment_visibility_reply()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  parent_vis text;
  parent_proj uuid;
BEGIN
  IF NEW.parent_comment_id IS NOT NULL THEN
    SELECT visibility, project_id INTO parent_vis, parent_proj
    FROM public.comments
    WHERE id = NEW.parent_comment_id;
    IF parent_proj IS NULL OR parent_proj <> NEW.project_id THEN
      RAISE EXCEPTION 'comment reply must belong to the same project as its parent'
        USING ERRCODE = '23514';
    END IF;
    IF parent_vis = 'internal' AND NEW.visibility = 'shared' THEN
      RAISE EXCEPTION 'a shared comment cannot be a reply to an internal comment'
        USING ERRCODE = '23514';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_comments_visibility_reply
  BEFORE INSERT OR UPDATE ON public.comments
  FOR EACH ROW EXECUTE FUNCTION public.check_comment_visibility_reply();

CREATE OR REPLACE FUNCTION public.check_parent_project_match()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  mod_proj uuid;
  ph_proj uuid;
BEGIN
  IF TG_TABLE_NAME IN ('phase_instances', 'tasks', 'alerts') THEN
    IF NEW.module_id IS NOT NULL THEN
      SELECT project_id INTO mod_proj FROM public.modules WHERE id = NEW.module_id;
      IF mod_proj IS NULL OR mod_proj <> NEW.project_id THEN
        RAISE EXCEPTION '% project_id must match parent module project_id', TG_TABLE_NAME
          USING ERRCODE = '23514';
      END IF;
    END IF;
  END IF;

  IF TG_TABLE_NAME IN ('tasks', 'alerts') THEN
    IF NEW.phase_instance_id IS NOT NULL THEN
      SELECT project_id INTO ph_proj FROM public.phase_instances WHERE id = NEW.phase_instance_id;
      IF ph_proj IS NULL OR ph_proj <> NEW.project_id THEN
        RAISE EXCEPTION '% project_id must match parent phase_instance project_id', TG_TABLE_NAME
          USING ERRCODE = '23514';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_phase_instances_project_match
  BEFORE INSERT OR UPDATE ON public.phase_instances
  FOR EACH ROW EXECUTE FUNCTION public.check_parent_project_match();

CREATE TRIGGER trg_tasks_project_match
  BEFORE INSERT OR UPDATE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.check_parent_project_match();

CREATE TRIGGER trg_alerts_project_match
  BEFORE INSERT OR UPDATE ON public.alerts
  FOR EACH ROW EXECUTE FUNCTION public.check_parent_project_match();

-- Revoke execute on newly created trigger functions from PUBLIC/anon/authenticated
REVOKE ALL ON FUNCTION public.check_artifact_link_same_project() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.check_comment_visibility_reply() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.check_parent_project_match() FROM PUBLIC, anon, authenticated;

-- 6. Verification view: modules lacking exactly 7 phases for their current iteration
CREATE OR REPLACE VIEW public.v_modules_without_seven_phases
WITH (security_invoker = true)
AS
SELECT
  m.id AS module_id,
  m.project_id,
  m.code AS module_code,
  m.name AS module_name,
  m.current_iteration,
  COUNT(p.id)::integer AS phase_count
FROM public.modules m
LEFT JOIN public.phase_instances p
  ON p.module_id = m.id
  AND p.iteration = m.current_iteration
WHERE m.archived_at IS NULL
GROUP BY m.id, m.project_id, m.code, m.name, m.current_iteration
HAVING COUNT(p.id) <> 7;

REVOKE ALL ON public.v_modules_without_seven_phases FROM PUBLIC, anon, authenticated;
