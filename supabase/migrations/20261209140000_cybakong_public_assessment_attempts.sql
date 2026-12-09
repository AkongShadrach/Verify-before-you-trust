-- Public CybaKong Learning Assessment attempts.
-- Public email/password learners are keyed by auth.users UUIDs and must not
-- share Pi UID assessment attempt records. Correct answers remain server-only.

create table if not exists public.cybakong_public_assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  assessment_mode text not null
    check (assessment_mode in ('full','module','domain')),
  module_number integer,
  primary_domain text,
  status text not null default 'in_progress'
    check (status in ('in_progress','submitted','abandoned')),
  question_count integer not null check (question_count >= 10),
  answered_count integer not null default 0 check (answered_count >= 0),
  correct_count integer not null default 0 check (correct_count >= 0),
  score_percent integer check (score_percent between 0 and 100),
  free_slot_claimed boolean not null default false,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybakong_public_assessment_mode_selection_check check (
    (assessment_mode = 'full' and module_number is null and primary_domain is null)
    or (assessment_mode = 'module' and module_number between 1 and 40 and primary_domain is null)
    or (assessment_mode = 'domain' and module_number is null and nullif(trim(primary_domain), '') is not null)
  ),
  constraint cybakong_public_assessment_completion_check check (
    (status = 'submitted' and submitted_at is not null and answered_count = question_count
      and score_percent is not null and correct_count <= answered_count)
    or (status <> 'submitted' and submitted_at is null)
  )
);

create index if not exists cybakong_public_assessment_attempts_user_idx
  on public.cybakong_public_assessment_attempts(user_id, created_at desc);

create index if not exists cybakong_public_assessment_attempts_status_idx
  on public.cybakong_public_assessment_attempts(user_id, status, created_at desc);

-- Enforce one completed free assessment per learner even under concurrent submits.
create unique index if not exists cybakong_public_assessment_one_free_submission_idx
  on public.cybakong_public_assessment_attempts(user_id)
  where free_slot_claimed = true and status = 'submitted';

create table if not exists public.cybakong_public_assessment_attempt_questions (
  attempt_id uuid not null references public.cybakong_public_assessment_attempts(id) on delete cascade,
  question_id uuid not null references public.cybertrust_assessment_questions(question_id),
  question_order integer not null check (question_order > 0),
  question_snapshot jsonb not null
    check (jsonb_typeof(question_snapshot) = 'object'),
  correct_option_id_snapshot text not null
    check (length(trim(correct_option_id_snapshot)) > 0),
  selected_option_id text,
  is_correct boolean,
  answered_at timestamptz,
  primary key (attempt_id, question_id),
  unique (attempt_id, question_order),
  constraint cybakong_public_assessment_answer_state_check check (
    (selected_option_id is null and is_correct is null and answered_at is null)
    or (selected_option_id is not null and is_correct is not null and answered_at is not null)
  )
);

create index if not exists cybakong_public_assessment_attempt_questions_order_idx
  on public.cybakong_public_assessment_attempt_questions(attempt_id, question_order);

alter table public.cybakong_public_assessment_attempts enable row level security;
alter table public.cybakong_public_assessment_attempt_questions enable row level security;

revoke all on public.cybakong_public_assessment_attempts from anon, authenticated;
revoke all on public.cybakong_public_assessment_attempt_questions from anon, authenticated;
grant all on public.cybakong_public_assessment_attempts to service_role;
grant all on public.cybakong_public_assessment_attempt_questions to service_role;

comment on table public.cybakong_public_assessment_attempts is
  'Assessment attempts for public CybaKong email/password learners, isolated from Pi UID attempts.';
comment on table public.cybakong_public_assessment_attempt_questions is
  'Immutable question and answer-key snapshots for public CybaKong assessment attempts; service-role only.';
