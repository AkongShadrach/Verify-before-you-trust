create or replace function public.get_my_competition_invitations()
returns table (
  id uuid,
  inviter_id uuid,
  invitee_id uuid,
  status text,
  created_at timestamptz,
  responded_at timestamptz,
  other_user_id uuid,
  other_display_name text,
  other_username text
)
language sql
stable
security definer
set search_path = ''
as $function$
  select i.id, i.inviter_id, i.invitee_id, i.status, i.created_at, i.responded_at,
         case when i.inviter_id = auth.uid() then i.invitee_id else i.inviter_id end,
         p.display_name,
         p.username
  from public.competition_invitations i
  left join public.profiles p
    on p.id = case when i.inviter_id = auth.uid() then i.invitee_id else i.inviter_id end
  where auth.uid() is not null
    and (i.inviter_id = auth.uid() or i.invitee_id = auth.uid())
  order by i.created_at desc
  limit 100;
$function$;

revoke all on function public.get_my_competition_invitations() from public;
grant execute on function public.get_my_competition_invitations() to authenticated;