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
    'campaign_slug',
    'challenge_slugs_completed_all',
    'mission_slugs_all'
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


-- 7) Compare the live catalogue with the canonical 30-name target.
-- READ ONLY. This reports gaps; it does not rename, deactivate, insert, or delete rows.
with canonical_targets(slug, name, category) as (
  values
    ('scam-slayer-detection', 'Scam Slayer', 'scam_detection'),
    ('phish-finder', 'Phish Finder', 'scam_detection'),
    ('impersonator-exposed', 'Impersonator Exposed', 'scam_detection'),
    ('bait-breaker', 'Bait Breaker', 'scam_detection'),
    ('link-detective', 'Link Detective', 'scam_detection'),
    ('spoof-spotter', 'Spoof Spotter', 'scam_detection'),
    ('red-flag-hunter', 'Red Flag Hunter', 'scam_detection'),
    ('fraud-fighter', 'Fraud Fighter', 'fraud_prevention'),
    ('payment-protector', 'Payment Protector', 'fraud_prevention'),
    ('otp-guardian', 'OTP Guardian', 'fraud_prevention'),
    ('money-shield', 'Money Shield', 'fraud_prevention'),
    ('wallet-watcher', 'Wallet Watcher', 'fraud_prevention'),
    ('impersonation-exposer', 'Impersonation Exposer', 'fraud_prevention'),
    ('scam-interceptor', 'Scam Interceptor', 'fraud_prevention'),
    ('account-fortress', 'Account Fortress', 'account_security'),
    ('password-pro', 'Password Pro', 'account_security'),
    ('mfa-master', 'MFA Master', 'account_security'),
    ('transaction-tracker', 'Transaction Tracker', 'account_security'),
    ('session-sentinel', 'Session Sentinel', 'account_security'),
    ('privacy-protector', 'Privacy Protector', 'account_security'),
    ('access-defender', 'Access Defender', 'account_security'),
    ('credential-guardian', 'Credential Guardian', 'account_security'),
    ('challenge-regular', 'Challenge Regular', 'consistency_participation'),
    ('steady-learner', 'Steady Learner', 'consistency_participation'),
    ('three-day-defender', '3-Day Defender', 'consistency_participation'),
    ('seven-day-defender', '7-Day Defender', 'consistency_participation'),
    ('season-conqueror', 'Season Conqueror', 'season_mission_completion'),
    ('master-of-deception', 'Master of Deception', 'season_mission_completion'),
    ('scam-survivor', 'Scam Survivor', 'season_mission_completion'),
    ('deception-destroyer', 'Deception Destroyer', 'season_mission_completion')
)
select
  t.slug as canonical_slug,
  t.name as canonical_name,
  t.category as canonical_category,
  b.id as existing_badge_id,
  b.name as current_name,
  b.category as current_category,
  b.active as currently_active,
  case
    when b.id is null then 'MISSING_CANONICAL_ROW'
    when b.name is distinct from t.name then 'NAME_MISMATCH'
    when b.category is distinct from t.category then 'CATEGORY_MISMATCH'
    when b.active is distinct from true then 'INACTIVE_CANONICAL_ROW'
    else 'MATCH'
  end as status
from canonical_targets t
left join public.challenge_badges b on b.slug = t.slug
order by t.category, t.name;

-- 8) List active definitions outside the canonical 30-target set.
-- This is expected to expose legacy/provisional records until a reviewed
-- migration deactivates them. Do not deactivate based on this report alone.
with canonical_slugs(slug) as (
  values
    ('scam-slayer-detection'), ('phish-finder'), ('impersonator-exposed'),
    ('bait-breaker'), ('link-detective'), ('spoof-spotter'), ('red-flag-hunter'),
    ('fraud-fighter'), ('payment-protector'), ('otp-guardian'), ('money-shield'),
    ('wallet-watcher'), ('impersonation-exposer'), ('scam-interceptor'),
    ('account-fortress'), ('password-pro'), ('mfa-master'), ('transaction-tracker'),
    ('session-sentinel'), ('privacy-protector'), ('access-defender'),
    ('credential-guardian'), ('challenge-regular'), ('steady-learner'),
    ('three-day-defender'), ('seven-day-defender'), ('season-conqueror'),
    ('master-of-deception'), ('scam-survivor'), ('deception-destroyer')
)
select
  b.id, b.slug, b.name, b.category, b.requirement, b.xp_reward,
  count(ub.user_id)::integer as earned_row_count
from public.challenge_badges b
left join public.challenge_user_badges ub on ub.badge_id = b.id
where b.active = true
  and not exists (select 1 from canonical_slugs c where c.slug = b.slug)
group by b.id, b.slug, b.name, b.category, b.requirement, b.xp_reward
order by b.sort_order, b.slug;

