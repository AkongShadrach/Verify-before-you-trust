CREATE TABLE IF NOT EXISTS public.intercommunity_competition_readiness (
 competition_id uuid NOT NULL REFERENCES public.intercommunity_competitions(id) ON DELETE CASCADE,
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 community_id uuid NOT NULL REFERENCES public.competition_communities(id) ON DELETE CASCADE,
 is_ready boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (competition_id,user_id)
);
ALTER TABLE public.intercommunity_competition_readiness ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Members can view readiness in their competition" ON public.intercommunity_competition_readiness;
CREATE POLICY "Members can view readiness in their competition" ON public.intercommunity_competition_readiness FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.intercommunity_competition_players p WHERE p.competition_id=intercommunity_competition_readiness.competition_id AND p.user_id=auth.uid()));
REVOKE ALL ON public.intercommunity_competition_readiness FROM anon,authenticated;
GRANT SELECT ON public.intercommunity_competition_readiness TO authenticated;
CREATE OR REPLACE FUNCTION public.get_intercommunity_preparation_room(p_competition_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE v_user uuid:=auth.uid(); v_result jsonb;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Sign in to enter the preparation room'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.intercommunity_competition_players p WHERE p.competition_id=p_competition_id AND p.user_id=v_user) THEN RAISE EXCEPTION 'Only registered members of either competing community can enter this room'; END IF;
 SELECT jsonb_build_object('competition',jsonb_build_object('id',e.id,'title',e.title,'description',e.description,'starts_at',e.starts_at,'ends_at',e.ends_at,'status',e.status),
 'teams',jsonb_build_array(
 jsonb_build_object('community_id',a.id,'name',a.name,'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',p.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'is_ready',coalesce(r.is_ready,false)) ORDER BY coalesce(pr.display_name,'Community member')) FROM public.intercommunity_competition_players p LEFT JOIN public.profiles pr ON pr.id=p.user_id LEFT JOIN public.intercommunity_competition_readiness r ON r.competition_id=p.competition_id AND r.user_id=p.user_id WHERE p.competition_id=e.id AND p.community_id=a.id),'[]'::jsonb)),
 jsonb_build_object('community_id',b.id,'name',b.name,'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',p.user_id,'display_name',coalesce(nullif(pr.display_name,''),'Community member'),'is_ready',coalesce(r.is_ready,false)) ORDER BY coalesce(pr.display_name,'Community member')) FROM public.intercommunity_competition_players p LEFT JOIN public.profiles pr ON pr.id=p.user_id LEFT JOIN public.intercommunity_competition_readiness r ON r.competition_id=p.competition_id AND r.user_id=p.user_id WHERE p.competition_id=e.id AND p.community_id=b.id),'[]'::jsonb)),
 'my_community_id',p.community_id,'my_ready',coalesce((SELECT r.is_ready FROM public.intercommunity_competition_readiness r WHERE r.competition_id=e.id AND r.user_id=v_user),false))
 INTO v_result FROM public.intercommunity_competitions e JOIN public.competition_communities a ON a.id=e.community_a_id JOIN public.competition_communities b ON b.id=e.community_b_id JOIN public.intercommunity_competition_players p ON p.competition_id=e.id AND p.user_id=v_user WHERE e.id=p_competition_id AND e.status IN ('accepted','active');
 IF v_result IS NULL THEN RAISE EXCEPTION 'This competition is not available for preparation'; END IF; RETURN v_result;
END $function$;
CREATE OR REPLACE FUNCTION public.set_intercommunity_competition_ready(p_competition_id uuid,p_is_ready boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE v_user uuid:=auth.uid(); v_community uuid;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
 SELECT community_id INTO v_community FROM public.intercommunity_competition_players WHERE competition_id=p_competition_id AND user_id=v_user;
 IF v_community IS NULL THEN RAISE EXCEPTION 'You are not registered for this community competition'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.intercommunity_competitions e WHERE e.id=p_competition_id AND e.status IN ('accepted','active') AND now()<e.ends_at) THEN RAISE EXCEPTION 'This competition is not accepting readiness updates'; END IF;
 INSERT INTO public.intercommunity_competition_readiness(competition_id,user_id,community_id,is_ready,updated_at) VALUES(p_competition_id,v_user,v_community,p_is_ready,now())
 ON CONFLICT(competition_id,user_id) DO UPDATE SET is_ready=excluded.is_ready,updated_at=now(); RETURN true;
END $function$;
GRANT EXECUTE ON FUNCTION public.get_intercommunity_preparation_room(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_intercommunity_competition_ready(uuid,boolean) TO authenticated;