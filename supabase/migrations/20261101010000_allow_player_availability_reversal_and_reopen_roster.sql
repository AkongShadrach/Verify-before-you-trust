CREATE OR REPLACE FUNCTION public.respond_intercommunity_player_confirmation(
    p_competition_id uuid,
    p_confirmed boolean
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_uid uuid := auth.uid();
    v_community uuid;
    v_status text;
    v_roster_id uuid;
    v_roster_status text;
    v_comp_status text;
    v_start timestamptz;
    v_workflow text;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Sign in first';
    END IF;
    IF p_competition_id IS NULL OR p_confirmed IS NULL THEN
        RAISE EXCEPTION 'Competition and availability response are required';
    END IF;

    SELECT status, starts_at, workflow_status
    INTO v_comp_status, v_start, v_workflow
    FROM public.intercommunity_competitions
    WHERE id = p_competition_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Competition not found';
    END IF;
    IF v_comp_status <> 'accepted' OR v_start <= now()
       OR v_workflow IN ('lineup_locked', 'scheduled', 'completed', 'cancelled') THEN
        RAISE EXCEPTION 'Player confirmation is closed';
    END IF;

    SELECT rm.community_id, pc.confirmation_status
    INTO v_community, v_status
    FROM public.intercommunity_competition_roster_members rm
    JOIN public.intercommunity_player_confirmations pc
      ON pc.competition_id = rm.competition_id
     AND pc.user_id = rm.user_id
    WHERE rm.competition_id = p_competition_id
      AND rm.user_id = v_uid
    FOR UPDATE OF pc;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'You are not a selected representative';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM public.intercommunity_lineup_approvals
        WHERE competition_id = p_competition_id
          AND approval_status = 'approved'
    ) THEN
        RAISE EXCEPTION 'Final lineup approval has started. Contact your community admin before changing availability.';
    END IF;

    SELECT id, roster_status
    INTO v_roster_id, v_roster_status
    FROM public.intercommunity_competition_rosters
    WHERE competition_id = p_competition_id
      AND community_id = v_community
    FOR UPDATE;

    IF v_roster_id IS NULL OR v_roster_status NOT IN ('submitted', 'draft') THEN
        RAISE EXCEPTION 'Your community roster is no longer editable';
    END IF;

    UPDATE public.intercommunity_player_confirmations
    SET confirmation_status = CASE WHEN p_confirmed THEN 'confirmed' ELSE 'unavailable' END,
        responded_at = now(),
        updated_at = now()
    WHERE competition_id = p_competition_id
      AND user_id = v_uid;

    IF NOT p_confirmed THEN
        UPDATE public.intercommunity_competition_rosters
        SET roster_status = 'draft',
            submitted_by = NULL,
            submitted_at = NULL,
            updated_at = now()
        WHERE id = v_roster_id
          AND roster_status = 'submitted';

        DELETE FROM public.intercommunity_lineup_approvals
        WHERE competition_id = p_competition_id;

        UPDATE public.intercommunity_competitions
        SET workflow_status = 'roster_selection'
        WHERE id = p_competition_id
          AND workflow_status IN ('rosters_submitted', 'player_confirmation', 'lineup_approval');
    END IF;

    INSERT INTO public.user_notifications (
        user_id, type, title, body, data, dedupe_key
    )
    SELECT
        m.user_id,
        'intercommunity_player_response',
        CASE WHEN p_confirmed THEN 'Representative confirmed' ELSE 'Representative unavailable' END,
        CASE
            WHEN p_confirmed THEN 'A selected representative has confirmed or reconfirmed participation.'
            ELSE 'A selected representative is unavailable. Your community roster has been reopened so an admin can arrange a replacement.'
        END,
        jsonb_build_object(
            'competition_id', p_competition_id,
            'community_id', v_community,
            'player_id', v_uid,
            'confirmation_status', CASE WHEN p_confirmed THEN 'confirmed' ELSE 'unavailable' END,
            'href', '/competition/communities/intercommunity/room/' || p_competition_id::text
        ),
        'player_response:' || p_competition_id::text || ':' || v_uid::text || ':' || m.user_id::text || ':' || CASE WHEN p_confirmed THEN 'confirmed:' ELSE 'unavailable:' END || clock_timestamp()::text
    FROM public.competition_community_members m
    WHERE m.community_id = v_community
      AND m.role IN ('owner', 'admin');

    RETURN TRUE;
END;
$function$;