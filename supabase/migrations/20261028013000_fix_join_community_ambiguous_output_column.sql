CREATE OR REPLACE FUNCTION public.join_competition_community(p_join_code text)
RETURNS TABLE(community_id uuid, community_name text, member_count bigint)
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_community public.competition_communities%rowtype;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Sign in to join a community'; END IF;
  SELECT c.* INTO v_community
  FROM public.competition_communities AS c
  WHERE c.join_code = upper(trim(coalesce(p_join_code, '')));
  IF NOT FOUND THEN RAISE EXCEPTION 'That community code was not found'; END IF;

  IF EXISTS (
    SELECT 1 FROM public.competition_community_members AS existing_member
    WHERE existing_member.community_id = v_community.id
      AND existing_member.user_id = v_uid
  ) THEN
    RAISE EXCEPTION 'You are already a member of this community';
  END IF;

  INSERT INTO public.competition_community_members (community_id, user_id, role)
  VALUES (v_community.id, v_uid, 'member')
  ON CONFLICT ON CONSTRAINT competition_community_members_pkey DO NOTHING;

  RETURN QUERY
  SELECT v_community.id, v_community.name,
    (SELECT count(*) FROM public.competition_community_members AS m WHERE m.community_id = v_community.id);
END;
$function$;
