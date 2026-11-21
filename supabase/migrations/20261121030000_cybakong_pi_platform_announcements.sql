-- Root Admin platform-wide announcements and delivery ledger.
create table if not exists public.cybakong_pi_platform_announcements (
 id uuid primary key default gen_random_uuid(),
 author_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete restrict,
 title text not null check(char_length(title) between 5 and 180),
 body text not null check(char_length(body) between 10 and 2000),
 audience text not null default 'all_users' check(audience in ('all_users','onboarded_users')),
 status text not null default 'published' check(status in ('published','delivery_partial','archived')),
 recipient_count integer not null default 0 check(recipient_count>=0),
 delivered_count integer not null default 0 check(delivered_count>=0),
 created_at timestamptz not null default now(),
 published_at timestamptz not null default now()
);
create index if not exists cybakong_pi_platform_announcements_created_idx on public.cybakong_pi_platform_announcements(created_at desc);
alter table public.cybakong_pi_platform_announcements enable row level security;
revoke all on public.cybakong_pi_platform_announcements from anon,authenticated;
grant select,insert,update on public.cybakong_pi_platform_announcements to service_role;
comment on table public.cybakong_pi_platform_announcements is 'Root Admin authored platform-wide announcements with notification delivery totals.';
