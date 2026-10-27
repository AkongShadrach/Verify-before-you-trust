create or replace function public.get_competition_community_members(p_community_id uuid)
returns table(user_id uuid, display_name text, username text, role text, joined_at timestamptz)
language plpgsql stable security definer set search_path = ''
as $function$
begin
 if auth.uid() is null then raise exception 'Sign in to manage community membership'; end if;
 if not exists(select 1 from public.competition_community_members m where m.community_id=p_community_id and m.user_id=auth.uid()) then raise exception 'You must be a community member to view membership'; end if;
 return query select m.user_id,p.display_name,p.username,m.role,m.joined_at from public.competition_community_members m join public.profiles p on p.id=m.user_id where m.community_id=p_community_id order by case m.role when 'owner' then 0 when 'admin' then 1 else 2 end,m.joined_at asc;
end;$function$;
create or replace function public.remove_competition_community_member(p_community_id uuid,p_member_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid:=auth.uid(); v_actor_role text; v_target_role text;
begin
 if v_uid is null then raise exception 'Sign in to manage community membership'; end if;
 select role into v_actor_role from public.competition_community_members where community_id=p_community_id and user_id=v_uid;
 if v_actor_role not in ('owner','admin') then raise exception 'Only community owners or admins can remove members'; end if;
 select role into v_target_role from public.competition_community_members where community_id=p_community_id and user_id=p_member_id;
 if v_target_role is null then raise exception 'Member not found'; end if;
 if v_target_role='owner' then raise exception 'The community owner cannot be removed'; end if;
 if v_actor_role='admin' and v_target_role='admin' then raise exception 'Admins cannot remove another admin'; end if;
 delete from public.competition_community_members where community_id=p_community_id and user_id=p_member_id; return true;
end;$function$;
create or replace function public.leave_competition_community(p_community_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid:=auth.uid(); v_role text;
begin
 if v_uid is null then raise exception 'Sign in to leave a community'; end if;
 select role into v_role from public.competition_community_members where community_id=p_community_id and user_id=v_uid;
 if v_role is null then raise exception 'You are not a member of this community'; end if;
 if v_role='owner' then raise exception 'Transfer ownership or delete the community before leaving as its owner'; end if;
 delete from public.competition_community_members where community_id=p_community_id and user_id=v_uid; return true;
end;$function$;
create or replace function public.rotate_competition_community_join_code(p_community_id uuid)
returns text language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid:=auth.uid(); v_role text; v_code text;
begin
 if v_uid is null then raise exception 'Sign in to change the join code'; end if;
 select role into v_role from public.competition_community_members where community_id=p_community_id and user_id=v_uid;
 if v_role not in ('owner','admin') then raise exception 'Only community owners or admins can change the join code'; end if;
 v_code:=upper(substr(encode(gen_random_bytes(8),'hex'),1,10));
 update public.competition_communities set join_code=v_code where id=p_community_id; return v_code;
end;$function$;
create or replace function public.update_competition_community(p_community_id uuid,p_name text,p_description text)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid:=auth.uid(); v_role text; v_name text:=trim(coalesce(p_name,'')); v_desc text:=trim(coalesce(p_description,''));
begin
 if v_uid is null then raise exception 'Sign in to update a community'; end if;
 select role into v_role from public.competition_community_members where community_id=p_community_id and user_id=v_uid;
 if v_role<>'owner' then raise exception 'Only the community owner can edit community details'; end if;
 if char_length(v_name)<3 or char_length(v_name)>80 then raise exception 'Community name must be 3 to 80 characters'; end if;
 if char_length(v_desc)>500 then raise exception 'Description must be 500 characters or fewer'; end if;
 update public.competition_communities set name=v_name,description=v_desc where id=p_community_id; return true;
end;$function$;
create or replace function public.delete_competition_community(p_community_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare v_uid uuid:=auth.uid(); v_owner uuid;
begin
 if v_uid is null then raise exception 'Sign in to delete a community'; end if;
 select created_by into v_owner from public.competition_communities where id=p_community_id;
 if v_owner is null then raise exception 'Community not found'; end if;
 if v_owner<>v_uid then raise exception 'Only the community owner can delete it'; end if;
 delete from public.competition_communities where id=p_community_id; return true;
end;$function$;
revoke all on function public.get_competition_community_members(uuid) from public,anon;
revoke all on function public.remove_competition_community_member(uuid,uuid) from public,anon;
revoke all on function public.leave_competition_community(uuid) from public,anon;
revoke all on function public.rotate_competition_community_join_code(uuid) from public,anon;
revoke all on function public.update_competition_community(uuid,text,text) from public,anon;
revoke all on function public.delete_competition_community(uuid) from public,anon;
grant execute on function public.get_competition_community_members(uuid) to authenticated;
grant execute on function public.remove_competition_community_member(uuid,uuid) to authenticated;
grant execute on function public.leave_competition_community(uuid) to authenticated;
grant execute on function public.rotate_competition_community_join_code(uuid) to authenticated;
grant execute on function public.update_competition_community(uuid,text,text) to authenticated;
grant execute on function public.delete_competition_community(uuid) to authenticated;