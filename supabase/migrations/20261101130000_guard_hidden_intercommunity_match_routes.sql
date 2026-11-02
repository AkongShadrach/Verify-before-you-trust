create or replace function public.get_intercommunity_match_route(p_competition_id uuid)
returns table(match_id uuid,match_status text) language plpgsql security definer set search_path=''
as $function$
declare v_user uuid:=auth.uid();v_a uuid;v_b uuid;
begin
 if v_user is null then raise exception 'Sign in to enter this competition'; end if;
 if exists(select 1 from public.admin_hidden_competitions h where h.competition_type='inter-community' and h.competition_id=p_competition_id) then raise exception 'This competition is not available'; end if;
 select community_a_id,community_b_id into v_a,v_b from public.intercommunity_competitions where id=p_competition_id and status='accepted';
 if not found then raise exception 'Accepted competition not found'; end if;
 if not exists(select 1 from public.competition_community_members m where m.user_id=v_user and m.community_id in(v_a,v_b)) then raise exception 'Only members of either competing community can enter this match'; end if;
 return query select m.id,m.match_status from public.intercommunity_matches m where m.competition_id=p_competition_id order by m.created_at desc limit 1;
end;
$function$;

-- Use escape-string literals so the newline anchors match pg_get_functiondef output.
do $block$
declare v_def text;
begin
 select pg_get_functiondef('public.get_intercommunity_match_scoreboard(uuid)'::regprocedure) into v_def;

 if position('This competition is not available.' in v_def) = 0 then
   v_def := replace(
     v_def,
     E'    IF NOT FOUND THEN\n        RAISE EXCEPTION ''Match not found.'';\n    END IF;',
     E'    IF NOT FOUND THEN\n        RAISE EXCEPTION ''Match not found.'';\n    END IF;\n\n    IF EXISTS (SELECT 1 FROM public.admin_hidden_competitions h JOIN public.intercommunity_matches im ON im.competition_id = h.competition_id WHERE h.competition_type = ''inter-community'' AND im.id = p_match_id) THEN\n        RAISE EXCEPTION ''This competition is not available.'';\n    END IF;'
   );

   if position('This competition is not available.' in v_def) = 0 then
     raise exception 'Could not insert hidden-competition guard into get_intercommunity_match_scoreboard(uuid). Function definition did not match expected anchor.';
   end if;

   execute v_def;
 end if;
end;
$block$;
