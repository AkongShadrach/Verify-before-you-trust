-- Individual competition invitations: users can invite another registered player by username.
create table if not exists public.competition_invitations (
  id uuid primary key default gen_random_uuid(),
  inviter_id uuid not null references auth.users(id) on delete cascade,
  invitee_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'cancelled')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  constraint competition_invitation_distinct_users check (inviter_id <> invitee_id)
);

create index if not exists competition_invitations_inviter_created_idx
  on public.competition_invitations (inviter_id, created_at desc);
create index if not exists competition_invitations_invitee_status_created_idx
  on public.competition_invitations (invitee_id, status, created_at desc);

alter table public.competition_invitations enable row level security;

drop policy if exists "Participants can read their competition invitations" on public.competition_invitations;
create policy "Participants can read their competition invitations"
  on public.competition_invitations for select to authenticated
  using ((select auth.uid()) = inviter_id or (select auth.uid()) = invitee_id);

drop policy if exists "Users can invite another player" on public.competition_invitations;
create policy "Users can invite another player"
  on public.competition_invitations for insert to authenticated
  with check (
    (select auth.uid()) = inviter_id
    and inviter_id <> invitee_id
    and status = 'pending'
    and responded_at is null
  );

drop policy if exists "Invitees can respond to pending invitations" on public.competition_invitations;
create policy "Invitees can respond to pending invitations"
  on public.competition_invitations for update to authenticated
  using ((select auth.uid()) = invitee_id and status = 'pending')
  with check (
    (select auth.uid()) = invitee_id
    and status in ('accepted', 'declined')
    and responded_at is not null
  );

-- Search only returns minimal profile fields and requires a signed-in caller.
create or replace function public.search_competition_players(p_query text)
returns table (user_id uuid, display_name text, username text)
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  q text := trim(coalesce(p_query, ''));
begin
  if auth.uid() is null or length(q) < 2 then
    return;
  end if;

  return query
  select p.id, p.display_name, p.username
  from public.profiles p
  where p.id <> auth.uid()
    and (
      coalesce(p.username, '') ilike '%' || replace(replace(q, '%', '\\%'), '_', '\\_') || '%'
      or coalesce(p.display_name, '') ilike '%' || replace(replace(q, '%', '\\%'), '_', '\\_') || '%'
    )
  order by case when lower(coalesce(p.username, '')) = lower(q) then 0 else 1 end,
           coalesce(p.display_name, p.username, '')
  limit 10;
end;
$function$;

revoke all on function public.search_competition_players(text) from public;
grant execute on function public.search_competition_players(text) to authenticated;
