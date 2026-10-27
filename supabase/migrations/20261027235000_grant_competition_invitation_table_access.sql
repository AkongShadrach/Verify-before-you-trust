-- Grant the authenticated role the table privileges needed by the invitation UI.
-- Row-level security policies continue to restrict which rows each user can access/change.
grant select, insert, update on table public.competition_invitations to authenticated;
