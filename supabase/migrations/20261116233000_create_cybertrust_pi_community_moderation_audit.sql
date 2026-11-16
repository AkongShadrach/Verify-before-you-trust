-- Audit trail for privileged CyberTrust Pioneer Community moderation actions.
create table if not exists public.cybertrust_pi_community_moderation_audit (
  id uuid primary key default gen_random_uuid(),
  moderator_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete restrict,
  action text not null check (action in ('remove_content','lock_topic','unlock_topic','pin_topic','unpin_topic','update_report_status')),
  topic_id uuid,
  reply_id uuid,
  report_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint cybertrust_pi_community_moderation_audit_target_check
    check (topic_id is not null or reply_id is not null or report_id is not null)
);
create index if not exists cybertrust_pi_community_moderation_audit_created_idx
  on public.cybertrust_pi_community_moderation_audit (created_at desc);
create index if not exists cybertrust_pi_community_moderation_audit_moderator_idx
  on public.cybertrust_pi_community_moderation_audit (moderator_pi_uid, created_at desc);
alter table public.cybertrust_pi_community_moderation_audit enable row level security;
revoke all on public.cybertrust_pi_community_moderation_audit from anon, authenticated;
grant select, insert on public.cybertrust_pi_community_moderation_audit to service_role;
comment on table public.cybertrust_pi_community_moderation_audit is
  'Append-only audit trail of moderator actions in the CyberTrust Pioneer Community.';
