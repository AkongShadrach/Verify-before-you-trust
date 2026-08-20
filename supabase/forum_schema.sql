-- OPTIONAL NEXT-STAGE COMMUNITY SCHEMA.
-- Apply only after reviewing your existing RLS conventions.
create table if not exists public.forum_topics (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users(id) on delete set null,
  category text not null,
  title text not null check (char_length(title) between 5 and 180),
  body text not null check (char_length(body) between 10 and 10000),
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
create table if not exists public.forum_posts (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.forum_topics(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  body text not null check (char_length(body) between 1 and 10000),
  status text not null default 'published',
  created_at timestamptz not null default now()
);
create table if not exists public.forum_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users(id) on delete set null,
  topic_id uuid references public.forum_topics(id) on delete cascade,
  post_id uuid references public.forum_posts(id) on delete cascade,
  reason text not null,
  created_at timestamptz not null default now()
);
alter table public.forum_topics enable row level security;
alter table public.forum_posts enable row level security;
alter table public.forum_reports enable row level security;
-- Production RLS policies should be reviewed before enabling public writes.
