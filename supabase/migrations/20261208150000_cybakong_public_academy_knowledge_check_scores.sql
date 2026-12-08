-- Persist public CybaKong Academy knowledge-check results.
-- Existing completion records remain intact; historical scores cannot be
-- reconstructed when answer selections were not stored.

alter table public.cybakong_public_lesson_progress
  add column if not exists knowledge_check_score integer,
  add column if not exists knowledge_check_total integer;

alter table public.cybakong_public_lesson_progress
  drop constraint if exists cybakong_public_lesson_knowledge_check_score_check,
  add constraint cybakong_public_lesson_knowledge_check_score_check
    check (
      (knowledge_check_score is null and knowledge_check_total is null)
      or
      (knowledge_check_score is not null and knowledge_check_total is not null
        and knowledge_check_score >= 0 and knowledge_check_total > 0
        and knowledge_check_score <= knowledge_check_total)
    );

comment on column public.cybakong_public_lesson_progress.knowledge_check_score is
  'Correct answers earned in the saved lesson knowledge check.';
comment on column public.cybakong_public_lesson_progress.knowledge_check_total is
  'Total questions in the saved lesson knowledge check.';
