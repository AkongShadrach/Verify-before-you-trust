-- SAFETY REVISION: do not repurpose historical earned achievements.
-- This migration intentionally renames only the existing Campaign 01 completion
-- badge to Season Conqueror, because its original requirement already represents
-- completion of "The Art of Deception". All other legacy names/slugs remain intact
-- until a migration plan can preserve the meaning of historical unlocks.
--
-- The 30-name target is NOT yet fully reconciled by this migration. New specialist
-- definitions and their provisional trigger mappings still require review. Do not
-- treat this migration as approval of the complete 30-achievement release.
--
-- Existing row IDs and challenge_user_badges foreign keys are preserved.

begin;

update public.challenge_badges
set name = 'Season Conqueror',
    slug = 'season-conqueror',
    category = 'season_mission_completion'
where id = '7e5b8d44-4579-41e0-8d0a-5078f82d24b0'::uuid
  and requirement ->> 'type' = 'campaign_slug'
  and requirement ->> 'value' = 'the-art-of-deception'
  and (name <> 'Season Conqueror'
       or slug <> 'season-conqueror'
       or category <> 'season_mission_completion');

commit;
