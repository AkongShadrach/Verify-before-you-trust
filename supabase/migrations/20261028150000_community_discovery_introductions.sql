alter table public.competition_communities
 add column if not exists discovery_visibility text not null default 'discoverable' check(discovery_visibility in ('private','discoverable')),
 add column if not exists competition_requests_enabled boolean not null default true,
 add column if not exists community_code text;
update public.competition_communities set community_code='VBYT-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)) where community_code is null;
create unique index if not exists competition_communities_community_code_key on public.competition_communities(community_code);
alter table public.competition_communities alter column community_code set not null;

create table if not exists public.community_introduction_requests(
 id uuid primary key default gen_random_uuid(),
 community_id uuid not null references public.competition_communities(id) on delete cascade,
 requester_user_id uuid not null references auth.users(id) on delete cascade,
 requester_community_id uuid references public.competition_communities(id) on delete set null,
 message text not null default '' check(char_length(message)<=1000),
 status text not null default 'pending' check(status in ('pending','approved','declined','withdrawn')),
 created_at timestamptz not null default now(),
 responded_by uuid references auth.users(id) on delete set null,
 responded_at timestamptz,
 unique(community_id,requester_user_id)
);
alter table public.community_introduction_requests enable row level security;
revoke all on public.community_introduction_requests from anon,authenticated;

create or replace function public.search_competition_communities(p_query text)
returns table(community_id uuid,name text,description text,community_type text,community_code text,member_count bigint,competition_requests_enabled boolean)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to discover communities'; end if;
 if char_length(trim(coalesce(p_query,'')))<2 then raise exception 'Enter at least two characters to search'; end if;
 return query select c.id,c.name,c.description,c.community_type,c.community_code,
 (select count(*) from public.competition_community_members m where m.community_id=c.id),c.competition_requests_enabled
 from public.competition_communities c
 where c.discovery_visibility='discoverable'
 and (c.name ilike '%'||trim(p_query)||'%' or c.community_code ilike '%'||trim(p_query)||'%')
 and not exists(select 1 from public.competition_community_members mine where mine.community_id=c.id and mine.user_id=auth.uid())
 order by c.name limit 20;
end;$function$;

create or replace function public.request_community_introduction(p_community_id uuid,p_message text default '',p_requester_community_id uuid default null)
returns uuid language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_id uuid; v_enabled boolean;
begin
 if v_uid is null then raise exception 'Sign in to request an introduction'; end if;
 select competition_requests_enabled into v_enabled from public.competition_communities where id=p_community_id and discovery_visibility='discoverable';
 if v_enabled is null then raise exception 'Community not found or not discoverable'; end if;
 if not v_enabled then raise exception 'This community is not accepting introduction requests'; end if;
 if p_requester_community_id is not null and not exists(select 1 from public.competition_community_members where community_id=p_requester_community_id and user_id=v_uid) then raise exception 'You must belong to the requesting community'; end if;
 if char_length(coalesce(p_message,''))>1000 then raise exception 'Message must be 1000 characters or fewer'; end if;
 insert into public.community_introduction_requests(community_id,requester_user_id,requester_community_id,message)
 values(p_community_id,v_uid,p_requester_community_id,trim(coalesce(p_message,'')))
 on conflict(community_id,requester_user_id) do update set requester_community_id=excluded.requester_community_id,message=excluded.message,status='pending',created_at=now(),responded_by=null,responded_at=null
 returning id into v_id;
 return v_id;
end;$function$;

create or replace function public.get_my_community_introduction_requests()
returns table(request_id uuid,community_id uuid,community_name text,requester_user_id uuid,requester_name text,requester_username text,requester_community_id uuid,requester_community_name text,message text,status text,created_at timestamptz,received boolean)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view introduction requests'; end if;
 return query select r.id,r.community_id,c.name,r.requester_user_id,coalesce(p.display_name,p.username,'Community member'),p.username,r.requester_community_id,rc.name,r.message,r.status,r.created_at,(r.requester_user_id<>auth.uid())
 from public.community_introduction_requests r join public.competition_communities c on c.id=r.community_id
 left join public.profiles p on p.id=r.requester_user_id left join public.competition_communities rc on rc.id=r.requester_community_id
 where r.requester_user_id=auth.uid() or exists(select 1 from public.competition_community_members m where m.community_id=r.community_id and m.user_id=auth.uid() and m.role in ('owner','admin'))
 order by r.created_at desc limit 100;
end;$function$;

create or replace function public.respond_community_introduction(p_request_id uuid,p_approve boolean)
returns boolean language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid(); v_community uuid; v_status text;
begin
 if v_uid is null then raise exception 'Sign in to respond to introduction requests'; end if;
 select community_id,status into v_community,v_status from public.community_introduction_requests where id=p_request_id for update;
 if v_community is null then raise exception 'Request not found'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=v_community and user_id=v_uid and role in ('owner','admin')) then raise exception 'Only community owners or admins can respond'; end if;
 if v_status<>'pending' then raise exception 'This request has already been answered'; end if;
 update public.community_introduction_requests set status=case when p_approve then 'approved' else 'declined' end,responded_by=v_uid,responded_at=now() where id=p_request_id;
 return true;
end;$function$;

revoke all on function public.search_competition_communities(text) from public,anon;
revoke all on function public.request_community_introduction(uuid,text,uuid) from public,anon;
revoke all on function public.get_my_community_introduction_requests() from public,anon;
revoke all on function public.respond_community_introduction(uuid,boolean) from public,anon;
grant execute on function public.search_competition_communities(text) to authenticated;
grant execute on function public.request_community_introduction(uuid,text,uuid) to authenticated;
grant execute on function public.get_my_community_introduction_requests() to authenticated;
grant execute on function public.respond_community_introduction(uuid,boolean) to authenticated;

alter table public.competition_communities alter column community_code set default ('VBYT-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)));
