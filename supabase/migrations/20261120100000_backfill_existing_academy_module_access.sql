-- Preserve Academy modules that learners had already started before
-- free-tier access enforcement was introduced. New Premium-only modules
-- opened after this migration are not grandfathered when Premium expires.
insert into public.cybakong_pi_feature_usage
  (pi_uid, feature_key, resource_key, period_key, usage_status, metadata)
select distinct
  pi_uid,
  'academy_modules',
  module_slug,
  'lifetime',
  'consumed',
  jsonb_build_object('source', 'legacy_individual_lesson_progress_backfill')
from public.cybertrust_pi_individual_lesson_progress
where module_slug is not null
  and length(trim(module_slug)) > 0
  and status in ('started', 'completed')
on conflict (pi_uid, feature_key, resource_key, period_key) do nothing;
