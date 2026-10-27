create unique index if not exists competition_communities_name_normalized_unique on public.competition_communities (lower(trim(name)));

create or replace function public.create_competition_community(p_name text, p_description text, p_community_type text)
returns table(community_id uuid, community_name text, community_join_code text)
language plpgsql security definer set search_path = ''
as $function$
declare
 v_uid uuid := auth.uid();
 v_id uuid;
 v_name text := trim(coalesce(p_name, ''));
 v_desc text := trim(coalesce(p_description, ''));
 v_type text := trim(coalesce(p_community_type, ''));
 v_code text;
begin
 if v_uid is null then raise exception 'Sign in to create a community'; end if;
 if char_length(v_name)<3 or char_length(v_name)>80 then raise exception 'Community name must be 3 to 80 characters'; end if;
 if char_length(v_desc)>500 then raise exception 'Description must be 500 characters or fewer'; end if;
 if v_type not in ('school','organization','group') then raise exception 'Choose a valid community type'; end if;
 if exists(select 1 from public.competition_communities c where lower(trim(c.name))=lower(v_name)) then
  raise exception using errcode='23505', message='This community name is already taken. Please choose another name.';
 end if;
 v_code:=upper(substr(encode(extensions.gen_random_bytes(8),'hex'),1,10));
 begin
  insert into public.competition_communities(name,description,community_type,created_by,join_code)
  values(v_name,v_desc,v_type,v_uid,v_code) returning id into v_id;
 exception when unique_violation then
  if exists(select 1 from public.competition_communities c where lower(trim(c.name))=lower(v_name)) then
   raise exception using errcode='23505', message='This community name is already taken. Please choose another name.';
  else raise; end if;
 end;
 insert into public.competition_community_members(community_id,user_id,role) values(v_id,v_uid,'owner');
 return query select c.id,c.name,c.join_code from public.competition_communities c where c.id=v_id;
end;
$function$;
revoke all on function public.create_competition_community(text,text,text) from public, anon;
grant execute on function public.create_competition_community(text,text,text) to authenticated;
