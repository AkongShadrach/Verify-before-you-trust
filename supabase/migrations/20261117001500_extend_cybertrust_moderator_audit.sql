-- Extend the moderation audit trail to cover moderator appointments.
alter table public.cybertrust_pi_community_moderation_audit
  drop constraint if exists cybertrust_pi_community_moderation_audit_action_check;
alter table public.cybertrust_pi_community_moderation_audit
  add constraint cybertrust_pi_community_moderation_audit_action_check
  check (action in (
    'remove_content','lock_topic','unlock_topic','pin_topic','unpin_topic','update_report_status',
    'grant_moderator','activate_moderator','deactivate_moderator'
  ));
alter table public.cybertrust_pi_community_moderation_audit
  add column if not exists target_moderator_pi_uid text
  references public.cybertrust_pi_profiles(pi_uid) on delete restrict;
alter table public.cybertrust_pi_community_moderation_audit
  drop constraint if exists cybertrust_pi_community_moderation_audit_target_check;
alter table public.cybertrust_pi_community_moderation_audit
  add constraint cybertrust_pi_community_moderation_audit_target_check
  check (topic_id is not null or reply_id is not null or report_id is not null or target_moderator_pi_uid is not null);
create index if not exists cybertrust_pi_community_moderation_audit_target_moderator_idx
  on public.cybertrust_pi_community_moderation_audit (target_moderator_pi_uid, created_at desc);
