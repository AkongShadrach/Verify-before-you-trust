-- Approved community-to-community connection workflow.
create table if not exists public.competition_community_connections (
 id uuid primary key default gen_random_uuid(),
 community_a_id uuid not null references public.competition_communities(id) on delete cascade,
 community_b_id uuid not null references public.competition_communities(id) on delete cascade,
 status text not null default 'pending' check (status in ('pending','approved','declined','removed')),
 requested_by uuid not null references auth.users(id) on delete cascade,
 responded_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now(),
 responded_at timestamptz,
 requester_community_id uuid references public.competition_communities(id) on delete cascade,
 target_community_id uuid references public.competition_communities(id) on delete cascade,
 constraint community_connection_distinct check (community_a_id <> community_b_id),
 constraint community_connection_pair_unique unique (community_a_id, community_b_id)
);
alter table public.competition_community_connections add column if not exists requester_community_id uuid references public.competition_communities(id) on delete cascade;
alter table public.competition_community_connections add column if not exists target_community_id uuid references public.competition_communities(id) on delete cascade;
create index if not exists competition_community_connections_b_status_idx on public.competition_community_connections(community_b_id,status);
create index if not exists competition_community_connections_a_status_idx on public.competition_community_connections(community_a_id,status);
alter table public.competition_community_connections enable row level security;
revoke all on public.competition_community_connections from anon, authenticated;

create or replace function public.request_competition_community_connection(p_requester_community_id uuid, p_target_community_id uuid)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare v_user uuid := auth.uid(); v_a uuid; v_b uuid; v_existing public.competition_community_connections%rowtype;
begin
 if v_user is null then raise exception 'Sign in to request a community connection.'; end if;
 if p_requester_community_id = p_target_community_id then raise exception 'Choose a different community.'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=p_requester_community_id and m.user_id=v_user and m.role in ('owner','admin')) then raise exception 'Only a community owner or admin can request an official connection.'; end if;
 if not exists(select 1 from public.competition_communities c where c.id=p_target_community_id and c.discovery_visibility='discoverable' and c.competition_requests_enabled=true) then raise exception 'This community is not accepting connection requests.'; end if;
 v_a := least(p_requester_community_id,p_target_community_id); v_b := greatest(p_requester_community_id,p_target_community_id);
 select * into v_existing from public.competition_community_connections where community_a_id=v_a and community_b_id=v_b;
 if found then
  if v_existing.status='approved' then raise exception 'These communities are already connected.'; end if;
  if v_existing.status='pending' then raise exception 'A connection request is already pending.'; end if;
  update public.competition_community_connections set status='pending',requested_by=v_user,requester_community_id=p_requester_community_id,target_community_id=p_target_community_id,responded_by=null,responded_at=null,created_at=now() where id=v_existing.id returning * into v_existing;
 else
  insert into public.competition_community_connections(community_a_id,community_b_id,requested_by,requester_community_id,target_community_id) values(v_a,v_b,v_user,p_requester_community_id,p_target_community_id) returning * into v_existing;
 end if;
 return jsonb_build_object('connection_id',v_existing.id,'status',v_existing.status);
end $$;
revoke all on function public.request_competition_community_connection(uuid,uuid) from public, anon;
grant execute on function public.request_competition_community_connection(uuid,uuid) to authenticated;

create or replace function public.respond_competition_community_connection(p_connection_id uuid,p_approve boolean)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare v_user uuid := auth.uid(); v_row public.competition_community_connections%rowtype;
begin
 if v_user is null then raise exception 'Sign in first.'; end if;
 select * into v_row from public.competition_community_connections where id=p_connection_id for update;
 if not found then raise exception 'Connection request not found.'; end if;
 if v_row.status <> 'pending' then raise exception 'This request is no longer pending.'; end if;
 if v_row.target_community_id is null or not exists(select 1 from public.competition_community_members m where m.community_id=v_row.target_community_id and m.user_id=v_user and m.role in ('owner','admin')) then raise exception 'Only an owner or admin of the receiving community can respond.'; end if;
 update public.competition_community_connections set status=case when p_approve then 'approved' else 'declined' end,responded_by=v_user,responded_at=now() where id=p_connection_id returning * into v_row;
 return jsonb_build_object('connection_id',v_row.id,'status',v_row.status);
end $$;
revoke all on function public.respond_competition_community_connection(uuid,boolean) from public, anon;
grant execute on function public.respond_competition_community_connection(uuid,boolean) to authenticated;

create or replace function public.get_my_competition_community_connections()
returns table(connection_id uuid,community_a_id uuid,community_a_name text,community_b_id uuid,community_b_name text,status text,requested_by uuid,created_at timestamptz,received boolean,can_manage boolean)
language plpgsql security definer set search_path = public, pg_temp as $$
declare v_user uuid := auth.uid();
begin
 if v_user is null then raise exception 'Sign in first.'; end if;
 return query select cc.id,cc.community_a_id,ca.name,cc.community_b_id,cb.name,cc.status,cc.requested_by,cc.created_at,
  (cc.target_community_id in (select m.community_id from public.competition_community_members m where m.user_id=v_user and m.role in ('owner','admin'))),
  (exists(select 1 from public.competition_community_members m where m.community_id=cc.community_a_id and m.user_id=v_user and m.role in ('owner','admin')) or exists(select 1 from public.competition_community_members m where m.community_id=cc.community_b_id and m.user_id=v_user and m.role in ('owner','admin')))
 from public.competition_community_connections cc join public.competition_communities ca on ca.id=cc.community_a_id join public.competition_communities cb on cb.id=cc.community_b_id
 where exists(select 1 from public.competition_community_members m where m.community_id=cc.community_a_id and m.user_id=v_user) or exists(select 1 from public.competition_community_members m where m.community_id=cc.community_b_id and m.user_id=v_user)
 order by cc.created_at desc limit 100;
end $$;
revoke all on function public.get_my_competition_community_connections() from public, anon;
grant execute on function public.get_my_competition_community_connections() to authenticated;

create or replace function public.remove_competition_community_connection(p_connection_id uuid)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare v_user uuid := auth.uid(); v_row public.competition_community_connections%rowtype;
begin
 if v_user is null then raise exception 'Sign in first.'; end if;
 select * into v_row from public.competition_community_connections where id=p_connection_id for update;
 if not found then raise exception 'Connection not found.'; end if;
 if not (exists(select 1 from public.competition_community_members m where m.community_id=v_row.community_a_id and m.user_id=v_user and m.role in ('owner','admin')) or exists(select 1 from public.competition_community_members m where m.community_id=v_row.community_b_id and m.user_id=v_user and m.role in ('owner','admin'))) then raise exception 'Only a community owner or admin can remove this connection.'; end if;
 update public.competition_community_connections set status='removed',responded_by=v_user,responded_at=now() where id=p_connection_id;
 return jsonb_build_object('connection_id',p_connection_id,'status','removed');
end $$;
revoke all on function public.remove_competition_community_connection(uuid) from public, anon;
grant execute on function public.remove_competition_community_connection(uuid) to authenticated;
