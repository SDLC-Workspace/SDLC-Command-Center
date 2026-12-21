-- Migration 0001: Extensions and core trigger helper functions (Postgres 17)
-- Note: gen_random_uuid() is built into Postgres 17; no pgvector/pg_cron enabled (D-76).

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := timezone('utc', now());
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.bump_version()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.version := COALESCE(OLD.version, 1) + 1;
  RETURN NEW;
END;
$$;

-- Strict append-only guard for audit_log (NO bypass, even in reset mode)
CREATE OR REPLACE FUNCTION public.prevent_audit_mutation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  RAISE EXCEPTION 'audit_log is strictly append-only; % is prohibited', TG_OP
    USING ERRCODE = '55000';
END;
$$;

-- Append-only guard for event tables and artifact_versions:
-- UPDATE is always rejected.
-- DELETE and TRUNCATE are rejected unless current_setting('app.reset_mode', true) = 'on'
-- (set locally inside the controlled Reset demo data transaction only).
CREATE OR REPLACE FUNCTION public.prevent_append_only_mutation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    RAISE EXCEPTION '% is append-only; UPDATE is prohibited', TG_TABLE_NAME
      USING ERRCODE = '55000';
  END IF;

  IF current_setting('app.reset_mode', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION '% is append-only; % is prohibited outside reset mode', TG_TABLE_NAME, TG_OP
      USING ERRCODE = '55000';
  END IF;

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;
