-- Public CybaKong has its own Root Admin authorization policy.
-- Unlike the general VBYT is_root_admin() policy, this function checks only
-- the authenticated Supabase user's membership in root_administrators.
-- It intentionally does not require AAL2; MFA remains governed by each app's
-- own sign-in flow and must not be inherited across app surfaces.

create or replace function public.is_cybakong_root_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.root_administrators ra
    where ra.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_cybakong_root_admin() from public;
grant execute on function public.is_cybakong_root_admin() to authenticated;
