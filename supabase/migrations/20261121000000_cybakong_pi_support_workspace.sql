-- CybaKong Pi consultancy and support workspace
create table if not exists public.cybakong_pi_support_cases (
  id uuid primary key default gen_random_uuid(),
  case_number bigint generated always as identity unique,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete restrict,
  case_type text not null default 'support' check (case_type in ('support','consultancy')),
  category text not null default 'general' check (category in ('account_access','payments_premium','learning_academy','simulation_lab','community_competitions','security_clinic','technical_issue','consultancy','general')),
  subject text not null check (char_length(trim(subject)) between 4 and 180),
  description text not null check (char_length(trim(description)) between 10 and 10000),
  status text not null default 'open' check (status in ('open','in_progress','waiting_for_user','resolved','closed')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  assigned_admin_pi_uid text,
  resolution_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  resolved_at timestamptz,
  closed_at timestamptz
);
create index if not exists cybakong_pi_support_cases_status_created_idx on public.cybakong_pi_support_cases(status, created_at desc);
create index if not exists cybakong_pi_support_cases_uid_created_idx on public.cybakong_pi_support_cases(pi_uid, created_at desc);
create index if not exists cybakong_pi_support_cases_type_idx on public.cybakong_pi_support_cases(case_type, created_at desc);
create table if not exists public.cybakong_pi_support_case_notes (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cybakong_pi_support_cases(id) on delete cascade,
  author_pi_uid text not null,
  note text not null check (char_length(trim(note)) between 1 and 5000),
  is_internal boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists cybakong_pi_support_case_notes_case_created_idx on public.cybakong_pi_support_case_notes(case_id, created_at asc);
create table if not exists public.cybakong_pi_support_case_events (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cybakong_pi_support_cases(id) on delete cascade,
  actor_pi_uid text not null,
  event_type text not null,
  event_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists cybakong_pi_support_case_events_case_created_idx on public.cybakong_pi_support_case_events(case_id, created_at desc);
alter table public.cybakong_pi_support_cases enable row level security;
alter table public.cybakong_pi_support_case_notes enable row level security;
alter table public.cybakong_pi_support_case_events enable row level security;
revoke all on public.cybakong_pi_support_cases from anon, authenticated;
revoke all on public.cybakong_pi_support_case_notes from anon, authenticated;
revoke all on public.cybakong_pi_support_case_events from anon, authenticated;
grant select, insert, update, delete on public.cybakong_pi_support_cases to service_role;
grant select, insert, update, delete on public.cybakong_pi_support_case_notes to service_role;
grant select, insert, update, delete on public.cybakong_pi_support_case_events to service_role;
grant usage, select on sequence public.cybakong_pi_support_cases_case_number_seq to service_role;
