-- Public leaderboard endpoint exposes only fields intended for competition display.
-- SECURITY DEFINER is tightly scoped to this read-only function with a fixed search_path.
create or replace function public.get_competition_leaderboard(p_limit integer default 50)
returns table (
  user_id uuid,
  total_xp bigint,
  level integer,
  current_streak integer,
  display_name text,
  username text
)
language sql
stable
security definer
set search_path = ''
as $$
  select s.user_id,
         s.total_xp,
         s.level,
         s.current_streak,
         p.display_name,
         p.username
  from public.challenge_user_stats as s
  left join public.profiles as p on p.id = s.user_id
  order by s.total_xp desc, s.updated_at asc, s.user_id asc
  limit greatest(1, least(coalesce(p_limit, 50), 50));
$$;

revoke all on function public.get_competition_leaderboard(integer) from public;
grant execute on function public.get_competition_leaderboard(integer) to anon, authenticated;
