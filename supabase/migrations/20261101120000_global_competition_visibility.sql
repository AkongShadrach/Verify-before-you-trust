
create table if not exists public.admin_hidden_competitions (
  competition_type text not null check (competition_type in ('individual','community','inter-community')),
  competition_id uuid not null,
  hidden_by uuid not null references auth.users(id) on delete restrict,
  hidden_at timestamptz not null default now(),
  reason text,
  primary key (competition_type, competition_id)
);
alter table public.admin_hidden_competitions enable row level security;
revoke all on public.admin_hidden_competitions from anon, authenticated;
insert into public.admin_hidden_competitions(competition_type,competition_id,hidden_by,hidden_at,reason)
select h.competition_type,h.competition_id,h.hidden_by,h.hidden_at,h.reason
from public.admin_hidden_competition_announcements h
on conflict (competition_type,competition_id) do update
set hidden_by=excluded.hidden_by,hidden_at=excluded.hidden_at,reason=excluded.reason;

create or replace function public.root_hide_competition_announcement(
 p_competition_id uuid,p_competition_type text,p_reason text default null
) returns boolean language plpgsql security definer set search_path=''
as $function$
begin
 if auth.uid() is null or not public.is_root_admin() then raise exception 'Root Admin access required'; end if;
 if p_competition_id is null or p_competition_type not in ('individual','community','inter-community') then raise exception 'Invalid competition'; end if;
 if p_competition_type='individual' and not exists(select 1 from public.competition_matches where id=p_competition_id) then raise exception 'Individual match not found'; end if;
 if p_competition_type='community' and not exists(select 1 from public.competition_community_events where id=p_competition_id) then raise exception 'Community competition not found'; end if;
 if p_competition_type='inter-community' and not exists(select 1 from public.intercommunity_competitions where id=p_competition_id) then raise exception 'Inter-community competition not found'; end if;
 insert into public.admin_hidden_competitions(competition_id,competition_type,hidden_by,hidden_at,reason)
 values(p_competition_id,p_competition_type,auth.uid(),now(),nullif(trim(coalesce(p_reason,'')),''))
 on conflict(competition_type,competition_id) do update
 set hidden_by=excluded.hidden_by,hidden_at=now(),reason=excluded.reason;
 return true;
end;
$function$;
revoke all on function public.root_hide_competition_announcement(uuid,text,text) from public,anon;
grant execute on function public.root_hide_competition_announcement(uuid,text,text) to authenticated;

create or replace function public.root_restore_competition_announcement(p_competition_id uuid,p_competition_type text)
returns boolean language plpgsql security definer set search_path=''
as $function$
begin
 if auth.uid() is null or not public.is_root_admin() then raise exception 'Root Admin access required'; end if;
 if p_competition_id is null or p_competition_type not in ('individual','community','inter-community') then raise exception 'Invalid competition'; end if;
 delete from public.admin_hidden_competitions where competition_id=p_competition_id and competition_type=p_competition_type;
 return found;
end;
$function$;
revoke all on function public.root_restore_competition_announcement(uuid,text) from public,anon;
grant execute on function public.root_restore_competition_announcement(uuid,text) to authenticated;

drop function if exists public.root_list_competition_operations();
create function public.root_list_competition_operations()
returns table(id uuid,competition_type text,title text,status text,workflow_status text,starts_at timestamptz,ends_at timestamptz,community_a text,community_b text,hidden_announcement boolean)
language plpgsql security definer set search_path=''
as $function$
begin
 if auth.uid() is null or not public.is_root_admin() then raise exception 'Root Admin access required'; end if;
 return query
 select e.id,'community'::text,e.title,e.status,e.status,e.starts_at,e.ends_at,c.name,null::text,
 exists(select 1 from public.admin_hidden_competitions h where h.competition_id=e.id and h.competition_type='community')
 from public.competition_community_events e join public.competition_communities c on c.id=e.community_id
 union all
 select i.id,'inter-community'::text,i.title,i.status,i.workflow_status,i.starts_at,i.ends_at,ca.name,cb.name,
 exists(select 1 from public.admin_hidden_competitions h where h.competition_id=i.id and h.competition_type='inter-community')
 from public.intercommunity_competitions i join public.competition_communities ca on ca.id=i.community_a_id
 join public.competition_communities cb on cb.id=i.community_b_id
 union all
 select m.id,'individual'::text,'Individual match',m.status,m.status,m.starts_at,m.ends_at,p1.display_name,p2.display_name,
 exists(select 1 from public.admin_hidden_competitions h where h.competition_id=m.id and h.competition_type='individual')
 from public.competition_matches m
 left join public.community_public_profiles p1 on p1.id=m.player_one_id
 left join public.community_public_profiles p2 on p2.id=m.player_two_id;
