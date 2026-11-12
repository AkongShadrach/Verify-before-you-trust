-- CYBERTRUST SIMULATION CENTRE — FOUNDATION SCHEMA REVIEW DRAFT
-- NOT A MIGRATION. Do not execute this file directly.
-- Before adoption, generate a timestamped migration with:
--   supabase migration new cybertrust_simulation_centre_foundation
-- Then review/copy this schema into that generated migration.
--
-- Design constraints:
-- * Pi identity is text and references cybertrust_pi_profiles(pi_uid).
-- * Correct answers and option consequences are server-only data.
-- * No direct anon/authenticated table access; server routes use SUPABASE_SECRET_KEY.
-- * Every public table has RLS enabled.
-- * Academy links are stable text identifiers (module_slug, lesson_id).
-- * No references to general simulation or assessment tables.
-- * Composite foreign keys prevent cross-scenario stage/option/attempt links.
-- * Attempt progression is server-owned through current_stage_id.

create table public.cybertrust_simulation_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybertrust_simulation_categories_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table public.cybertrust_simulation_scenarios (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.cybertrust_simulation_categories(id) on delete restrict,
  slug text not null unique,
  title text not null,
  summary text not null,
  scenario_brief text not null,
  learner_context text,
  difficulty text not null default 'beginner'
    check (difficulty in ('beginner','intermediate','advanced')),
  estimated_minutes integer check (estimated_minutes is null or estimated_minutes between 1 and 180),
  learning_objectives jsonb not null default '[]'::jsonb
    check (jsonb_typeof(learning_objectives) = 'array'),
  module_slug text,
  lesson_id text,
  xp_reward integer check (xp_reward is null or xp_reward >= 0),
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybertrust_simulation_scenarios_academy_link_pair
    check ((module_slug is null) = (lesson_id is null))
);

