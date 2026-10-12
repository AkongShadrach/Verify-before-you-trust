-- Keep public scenario statistics aligned with the active scenario library
-- plus active game challenges that are not already represented by a
-- simulation_scenarios record. Challenges linked through scenario_id are
-- treated as variations of an existing library scenario to avoid double-counting.

CREATE OR REPLACE FUNCTION public.get_public_statistics()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  result jsonb;
BEGIN
  SELECT jsonb_build_object(
    'assessments', (SELECT count(*) FROM public.security_assessments),
    'simulations', (SELECT count(*) FROM public.simulation_attempts),
    'lessons', (SELECT count(*) FROM public.knowledge_articles WHERE published = true),
    'scenarios', (
      (SELECT count(*) FROM public.simulation_scenarios WHERE active = true)
      +
      (SELECT count(*) FROM public.challenge_definitions
       WHERE active = true AND scenario_id IS NULL)
    ),
    'scam_analyses', (SELECT count(*) FROM public.scam_analyses),
    'incidents', (SELECT count(*) FROM public.incidents WHERE published = true),
    'consultations', (SELECT count(*) FROM public.consultation_requests)
  ) INTO result;

  RETURN result;
END;
$function$;
