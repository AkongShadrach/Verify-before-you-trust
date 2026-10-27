-- Require an approved community connection before sending an inter-community competition invitation.
create or replace function public.create_intercommunity_competition(p_my_community_id uuid, p_opponent_community_id uuid, p_title text, p_description text, p_starts_at timestamp with time zone, p_ends_at timestamp with time zone)
returns table(competition_id uuid,title text,status text,starts_at timestamp with time zone,ends_at timestamp with time zone)
language plpgsql security definer set search_path to '' as $function$
declare v_uid uuid:=auth.uid(); v_role text; v_id uuid; v_title text:=trim(coalesce(p_title,'')); v_desc text:=trim(coalesce(p_description,''));
begin
 if v_uid is null then raise exception 'Sign in to invite another community'; end if;
 if p_my_community_id=p_opponent_community_id then raise exception 'Choose a different community'; end if;
 select role into v_role from public.competition_community_members where community_id=p_my_community_id and user_id=v_uid;
 if v_role not in ('owner','admin') then raise exception 'Only a community owner or admin can send an invitation'; end if;
 if not exists(select 1 from public.competition_community_members where community_id=p_opponent_community_id) then raise exception 'Opponent community not found'; end if;
 if not exists(select 1 from public.competition_community_connections cc where cc.status='approved' and ((cc.community_a_id=p_my_community_id and cc.community_b_id=p_opponent_community_id) or (cc.community_a_id=p_opponent_community_id and cc.community_b_id=p_my_community_id))) then raise exception 'Communities must have an approved connection before a competition invitation can be sent'; end if;
 if char_length(v_title)<3 or char_length(v_title)>100 then raise exception 'Title must be 3 to 100 characters'; end if;
 if char_length(v_desc)>1000 then raise exception 'Description must be 1000 characters or fewer'; end if;
 if p_starts_at is null or p_ends_at is null or p_starts_at<now()-interval '5 minutes' or p_ends_at<=p_starts_at or p_ends_at>p_starts_at+interval '30 days' then raise exception 'Choose valid dates; competitions can last up to 30 days'; end if;
 insert into public.intercommunity_competitions(community_a_id,community_b_id,proposed_by,title,description,starts_at,ends_at) values(p_my_community_id,p_opponent_community_id,v_uid,v_title,v_desc,p_starts_at,p_ends_at) returning id into v_id;
 return query select e.id,e.title,e.status,e.starts_at,e.ends_at from public.intercommunity_competitions e where e.id=v_id;
end;$function$;
revoke all on function public.create_intercommunity_competition(uuid,uuid,text,text,timestamptz,timestamptz) from public,anon;
grant execute on function public.create_intercommunity_competition(uuid,uuid,text,text,timestamptz,timestamptz) to authenticated;