create table public.cybertrust_simulation_stages (
  id uuid primary key default gen_random_uuid(),
  scenario_id uuid not null references public.cybertrust_simulation_scenarios(id) on delete cascade,
  stage_key text not null,
  title text,
  prompt text not null,
  stage_type text not null default 'decision'
    check (stage_type in ('decision','reflection','evidence','outcome')),
  stage_order integer not null default 0,
  is_entry boolean not null default false,
  learner_context jsonb not null default '{}'::jsonb
    check (jsonb_typeof(learner_context) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (scenario_id, stage_key),
  unique (scenario_id, id)
);

create table public.cybertrust_simulation_stage_options (
  id uuid primary key default gen_random_uuid(),
  scenario_id uuid not null,
  stage_id uuid not null,
  option_key text not null,
  option_text text not null,
  is_correct boolean not null default false,
  feedback text not null,
  consequence text,
  next_stage_id uuid,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (stage_id, option_key),
  unique (scenario_id, stage_id, id),
  constraint cybertrust_simulation_stage_options_stage_fk
    foreign key (scenario_id, stage_id)
    references public.cybertrust_simulation_stages(scenario_id, id) on delete cascade,
  constraint cybertrust_simulation_stage_options_next_stage_fk
    foreign key (scenario_id, next_stage_id)
    references public.cybertrust_simulation_stages(scenario_id, id) on delete restrict
);

create table public.cybertrust_simulation_attempts (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  scenario_id uuid not null references public.cybertrust_simulation_scenarios(id) on delete restrict,
  current_stage_id uuid,
  attempt_number integer not null check (attempt_number > 0),
  status text not null default 'in_progress'
    check (status in ('in_progress','completed','abandoned')),
  score numeric(5,2) check (score is null or score between 0 and 100),
  decisions_correct integer not null default 0 check (decisions_correct >= 0),
  decisions_total integer not null default 0 check (decisions_total >= 0),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (pi_uid, scenario_id, attempt_number),
  unique (scenario_id, id),
  constraint cybertrust_simulation_attempts_current_stage_fk
    foreign key (scenario_id, current_stage_id)
    references public.cybertrust_simulation_stages(scenario_id, id) on delete restrict,
  constraint cybertrust_simulation_attempts_completion_consistency
    check ((status = 'completed') = (completed_at is not null)),
  constraint cybertrust_simulation_attempts_current_stage_consistency
    check ((status = 'in_progress') = (current_stage_id is not null)),
  constraint cybertrust_simulation_attempts_decision_counts
    check (decisions_total >= decisions_correct)
);

create table public.cybertrust_simulation_responses (
  id uuid primary key default gen_random_uuid(),
  scenario_id uuid not null,
  attempt_id uuid not null,
  stage_id uuid not null,
  selected_option_id uuid,
  response_text text,
  is_correct boolean,
  feedback_seen_at timestamptz,
  answered_at timestamptz not null default now(),
  unique (attempt_id, stage_id),
  constraint cybertrust_simulation_responses_attempt_fk
    foreign key (scenario_id, attempt_id)
    references public.cybertrust_simulation_attempts(scenario_id, id) on delete cascade,
  constraint cybertrust_simulation_responses_stage_fk
    foreign key (scenario_id, stage_id)
    references public.cybertrust_simulation_stages(scenario_id, id) on delete restrict,
  constraint cybertrust_simulation_responses_option_fk
    foreign key (scenario_id, stage_id, selected_option_id)
    references public.cybertrust_simulation_stage_options(scenario_id, stage_id, id) on delete restrict
);

create table public.cybertrust_simulation_evidence_prompts (
  id uuid primary key default gen_random_uuid(),
  scenario_id uuid not null references public.cybertrust_simulation_scenarios(id) on delete cascade,
  stage_id uuid,
  prompt_title text not null,
  instructions text not null,
  simulated_evidence jsonb not null default '[]'::jsonb
    check (jsonb_typeof(simulated_evidence) = 'array'),
  expected_evidence_types jsonb not null default '[]'::jsonb
    check (jsonb_typeof(expected_evidence_types) = 'array'),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint cybertrust_simulation_evidence_stage_fk
    foreign key (scenario_id, stage_id)
    references public.cybertrust_simulation_stages(scenario_id, id) on delete cascade
);

create table public.cybertrust_simulation_progress (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  scenario_id uuid not null references public.cybertrust_simulation_scenarios(id) on delete cascade,
  attempts_count integer not null default 0 check (attempts_count >= 0),
  best_score numeric(5,2) check (best_score is null or best_score between 0 and 100),
  completed_count integer not null default 0 check (completed_count >= 0),
  first_completed_at timestamptz,
  last_attempt_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (pi_uid, scenario_id)
);

create index cybertrust_simulation_scenarios_catalog_idx
  on public.cybertrust_simulation_scenarios(category_id, is_published, sort_order);
create index cybertrust_simulation_stages_order_idx
  on public.cybertrust_simulation_stages(scenario_id, stage_order);
create index cybertrust_simulation_options_stage_idx
  on public.cybertrust_simulation_stage_options(scenario_id, stage_id, sort_order);
create unique index cybertrust_simulation_stages_one_entry_per_scenario_idx
  on public.cybertrust_simulation_stages(scenario_id) where is_entry;
create index cybertrust_simulation_attempts_current_stage_idx
  on public.cybertrust_simulation_attempts(scenario_id, current_stage_id) where status = 'in_progress';
create index cybertrust_simulation_attempts_user_idx
  on public.cybertrust_simulation_attempts(pi_uid, started_at desc);
create index cybertrust_simulation_responses_attempt_idx
  on public.cybertrust_simulation_responses(attempt_id);
create index cybertrust_simulation_progress_user_idx
  on public.cybertrust_simulation_progress(pi_uid, updated_at desc);

alter table public.cybertrust_simulation_categories enable row level security;
alter table public.cybertrust_simulation_scenarios enable row level security;
alter table public.cybertrust_simulation_stages enable row level security;
alter table public.cybertrust_simulation_stage_options enable row level security;
alter table public.cybertrust_simulation_attempts enable row level security;
alter table public.cybertrust_simulation_responses enable row level security;
alter table public.cybertrust_simulation_evidence_prompts enable row level security;
alter table public.cybertrust_simulation_progress enable row level security;

-- Publication validation must additionally ensure at least one entry stage exists;
-- the partial unique index above enforces at most one. Application publishing logic
-- must also validate graph reachability and reject cycles / invalid terminal paths.
-- A terminal option has next_stage_id NULL; only the server may complete the attempt.
--
-- Explicitly remove browser-role access. Server routes authenticate the Pi
-- cookie, verify the profile, and then use the server-only secret key.
revoke all on table
  public.cybertrust_simulation_categories,
  public.cybertrust_simulation_scenarios,
  public.cybertrust_simulation_stages,
  public.cybertrust_simulation_stage_options,
  public.cybertrust_simulation_attempts,
  public.cybertrust_simulation_responses,
  public.cybertrust_simulation_evidence_prompts,
  public.cybertrust_simulation_progress
from anon, authenticated;

grant select, insert, update, delete on table
  public.cybertrust_simulation_categories,
  public.cybertrust_simulation_scenarios,
  public.cybertrust_simulation_stages,
  public.cybertrust_simulation_stage_options,
  public.cybertrust_simulation_attempts,
  public.cybertrust_simulation_responses,
  public.cybertrust_simulation_evidence_prompts,
  public.cybertrust_simulation_progress
to service_role;
