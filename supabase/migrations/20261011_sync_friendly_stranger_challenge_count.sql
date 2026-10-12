-- Keep Mission 1's displayed challenge count aligned with its active database challenges.
update public.challenge_missions
set challenge_count = (
  select count(*)::integer
  from public.challenge_definitions
  where mission_id = public.challenge_missions.id
    and active = true
)
where slug = 'the-friendly-stranger';
