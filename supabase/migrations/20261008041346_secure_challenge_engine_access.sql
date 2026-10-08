-- Secure challenge content and make scoring server-authoritative.

revoke all on table public.challenge_definitions from anon, authenticated;
grant select (
  id, slug, title, description, challenge_type, difficulty,
  security_area_id, security_topic_id, security_skill_id,
  scenario_text, options, base_xp, bonus_xp, region, active,
  sort_order, created_at, updated_at, mission_id, mission_order,
  time_limit_seconds
) on table public.challenge_definitions to anon, authenticated;

revoke all on table public.challenge_attempts from anon, authenticated;
grant select on table public.challenge_attempts to authenticated;

revoke all on table public.challenge_answers from anon, authenticated;
grant select on table public.challenge_answers to authenticated;

revoke all on table public.challenge_user_stats from anon, authenticated;
grant select on table public.challenge_user_stats to authenticated;

revoke all on table public.challenge_user_badges from anon, authenticated;
grant select on table public.challenge_user_badges to authenticated;

revoke all on table public.challenge_mission_progress from anon, authenticated;
grant select on table public.challenge_mission_progress to authenticated;

create unique index if not exists challenge_attempts_one_completed_per_user
  on public.challenge_attempts (user_id, challenge_id)
  where status = 'completed';
