-- Migration 0014: Account allow-list for closed invite-only authentication (D-58, D-74, D-94)
-- Maps verified real login emails to seeded personas (people) and admin/switcher flags.
-- Non-admin entries must reference a person_id; admin entries may leave person_id NULL (acts as Platform Admin with no persona).

CREATE TABLE public.account_allowlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  person_id uuid NULL REFERENCES public.people(id) ON DELETE RESTRICT,
  is_platform_admin boolean NOT NULL DEFAULT false,
  can_switch_persona boolean NOT NULL DEFAULT false,
  note text,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  disabled_at timestamptz NULL,
  CONSTRAINT account_allowlist_email_lowercase_check CHECK (email = lower(email) AND length(btrim(email)) > 3),
  CONSTRAINT account_allowlist_non_admin_person_check CHECK (is_platform_admin OR person_id IS NOT NULL)
);

CREATE UNIQUE INDEX account_allowlist_email_lower_idx
  ON public.account_allowlist (lower(email));

CREATE INDEX account_allowlist_person_id_idx
  ON public.account_allowlist (person_id);

CREATE TRIGGER trg_account_allowlist_updated_at
  BEFORE UPDATE ON public.account_allowlist
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Security hardening: RLS deny-by-default & zero grants to PUBLIC / anon / authenticated
ALTER TABLE public.account_allowlist ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.account_allowlist FROM PUBLIC, anon, authenticated;
