drop function if exists public.get_competition_community_event_leaderboard(uuid);
create or replace function public.get_competition_community_event_results(p_event_id uuid)
returns table(event_id uuid,title text,starts_at timestamptz,ends_at timestamptz,status text,participant_count bigint,ranked_participants bigint,winner_user_id uuid,winner_display_name text,winner_username text,winner_xp bigint)
language plpgsql stable security definer set search_path=''
as $function$
declare v_community uuid;
begin
 if auth.uid() is null then raise exception 'Sign in to view competition results'; end if;
 select e.community_id into v_community from public.competition_community_events e where e.id=p_event_id;
 if v_community is null then raise exception 'Competition not found'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=v_community and m.user_id=auth.uid()) then raise exception 'You must be a community member to view results'; end if;
 return query with ranked as (
  select p.user_id,pr.display_name,pr.username,greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0)::bigint as xp_earned,
   row_number() over(order by greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0) desc,p.joined_at asc,p.user_id asc) as rank_position
  from public.competition_community_event_players p join public.competition_community_events e on e.id=p.event_id join public.profiles pr on pr.id=p.user_id left join public.challenge_user_stats s on s.user_id=p.user_id
  where p.event_id=p_event_id and now()>=e.ends_at
 )
 select e.id,e.title,e.starts_at,e.ends_at,case when e.status='cancelled' then 'cancelled' when now()<e.starts_at then 'scheduled' when now()<e.ends_at then 'active' else 'completed' end,
 (select count(*) from public.competition_community_event_players p where p.event_id=e.id),(select count(*) from ranked),(select r.user_id from ranked r where r.rank_position=1),(select r.display_name from ranked r where r.rank_position=1),(select r.username from ranked r where r.rank_position=1),(select r.xp_earned from ranked r where r.rank_position=1)
 from public.competition_community_events e where e.id=p_event_id;
end;$function$;
create or replace function public.get_competition_community_event_leaderboard(p_event_id uuid)
returns table(user_id uuid,display_name text,username text,xp_earned bigint,total_xp bigint,level integer,rank_position bigint,is_final boolean)
language plpgsql stable security definer set search_path=''
as $function$
declare v_community uuid; v_ends timestamptz; v_status text;
begin
 if auth.uid() is null then raise exception 'Sign in to view competition standings'; end if;
 select e.community_id,e.ends_at,e.status into v_community,v_ends,v_status from public.competition_community_events e where e.id=p_event_id;
 if v_community is null then raise exception 'Competition not found'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=v_community and m.user_id=auth.uid()) then raise exception 'You must be a community member to view standings'; end if;
 return query select p.user_id,pr.display_name,pr.username,greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0)::bigint,coalesce(s.total_xp,0)::bigint,coalesce(s.level,1)::integer,row_number() over(order by greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0) desc,p.joined_at asc,p.user_id asc),(now()>=v_ends and v_status<>'cancelled')
 from public.competition_community_event_players p join public.profiles pr on pr.id=p.user_id left join public.challenge_user_stats s on s.user_id=p.user_id where p.event_id=p_event_id order by greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0) desc,p.joined_at asc,p.user_id asc;
end;$function$;
revoke all on function public.get_competition_community_event_results(uuid) from public,anon;
grant execute on function public.get_competition_community_event_results(uuid) to authenticated;