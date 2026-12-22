alter table public.cybertrust_pi_competition_matches
  add column if not exists challenge_path_id uuid references public.competition_challenge_paths(id) on delete restrict;

create index if not exists cybertrust_pi_match_challenge_path_idx
  on public.cybertrust_pi_competition_matches(challenge_path_id);

comment on column public.cybertrust_pi_competition_matches.challenge_path_id
  is 'Challenge path selected by the invitation organiser before either player can become ready.';
