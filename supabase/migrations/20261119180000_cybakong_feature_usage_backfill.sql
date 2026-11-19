-- Idempotently seed the new usage ledger from existing completed learner records.
-- Run only after 20261119160000 and 20261119170000.
-- No source progress, XP, XRupees, attempts or activity rows are modified.

-- Completed Academy modules: one lifetime unit per module slug.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'academy_modules',
  module_slug,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_pi_lesson_progress
where completed_at is not null
  and module_slug is not null
  and length(trim(module_slug)) > 0
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Completed standard simulations: one lifetime unit per unique scenario.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'simulation_scenarios',
  scenario_id,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_pi_simulation_attempts
where status = 'completed'
  and coalesce(scenario_category, '') <> 'cybertrust_adventure'
  and scenario_id is not null
  and length(trim(scenario_id)) > 0
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Completed Adventure missions are tracked separately from standard simulations.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'adventure_missions',
  regexp_replace(scenario_id, '^adventure:', ''),
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_pi_simulation_attempts
where status = 'completed'
  and scenario_category = 'cybertrust_adventure'
  and scenario_id is not null
  and length(trim(scenario_id)) > 0
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Submitted assessments count as completed attempts; draft/in-progress attempts do not.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select
  pi_uid,
  'assessment_attempts',
  id::text,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_assessment_attempts
where status = 'submitted'
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Personal clinic domain completions are unique by domain, not by retake.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'personal_clinic_domains',
  domain_id,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_pi_personal_security_attempts
where completed_at is not null
  and assessment_scope = 'domain'
  and domain_id is not null
  and length(trim(domain_id)) > 0
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Preserve domain IDs embedded in full-assessment score payloads when available.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  attempt.pi_uid,
  'personal_clinic_domains',
  score.value ->> 'domainId',
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill', 'assessment_scope', 'full')
from public.cybertrust_pi_personal_security_attempts as attempt
cross join lateral jsonb_array_elements(
  case
    when jsonb_typeof(attempt.domain_scores) = 'array' then attempt.domain_scores
    else '[]'::jsonb
  end
) as score(value)
where attempt.completed_at is not null
  and attempt.assessment_scope = 'full'
  and jsonb_typeof(score.value) = 'object'
  and nullif(trim(score.value ->> 'domainId'), '') is not null
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- A completed full assessment consumes the complete three-domain free allowance,
-- even if older records did not retain the per-domain score breakdown.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'personal_clinic_domains',
  '__full_assessment_allowance__:' || slot.n::text,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill', 'assessment_scope', 'full')
from public.cybertrust_pi_personal_security_attempts as attempt
cross join generate_series(1, 3) as slot(n)
where attempt.completed_at is not null
  and attempt.assessment_scope = 'full'
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Business clinic: retain each completed assessment as a distinct historical use.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select
  pi_uid,
  'business_clinic_assessments',
  id::text,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_backfill')
from public.cybertrust_pi_business_security_attempts
where completed_at is not null
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;

-- Tool checks have no durable historical ledger in the existing implementation.
-- Their monthly allowance begins with the new server-recorded usage system.
