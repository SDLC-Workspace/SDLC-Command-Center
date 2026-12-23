-- Step 9A: Invitations metadata columns & lookup indexes (forward-only, nullable, backward-compatible with main).
-- Does not alter existing users or sessions. RLS remains enabled on public.invitations with zero anon/authenticated grants.

ALTER TABLE public.invitations
  ADD COLUMN IF NOT EXISTS invitee_name text,
  ADD COLUMN IF NOT EXISTS person_id uuid REFERENCES public.people(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS accepted_by_user_id uuid REFERENCES public.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_invitations_pending_email
  ON public.invitations (lower(email))
  WHERE accepted_at IS NULL AND revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_invitations_project_created
  ON public.invitations (project_id, created_at DESC);
