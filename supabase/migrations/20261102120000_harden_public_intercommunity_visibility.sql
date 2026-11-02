-- Harden public inter-community match access:
-- 1. Public routes must not expose matches for non-discoverable communities.
-- 2. Authenticated scoreboards must reject competitions hidden by Root Admin.
-- Both changes are safe to re-run.

create or replace function public.get_public_intercommunity_match_route(p_competition_id uuid)
returns table(match_id uuid, match_status text)
language sql
security definer
set search_path = ''
as $function$
  select m.id, m.match_status::text
  from public.intercommunity_competitions c
  join public.competition_communities ca on ca.id = c.community_a_id
  join public.competition_communities cb on cb.id = c.community_b_id
  join public.intercommunity_matches m on m.competition_id = c.id
  where c.id = p_competition_id
    and c.status = 'accepted'
    and m.match_status in ('starting', 'live', 'round_break', 'completed')
    and ca.discovery_visibility = 'discoverable'
    and cb.discovery_visibility = 'discoverable'
    and not exists (
      select 1
      from public.admin_hidden_competitions h
      where h.competition_type = 'inter-community'
        and h.competition_id = c.id
    )
  order by m.created_at desc
  limit 1;
$function$;

do $block$
declare
  v_def text;
begin
  select pg_get_functiondef(
    'public.get_intercommunity_match_scoreboard(uuid)'::regprocedure
  )
  into v_def;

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
