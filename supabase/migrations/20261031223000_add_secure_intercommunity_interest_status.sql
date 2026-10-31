CREATE OR REPLACE FUNCTION public.get_my_intercommunity_interest_status(p_competition_id uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT COALESCE((
    SELECT i.interest_status
    FROM public.intercommunity_competition_interest AS i
    JOIN public.intercommunity_competitions AS c
      ON c.id = i.competition_id
     AND i.community_id IN (c.community_a_id, c.community_b_id)
    JOIN public.competition_community_members AS m
      ON m.community_id = i.community_id
     AND m.user_id = auth.uid()
    WHERE i.competition_id = p_competition_id
      AND i.user_id = auth.uid()
    LIMIT 1
  ), 'none');
$function$;

REVOKE ALL ON FUNCTION public.get_my_intercommunity_interest_status(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_my_intercommunity_interest_status(uuid) FROM anon;
GRANT EXECUTE ON FUNCTION public.get_my_intercommunity_interest_status(uuid) TO authenticated;
