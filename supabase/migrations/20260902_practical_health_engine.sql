-- Practical Health engine
-- Keeps scenario-level answers as the source of truth and exposes
-- normalized category/skill performance for the Security Hub.

create or replace view public.simulation_attempt_category_scores as
select
  a.attempt_id,
  s.practical_category,
  count(*)::integer as scenarios_answered,
  sum(case when a.points > 0 then 1 else 0 end)::integer as correct_answers,
  round(
    100.0 * sum(case when a.points > 0 then 1 else 0 end)::numeric / nullif(count(*), 0),
    0
  )::integer as score
from public.simulation_answers a
join public.simulation_scenarios s on s.id = a.scenario_id
group by a.attempt_id, s.practical_category;

create or replace view public.simulation_attempt_skill_scores as
select
  a.attempt_id,
  skill.value as skill,
  count(*)::integer as scenarios_answered,
  sum(case when a.points > 0 then 1 else 0 end)::integer as correct_answers,
  round(
    100.0 * sum(case when a.points > 0 then 1 else 0 end)::numeric / nullif(count(*), 0),
    0
  )::integer as score
from public.simulation_answers a
join public.simulation_scenarios s on s.id = a.scenario_id
cross join lateral jsonb_array_elements_text(
  case
    when jsonb_typeof(s.skills) = 'array' then s.skills
    else '[]'::jsonb
  end
) as skill(value)
group by a.attempt_id, skill.value;

-- Latest completed practical attempt for each user.
create or replace view public.latest_simulation_attempts as
select distinct on (user_id)
  id,
  user_id,
  score,
  completed_at,
  created_at
from public.simulation_attempts
where completed_at is not null
order by user_id, completed_at desc;
