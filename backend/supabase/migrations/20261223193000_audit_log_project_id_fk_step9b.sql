-- Step 9B-1 (D-129): Allow Reset Demo Data to delete user-created projects while keeping
-- public.audit_log strictly append-only (prevents ON DELETE SET NULL from triggering
-- trg_audit_log_no_update_delete). project_id remains an immutable historical UUID reference.
ALTER TABLE public.audit_log DROP CONSTRAINT IF EXISTS audit_log_project_id_fkey;
