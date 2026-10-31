-- Fix UUID aggregation in intercommunity interest registration.
-- PostgreSQL does not provide min(uuid); aggregate the single eligible
-- community UUID into an array after counting memberships instead.

CREATE OR REPLACE FUNCTION public.register_intercommunity_interest(p_competition_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
    v_uid UUID := auth.uid();
    v_community UUID;
    v_a UUID;
    v_b UUID;
    v_status TEXT;
    v_workflow TEXT;
    v_start TIMESTAMPTZ;
    v_membership_count INTEGER;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Sign in to express interest';
    END IF;

    IF p_competition_id IS NULL THEN
        RAISE EXCEPTION 'Competition ID is required';
    END IF;

    SELECT
        e.community_a_id,
        e.community_b_id,
        e.status,
        e.workflow_status,
        e.starts_at
    INTO
        v_a,
        v_b,
        v_status,
        v_workflow,
        v_start
    FROM public.intercommunity_competitions e
    WHERE e.id = p_competition_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Competition not found';
    END IF;

    IF v_status <> 'accepted'
       OR v_start <= now()
       OR v_workflow <> 'interest_open' THEN
        RAISE EXCEPTION
            'Interest registration is not currently available';
    END IF;

    SELECT
        count(*)::INTEGER,
        (array_agg(m.community_id))[1]
    INTO
        v_membership_count,
        v_community
    FROM public.competition_community_members m
    WHERE m.user_id = v_uid
      AND m.community_id IN (v_a, v_b);

    IF v_membership_count = 0 THEN
        RAISE EXCEPTION
            'You must belong to one of the competing communities';
    END IF;

    IF v_membership_count > 1 THEN
        RAISE EXCEPTION
            'Your membership in both competing communities is ambiguous. Contact a community admin.';
    END IF;

    INSERT INTO public.intercommunity_competition_interest (
        competition_id,
        community_id,
        user_id,
        interest_status,
        expressed_at,
        updated_at
    )
    VALUES (
        p_competition_id,
        v_community,
        v_uid,
        'interested',
        now(),
        now()
    )
    ON CONFLICT (competition_id, user_id)
    DO UPDATE SET
        interest_status = 'interested',
        community_id = EXCLUDED.community_id,
        expressed_at = now(),
        updated_at = now();

    RETURN TRUE;
END;
$function$;