end;
$function$;
revoke all on function public.root_list_competition_operations() from public,anon;
grant execute on function public.root_list_competition_operations() to authenticated;

create or replace function public.get_my_intercommunity_competitions()
returns table(competition_id uuid,my_community_id uuid,my_community_name text,opponent_community_id uuid,opponent_community_name text,title text,description text,starts_at timestamptz,ends_at timestamptz,status text,created_by_me boolean,my_community_xp bigint,opponent_xp bigint)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view inter-community competitions'; end if;
 return query
 select e.id,m.community_id,mc.name::text,
 case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end,
 oc.name::text,e.title::text,e.description::text,e.starts_at,e.ends_at,
 case when e.status in ('declined','cancelled','pending') then e.status when e.workflow_status='completed' then 'completed' when e.workflow_status in ('live','round_break') then 'active' else 'accepted' end::text,
 (e.proposed_by=auth.uid()),coalesce(my_team.total_score,0)::bigint,coalesce(opponent_team.total_score,0)::bigint
 from public.intercommunity_competitions e
 join public.competition_community_members m on m.community_id in (e.community_a_id,e.community_b_id) and m.user_id=auth.uid()
 join public.competition_communities mc on mc.id=m.community_id
 join public.competition_communities oc on oc.id=case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end
 left join lateral(select t.total_score from public.intercommunity_matches im join public.intercommunity_match_teams t on t.match_id=im.id and t.community_id=m.community_id where im.competition_id=e.id order by im.created_at desc limit 1) my_team on true
 left join lateral(select t.total_score from public.intercommunity_matches im join public.intercommunity_match_teams t on t.match_id=im.id and t.community_id=case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end where im.competition_id=e.id order by im.created_at desc limit 1) opponent_team on true
 where not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=e.id)
 order by e.created_at desc;
end;
$function$;

