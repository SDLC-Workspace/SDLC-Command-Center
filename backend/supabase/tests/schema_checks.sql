-- Step 3 Verification Suite (runs inside a transaction that ALWAYS rolls back)
-- Proves all 8 checks from HELIUM_STEP_03_SCHEMA.md §8.

DO $$
DECLARE
  v_rls_off integer;
  v_policy_cnt integer;
  v_priv_cnt integer;
  v_fn_priv_cnt integer;
  v_demo date;
  v_client uuid;
  v_proj1 uuid;
  v_proj2 uuid;
  v_mod1 uuid;
  v_mod2 uuid;
  v_ph1 uuid;
  v_ph2 uuid;
  v_art1 uuid;
  v_art2 uuid;
  v_art_ver uuid;
  v_task1 uuid;
  v_task_ev uuid;
  v_audit_id uuid;
  v_st text;
  v_fts_cnt integer;
  v_row_tbl record;
  v_cnt bigint;
BEGIN
  -- 1. RLS enabled everywhere, zero policies, zero anon/authenticated privileges
  SELECT COUNT(*) INTO v_rls_off
  FROM pg_tables
  WHERE schemaname = 'public' AND NOT rowsecurity;
  IF v_rls_off > 0 THEN
    RAISE EXCEPTION 'FAIL 1a: % public table(s) have RLS disabled', v_rls_off;
  END IF;

  SELECT COUNT(*) INTO v_policy_cnt
  FROM pg_policies
  WHERE schemaname = 'public';
  IF v_policy_cnt > 0 THEN
    RAISE EXCEPTION 'FAIL 1b: expected 0 policies in public, got %', v_policy_cnt;
  END IF;

  SELECT COUNT(*) INTO v_priv_cnt
  FROM information_schema.role_table_grants
  WHERE table_schema = 'public' AND grantee IN ('anon', 'authenticated');
  IF v_priv_cnt > 0 THEN
    RAISE EXCEPTION 'FAIL 1c: anon/authenticated still have % table grant(s)', v_priv_cnt;
  END IF;

  SELECT COUNT(*) INTO v_fn_priv_cnt
  FROM information_schema.role_routine_grants
  WHERE routine_schema = 'public' AND grantee IN ('anon', 'authenticated');
  IF v_fn_priv_cnt > 0 THEN
    RAISE EXCEPTION 'FAIL 1d: anon/authenticated still have % function grant(s)', v_fn_priv_cnt;
  END IF;
  RAISE NOTICE 'PASS 1: RLS enabled on all public tables, 0 policies, 0 anon/authenticated grants';

  -- Setup fixture rows (rolled back by outer exception/rollback)
  INSERT INTO public.clients (code, name, slug) VALUES ('TEST-CL', 'Test Client', 'test-cl-verify') RETURNING id INTO v_client;
  INSERT INTO public.projects (client_id, code, name) VALUES (v_client, 'TEST-P1', 'Proj 1') RETURNING id INTO v_proj1;
  INSERT INTO public.projects (client_id, code, name) VALUES (v_client, 'TEST-P2', 'Proj 2') RETURNING id INTO v_proj2;
  INSERT INTO public.modules (project_id, code, name) VALUES (v_proj1, 'M1', 'Mod 1') RETURNING id INTO v_mod1;
  INSERT INTO public.modules (project_id, code, name) VALUES (v_proj2, 'M2', 'Mod 2') RETURNING id INTO v_mod2;

  -- 2. Invalid statuses ('in_review', 'done') fail; all 7 valid statuses succeed
  BEGIN
    INSERT INTO public.phase_instances (project_id, module_id, code, phase, phase_no, status)
    VALUES (v_proj1, v_mod1, 'P1-BAD1', 'planning', 1, 'in_review');
    RAISE EXCEPTION 'FAIL 2a: phase status in_review should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.phase_instances (project_id, module_id, code, phase, phase_no, status)
    VALUES (v_proj1, v_mod1, 'P1-BAD2', 'planning', 1, 'done');
    RAISE EXCEPTION 'FAIL 2b: phase status done should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  INSERT INTO public.phase_instances (project_id, module_id, code, phase, phase_no, status)
  VALUES (v_proj1, v_mod1, 'P1-OK', 'planning', 1, 'not_started') RETURNING id INTO v_ph1;
  INSERT INTO public.phase_instances (project_id, module_id, code, phase, phase_no, status)
  VALUES (v_proj2, v_mod2, 'P2-OK', 'planning', 1, 'not_started') RETURNING id INTO v_ph2;

  FOREACH v_st IN ARRAY ARRAY['not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold']
  LOOP
    UPDATE public.phase_instances SET status = v_st WHERE id = v_ph1;
  END LOOP;

  BEGIN
    INSERT INTO public.tasks (project_id, module_id, phase_instance_id, code, title, status)
    VALUES (v_proj1, v_mod1, v_ph1, 'T-BAD1', 'Bad task', 'in_review');
    RAISE EXCEPTION 'FAIL 2c: task status in_review should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.tasks (project_id, module_id, phase_instance_id, code, title, status)
    VALUES (v_proj1, v_mod1, v_ph1, 'T-BAD2', 'Bad task', 'done');
    RAISE EXCEPTION 'FAIL 2d: task status done should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  INSERT INTO public.tasks (project_id, module_id, phase_instance_id, code, title, description, status)
  VALUES (v_proj1, v_mod1, v_ph1, 'T-OK', 'Verify search token', 'PepsiCo governance review', 'to_do')
  RETURNING id INTO v_task1;

  FOREACH v_st IN ARRAY ARRAY['not_started', 'to_do', 'in_progress', 'under_review', 'blocked', 'completed', 'on_hold']
  LOOP
    UPDATE public.tasks SET status = v_st WHERE id = v_task1;
  END LOOP;
  RAISE NOTICE 'PASS 2: Invalid statuses rejected; all 7 D-46 statuses accepted on phases and tasks';

  -- 3. Duplicate (module, phase, iteration) fails; exit_criteria.met_source='banana' fails
  BEGIN
    INSERT INTO public.phase_instances (project_id, module_id, code, phase, phase_no, iteration)
    VALUES (v_proj1, v_mod1, 'P1-DUP', 'planning', 1, 1);
    RAISE EXCEPTION 'FAIL 3a: duplicate phase_instances should have failed';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.exit_criteria (project_id, phase_instance_id, code, position, text, met_source)
    VALUES (v_proj1, v_ph1, 'EC-BAD', 1, 'Bad criterion', 'banana');
    RAISE EXCEPTION 'FAIL 3b: met_source=banana should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  RAISE NOTICE 'PASS 3: Unique phase constraint and exit_criteria.met_source check enforced';

  -- 4. Append-only guards on audit_log, artifact_versions, and task_events
  INSERT INTO public.audit_log (action, entity_type, entity_id)
  VALUES ('test.action', 'task', v_task1::text) RETURNING id INTO v_audit_id;

  BEGIN
    UPDATE public.audit_log SET action = 'mutated' WHERE id = v_audit_id;
    RAISE EXCEPTION 'FAIL 4a: audit_log UPDATE should have failed';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;

  BEGIN
    DELETE FROM public.audit_log WHERE id = v_audit_id;
    RAISE EXCEPTION 'FAIL 4b: audit_log DELETE should have failed';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;

  INSERT INTO public.artifacts (project_id, module_id, phase_instance_id, code, type, key, title)
  VALUES (v_proj1, v_mod1, v_ph1, 'DOC-1', 'document', 'DOC-1', 'Master SRS spec') RETURNING id INTO v_art1;
  INSERT INTO public.artifacts (project_id, module_id, phase_instance_id, code, type, key, title)
  VALUES (v_proj2, v_mod2, v_ph2, 'DOC-2', 'document', 'DOC-2', 'Other project doc') RETURNING id INTO v_art2;

  INSERT INTO public.artifact_versions (artifact_id, project_id, version_no, kind, content_markdown)
  VALUES (v_art1, v_proj1, 1, 'markdown_doc', '# Hello') RETURNING id INTO v_art_ver;

  BEGIN
    UPDATE public.artifact_versions SET content_markdown = 'hacked' WHERE id = v_art_ver;
    RAISE EXCEPTION 'FAIL 4c: artifact_versions UPDATE should have failed';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;

  INSERT INTO public.task_events (project_id, task_id, event_date, event_type, note)
  VALUES (v_proj1, v_task1, DATE '2026-12-11', 'To Do', 'Created') RETURNING id INTO v_task_ev;

  BEGIN
    DELETE FROM public.task_events WHERE id = v_task_ev;
    RAISE EXCEPTION 'FAIL 4d: task_events DELETE outside reset mode should have failed';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;

  PERFORM set_config('app.reset_mode', 'on', true);
  DELETE FROM public.task_events WHERE id = v_task_ev;
  PERFORM set_config('app.reset_mode', 'off', true);
  RAISE NOTICE 'PASS 4: Append-only guards verified (audit_log strict, artifact_versions immutable, task_events reset-only delete)';

  -- 5. Cross-project artifact_links fails; duplicate active alert fingerprint fails; resolved allows duplicate
  BEGIN
    INSERT INTO public.artifact_links (project_id, from_artifact_id, to_artifact_id, link_type)
    VALUES (v_proj1, v_art1, v_art2, 'documents');
    RAISE EXCEPTION 'FAIL 5a: cross-project artifact_links should have failed';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  INSERT INTO public.alerts (project_id, module_id, phase_instance_id, code, rule_key, fingerprint, severity, status, title)
  VALUES (v_proj1, v_mod1, v_ph1, 'AL-1', 'R01', 'fp-dup', 'high', 'open', 'First open');

  BEGIN
    INSERT INTO public.alerts (project_id, module_id, phase_instance_id, code, rule_key, fingerprint, severity, status, title)
    VALUES (v_proj1, v_mod1, v_ph1, 'AL-2', 'R01', 'fp-dup', 'high', 'acknowledged', 'Second open');
    RAISE EXCEPTION 'FAIL 5b: duplicate non-resolved alert fingerprint should have failed';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  UPDATE public.alerts SET status = 'resolved', resolved_reason = 'user' WHERE project_id = v_proj1 AND code = 'AL-1';
  INSERT INTO public.alerts (project_id, module_id, phase_instance_id, code, rule_key, fingerprint, severity, status, title)
  VALUES (v_proj1, v_mod1, v_ph1, 'AL-3', 'R01', 'fp-dup', 'high', 'open', 'Re-raised after resolved');
  RAISE NOTICE 'PASS 5: Cross-project link rejected; active alert fingerprint unique; resolved allows re-raise';

  -- 6. app_demo_date() returns 2026-12-11
  SELECT public.app_demo_date() INTO v_demo;
  IF v_demo <> DATE '2026-12-11' THEN
    RAISE EXCEPTION 'FAIL 6: expected 2026-12-11, got %', v_demo;
  END IF;
  RAISE NOTICE 'PASS 6: app_demo_date() = %', v_demo;

  -- 7. Generated search_vector columns work with to_tsquery
  INSERT INTO public.document_chunks (artifact_version_id, project_id, module_id, heading_path, chunk_index, text)
  VALUES (v_art_ver, v_proj1, v_mod1, 'Intro', 0, 'PepsiCo governance framework and release gates');
  INSERT INTO public.comments (project_id, target_type, target_id, body, visibility)
  VALUES (v_proj1, 'task', v_task1, 'Approval feedback on governance', 'internal');

  SELECT COUNT(*) INTO v_fts_cnt FROM public.document_chunks WHERE search_vector @@ to_tsquery('english', 'governance');
  IF v_fts_cnt <> 1 THEN RAISE EXCEPTION 'FAIL 7a: document_chunks FTS failed'; END IF;
  SELECT COUNT(*) INTO v_fts_cnt FROM public.comments WHERE search_vector @@ to_tsquery('english', 'governance');
  IF v_fts_cnt <> 1 THEN RAISE EXCEPTION 'FAIL 7b: comments FTS failed'; END IF;
  SELECT COUNT(*) INTO v_fts_cnt FROM public.tasks WHERE search_vector @@ to_tsquery('english', 'governance');
  IF v_fts_cnt <> 1 THEN RAISE EXCEPTION 'FAIL 7c: tasks FTS failed'; END IF;
  SELECT COUNT(*) INTO v_fts_cnt FROM public.artifacts WHERE search_vector @@ to_tsquery('english', 'master');
  IF v_fts_cnt <> 1 THEN RAISE EXCEPTION 'FAIL 7d: artifacts FTS failed'; END IF;
  RAISE NOTICE 'PASS 7: All 4 generated search_vector FTS columns match to_tsquery';

  -- Force rollback of fixture data via custom exception caught at outer block
  RAISE EXCEPTION '__ROLLBACK_TEST_OK__';
EXCEPTION WHEN OTHERS THEN
  IF SQLERRM <> '__ROLLBACK_TEST_OK__' THEN
    RAISE;
  END IF;
END;
$$;

-- 8. Table inventory & live row counts (all 0 except app_settings = 1)
SELECT
  t.tablename AS table_name,
  t.rowsecurity AS rls_enabled,
  (xpath('/row/cnt/text()', query_to_xml(format('SELECT count(*) AS cnt FROM public.%I', t.tablename), false, true, '')))[1]::text::int AS row_count
FROM pg_tables t
WHERE t.schemaname = 'public'
ORDER BY t.tablename;
