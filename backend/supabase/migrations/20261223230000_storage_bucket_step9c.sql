-- Step 9C: Private Supabase Storage bucket for uploaded project files (D-130).
-- Browser uploads/downloads strictly via short-lived signed URLs issued by the backend storage adapter.
-- No public access and zero policies granted to anon/authenticated.
-- SVG is explicitly excluded from allowed_mime_types.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-files',
  'project-files',
  false,
  26214400, -- 25 MB
  ARRAY[
    'image/png',
    'image/jpeg',
    'image/webp',
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/markdown',
    'text/plain',
    'application/zip',
    'application/x-zip-compressed'
  ]::text[]
)
ON CONFLICT (id) DO UPDATE
SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
