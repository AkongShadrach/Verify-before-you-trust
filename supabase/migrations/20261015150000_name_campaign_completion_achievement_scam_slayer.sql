-- Keep achievement names unique: Scam Slayer belongs to the Scam Detection category.
-- Rename the Campaign 01 completion achievement to Season Conqueror.
-- Trust Guardian as a player rank is separate and is not modified here.
-- Do not reference updated_at: challenge_badges does not have that column.
update public.challenge_badges
set name = 'Season Conqueror',
    slug = 'season-conqueror'
where category = 'campaign'
  and description ilike '%complete all five missions in Campaign 01%'
  and (name <> 'Season Conqueror' or slug <> 'season-conqueror');
