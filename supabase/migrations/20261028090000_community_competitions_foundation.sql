-- Community competitions foundation: communities, membership, invite codes, and member XP standings.
create table if not exists public.competition_communities (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 3 and 80),
  description text not null default '' check (char_length(description) <= 500),
  community_type text not null check (community_type in ('school','organization','group')),
  created_by uuid not null references auth.users(id) on delete cascade,
  join_code text not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.competition_community_members (
  community_id uuid not null references public.competition_communities(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  joined_at timestamptz not null default now(),
  primary key (community_id, user_id)
);
create index if not exists competition_community_members_user_idx on public.competition_community_members(user_id, joined_at desc);
create index if not exists competition_communities_type_created_idx on public.competition_communities(community_type, created_at desc);
alter table public.competition_communities enable row level security;
alter table public.competition_community_members enable row level security;
drop policy if exists "Members can view their communities" on public.competition_communities;
create policy "Members can view their communities" on public.competition_communities for select to authenticated using (exists (select 1 from public.competition_community_members m where m.community_id = id and m.user_id = (select auth.uid())));
drop policy if exists "Members can view fellow community members" on public.competition_community_members;
create policy "Members can view fellow community members" on public.competition_community_members for select to authenticated using (exists (select 1 from public.competition_community_members mine where mine.community_id = community_id and mine.user_id = (select auth.uid())));
revoke all on public.competition_communities from anon, authenticated;
revoke all on public.competition_community_members from anon, authenticated;
grant select on public.competition_communities, public.competition_community_members to authenticated;
create or replace function public.create_competition_community(p_name text, p_description text, p_community_type text)
returns table (community_id uuid, community_name text, community_join_code text)
language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid := auth.uid(); v_id uuid; v_name text := trim(coalesce(p_name,'')); v_desc text := trim(coalesce(p_description,'')); v_type text := trim(coalesce(p_community_type,'')); v_code text;
begin
 if v_uid is null then raise exception 'Sign in to create a community'; end if;
 if char_length(v_name) < 3 or char_length(v_name) > 80 then raise exception 'Community name must be 3 to 80 characters'; end if;
 if char_length(v_desc) > 500 then raise exception 'Description must be 500 characters or fewer'; end if;
 if v_type not in ('school','organization','group') then raise exception 'Choose a valid community type'; end if;
 v_code := upper(substr(encode(gen_random_bytes(8),'hex'),1,10));
 insert into public.competition_communities(name,description,community_type,created_by,join_code) values(v_name,v_desc,v_type,v_uid,v_code) returning id into v_id;
 insert into public.competition_community_members(community_id,user_id,role) values(v_id,v_uid,'owner');
 return query select c.id,c.name,c.join_code from public.competition_communities c where c.id=v_id;
end;$function$;
create or replace function public.join_competition_community(p_join_code text)
returns table (community_id uuid, community_name text, member_count bigint)
language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid := auth.uid(); v_community public.competition_communities%rowtype;
begin
 if v_uid is null then raise exception 'Sign in to join a community'; end if;
 select * into v_community from public.competition_communities c where c.join_code=upper(trim(coalesce(p_join_code,'')));
 if not found then raise exception 'That community code was not found'; end if;
 insert into public.competition_community_members(community_id,user_id,role) values(v_community.id,v_uid,'member') on conflict(community_id,user_id) do nothing;
 return query select v_community.id,v_community.name,(select count(*) from public.competition_community_members m where m.community_id=v_community.id);
end;$function$;
create or replace function public.get_my_competition_communities()
returns table(community_id uuid,name text,description text,community_type text,join_code text,role text,member_count bigint,created_at timestamptz)
language sql stable security definer set search_path = ''
as $function$
 select c.id,c.name,c.description,c.community_type,c.join_code,mine.role,(select count(*) from public.competition_community_members allm where allm.community_id=c.id),c.created_at
 from public.competition_communities c join public.competition_community_members mine on mine.community_id=c.id
 where mine.user_id=auth.uid() order by c.created_at desc;
$function$;
create or replace function public.get_competition_community_leaderboard(p_community_id uuid)
returns table(user_id uuid,display_name text,username text,total_xp bigint,level integer,current_streak integer)
language plpgsql stable security definer set search_path = ''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view community standings'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=p_community_id and m.user_id=auth.uid()) then raise exception 'You must be a member to view this leaderboard'; end if;
 return query select p.id,p.display_name,p.username,coalesce(s.total_xp,0)::bigint,coalesce(s.level,1)::integer,coalesce(s.current_streak,0)::integer
 from public.competition_community_members m join public.profiles p on p.id=m.user_id left join public.challenge_user_stats s on s.user_id=m.user_id
 where m.community_id=p_community_id order by coalesce(s.total_xp,0) desc,coalesce(p.display_name,p.username,'') asc limit 100;
end;$function$;
revoke all on function public.create_competition_community(text,text,text) from public,anon;
revoke all on function public.join_competition_community(text) from public,anon;
revoke all on function public.get_my_competition_communities() from public,anon;
revoke all on function public.get_competition_community_leaderboard(uuid) from public,anon;
grant execute on function public.create_competition_community(text,text,text) to authenticated;
grant execute on function public.join_competition_community(text) to authenticated;
grant execute on function public.get_my_competition_communities() to authenticated;
grant execute on function public.get_competition_community_leaderboard(uuid) to authenticated;