CREATE OR REPLACE FUNCTION public.is_intercommunity_competition_admin(p_competition_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT COALESCE(
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.intercommunity_competitions AS c
      JOIN public.competition_community_members AS m
        ON m.community_id IN (c.community_a_id, c.community_b_id)
      WHERE c.id = p_competition_id
        AND c.status = 'accepted'
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    ),
    false
  );
$function$;

REVOKE ALL ON FUNCTION public.is_intercommunity_competition_admin(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_intercommunity_competition_admin(uuid) FROM anon;
GRANT EXECUTE ON FUNCTION public.is_intercommunity_competition_admin(uuid) TO authenticated;
