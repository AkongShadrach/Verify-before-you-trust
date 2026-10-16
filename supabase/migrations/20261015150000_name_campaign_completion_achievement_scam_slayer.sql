-- Keep achievement names unique: Scam Slayer belongs to the Scam Detection category.
-- Rename the existing Campaign 01 completion achievement to Season Conqueror.
-- Target the verified production row by immutable UUID, not a fuzzy description match.
-- Trust Guardian as a player rank is separate and is not modified here.
-- Do not reference updated_at: challenge_badges does not have that column.
update public.challenge_badges
set name = 'Season Conqueror',
    slug = 'season-conqueror'
where id = '7e5b8d44-4579-41e0-8d0a-5078f82d24b0'::uuid
  and category = 'campaign'
  and requirement ->> 'type' = 'campaign_slug'
  and requirement ->> 'value' = 'the-art-of-deception'
  and (name <> 'Season Conqueror' or slug <> 'season-conqueror');
