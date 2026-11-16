-- Official announcements for the CyberTrust Pioneer Community.
create table if not exists public.cybertrust_pi_community_announcements (
  id uuid primary key default gen_random_uuid(),
  author_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete restrict,
  title text not null check (char_length(title) between 5 and 180),
  content text not null check (char_length(content) between 10 and 8000),
  status text not null default 'published' check (status in ('published','archived')),
  is_pinned boolean not null default false,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cybertrust_pi_community_announcements_feed_idx
  on public.cybertrust_pi_community_announcements(status, is_pinned desc, published_at desc);
alter table public.cybertrust_pi_community_announcements enable row level security;
revoke all on public.cybertrust_pi_community_announcements from anon, authenticated;
grant select, insert, update on public.cybertrust_pi_community_announcements to service_role;
comment on table public.cybertrust_pi_community_announcements is
  'Official moderator-authored announcements for the CyberTrust Pioneer Community.';
alter table public.cybertrust_pi_community_moderation_audit
  drop constraint if exists cybertrust_pi_community_moderation_audit_action_check;
alter table public.cybertrust_pi_community_moderation_audit
  add constraint cybertrust_pi_community_moderation_audit_action_check
  check (action in (
    'remove_content','lock_topic','unlock_topic','pin_topic','unpin_topic','update_report_status',
    'grant_moderator','activate_moderator','deactivate_moderator',
    'publish_announcement','update_announcement','archive_announcement','pin_announcement','unpin_announcement'
  ));
alter table public.cybertrust_pi_community_moderation_audit
  add column if not exists announcement_id uuid
  references public.cybertrust_pi_community_announcements(id) on delete set null;
alter table public.cybertrust_pi_community_moderation_audit
  drop constraint if exists cybertrust_pi_community_moderation_audit_target_check;
alter table public.cybertrust_pi_community_moderation_audit
  add constraint cybertrust_pi_community_moderation_audit_target_check
  check (topic_id is not null or reply_id is not null or report_id is not null or target_moderator_pi_uid is not null or announcement_id is not null);
