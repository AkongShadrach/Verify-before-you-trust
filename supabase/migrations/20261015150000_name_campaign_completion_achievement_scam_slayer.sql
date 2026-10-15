-- Use the approved campaign-completion achievement name without changing the Level 7 rank.
-- Match by campaign description so this remains safe whether the prior rename migration ran or not.
update public.challenge_badges
set name = 'Scam Slayer',
    slug = 'scam-slayer',
    updated_at = now()
where category = 'campaign'
  and description ilike '%complete all five missions in Campaign 01%'
  and (name <> 'Scam Slayer' or slug <> 'scam-slayer');