create or replace function public.get_intercommunity_preparation_room(p_competition_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_user uuid:=auth.uid(); v_a uuid;v_b uuid;v_status text;v_workflow text;v_result jsonb;v_my_community uuid;v_team_size integer;v_a_submitted boolean;v_b_submitted boolean;v_a_confirmed integer;v_b_confirmed integer;v_a_count integer;v_b_count integer;
begin
 if v_user is null then raise exception 'Sign in to enter the preparation room'; end if;
 if p_competition_id is null then raise exception 'Competition ID is required'; end if;
 if exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=p_competition_id) then raise exception 'This competition is not available'; end if;
 select community_a_id,community_b_id,status,workflow_status into v_a,v_b,v_status,v_workflow from public.intercommunity_competitions where id=p_competition_id;
 if not found then raise exception 'Competition not found'; end if;
 if v_status<>'accepted' then raise exception 'This competition has not been accepted'; end if;
 select m.community_id into v_my_community from public.competition_community_members m where m.user_id=v_user and m.community_id in(v_a,v_b) order by case when m.community_id=v_a then 1 else 2 end limit 1;
 if not found then raise exception 'Only members of either competing community can enter this room'; end if;
 select team_size into v_team_size from public.intercommunity_team_size_proposals where competition_id=p_competition_id and proposal_status='accepted' order by responded_at desc nulls last limit 1;
 select coalesce(bool_or(r.community_id=v_a and r.roster_status in('submitted','locked')),false),coalesce(bool_or(r.community_id=v_b and r.roster_status in('submitted','locked')),false) into v_a_submitted,v_b_submitted from public.intercommunity_competition_rosters r where r.competition_id=p_competition_id;
 select count(*) filter(where rm.community_id=v_a and pc.confirmation_status='confirmed'),count(*) filter(where rm.community_id=v_b and pc.confirmation_status='confirmed'),count(*) filter(where rm.community_id=v_a),count(*) filter(where rm.community_id=v_b) into v_a_confirmed,v_b_confirmed,v_a_count,v_b_count
 from public.intercommunity_competition_roster_members rm left join public.intercommunity_player_confirmations pc on pc.competition_id=rm.competition_id and pc.user_id=rm.user_id and pc.community_id=rm.community_id where rm.competition_id=p_competition_id;
 select jsonb_build_object('competition',jsonb_build_object('id',c.id,'title',c.title,'description',c.description,'starts_at',c.starts_at,'ends_at',c.ends_at,'status',c.status,'workflow_status',c.workflow_status),
 'teams',jsonb_build_array(
 jsonb_build_object('community_id',a.id,'name',a.name,'participant_count',v_a_count,'ready_count',v_a_confirmed,'ready_required',coalesce(v_team_size,0),'threshold_met',v_a_count>0 and v_a_count=v_a_confirmed,'roster_submitted',v_a_submitted,'roster_status',coalesce((select r.roster_status from public.intercommunity_competition_rosters r where r.competition_id=c.id and r.community_id=a.id),'not_started'),
 'members',coalesce((select jsonb_agg(jsonb_build_object('user_id',rm.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'username',pr.username,'avatar_url',pr.avatar_url,'confirmation_status',coalesce(pc.confirmation_status,'pending'),'is_ready',coalesce(pc.confirmation_status='confirmed',false),'selected_at',rm.selected_at) order by rm.selected_at) from public.intercommunity_competition_roster_members rm left join public.profiles pr on pr.id=rm.user_id left join public.intercommunity_player_confirmations pc on pc.competition_id=rm.competition_id and pc.user_id=rm.user_id and pc.community_id=rm.community_id where rm.competition_id=c.id and rm.community_id=a.id),'[]'::jsonb)),
 jsonb_build_object('community_id',b.id,'name',b.name,'participant_count',v_b_count,'ready_count',v_b_confirmed,'ready_required',coalesce(v_team_size,0),'threshold_met',v_b_count>0 and v_b_count=v_b_confirmed,'roster_submitted',v_b_submitted,'roster_status',coalesce((select r.roster_status from public.intercommunity_competition_rosters r where r.competition_id=c.id and r.community_id=b.id),'not_started'),
 'members',coalesce((select jsonb_agg(jsonb_build_object('user_id',rm.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'username',pr.username,'avatar_url',pr.avatar_url,'confirmation_status',coalesce(pc.confirmation_status,'pending'),'is_ready',coalesce(pc.confirmation_status='confirmed',false),'selected_at',rm.selected_at) order by rm.selected_at) from public.intercommunity_competition_roster_members rm left join public.profiles pr on pr.id=rm.user_id left join public.intercommunity_player_confirmations pc on pc.competition_id=rm.competition_id and pc.user_id=rm.user_id and pc.community_id=rm.community_id where rm.competition_id=c.id and rm.community_id=b.id),'[]'::jsonb)),
 'my_community_id',v_my_community,'my_ready',coalesce((select pc.confirmation_status='confirmed' from public.intercommunity_player_confirmations pc where pc.competition_id=c.id and pc.user_id=v_user),false),
 'my_confirmation_status',coalesce((select pc.confirmation_status from public.intercommunity_player_confirmations pc where pc.competition_id=c.id and pc.user_id=v_user),'not_selected'),
 'both_teams_ready',v_a_count>0 and v_b_count>0 and v_a_count=v_a_confirmed and v_b_count=v_b_confirmed,'agreed_team_size',v_team_size))
 into v_result from public.intercommunity_competitions c join public.competition_communities a on a.id=c.community_a_id join public.competition_communities b on b.id=c.community_b_id where c.id=p_competition_id;
 return v_result;
end;
$function$;

create or replace function public.get_public_intercommunity_match_route(p_competition_id uuid)
returns table(match_id uuid,match_status text) language sql security definer set search_path=''
as $function$
 select m.id,m.match_status::text from public.intercommunity_competitions c join public.intercommunity_matches m on m.competition_id=c.id
 where c.id=p_competition_id and c.status='accepted' and m.match_status in('starting','live','round_break','completed')
 and not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=c.id)
 order by m.created_at desc limit 1;
$function$;

create or replace function public.get_public_intercommunity_match_score(p_competition_id uuid)
returns jsonb language plpgsql stable security definer set search_path=''
as $function$
declare v_result jsonb;
begin
 select jsonb_build_object('competition_id',c.id,'competition_title',c.title,'starts_at',c.starts_at,'ends_at',c.ends_at,'match_id',m.id,'match_status',m.match_status,'current_round',m.current_round,'current_question',m.current_question,
 'teams',(select coalesce(jsonb_agg(jsonb_build_object('team_number',t.team_number,'community_id',t.community_id,'community_name',cc.name,
 'total_points',coalesce((select sum(a.points_awarded) from public.intercommunity_match_participants p join public.intercommunity_match_answers a on a.participant_id=p.id where p.team_id=t.id and p.match_id=m.id),0),
 'current_round_points',coalesce((select sum(a.points_awarded) from public.intercommunity_match_participants p join public.intercommunity_match_answers a on a.participant_id=p.id join public.intercommunity_match_questions q on q.id=a.question_id join public.intercommunity_match_rounds r on r.id=q.round_id where p.team_id=t.id and p.match_id=m.id and r.round_number=m.current_round),0),
 'correct_answers',coalesce((select count(*)::integer from public.intercommunity_match_participants p join public.intercommunity_match_answers a on a.participant_id=p.id where p.team_id=t.id and p.match_id=m.id and a.is_correct),0)) order by t.team_number),'[]'::jsonb)
 from public.intercommunity_match_teams t join public.competition_communities cc on cc.id=t.community_id where t.match_id=m.id))
 into v_result from public.intercommunity_competitions c join public.competition_communities ca on ca.id=c.community_a_id join public.competition_communities cb on cb.id=c.community_b_id
 join lateral(select im.* from public.intercommunity_matches im where im.competition_id=c.id order by im.created_at desc limit 1) m on true
 where c.id=p_competition_id and c.status in('accepted','active','completed') and ca.discovery_visibility='discoverable' and cb.discovery_visibility='discoverable'
 and not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=c.id);
 return v_result;
