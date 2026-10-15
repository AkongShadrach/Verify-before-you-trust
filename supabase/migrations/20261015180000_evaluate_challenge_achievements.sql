-- Evaluate the new achievement requirements from persisted gameplay data and
-- award each matching badge through the idempotent XP+badge RPC.
create or replace function public.evaluate_challenge_achievements(
  p_user_id uuid,
  p_earned_at timestamptz default now()
)
returns text[]
language plpgsql
security definer
set search_path = public
as $$
declare
  v_badge record;
  v_value integer;
  v_count integer;
  v_awarded text[] := array[]::text[];
  v_rewarded boolean;
  v_distinct_challenges integer;
  v_correct_challenges integer;
  v_mission_count integer;
  v_max_streak integer;
begin
  if p_user_id is null then return v_awarded; end if;

  select count(distinct a.challenge_id)::integer
    into v_distinct_challenges
    from public.challenge_attempts a
   where a.user_id = p_user_id and a.status = 'completed';

  select count(distinct a.challenge_id)::integer
    into v_correct_challenges
    from public.challenge_attempts a
   where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true;

  select count(*)::integer into v_mission_count
    from public.challenge_mission_progress p
   where p.user_id = p_user_id and p.status = 'completed';

  -- Consecutive-day streak calculated in UTC, consistent with server-side
  -- fallback behavior; client-selected timezone streaks are still awarded by route.
  with active_days as (
    select distinct (a.completed_at at time zone 'UTC')::date as day
      from public.challenge_attempts a
     where a.user_id = p_user_id
       and a.status = 'completed'
       and a.completed_at is not null
  ), groups as (
    select day, day - (row_number() over (order by day))::integer as grp
      from active_days
  )
  select coalesce(max(n), 0)::integer into v_max_streak
    from (select count(*)::integer as n from groups group by grp) streaks;

  for v_badge in
    select b.id, b.slug, b.name, b.category, b.requirement
      from public.challenge_badges b
     where b.active = true
       and b.slug not in ('first-verification','seven-day-defender','three-day-defender',
                          'friendly-stranger','urgency-defender','phishing-spotter',
                          'bank-impersonation-defender','otp-guardian','trust-guardian',
                          'scam-slayer')
       and not exists (
         select 1 from public.challenge_user_badges ub
          where ub.user_id = p_user_id and ub.badge_id = b.id
       )
  loop
    v_value := greatest(1, coalesce((v_badge.requirement->>'value')::integer, 1));
    v_count := 0;

    case v_badge.requirement->>'type'
      when 'challenge_count' then
        v_count := v_distinct_challenges;
      when 'correct_challenges' then
        v_count := v_correct_challenges;
      when 'streak' then
        v_count := v_max_streak;
      when 'mission_count' then
        v_count := v_mission_count;
      when 'campaign_completion' then
        select count(*)::integer into v_count
          from public.challenge_campaigns c
         where c.active = true
           and exists (
             select 1 from public.challenge_missions m
              where m.campaign_id = c.id and m.active = true
           )
           and not exists (
             select 1 from public.challenge_missions m
              where m.campaign_id = c.id and m.active = true
                and not exists (
                  select 1 from public.challenge_mission_progress p
                   where p.user_id = p_user_id and p.mission_id = m.id and p.status = 'completed'
                )
           );
      when 'category_correct_count' then
        select count(distinct a.challenge_id)::integer into v_count
          from public.challenge_attempts a
          join public.challenge_definitions d on d.id = a.challenge_id
          left join public.security_areas sa on sa.id = d.security_area_id
          left join public.security_topics st on st.id = d.security_topic_id
         where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true
           and (
             (v_badge.requirement->>'category' = 'fraud_prevention'
               and concat_ws(' ', sa.slug, sa.name, st.slug, st.name, d.title, d.description)
                   ~* '(fraud|payment|bank|transfer|impersonat|scam|phish|otp)')
             or
             (v_badge.requirement->>'category' = 'account_security'
               and concat_ws(' ', sa.slug, sa.name, st.slug, st.name, d.title, d.description)
                   ~* '(account|password|authenticat|mfa|device|privacy|crypto|wallet|recovery|security)')
           );
      when 'topic_correct_count' then
        select count(distinct a.challenge_id)::integer into v_count
          from public.challenge_attempts a
          join public.challenge_definitions d on d.id = a.challenge_id
          left join public.security_areas sa on sa.id = d.security_area_id
          left join public.security_topics st on st.id = d.security_topic_id
         where a.user_id = p_user_id and a.status = 'completed' and a.is_correct = true
           and (
             case v_badge.requirement->>'topic'
               when 'phishing' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(phish|suspicious message|email scam)'
               when 'social_engineering' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(social.engineer|manipulat|urgency|stranger)'
               when 'payments' then concat_ws(' ', sa.slug, sa.name, st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(payment|transfer|pos|bank|invoice|wallet)'
               when 'impersonation' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(impersonat|spoof|pretend|fake support|bank agent)'
               when 'evidence_preservation' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(evidence|report|preserv|screenshot|incident)'
               when 'account_recovery' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(recovery|passphrase|seed phrase|backup code)'
               when 'passwords' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(password|passphrase|credential)'
               when 'mfa' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(mfa|multi.factor|two.factor|authenticator|otp)'
               when 'device_security' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(device|phone|laptop|malware|tracking|imei)'
               when 'privacy' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(privacy|personal data|tracking|location|identity)'
               when 'crypto_security' then concat_ws(' ', st.slug, st.name, d.slug, d.title, d.description, d.scenario_text) ~* '(crypto|wallet|blockchain|seed phrase|recovery phrase)'
               else false
             end
           );
      else
        continue;
    end case;

    if v_count >= v_value then
      select public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at)
        into v_rewarded;
      if v_rewarded then
        v_awarded := array_append(v_awarded, v_badge.name);
      end if;
    end if;
  end loop;

  return v_awarded;
end;
$$;

revoke all on function public.evaluate_challenge_achievements(uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.evaluate_challenge_achievements(uuid, timestamptz) to service_role;
