-- Expose Practical Security Health views to signed-in users.
-- Security-invoker keeps the underlying RLS policies effective so users only
-- see practical health data derived from their own simulation attempts.

alter view public.latest_simulation_attempts set (security_invoker = true);
alter view public.simulation_attempt_category_scores set (security_invoker = true);
alter view public.simulation_attempt_skill_scores set (security_invoker = true);

grant select on public.latest_simulation_attempts to authenticated;
grant select on public.simulation_attempt_category_scores to authenticated;
grant select on public.simulation_attempt_skill_scores to authenticated;