end;
$function$;

create or replace function public.get_public_intercommunity_match_score_by_match(p_match_id uuid)
returns jsonb language sql stable security definer set search_path=''
as $function$
 select public.get_public_intercommunity_match_score(c.id) from public.intercommunity_matches m join public.intercommunity_competitions c on c.id=m.competition_id
 where m.id=p_match_id and not exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=c.id) limit 1;
$function$;

create or replace function public.get_intercommunity_match_question(p_match_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_user_id uuid;v_result jsonb;
begin
 v_user_id:=auth.uid();
 if v_user_id is null then raise exception 'Authentication required.'; end if;
 if p_match_id is null then raise exception 'Match ID is required.'; end if;
 if not exists(select 1 from public.intercommunity_match_teams t join public.competition_community_members cm on cm.community_id=t.community_id where t.match_id=p_match_id and cm.user_id=v_user_id) then raise exception 'You are not a member of either competing community.'; end if;
 if exists(select 1 from public.intercommunity_matches m join public.admin_hidden_competitions h on h.competition_type='inter-community' and h.competition_id=m.competition_id where m.id=p_match_id) then raise exception 'This competition is not available'; end if;
 select jsonb_build_object('match_id',m.id,'match_status',m.match_status,'current_round',m.current_round,'current_question',m.current_question,'round_name',r.round_name,'question_id',q.id,'question_number',q.question_number,'question_text',q.question_text,'options',q.options_snapshot,'difficulty',q.difficulty,'security_category',q.security_category,'opens_at',q.opens_at,'closes_at',q.closes_at,'server_time',now(),
 'is_participant',exists(select 1 from public.intercommunity_match_participants p where p.match_id=m.id and p.user_id=v_user_id and p.participation_status in('confirmed','connected','disconnected')),
 'has_submitted_answer',exists(select 1 from public.intercommunity_match_answers a join public.intercommunity_match_participants p on p.id=a.participant_id and p.match_id=a.match_id where a.match_id=m.id and a.question_id=q.id and p.user_id=v_user_id))
 into v_result from public.intercommunity_matches m join public.intercommunity_match_rounds r on r.match_id=m.id and r.round_number=m.current_round
 join public.intercommunity_match_questions q on q.round_id=r.id and q.question_number=m.current_question
 where m.id=p_match_id and m.match_status='live' and r.round_status='active' and q.question_status='active' and q.opens_at<=now() and q.closes_at>now();
 if v_result is null then raise exception 'There is no active question available.'; end if;
 return v_result;
end;
$function$;

create or replace function public.get_my_competition_matches()
returns table(match_id uuid,invitation_id uuid,opponent_id uuid,opponent_display_name text,opponent_username text,starts_at timestamptz,ends_at timestamptz,status text,my_xp_earned bigint,opponent_xp_earned bigint,completed_at timestamptz)
language plpgsql security definer set search_path=''
as $function$
begin
 if auth.uid() is null then return; end if;
 update public.competition_matches m set status='completed',completed_at=now()
 where m.status='active' and m.ends_at<=now() and (m.player_one_id=auth.uid() or m.player_two_id=auth.uid());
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

revoke all on function public.get_my_intercommunity_competitions() from public,anon;
grant execute on function public.get_my_intercommunity_competitions() to authenticated;
revoke all on function public.get_intercommunity_preparation_room(uuid) from public,anon;
grant execute on function public.get_intercommunity_preparation_room(uuid) to authenticated;
revoke all on function public.get_intercommunity_match_question(uuid) from public,anon;
grant execute on function public.get_intercommunity_match_question(uuid) to authenticated;
