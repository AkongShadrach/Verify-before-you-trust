-- CyberTrust Pi assessment foundation.
-- Questions are served and scored only by trusted server routes. Pi identity is
-- taken from the signed CyberTrust session, never from client-supplied user IDs.

create table if not exists public.cybertrust_pi_assessment_questions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  source_question_id uuid null references public.security_assessment_questions(id) on delete set null,
  domain_slug text not null check (domain_slug in (
    'account-security',
    'device-mobile-security',
    'scam-phishing-social-engineering',
    'financial-payment-security',
    'privacy-personal-data',
    'network-internet-security',
    'crypto-digital-asset-security',
    'identity-protection',
    'incident-response-recovery',
    'business-organization-security'
  )),
  prompt text not null,
  scenario_context text,
  options jsonb not null default '[]'::jsonb,
  correct_option_id text not null,
  explanation text not null,
  difficulty text not null default 'intermediate'
    check (difficulty in ('beginner','intermediate','advanced')),
  active boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybertrust_pi_assessment_options_array
    check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) >= 2)
);

create index if not exists cybertrust_pi_assessment_questions_domain_idx
  on public.cybertrust_pi_assessment_questions(domain_slug, active, sort_order);

create table if not exists public.cybertrust_pi_assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  assessment_scope text not null default 'all'
    check (assessment_scope in ('all','domain')),
  domain_slug text,
  status text not null default 'in_progress'
    check (status in ('in_progress','completed','abandoned')),
  question_count integer not null default 0 check (question_count >= 0),
  correct_count integer not null default 0 check (correct_count >= 0),
  score integer check (score between 0 and 100),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint cybertrust_pi_assessment_scope_domain_check check (
    (assessment_scope = 'all' and domain_slug is null)
    or
    (assessment_scope = 'domain' and domain_slug is not null)
  ),
  constraint cybertrust_pi_assessment_completion_check check (
    (status = 'completed' and completed_at is not null and score is not null)
    or
    (status <> 'completed' and completed_at is null)
  )
);

create index if not exists cybertrust_pi_assessment_attempts_user_idx
  on public.cybertrust_pi_assessment_attempts(pi_uid, completed_at desc);

create table if not exists public.cybertrust_pi_assessment_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.cybertrust_pi_assessment_attempts(id) on delete cascade,
  question_id uuid not null references public.cybertrust_pi_assessment_questions(id),
  selected_option_id text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now(),
  unique(attempt_id, question_id)
);

create index if not exists cybertrust_pi_assessment_answers_attempt_idx
  on public.cybertrust_pi_assessment_answers(attempt_id);

alter table public.cybertrust_pi_assessment_questions enable row level security;
alter table public.cybertrust_pi_assessment_attempts enable row level security;
alter table public.cybertrust_pi_assessment_answers enable row level security;

-- These tables are accessed only by trusted server routes using the service role.
-- No direct browser access is granted, preventing answer-key disclosure and
-- client-side score manipulation.
revoke all on public.cybertrust_pi_assessment_questions from anon, authenticated;
revoke all on public.cybertrust_pi_assessment_attempts from anon, authenticated;
revoke all on public.cybertrust_pi_assessment_answers from anon, authenticated;
grant all on public.cybertrust_pi_assessment_questions to service_role;
grant all on public.cybertrust_pi_assessment_attempts to service_role;
grant all on public.cybertrust_pi_assessment_answers to service_role;

comment on table public.cybertrust_pi_assessment_questions is
  'Server-only objective assessment bank for CyberTrust Pi users. Correct answers are never returned to clients.';
comment on table public.cybertrust_pi_assessment_attempts is
  'Assessment attempts belonging to verified CyberTrust Pi identities.';
comment on table public.cybertrust_pi_assessment_answers is
  'Server-scored responses for CyberTrust Pi assessment attempts.';
