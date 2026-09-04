create or replace view public.community_public_profiles
with (security_invoker = true)
as
select
  id,
  username,
  display_name,
  avatar_url,
  created_at
from public.profiles;

grant select on public.community_public_profiles to anon, authenticated;
