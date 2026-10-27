-- Community data is accessed through membership-checked RPCs, not direct table reads.
-- Avoid recursive membership-table RLS policies and keep raw tables inaccessible to client roles.
drop policy if exists "Members can view their communities" on public.competition_communities;
drop policy if exists "Members can view fellow community members" on public.competition_community_members;
revoke select on public.competition_communities, public.competition_community_members from authenticated;
