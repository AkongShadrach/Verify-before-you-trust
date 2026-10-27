create table if not exists public.intercommunity_competitions (
 id uuid primary key default gen_random_uuid(),
 community_a_id uuid not null references public.competition_communities(id) on delete cascade,
 community_b_id uuid not null references public.competition_communities(id) on delete cascade,
 proposed_by uuid not null references auth.users(id),
 title text not null check(char_length(trim(title)) between 3 and 100),
 description text not null default '',
 starts_at timestamptz not null,
 ends_at timestamptz not null,
 status text not null default 'pending' check(status in ('pending','accepted','declined','cancelled')),
 created_at timestamptz not null default now(),
 responded_by uuid,
 responded_at timestamptz,
 check(community_a_id<>community_b_id),
 check(ends_at>starts_at)
);
create table if not exists public.intercommunity_competition_players (
 competition_id uuid not null references public.intercommunity_competitions(id) on delete cascade,
 community_id uuid not null references public.competition_communities(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 baseline_xp bigint not null default 0,
 primary key(competition_id,user_id)
);
create index if not exists intercommunity_competitions_a on public.intercommunity_competitions(community_a_id,status,starts_at);
create index if not exists intercommunity_competitions_b on public.intercommunity_competitions(community_b_id,status,starts_at);
alter table public.intercommunity_competitions enable row level security;
alter table public.intercommunity_competition_players enable row level security;
revoke all on public.intercommunity_competitions, public.intercommunity_competition_players from anon, authenticated;

create or replace function public.create_intercommunity_competition(p_my_community_id uuid,p_opponent_community_id uuid,p_title text,p_description text,p_starts_at timestamptz,p_ends_at timestamptz)
returns table(competition_id uuid,title text,status text,starts_at timestamptz,ends_at timestamptz)
language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_role text; v_id uuid; v_title text:=trim(coalesce(p_title,'')); v_desc text:=trim(coalesce(p_description,''));
begin
 if v_uid is null then raise exception 'Sign in to invite another community'; end if;
 if p_my_community_id=p_opponent_community_id then raise exception 'Choose a different community'; end if;
 select role into v_role from public.competition_community_members where community_id=p_my_community_id and user_id=v_uid;
 if v_role not in ('owner','admin') then raise exception 'Only a community owner or admin can send an invitation'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=p_opponent_community_id) then raise exception 'Opponent community not found'; end if;
 if char_length(v_title)<3 or char_length(v_title)>100 then raise exception 'Title must be 3 to 100 characters'; end if;
 if char_length(v_desc)>1000 then raise exception 'Description must be 1000 characters or fewer'; end if;
 if p_starts_at is null or p_ends_at is null or p_starts_at<now()-interval '5 minutes' or p_ends_at<=p_starts_at or p_ends_at>p_starts_at+interval '30 days' then raise exception 'Choose valid dates; competitions can last up to 30 days'; end if;
 insert into public.intercommunity_competitions(community_a_id,community_b_id,proposed_by,title,description,starts_at,ends_at)
 values(p_my_community_id,p_opponent_community_id,v_uid,v_title,v_desc,p_starts_at,p_ends_at) returning id into v_id;
 return query select e.id,e.title,e.status,e.starts_at,e.ends_at from public.intercommunity_competitions e where e.id=v_id;
end;$function$;

create or replace function public.respond_intercommunity_competition(p_competition_id uuid,p_accept boolean)
returns boolean language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_a uuid; v_b uuid; v_status text;
begin
 if v_uid is null then raise exception 'Sign in to respond to an invitation'; end if;
 select community_a_id,community_b_id,status into v_a,v_b,v_status from public.intercommunity_competitions where id=p_competition_id for update;
 if v_a is null then raise exception 'Competition invitation not found'; end if;
 if v_status<>'pending' then raise exception 'This invitation has already been answered'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=v_b and user_id=v_uid and role in ('owner','admin')) then raise exception 'Only an owner or admin of the invited community can respond'; end if;
 update public.intercommunity_competitions set status=case when p_accept then 'accepted' else 'declined' end,responded_by=v_uid,responded_at=now() where id=p_competition_id;
 if p_accept then
  insert into public.intercommunity_competition_players(competition_id,community_id,user_id,baseline_xp)
  select p_competition_id,m.community_id,m.user_id,coalesce(s.total_xp,0)::bigint
  from public.competition_community_members m left join public.challenge_user_stats s on s.user_id=m.user_id
  where m.community_id in (v_a,v_b);
 end if;
 return true;
end;$function$;

create or replace function public.get_my_intercommunity_competitions()
returns table(competition_id uuid,my_community_id uuid,my_community_name text,opponent_community_id uuid,opponent_community_name text,title text,description text,starts_at timestamptz,ends_at timestamptz,status text,created_by_me boolean,my_community_xp bigint,opponent_xp bigint)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view inter-community competitions'; end if;
 return query
 select e.id,m.community_id,mc.name,
 case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end,
 oc.name,e.title,e.description,e.starts_at,e.ends_at,
 case when e.status in ('declined','cancelled') then e.status when e.status='pending' then 'pending' when now()<e.starts_at then 'accepted' when now()<e.ends_at then 'active' else 'completed' end,
 e.proposed_by=auth.uid(),
 coalesce((select sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0)) from public.intercommunity_competition_players p left join public.challenge_user_stats s on s.user_id=p.user_id where p.competition_id=e.id and p.community_id=m.community_id),0),
 coalesce((select sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp,0)) from public.intercommunity_competition_players p left join public.challenge_user_stats s on s.user_id=p.user_id where p.competition_id=e.id and p.community_id<>m.community_id),0)
 from public.intercommunity_competitions e
 join public.competition_community_members m on m.community_id in (e.community_a_id,e.community_b_id) and m.user_id=auth.uid()
 join public.competition_communities mc on mc.id=m.community_id
 join public.competition_communities oc on oc.id=case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end
 order by e.created_at desc;
end;$function$;

revoke all on function public.create_intercommunity_competition(uuid,uuid,text,text,timestamptz,timestamptz) from public,anon;
revoke all on function public.respond_intercommunity_competition(uuid,boolean) from public,anon;
revoke all on function public.get_my_intercommunity_competitions() from public,anon;
grant execute on function public.create_intercommunity_competition(uuid,uuid,text,text,timestamptz,timestamptz) to authenticated;
grant execute on function public.respond_intercommunity_competition(uuid,boolean) to authenticated;
grant execute on function public.get_my_intercommunity_competitions() to authenticated;
