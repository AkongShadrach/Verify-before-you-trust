-- Immutable assessment attempt snapshots.
-- Applied to VERIFY_BEFORE_YOU_TRUST after confirming the assessment bank
-- and attempt tables were empty; no learner records were rewritten.

alter table public.cybertrust_assessment_attempt_questions
  add column if not exists question_snapshot jsonb,
  add column if not exists correct_option_id_snapshot text;

alter table public.cybertrust_assessment_attempt_questions
  alter column question_snapshot set not null,
  alter column correct_option_id_snapshot set not null;

alter table public.cybertrust_assessment_attempt_questions
  add constraint cybertrust_attempt_question_snapshot_object
    check (question_snapshot is null or jsonb_typeof(question_snapshot) = 'object'),
  add constraint cybertrust_attempt_correct_option_snapshot_nonempty
    check (correct_option_id_snapshot is null or length(trim(correct_option_id_snapshot)) > 0);
