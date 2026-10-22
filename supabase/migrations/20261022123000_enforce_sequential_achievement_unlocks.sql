CREATE OR REPLACE FUNCTION public.evaluate_challenge_achievements(p_user_id uuid, p_earned_at timestamp with time zone DEFAULT now())
 RETURNS text[]
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_badge record;
  v_requirement_type text;
  v_requirement_value text;
  v_threshold integer;
  v_progress bigint;
  v_total_completed integer := 0;
  v_correct_challenges integer := 0;
  v_mission_count integer := 0;
  v_current_streak integer := 0;
  v_count integer := 0;
  v_expected_count integer := 0;
  v_campaign_id uuid;
  v_campaign_complete boolean;
  v_awarded boolean;
  v_awarded_names text[] := array[]::text[];
begin
  if p_user_id is null then
    raise exception 'User ID is required';
  end if;

  select count(distinct a.challenge_id)::integer
    into v_total_completed
  from public.challenge_attempts a
  where a.user_id = p_user_id and a.status = 'completed';

  select count(distinct a.challenge_id)::integer
    into v_correct_challenges
  from public.challenge_attempts a
  where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true;

  select count(*)::integer
    into v_mission_count
  from public.challenge_mission_progress mp
  where mp.user_id = p_user_id and mp.status = 'completed';

  select coalesce(s.current_streak, 0)::integer
    into v_current_streak
  from public.challenge_user_stats s
  where s.user_id = p_user_id;

  v_current_streak := coalesce(v_current_streak, 0);

  for v_badge in
    select b.id, b.name, b.requirement
    from public.challenge_badges b
    where b.active = true
      and not exists (
        select 1 from public.challenge_user_badges ub
        where ub.user_id = p_user_id and ub.badge_id = b.id
      )
    order by b.sort_order, b.slug
    limit 1
  loop
    v_requirement_type := coalesce(v_badge.requirement ->> 'type', '');
    v_requirement_value := coalesce(v_badge.requirement ->> 'value', '');
    v_threshold := case
      when v_requirement_value ~ '^[0-9]+$' then v_requirement_value::integer
      else null
    end;
    v_progress := 0;
    v_count := 0;
    v_expected_count := 0;
    v_awarded := false;

    if v_requirement_type = 'challenge_count' and v_threshold is not null then
      if v_total_completed >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'correct_challenges' and v_threshold is not null then
      if v_correct_challenges >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'challenge_slugs_correct_count' and v_threshold is not null
      and jsonb_typeof(v_badge.requirement -> 'challenge_slugs') = 'array' then
      select count(distinct a.challenge_id)::integer into v_count
      from public.challenge_attempts a
      join public.challenge_definitions d on d.id = a.challenge_id
      where a.user_id = p_user_id
        and a.status = 'completed'
        and a.is_correct = true
        and d.slug in (
          select jsonb_array_elements_text(v_badge.requirement -> 'challenge_slugs')
        );

      if v_count >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'streak' and v_threshold is not null then
      if v_current_streak >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'mission_count' and v_threshold is not null then
      if v_mission_count >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'campaign_completion' then
      null;

    elsif v_requirement_type = 'category_correct_count' and v_threshold is not null then
      select count(distinct a.challenge_id)::integer into v_count
      from public.challenge_attempts a
      join public.challenge_definitions d on d.id = a.challenge_id
      left join public.security_areas sa on sa.id = d.security_area_id
      left join public.security_topics st on st.id = d.security_topic_id
      where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true
        and (
          (v_badge.requirement->>'category' = 'fraud_prevention'
            and concat_ws(' ', sa.slug, sa.name, st.slug, st.name)
                ~* '(fraud|payment|bank|transfer|impersonat|scam|phish|otp|transaction|wallet)')
          or
          (v_badge.requirement->>'category' = 'account_security'
            and concat_ws(' ', sa.slug, sa.name, st.slug, st.name)
                ~* '(account|password|authenticat|mfa|device|privacy|crypto|wallet|recovery|security|credential|session)')
        );

      if v_count >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'topic_correct_count' and v_threshold is not null then
      select count(distinct a.challenge_id)::integer into v_count
      from public.challenge_attempts a
      join public.challenge_definitions d on d.id = a.challenge_id
      left join public.security_areas sa on sa.id = d.security_area_id
      left join public.security_topics st on st.id = d.security_topic_id
      where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true
        and (
          case v_badge.requirement->>'topic'
            when 'phishing' then st.slug in ('phishing','crypto-phishing')
            when 'social_engineering' then st.slug in ('social-engineering','urgency-pressure','fake-support')
            when 'payments' then st.slug in ('payment-verification','transfer-safety','pos-safety','banking-scams','payment-evidence','marketplace-payments','payment-fraud','supplier-vendor-payment-verification','payment-controls','invoice-supplier-fraud')
            when 'impersonation' then st.slug in ('impersonation','fake-support','identity-verification','sensitive-identity-requests')
            when 'evidence_preservation' then st.slug in ('payment-evidence','evidence-preservation','reporting-escalation','first-response')
            when 'account_recovery' then st.slug in ('account-recovery','account-data-recovery','backups-data-recovery','recovery-phrases-private-keys')
            when 'passwords' then st.slug in ('password-credential-security')
            when 'mfa' then st.slug in ('mfa-authentication','otp-authentication-secrets','business-mfa')
            when 'device_security' then sa.slug = 'device-mobile-security'
            when 'privacy' then sa.slug = 'privacy-personal-data'
            when 'crypto_security' then sa.slug = 'crypto-digital-asset-security'
            else false
          end
        );

      if v_count >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'mission_slugs_all'
      and jsonb_typeof(v_badge.requirement -> 'mission_slugs') = 'array' then
      select count(distinct configured.slug)::integer
        into v_expected_count
      from jsonb_array_elements_text(v_badge.requirement -> 'mission_slugs') as configured(slug);

      select count(distinct m.slug)::integer
        into v_count
      from public.challenge_missions m
      join public.challenge_mission_progress mp
        on mp.mission_id = m.id
       and mp.user_id = p_user_id
       and mp.status = 'completed'
      where m.active = true
        and m.slug in (
          select jsonb_array_elements_text(v_badge.requirement -> 'mission_slugs')
        );

      if v_expected_count > 0 and v_count = v_expected_count then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'challenge_slugs_completed_all'
      and jsonb_typeof(v_badge.requirement -> 'challenge_slugs') = 'array' then
      select count(distinct configured.slug)::integer
        into v_expected_count
      from jsonb_array_elements_text(v_badge.requirement -> 'challenge_slugs') as configured(slug);

      select count(distinct d.slug)::integer
        into v_count
      from public.challenge_attempts a
      join public.challenge_definitions d on d.id = a.challenge_id
      where a.user_id = p_user_id
        and a.status = 'completed'
        and d.active = true
        and d.slug in (
          select jsonb_array_elements_text(v_badge.requirement -> 'challenge_slugs')
        );

      if v_expected_count > 0 and v_count = v_expected_count then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'mission_slug' and v_requirement_value <> '' then
      select exists (
        select 1
        from public.challenge_missions m
        join public.challenge_mission_progress mp
          on mp.mission_id = m.id
         and mp.user_id = p_user_id
         and mp.status = 'completed'
        where m.slug = v_requirement_value and m.active = true
      ) into v_campaign_complete;

      if coalesce(v_campaign_complete, false) then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'campaign_slug' and v_requirement_value <> '' then
      select c.id into v_campaign_id
      from public.challenge_campaigns c
      where c.slug = v_requirement_value and c.active = true
      limit 1;

      if v_campaign_id is not null then
        select (count(*) > 0 and count(*) = count(mp.mission_id))
          into v_campaign_complete
        from public.challenge_missions m
        left join public.challenge_mission_progress mp
          on mp.mission_id = m.id
         and mp.user_id = p_user_id
         and mp.status = 'completed'
        where m.campaign_id = v_campaign_id and m.active = true;

        if coalesce(v_campaign_complete, false) then
          v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
        end if;
      end if;
    end if;

    if v_awarded then
      v_awarded_names := array_append(v_awarded_names, v_badge.name);
    end if;
  end loop;

  return v_awarded_names;
end;
$function$
;
REVOKE ALL ON FUNCTION public.evaluate_challenge_achievements(uuid,timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.evaluate_challenge_achievements(uuid,timestamptz) TO service_role;