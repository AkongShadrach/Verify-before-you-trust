create or replace function public.update_competition_community_discovery(p_community_id uuid,p_visibility text,p_requests_enabled boolean)
returns table(discovery_visibility text,competition_requests_enabled boolean)
language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Sign in to update community settings'; end if;
 if p_visibility not in ('private','discoverable') then raise exception 'Invalid discovery setting'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=p_community_id and user_id=v_uid and role in ('owner','admin')) then raise exception 'Only community owners or admins can change discovery settings'; end if;
 update public.competition_communities set discovery_visibility=p_visibility,competition_requests_enabled=p_requests_enabled where id=p_community_id;
 return query select c.discovery_visibility,c.competition_requests_enabled from public.competition_communities c where c.id=p_community_id;
end;$function$;
create or replace function public.get_competition_community_discovery_settings(p_community_id uuid)
returns table(discovery_visibility text,competition_requests_enabled boolean,community_code text)
language plpgsql stable security definer set search_path=''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to view community settings'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=p_community_id and user_id=auth.uid() and role in ('owner','admin')) then raise exception 'Only community owners or admins can view these settings'; end if;
 return query select c.discovery_visibility,c.competition_requests_enabled,c.community_code from public.competition_communities c where c.id=p_community_id;
end;$function$;
revoke all on function public.update_competition_community_discovery(uuid,text,boolean) from public,anon;
revoke all on function public.get_competition_community_discovery_settings(uuid) from public,anon;
grant execute on function public.update_competition_community_discovery(uuid,text,boolean) to authenticated;
grant execute on function public.get_competition_community_discovery_settings(uuid) to authenticated;
