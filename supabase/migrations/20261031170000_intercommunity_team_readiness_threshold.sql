CREATE OR REPLACE FUNCTION public.get_intercommunity_preparation_room(p_competition_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
DECLARE v_user uuid:=auth.uid(); v_result jsonb; v_a uuid; v_b uuid; v_start timestamptz; v_status text;
 v_a_count integer; v_b_count integer; v_a_ready integer; v_b_ready integer; v_a_required integer; v_b_required integer;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Sign in to enter the preparation room'; END IF;
 SELECT community_a_id,community_b_id,starts_at,status INTO v_a,v_b,v_start,v_status FROM public.intercommunity_competitions WHERE id=p_competition_id;
 IF v_a IS NULL THEN RAISE EXCEPTION 'Competition not found'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.intercommunity_competition_players p WHERE p.competition_id=p_competition_id AND p.user_id=v_user) THEN RAISE EXCEPTION 'Only registered members of either competing community can enter this room'; END IF;
 SELECT count(*) INTO v_a_count FROM public.intercommunity_competition_players WHERE competition_id=p_competition_id AND community_id=v_a;
 SELECT count(*) INTO v_b_count FROM public.intercommunity_competition_players WHERE competition_id=p_competition_id AND community_id=v_b;
 SELECT count(*) INTO v_a_ready FROM public.intercommunity_competition_readiness WHERE competition_id=p_competition_id AND community_id=v_a AND is_ready;
 SELECT count(*) INTO v_b_ready FROM public.intercommunity_competition_readiness WHERE competition_id=p_competition_id AND community_id=v_b AND is_ready;
 v_a_required:=least(10,greatest(2,ceil(v_a_count*0.10)::integer)); v_b_required:=least(10,greatest(2,ceil(v_b_count*0.10)::integer));
 IF v_status='accepted' AND now()>=v_start AND v_a_ready>=v_a_required AND v_b_ready>=v_b_required THEN UPDATE public.intercommunity_competitions SET status='active' WHERE id=p_competition_id AND status='accepted'; v_status:='active'; END IF;
 SELECT jsonb_build_object('competition',jsonb_build_object('id',e.id,'title',e.title,'description',e.description,'starts_at',e.starts_at,'ends_at',e.ends_at,'status',v_status),
 'teams',jsonb_build_array(
 jsonb_build_object('community_id',a.id,'name',a.name,'participant_count',v_a_count,'ready_count',v_a_ready,'ready_required',v_a_required,'threshold_met',v_a_ready>=v_a_required,'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',p.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'is_ready',coalesce(r.is_ready,false)) ORDER BY coalesce(pr.display_name,'Community member')) FROM public.intercommunity_competition_players p LEFT JOIN public.profiles pr ON pr.id=p.user_id LEFT JOIN public.intercommunity_competition_readiness r ON r.competition_id=p.competition_id AND r.user_id=p.user_id WHERE p.competition_id=e.id AND p.community_id=a.id),'[]'::jsonb)),
 jsonb_build_object('community_id',b.id,'name',b.name,'participant_count',v_b_count,'ready_count',v_b_ready,'ready_required',v_b_required,'threshold_met',v_b_ready>=v_b_required,'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',p.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'is_ready',coalesce(r.is_ready,false)) ORDER BY coalesce(pr.display_name,'Community member')) FROM public.intercommunity_competition_players p LEFT JOIN public.profiles pr ON pr.id=p.user_id LEFT JOIN public.intercommunity_competition_readiness r ON r.competition_id=p.competition_id AND r.user_id=p.user_id WHERE p.competition_id=e.id AND p.community_id=b.id),'[]'::jsonb)),
 'my_community_id',p.community_id,'my_ready',coalesce((SELECT r.is_ready FROM public.intercommunity_competition_readiness r WHERE r.competition_id=e.id AND r.user_id=v_user),false),'both_teams_ready',v_a_ready>=v_a_required AND v_b_ready>=v_b_required)
 INTO v_result FROM public.intercommunity_competitions e JOIN public.competition_communities a ON a.id=e.community_a_id JOIN public.competition_communities b ON b.id=e.community_b_id JOIN public.intercommunity_competition_players p ON p.competition_id=e.id AND p.user_id=v_user WHERE e.id=p_competition_id AND v_status IN ('accepted','active');
 IF v_result IS NULL THEN RAISE EXCEPTION 'This competition is not available for preparation'; END IF; RETURN v_result;
END; $function$;