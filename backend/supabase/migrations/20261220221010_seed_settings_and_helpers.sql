-- Migration 0010: Frozen demo clock setting (D-50) and app_demo_date() helper
-- Only allowed seed row in Step 3.

INSERT INTO public.app_settings (key, value)
VALUES ('demo_date', '"2026-12-11"'::jsonb)
ON CONFLICT (key) DO NOTHING;

CREATE OR REPLACE FUNCTION public.app_demo_date()
RETURNS date
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT COALESCE(
    (SELECT (value #>> '{}')::date FROM public.app_settings WHERE key = 'demo_date'),
    DATE '2026-12-11'
  );
$$;
