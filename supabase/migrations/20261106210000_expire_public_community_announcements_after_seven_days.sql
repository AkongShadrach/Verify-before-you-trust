CREATE OR REPLACE FUNCTION public.get_public_community_competition_announcements(p_limit integer DEFAULT 8)
RETURNS TABLE(
  competition_id uuid,
  competition_title text,
  competition_description text,
  community_name text,
  competition_type text,
  starts_at timestamp with time zone,
  ends_at timestamp with time zone,
  competition_status text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT
    x.id,
    x.title,
    x.description,
    x.community_name,
    x.competition_type,
    x.starts_at,
    x.ends_at,
    CASE
      WHEN x.stored_status = 'cancelled' THEN 'cancelled'
      WHEN now() < x.starts_at THEN 'upcoming'
      WHEN now() <= x.ends_at THEN 'live'
      ELSE 'completed'
    END
  FROM (
    SELECT
      e.id,
      e.title,
      coalesce(e.description, '') AS description,
      c.name AS community_name,
      'community'::text AS competition_type,
      e.starts_at,
      e.ends_at,
      e.status AS stored_status
    FROM public.competition_community_events e
    JOIN public.competition_communities c ON c.id = e.community_id
    WHERE c.discovery_visibility = 'discoverable'
      AND e.status <> 'cancelled'

    UNION ALL

    SELECT
      i.id,
      i.title,
      coalesce(i.description, ''),
      concat(ca.name, ' vs ', cb.name),
      'inter-community'::text,
      i.starts_at,
      i.ends_at,
      i.status
    FROM public.intercommunity_competitions i
    JOIN public.competition_communities ca ON ca.id = i.community_a_id
    JOIN public.competition_communities cb ON cb.id = i.community_b_id
    JOIN public.competition_community_connections cc
      ON cc.status = 'approved'
      AND (
        (cc.community_a_id = i.community_a_id AND cc.community_b_id = i.community_b_id)
        OR
        (cc.community_a_id = i.community_b_id AND cc.community_b_id = i.community_a_id)
      )
    WHERE i.status IN ('accepted', 'active', 'completed')
      AND ca.discovery_visibility = 'discoverable'
      AND cb.discovery_visibility = 'discoverable'
  ) x
  WHERE now() <= x.ends_at + interval '7 days'
    AND NOT EXISTS (
      SELECT 1
      FROM public.admin_hidden_competitions h
      WHERE h.competition_id = x.id
        AND h.competition_type = x.competition_type
    )
  ORDER BY
    CASE
      WHEN now() BETWEEN x.starts_at AND x.ends_at THEN 0
      WHEN x.starts_at > now() THEN 1
      ELSE 2
    END,
    x.starts_at DESC
  LIMIT greatest(1, least(coalesce(p_limit, 8), 12));
$function$;
