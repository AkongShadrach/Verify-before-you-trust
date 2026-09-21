-- Keep simulation result history intact while exposing the master security area.
drop view if exists public.simulation_attempt_category_scores;

create view public.simulation_attempt_category_scores as
select
  a.attempt_id,
  coalesce(sa.name, 'Uncategorized') as security_area,
  coalesce(sa.name, 'Uncategorized') as practical_category,
  count(*)::integer as scenarios_answered,
  sum(case when a.points > 0 then 1 else 0 end)::integer as correct_answers,
  round(
    (
      100.0 * sum(case when a.points > 0 then 1 else 0 end)::numeric
    ) / nullif(count(*), 0)::numeric,
    0
  )::integer as score
from public.simulation_answers a
join public.simulation_scenarios s on s.id = a.scenario_id
left join public.security_areas sa on sa.id = s.security_area_id
group by a.attempt_id, sa.name;

grant select on public.simulation_attempt_category_scores to anon, authenticated;
