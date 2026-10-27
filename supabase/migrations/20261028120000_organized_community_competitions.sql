create table if not exists public.competition_community_events (
 id uuid primary key default gen_random_uuid(),
 community_id uuid not null references public.competition_communities(id) on delete cascade,
 title text not null check (char_length(trim(title)) between 3 and 100),
 description text not null default '' check (char_length(description)<=1000),
 starts_at timestamptz not null, ends_at timestamptz not null,
 status text not null default 'scheduled' check (status in ('scheduled','active','completed','cancelled')),
 created_by uuid not null references auth.users(id), created_at timestamptz not null default now(), check (ends_at>starts_at)
);
create table if not exists public.competition_community_event_players (
 event_id uuid not null references public.competition_community_events(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 baseline_xp bigint not null default 0, joined_at timestamptz not null default now(), primary key(event_id,user_id)
);
create index if not exists community_events_by_community on public.competition_community_events(community_id,starts_at desc);
create index if not exists community_event_players_user on public.competition_community_event_players(user_id,event_id);
alter table public.competition_community_events enable row level security;
alter table public.competition_community_event_players enable row level security;
revoke all on public.competition_community_events, public.competition_community_event_players from anon,authenticated;
create or replace function public.create_competition_community_event(p_community_id uuid,p_title text,p_description text,p_starts_at timestamptz,p_ends_at timestamptz)
returns table(event_id uuid,title text,starts_at timestamptz,ends_at timestamptz,status text) language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_role text; v_id uuid; v_title text:=trim(coalesce(p_title,'')); v_desc text:=trim(coalesce(p_description,''));
begin
 if v_uid is null then raise exception 'Sign in to organize a competition'; end if;
 select role into v_role from public.competition_community_members where community_id=p_community_id and user_id=v_uid;
 if v_role not in ('owner','admin') then raise exception 'Only community owners or admins can organize competitions'; end if;
 if char_length(v_title)<3 or char_length(v_title)>100 then raise exception 'Competition title must be 3 to 100 characters'; end if;
 if char_length(v_desc)>1000 then raise exception 'Description must be 1000 characters or fewer'; end if;
 if p_starts_at is null or p_ends_at is null or p_ends_at<=p_starts_at then raise exception 'Choose a valid start and end time'; end if;
 if p_starts_at<now()-interval '5 minutes' then raise exception 'Competition start time cannot be in the past'; end if;
 if p_ends_at>p_starts_at+interval '30 days' then raise exception 'A community competition can run for up to 30 days'; end if;
 insert into public.competition_community_events(community_id,title,description,starts_at,ends_at,status,created_by)
 values(p_community_id,v_title,v_desc,p_starts_at,p_ends_at,case when p_starts_at<=now() then 'active' else 'scheduled' end,v_uid) returning id into v_id;
 insert into public.competition_community_event_players(event_id,user_id,baseline_xp)
 select v_id,m.user_id,coalesce(s.total_xp,0)::bigint from public.competition_community_members m left join public.challenge_user_stats s on s.user_id=m.user_id where m.community_id=p_community_id;
 return query select e.id,e.title,e.starts_at,e.ends_at,e.status from public.competition_community_events e where e.id=v_id;
end;$function$;
create or replace function public.get_competition_community_events(p_community_id uuid)
returns table(event_id uuid,title text,description text,starts_at timestamptz,ends_at timestamptz,status text,created_by uuid,participant_count bigint)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view community competitions'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=p_community_id and m.user_id=auth.uid()) then raise exception 'You must be a community member to view competitions'; end if;
 return query select e.id,e.title,e.description,e.starts_at,e.ends_at,case when e.status='cancelled' then 'cancelled' when now()<e.starts_at then 'scheduled' when now()<e.ends_at then 'active' else 'completed' end,e.created_by,(select count(*) from public.competition_community_event_players p where p.event_id=e.id) from public.competition_community_events e where e.community_id=p_community_id order by e.starts_at desc;
end;$function$;
create or replace function public.get_competition_community_event_leaderboard(p_event_id uuid)
returns table(user_id uuid,display_name text,username text,xp_earned bigint,total_xp bigint,level integer)
language plpgsql stable security definer set search_path=''
as $function$
declare v_community uuid;
begin
 if auth.uid() is null then raise exception 'Sign in to view competition standings'; end if;
 select e.community_id into v_community from public.competition_community_events e where e.id=p_event_id;
 if v_community is null then raise exception 'Competition not found'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=v_community and m.user_id=auth.uid()) then raise exception 'You must be a community member to view standings'; end if;
 return query select p.user_id,pr.display_name,pr.username,greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0)::bigint,coalesce(s.total_xp,0)::bigint,coalesce(s.level,1)::integer from public.competition_community_event_players p join public.profiles pr on pr.id=p.user_id left join public.challenge_user_stats s on s.user_id=p.user_id where p.event_id=p_event_id order by greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0) desc,pr.display_name asc;
end;$function$;
create or replace function public.cancel_competition_community_event(p_event_id uuid)
returns boolean language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_community uuid; v_role text; v_status text;
begin
 if v_uid is null then raise exception 'Sign in to cancel a competition'; end if;
 select community_id,status into v_community,v_status from public.competition_community_events where id=p_event_id;
 if v_community is null then raise exception 'Competition not found'; end if;
 select role into v_role from public.competition_community_members where community_id=v_community and user_id=v_uid;
 if v_role not in ('owner','admin') then raise exception 'Only community owners or admins can cancel competitions'; end if;
 if v_status<>'scheduled' then raise exception 'Only scheduled competitions can be cancelled'; end if;
 update public.competition_community_events set status='cancelled' where id=p_event_id; return true;
end;$function$;
revoke all on function public.create_competition_community_event(uuid,text,text,timestamptz,timestamptz) from public,anon;
revoke all on function public.get_competition_community_events(uuid) from public,anon;
revoke all on function public.get_competition_community_event_leaderboard(uuid) from public,anon;
revoke all on function public.cancel_competition_community_event(uuid) from public,anon;
grant execute on function public.create_competition_community_event(uuid,text,text,timestamptz,timestamptz) to authenticated;
grant execute on function public.get_competition_community_events(uuid) to authenticated;
grant execute on function public.get_competition_community_event_leaderboard(uuid) to authenticated;
grant execute on function public.cancel_competition_community_event(uuid) to authenticated;