-- Keep achievement titles distinct from player rank/level names.
-- The Trust Guardian achievement represents completing Campaign 01; Trust Guardian is also a player rank.
update public.challenge_badges
set name = 'Deception Campaign Finisher',
    updated_at = now()
where name = 'Trust Guardian'
  and description ilike '%complete all five missions in Campaign 01%';

-- Guard against accidentally renaming unrelated badge rows; the predicate above targets the
-- campaign-completion achievement only. Existing earned badge links remain intact because IDs do not change.
