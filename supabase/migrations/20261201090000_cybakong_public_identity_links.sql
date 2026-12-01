-- Optional bridge between a public Supabase account and an existing Pi identity.
-- Public authentication is Supabase Auth. A Pi identity is linked only after the
-- signed-in user explicitly proves control of that Pi account through Pi's API.
-- Existing Pi progress remains keyed by pi_uid and is not rewritten by this migration.

create table if not exists public.cybakong_identity_links (
  user_id uuid primary key references auth.users(id) on delete cascade,
  pi_uid text not null unique references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  pi_username text not null,
  linked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cybakong_identity_links_pi_uid_idx
  on public.cybakong_identity_links(pi_uid);

alter table public.cybakong_identity_links enable row level security;

-- A public user may inspect their own link, but only the trusted server may
-- create or change links after independently verifying the Pi access token.
revoke all on public.cybakong_identity_links from anon, authenticated;
grant select on public.cybakong_identity_links to authenticated;
grant all on public.cybakong_identity_links to service_role;

create policy "users can read their own CybaKong identity link"
  on public.cybakong_identity_links
  for select
  to authenticated
  using (user_id = (select auth.uid()));

comment on table public.cybakong_identity_links is
  'Optional verified association between a public Supabase Auth account and a legacy Pi identity. Pi progress remains stored under pi_uid.';
