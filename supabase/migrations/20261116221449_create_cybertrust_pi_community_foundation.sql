-- CyberTrust Pioneer Community: Pi-identity-owned discussion foundation.
-- All access is mediated by server routes that verify the signed CyberTrust Pi session.

create table if not exists public.cybertrust_pi_community_topics (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  pi_username text not null,
  category text not null check (category in (
    'General Security','Scam Alerts','Pi Network & Crypto','Wallet & Account Security',
    'Payments & Transactions','Privacy & Identity','Business Security','Community Updates'
  )),
  title text not null check (char_length(title) between 5 and 180),
  excerpt text,
  content text not null check (char_length(content) between 10 and 10000),
  status text not null default 'published' check (status in ('published','locked','removed')),
  is_pinned boolean not null default false,
  view_count integer not null default 0 check (view_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cybertrust_pi_community_topics_feed_idx
  on public.cybertrust_pi_community_topics(status, is_pinned desc, created_at desc);
create index if not exists cybertrust_pi_community_topics_author_idx
  on public.cybertrust_pi_community_topics(pi_uid, created_at desc);

create table if not exists public.cybertrust_pi_community_replies (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.cybertrust_pi_community_topics(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  pi_username text not null,
  content text not null check (char_length(content) between 1 and 5000),
  status text not null default 'published' check (status in ('published','removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cybertrust_pi_community_replies_topic_idx
  on public.cybertrust_pi_community_replies(topic_id, created_at);
create index if not exists cybertrust_pi_community_replies_author_idx
  on public.cybertrust_pi_community_replies(pi_uid, created_at desc);

create table if not exists public.cybertrust_pi_community_topic_reactions (
  topic_id uuid not null references public.cybertrust_pi_community_topics(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  reaction text not null check (reaction in ('helpful','insightful')),
  created_at timestamptz not null default now(),
  primary key (topic_id, pi_uid, reaction)
);
create table if not exists public.cybertrust_pi_community_reply_reactions (
  reply_id uuid not null references public.cybertrust_pi_community_replies(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  reaction text not null check (reaction in ('helpful','insightful')),
  created_at timestamptz not null default now(),
  primary key (reply_id, pi_uid, reaction)
);

create table if not exists public.cybertrust_pi_community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  topic_id uuid references public.cybertrust_pi_community_topics(id) on delete cascade,
  reply_id uuid references public.cybertrust_pi_community_replies(id) on delete cascade,
  reason text not null check (reason in ('spam','harassment','misinformation','scam','impersonation','other')),
  details text,
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now(),
  constraint cybertrust_pi_community_report_target_check
    check ((topic_id is not null)::integer + (reply_id is not null)::integer = 1)
);
create index if not exists cybertrust_pi_community_reports_status_idx
  on public.cybertrust_pi_community_reports(status, created_at desc);

alter table public.cybertrust_pi_community_topics enable row level security;
alter table public.cybertrust_pi_community_replies enable row level security;
alter table public.cybertrust_pi_community_topic_reactions enable row level security;
alter table public.cybertrust_pi_community_reply_reactions enable row level security;
alter table public.cybertrust_pi_community_reports enable row level security;

revoke all on public.cybertrust_pi_community_topics from anon, authenticated;
revoke all on public.cybertrust_pi_community_replies from anon, authenticated;
revoke all on public.cybertrust_pi_community_topic_reactions from anon, authenticated;
revoke all on public.cybertrust_pi_community_reply_reactions from anon, authenticated;
revoke all on public.cybertrust_pi_community_reports from anon, authenticated;

grant select, insert, update, delete on public.cybertrust_pi_community_topics to service_role;
grant select, insert, update, delete on public.cybertrust_pi_community_replies to service_role;
grant select, insert, delete on public.cybertrust_pi_community_topic_reactions to service_role;
grant select, insert, delete on public.cybertrust_pi_community_reply_reactions to service_role;
grant select, insert, update on public.cybertrust_pi_community_reports to service_role;

comment on table public.cybertrust_pi_community_topics is
  'CyberTrust Pioneer Community discussions owned by verified Pi Network identities.';
comment on table public.cybertrust_pi_community_replies is
  'Replies to CyberTrust Pioneer Community discussions, owned by verified Pi identities.';
comment on table public.cybertrust_pi_community_reports is
  'Member-submitted moderation reports for CyberTrust Pioneer Community content.';
