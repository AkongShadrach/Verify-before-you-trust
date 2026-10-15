-- Generic, idempotent achievement evaluator for game-development.
-- Supports stable requirement JSON types; specialist challenge mappings must be
-- configured explicitly in each badge requirement before those badges can unlock.
-- Apply only as part of the reviewed game-development release, not directly to production.

create or replace function public.evaluate_challenge_achievements(
  p_user_id uuid,
  p_earned_at timestamptz default now()
)
returns text[]
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_badge record;
  v_requirement_type text;
  v_requirement_value text;
  v_threshold integer;
  v_progress bigint;
  v_campaign_id uuid;
  v_campaign_complete boolean;
  v_awarded boolean;
  v_awarded_names text[] := array[]::text[];
begin
  if p_user_id is null then
    raise exception 'User ID is required';
  end if;

  for v_badge in
    select b.id, b.name, b.requirement
    from public.challenge_badges b
    where b.active = true
      and not exists (
        select 1
        from public.challenge_user_badges ub
        where ub.user_id = p_user_id
          and ub.badge_id = b.id
      )
    order by b.sort_order, b.slug
  loop
    v_requirement_type := coalesce(v_badge.requirement ->> 'type', '');
    v_requirement_value := coalesce(v_badge.requirement ->> 'value', '');
    v_threshold := case
      when v_requirement_value ~ '^[0-9]+$' then v_requirement_value::integer
      else null
    end;
    v_progress := 0;
    v_awarded := false;

    if v_requirement_type = 'challenge_count' and v_threshold is not null then
      -- Count distinct challenges with completed attempts, not repeated retries.
      select count(distinct a.challenge_id)
        into v_progress
      from public.challenge_attempts a
      where a.user_id = p_user_id
        and a.status = 'completed';

      if v_progress >= v_threshold then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'streak' and v_threshold is not null then
      -- Current streak is maintained by the challenge submission pipeline.
      select coalesce(s.current_streak, 0)
        into v_progress
      from public.challenge_user_stats s
      where s.user_id = p_user_id;

      if coalesce(v_progress, 0) >= v_threshold then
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
        where m.slug = v_requirement_value
          and m.active = true
      )
      into v_campaign_complete;

      if coalesce(v_campaign_complete, false) then
        v_awarded := public.award_challenge_badge_once(p_user_id, v_badge.id, p_earned_at);
      end if;

    elsif v_requirement_type = 'campaign_slug' and v_requirement_value <> '' then
      select c.id
        into v_campaign_id
      from public.challenge_campaigns c
      where c.slug = v_requirement_value
        and c.active = true
      limit 1;

      if v_campaign_id is not null then
        select (
          count(*) > 0
          and count(*) = count(mp.mission_id)
        )
        into v_campaign_complete
        from public.challenge_missions m
        left join public.challenge_mission_progress mp
          on mp.mission_id = m.id
         and mp.user_id = p_user_id
         and mp.status = 'completed'
        where m.campaign_id = v_campaign_id
          and m.active = true;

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
$function$;

revoke all on function public.evaluate_challenge_achievements(uuid, timestamptz) from public;
revoke all on function public.evaluate_challenge_achievements(uuid, timestamptz) from anon;
revoke all on function public.evaluate_challenge_achievements(uuid, timestamptz) from authenticated;
grant execute on function public.evaluate_challenge_achievements(uuid, timestamptz) to service_role;
