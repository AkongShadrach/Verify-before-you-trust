-- Keep the existing is_cybakong_root_admin() function and root_administrators
-- roster unchanged for the Pi/VBYT admin path. Public CybaKong uses its own
-- email-authenticated roster and permission function.

create table if not exists public.cybakong_public_root_administrators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.cybakong_public_root_administrators enable row level security;
revoke all on table public.cybakong_public_root_administrators from public, anon, authenticated;

create or replace function public.is_cybakong_public_root_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select auth.uid() is not null
    and exists (
      select 1
      from public.cybakong_public_root_administrators as ra
      where ra.user_id = auth.uid()
    );
$function$;

revoke all on function public.is_cybakong_public_root_admin() from public, anon;
grant execute on function public.is_cybakong_public_root_admin() to authenticated;

insert into public.cybakong_public_root_administrators (user_id)
select id
from auth.users
where lower(email) = lower('shadrachakong@gmail.com')
on conflict (user_id) do nothing;
