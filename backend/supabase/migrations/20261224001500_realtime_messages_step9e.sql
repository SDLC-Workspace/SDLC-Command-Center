-- Step 9E: Private per-user Realtime Broadcast authorization policy (D-131).
-- This is the ONLY RLS policy in the entire database schema:
--   - All public tables remain RLS-enabled with ZERO policies and zero anon/authenticated grants.
--   - realtime.messages already has RLS enabled; this policy lets an authenticated user
--     RECEIVE broadcast signals strictly on their own private `user:{auth.uid()}` topic.
--   - No INSERT/UPDATE/DELETE policy exists, so clients cannot publish any messages.
--   - Only the backend publishes signals via the Realtime REST API using the service role key.

DROP POLICY IF EXISTS "authenticated_receive_own_user_channel" ON realtime.messages;

CREATE POLICY "authenticated_receive_own_user_channel"
ON realtime.messages
FOR SELECT
TO authenticated
USING (
  realtime.messages.extension = 'broadcast'
  AND (SELECT realtime.topic()) = ('user:' || (SELECT auth.uid())::text)
);
