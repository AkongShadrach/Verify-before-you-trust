-- Expanded Security Health Check support
-- Adds explicit support for questions that legitimately do not apply
-- to a person, such as crypto or business/organization controls.
alter table public.security_assessment_questions
  add column if not exists not_applicable_allowed boolean not null default false;
