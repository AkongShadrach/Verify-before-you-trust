CREATE OR REPLACE FUNCTION public.respond_intercommunity_competition(p_competition_id uuid,p_accept boolean)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_a uuid;
  v_b uuid;
  v_status text;
  v_title text;
  v_a_name text;
  v_b_name text;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Sign in to respond to an invitation'; END IF;
  SELECT community_a_id,community_b_id,status,title INTO v_a,v_b,v_status,v_title
  FROM public.intercommunity_competitions WHERE id=p_competition_id FOR UPDATE;
  IF v_a IS NULL THEN RAISE EXCEPTION 'Competition invitation not found'; END IF;
  IF v_status<>'pending' THEN RAISE EXCEPTION 'This invitation has already been answered'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.competition_community_members WHERE community_id=v_b AND user_id=v_uid AND role IN ('owner','admin')) THEN
    RAISE EXCEPTION 'Only an owner or admin of the invited community can respond';
  END IF;
  UPDATE public.intercommunity_competitions
  SET status=CASE WHEN p_accept THEN 'accepted' ELSE 'declined' END,responded_by=v_uid,responded_at=now()
  WHERE id=p_competition_id;
  IF p_accept THEN
    INSERT INTO public.intercommunity_competition_players(competition_id,community_id,user_id,baseline_xp)
    SELECT p_competition_id,m.community_id,m.user_id,coalesce(s.total_xp,0)::bigint
    FROM public.competition_community_members m
    LEFT JOIN public.challenge_user_stats s ON s.user_id=m.user_id
    WHERE m.community_id IN (v_a,v_b)
    ON CONFLICT (competition_id,user_id) DO NOTHING;
    SELECT name INTO v_a_name FROM public.competition_communities WHERE id=v_a;
    SELECT name INTO v_b_name FROM public.competition_communities WHERE id=v_b;
    INSERT INTO public.user_notifications(user_id,type,title,body,data,dedupe_key)
    SELECT m.user_id,'intercommunity_competition_accepted','Community competition announced!',
      format('%s has accepted a team competition against %s. Get ready to represent your community!',v_b_name,v_a_name),
      jsonb_build_object('competition_id',p_competition_id,'community_id',m.community_id,
        'href','/competition/communities/intercommunity?competition='||p_competition_id::text),
      'intercommunity_competition_accepted:'||p_competition_id::text||':'||m.user_id::text
    FROM public.competition_community_members m WHERE m.community_id IN (v_a,v_b)
    ON CONFLICT (user_id,dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  END IF;
  RETURN true;
END;
$function$;