-- Refresh PostgREST after adding assessment applicability support.
-- This prevents a stale schema cache from hiding the new column from the
-- browser client immediately after deployment.
notify pgrst, 'reload schema';
