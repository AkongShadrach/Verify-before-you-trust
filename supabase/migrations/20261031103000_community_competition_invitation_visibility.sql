CREATE OR REPLACE FUNCTION public.get_my_intercommunity_competitions()
RETURNS TABLE(
  competition_id uuid,
  my_community_id uuid,
  my_community_name text,
  opponent_community_id uuid,
  opponent_community_name text,
  title text,
  description text,
  starts_at timestamptz,
  ends_at timestamptz,
  status text,
  created_by_me boolean,
  my_community_xp bigint,
  opponent_xp bigint
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Sign in to view inter-community competitions';
  END IF;
  RETURN QUERY
  SELECT
    e.id::uuid, m.community_id::uuid, mc.name::text,
    (CASE WHEN m.community_id = e.community_a_id THEN e.community_b_id ELSE e.community_a_id END)::uuid,
    oc.name::text, e.title::text, e.description::text,
    e.starts_at::timestamptz, e.ends_at::timestamptz,
    (CASE
      WHEN e.status IN ('declined','cancelled') THEN e.status
      WHEN e.status = 'pending' THEN 'pending'
      WHEN now() < e.starts_at THEN 'accepted'
      WHEN now() < e.ends_at THEN 'active'
      ELSE 'completed'
    END)::text,
    (m.community_id = e.community_a_id)::boolean,
    coalesce((
      SELECT sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp::bigint,0::bigint))::bigint
      FROM public.intercommunity_competition_players p
      LEFT JOIN public.challenge_user_stats s ON s.user_id=p.user_id
      WHERE p.competition_id=e.id AND p.community_id=m.community_id
    ),0)::bigint,
    coalesce((
      SELECT sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp::bigint,0::bigint))::bigint
      FROM public.intercommunity_competition_players p
      LEFT JOIN public.challenge_user_stats s ON s.user_id=p.user_id
      WHERE p.competition_id=e.id AND p.community_id<>m.community_id
    ),0)::bigint
  FROM public.intercommunity_competitions e
  JOIN public.competition_community_members m
    ON m.community_id IN (e.community_a_id,e.community_b_id) AND m.user_id=auth.uid()
  JOIN public.competition_communities mc ON mc.id=m.community_id
  JOIN public.competition_communities oc
    ON oc.id=CASE WHEN m.community_id=e.community_a_id THEN e.community_b_id ELSE e.community_a_id END
  ORDER BY e.created_at DESC;
END;
$function$;