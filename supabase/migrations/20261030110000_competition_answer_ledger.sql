-- Isolated, server-authoritative answer ledger for individual competitions.
-- Competitive answers never write to normal challenge_attempts or award normal XP.

create table if not exists public.competition_challenge_attempts (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.competition_matches(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  challenge_id uuid not null references public.challenge_definitions(id) on delete restrict,
  selected_choice_index integer not null check (selected_choice_index >= 0),
  is_correct boolean not null,
  points integer not null default 0 check (points >= 0),
  answered_at timestamptz not null default now(),
  constraint competition_attempts_one_answer_per_challenge
    unique (match_id, user_id, challenge_id)
);

alter table public.competition_challenge_attempts enable row level security;
revoke all on table public.competition_challenge_attempts from public, anon, authenticated;

create index if not exists competition_attempts_match_user_idx
  on public.competition_challenge_attempts(match_id, user_id, answered_at);

create index if not exists competition_attempts_match_score_idx
  on public.competition_challenge_attempts(match_id, user_id, points);

-- Participant-scoped score summary. Challenge answers remain private; only
-- aggregate score and answer count are returned to the two players.
create or replace function public.get_competition_match_scores(p_match_id uuid)
returns table (
  user_id uuid,
  total_points bigint,
  correct_answers bigint,
  answered_challenges bigint
)
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null or not exists (
    select 1 from public.competition_matches m
    where m.id = p_match_id
      and auth.uid() in (m.player_one_id, m.player_two_id)
  ) then
    raise exception 'Competition not found';
  end if;

  return query
  select participant.user_id,
    coalesce(sum(a.points), 0)::bigint,
    count(*) filter (where a.is_correct)::bigint,
    count(a.id)::bigint
  from (
    select m.player_one_id as user_id from public.competition_matches m where m.id = p_match_id
    union all
    select m.player_two_id as user_id from public.competition_matches m where m.id = p_match_id
  ) participant
  left join public.competition_challenge_attempts a
    on a.match_id = p_match_id and a.user_id = participant.user_id
  group by participant.user_id;
end;
$function$;

revoke all on function public.get_competition_match_scores(uuid) from public, anon;
grant execute on function public.get_competition_match_scores(uuid) to authenticated;
