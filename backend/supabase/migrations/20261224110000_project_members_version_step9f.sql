-- Step 9F: Add optimistic concurrency version column to public.project_members.
-- Backward-compatible additive migration; existing rows default to version = 1.
-- Uses the existing public.bump_version() trigger function.

ALTER TABLE public.project_members
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1 CHECK (version >= 1);

DROP TRIGGER IF EXISTS trg_project_members_bump_version ON public.project_members;

CREATE TRIGGER trg_project_members_bump_version
  BEFORE UPDATE ON public.project_members
  FOR EACH ROW
  EXECUTE FUNCTION public.bump_version();
