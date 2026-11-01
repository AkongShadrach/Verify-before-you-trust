create or replace function public.get_my_competition_matches()
returns table(match_id uuid,invitation_id uuid,opponent_id uuid,opponent_display_name text,opponent_username text,starts_at timestamptz,ends_at timestamptz,status text,my_xp_earned bigint,opponent_xp_earned bigint,completed_at timestamptz)
language plpgsql security definer set search_path=''
as $function$
begin
 if auth.uid() is null then return; end if;
 update public.competition_matches m set status='completed',completed_at=now()
 where m.status='active' and m.ends_at<=now() and (m.player_one_id=auth.uid() or m.player_two_id=auth.uid())
 and not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='individual' and h.competition_id=m.id);
 return query
 select m.id,m.invitation_id,case when m.player_one_id=auth.uid() then m.player_two_id else m.player_one_id end,p.display_name,p.username,m.starts_at,m.ends_at,m.status,
 greatest(0,coalesce(me.total_xp,0)-case when m.player_one_id=auth.uid() then m.player_one_start_xp else m.player_two_start_xp end),
 greatest(0,coalesce(opp.total_xp,0)-case when m.player_one_id=auth.uid() then m.player_two_start_xp else m.player_one_start_xp end),m.completed_at
 from public.competition_matches m left join public.profiles p on p.id=case when m.player_one_id=auth.uid() then m.player_two_id else m.player_one_id end
 left join public.challenge_user_stats me on me.user_id=auth.uid()
 left join public.challenge_user_stats opp on opp.user_id=case when m.player_one_id=auth.uid() then m.player_two_id else m.player_one_id end
 where (m.player_one_id=auth.uid() or m.player_two_id=auth.uid())
 and not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='individual' and h.competition_id=m.id)
 order by (m.status='active') desc,m.starts_at desc limit 100;
end;
$function$;
drop function if exists public.root_restore_competition_announcement(uuid);