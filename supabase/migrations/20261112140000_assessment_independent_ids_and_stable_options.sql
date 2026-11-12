-- Formal assessment IDs must not reuse Academy question IDs.
-- Academy IDs remain traceable in source_question_id.
-- Numeric answer indexes are replaced with stable option IDs.

drop view if exists public.cybertrust_assessment_question_public;

alter table public.cybertrust_assessment_attempt_questions
  drop constraint cybertrust_assessment_attempt_questions_question_id_fkey,
  drop constraint cybertrust_assessment_attempt_questions_pkey;

alter table public.cybertrust_assessment_questions
  drop constraint cybertrust_assessment_questions_pkey,
  drop constraint cybertrust_assessment_question_id_matches_lesson,
  drop constraint cybertrust_assessment_question_correct_index;

alter table public.cybertrust_assessment_questions
  add column source_question_id text,
  add column correct_option_id text;

update public.cybertrust_assessment_questions
set source_question_id = question_id
where source_question_id is null;

alter table public.cybertrust_assessment_questions
  alter column question_id drop not null,
  alter column question_id type uuid using gen_random_uuid(),
  alter column question_id set default gen_random_uuid(),
  alter column question_id set not null,
  alter column source_question_id set not null,
  add constraint cybertrust_assessment_questions_pkey primary key (question_id),
  add constraint cybertrust_assessment_questions_source_question_id_key unique (source_question_id);

alter table public.cybertrust_assessment_questions
  drop column correct_option_index,
  add constraint cybertrust_assessment_question_correct_option_exists
    check (options @> jsonb_build_array(jsonb_build_object('id', correct_option_id)));

alter table public.cybertrust_assessment_attempt_questions
  alter column question_id type uuid using gen_random_uuid(),
  add column selected_option_id text,
  drop column selected_option_index,
  add constraint cybertrust_assessment_attempt_questions_pkey primary key (attempt_id, question_id),
  add constraint cybertrust_assessment_attempt_questions_question_id_fkey
    foreign key (question_id) references public.cybertrust_assessment_questions(question_id);

create view public.cybertrust_assessment_question_public
with (security_invoker = true) as
select question_id, module_id, module_number, lesson_id, primary_domain, prompt, options, sort_order
from public.cybertrust_assessment_questions
where active = true
  and publication_status = 'published'
  and editorial_review_status = 'approved';

grant select on public.cybertrust_assessment_question_public to authenticated;