-- 9) Canonical target totals (expected: 30 overall; category counts 7/7/8/4/4).
with canonical_targets(category) as (
  values
    ('scam_detection'), ('scam_detection'), ('scam_detection'), ('scam_detection'),
    ('scam_detection'), ('scam_detection'), ('scam_detection'),
    ('fraud_prevention'), ('fraud_prevention'), ('fraud_prevention'), ('fraud_prevention'),
    ('fraud_prevention'), ('fraud_prevention'), ('fraud_prevention'),
    ('account_security'), ('account_security'), ('account_security'), ('account_security'),
    ('account_security'), ('account_security'), ('account_security'), ('account_security'),
    ('consistency_participation'), ('consistency_participation'),
    ('consistency_participation'), ('consistency_participation'),
    ('season_mission_completion'), ('season_mission_completion'),
    ('season_mission_completion'), ('season_mission_completion')
)
select category, count(*)::integer as canonical_target_count
from canonical_targets
group by category
union all
select 'TOTAL', count(*)::integer from canonical_targets;

-- 10) Validate every explicitly mapped mission slug in active badge definitions.
-- Reports missing/inactive missions; this is a preflight only, not a write.
select
  b.slug as badge_slug,
  mapped.mission_slug,
  count(m.id)::integer as matching_mission_count,
  coalesce(bool_or(m.active), false) as has_active_mission
from public.challenge_badges b
cross join lateral jsonb_array_elements_text(
  case
    when jsonb_typeof(b.requirement -> 'mission_slugs') = 'array'
      then b.requirement -> 'mission_slugs'
    else '[]'::jsonb
  end
) as mapped(mission_slug)
left join public.challenge_missions m on m.slug = mapped.mission_slug
where b.active = true
group by b.slug, mapped.mission_slug
having count(m.id) = 0 or not coalesce(bool_or(m.active), false)
order by b.slug, mapped.mission_slug;

-- 11) Flag empty or malformed explicit sequence requirements on active badges.
select b.slug, b.name, b.requirement
from public.challenge_badges b
where b.active = true
  and (
    (b.requirement ->> 'type' = 'challenge_slugs_completed_all'
      and (jsonb_typeof(b.requirement -> 'challenge_slugs') is distinct from 'array'
        or jsonb_array_length(case when jsonb_typeof(b.requirement -> 'challenge_slugs') = 'array'
          then b.requirement -> 'challenge_slugs' else '[]'::jsonb end) = 0))
    or
    (b.requirement ->> 'type' = 'mission_slugs_all'
      and (jsonb_typeof(b.requirement -> 'mission_slugs') is distinct from 'array'
        or jsonb_array_length(case when jsonb_typeof(b.requirement -> 'mission_slugs') = 'array'
          then b.requirement -> 'mission_slugs' else '[]'::jsonb end) = 0))
  )
order by b.slug;

-- 12) Flag invalid XP rewards on active badges. Expected result: zero rows.
select b.slug, b.name, b.xp_reward
from public.challenge_badges b
where b.active = true
  and (b.xp_reward is null or b.xp_reward < 0)
order by b.slug;

-- 13) Flag active canonical badges with missing or unsupported requirement types.
-- This does not claim semantic correctness; it detects evaluator-unreachable rows.
with canonical_slugs(slug) as (
  values
    ('scam-slayer-detection'), ('phish-finder'), ('impersonator-exposed'),
    ('bait-breaker'), ('link-detective'), ('spoof-spotter'), ('red-flag-hunter'),
    ('fraud-fighter'), ('payment-protector'), ('otp-guardian'), ('money-shield'),
    ('wallet-watcher'), ('impersonation-exposer'), ('scam-interceptor'),
    ('account-fortress'), ('password-pro'), ('mfa-master'), ('transaction-tracker'),
    ('session-sentinel'), ('privacy-protector'), ('access-defender'),
    ('credential-guardian'), ('challenge-regular'), ('steady-learner'),
    ('three-day-defender'), ('seven-day-defender'), ('season-conqueror'),
    ('master-of-deception'), ('scam-survivor'), ('deception-destroyer')
)
select b.slug, b.name, b.requirement ->> 'type' as requirement_type
from public.challenge_badges b
join canonical_slugs c on c.slug = b.slug
where b.active = true
  and coalesce(b.requirement ->> 'type', '') not in (
    'challenge_count', 'correct_challenges', 'challenge_slugs_correct_count',
    'challenge_slugs_completed_all', 'streak', 'mission_count', 'mission_slugs_all',
    'campaign_completion', 'category_correct_count', 'topic_correct_count',
    'mission_slug', 'campaign_slug'
  )
order by b.slug;

