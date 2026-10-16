-- READ-ONLY preflight for the Verify Before You Trust achievement reconciliation.
-- Run in Supabase SQL Editor against the intended database before planning any writes.
-- This file contains SELECT statements only; it does not change badges or earned history.

-- 1) Inventory every badge and earned-user count.
select
  b.id,
  b.slug,
  b.name,
  b.category,
  b.active,
  b.requirement,
  b.xp_reward,
  b.sort_order,
  count(distinct ub.user_id)::integer as earned_user_count,
  count(ub.user_id)::integer as earned_row_count
from public.challenge_badges b
left join public.challenge_user_badges ub on ub.badge_id = b.id
group by b.id, b.slug, b.name, b.category, b.active, b.requirement, b.xp_reward, b.sort_order
order by b.active desc, b.sort_order, b.slug;

-- 2) Check duplicate display names (including inactive rows).
select lower(trim(name)) as normalized_name, count(*) as row_count,
       array_agg(slug order by slug) as slugs
from public.challenge_badges
group by lower(trim(name))
having count(*) > 1
order by normalized_name;

-- 3) Check duplicate slugs (the unique constraint should normally prevent these).
select slug, count(*) as row_count
from public.challenge_badges
group by slug
having count(*) > 1
order by slug;

-- 4) Count active definitions by category and in total.
select category, count(*)::integer as active_count
from public.challenge_badges
where active = true
group by category
order by category;

select count(*)::integer as active_badge_total
from public.challenge_badges
where active = true;

-- 5) Find active badges whose requirement type is not handled by the evaluator.
-- Keep this list for review; unknown types currently do not award.
select b.slug, b.name, b.requirement ->> 'type' as requirement_type, b.requirement
from public.challenge_badges b
where b.active = true
  and coalesce(b.requirement ->> 'type', '') not in (
    'challenge_count',
    'correct_challenges',
    'challenge_slugs_correct_count',
    'streak',
    'mission_count',
    'campaign_completion',
    'category_correct_count',
    'topic_correct_count',
    'mission_slug',
    'campaign_slug'
  )
order by b.sort_order, b.slug;

-- 6) Check all explicitly mapped challenge slugs in active badge definitions.
-- This checks existence/active status only, not scenario quality or answer keys.
select b.slug as badge_slug,
       mapped.challenge_slug,
       count(d.id)::integer as matching_definition_count,
       coalesce(bool_or(d.active), false) as has_active_definition
from public.challenge_badges b
cross join lateral jsonb_array_elements_text(
  case
    when jsonb_typeof(b.requirement -> 'challenge_slugs') = 'array'
      then b.requirement -> 'challenge_slugs'
    else '[]'::jsonb
  end
) as mapped(challenge_slug)
left join public.challenge_definitions d on d.slug = mapped.challenge_slug
where b.active = true
group by b.slug, mapped.challenge_slug
having count(d.id) = 0 or not coalesce(bool_or(d.active), false)
order by b.slug, mapped.challenge_slug;
