create table if not exists public.cybertrust_pi_business_security_attempts (
 id uuid primary key default gen_random_uuid(),
 pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
 assessment_version text not null default '1.0.0',
 organisation_name text not null,
 organisation_type text not null check (organisation_type in ('small_business','medium_business','school','nonprofit','community_group','other')),
 respondent_role text not null check (respondent_role in ('owner','director','it_admin','operations','staff','consultant','other')),
 assessment_scope text not null check (assessment_scope in ('full','domain')),
 domain_id text,
 question_count integer not null check (question_count between 1 and 100),
 answered_count integer not null check (answered_count between 1 and 100),
 applicable_count integer not null check (applicable_count between 1 and 100),
 overall_score numeric(5,2),
 domain_scores jsonb not null default '[]'::jsonb,
 strengths jsonb not null default '[]'::jsonb,
 improvement_areas jsonb not null default '[]'::jsonb,
 completed_at timestamptz not null default now(),
 created_at timestamptz not null default now(),
 constraint cybertrust_pi_business_scope_domain check ((assessment_scope='full' and domain_id is null) or (assessment_scope='domain' and domain_id is not null))
);
create index if not exists cybertrust_pi_business_attempts_user_idx on public.cybertrust_pi_business_security_attempts(pi_uid,completed_at desc);
create table if not exists public.cybertrust_pi_business_security_answers (
 id uuid primary key default gen_random_uuid(),
 attempt_id uuid not null references public.cybertrust_pi_business_security_attempts(id) on delete cascade,
 question_id text not null,
 domain_id text not null,
 response text not null check (response in ('implemented','partially_implemented','not_implemented','not_known','not_applicable')),
 points numeric(5,2),
 weight smallint not null default 1 check(weight between 1 and 3),
 evidence_note text,
 question_snapshot jsonb not null,
 created_at timestamptz not null default now(),
 unique(attempt_id,question_id)
);
create index if not exists cybertrust_pi_business_answers_attempt_idx on public.cybertrust_pi_business_security_answers(attempt_id,domain_id);
alter table public.cybertrust_pi_business_security_attempts enable row level security;
alter table public.cybertrust_pi_business_security_answers enable row level security;
revoke all on public.cybertrust_pi_business_security_attempts from anon,authenticated;
revoke all on public.cybertrust_pi_business_security_answers from anon,authenticated;
grant select,insert,update,delete on public.cybertrust_pi_business_security_attempts to service_role;
grant select,insert,update,delete on public.cybertrust_pi_business_security_answers to service_role;