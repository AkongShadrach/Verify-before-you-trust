-- Separate Academy-source acceptance from formal editorial approval.
-- This permits transparent reuse of existing lesson knowledge checks without
-- falsely recording that an AI or specialist editorial review took place.

alter table public.cybertrust_assessment_questions
  add column source_acceptance_status text not null default 'not_reviewed',
  add column source_accepted_by text,
  add column source_accepted_at timestamptz,
  add column source_acceptance_basis text;

alter table public.cybertrust_assessment_questions
  add constraint cybertrust_assessment_source_acceptance_status_check
    check (source_acceptance_status in ('not_reviewed','accepted_from_academy','rejected')),
  add constraint cybertrust_assessment_source_acceptance_metadata_check
    check (
      source_acceptance_status <> 'accepted_from_academy'
      or (
        source_manifest_verified = true
        and nullif(trim(source_file), '') is not null
        and source_blob_sha ~ '^[a-f0-9]{40}$'
        and nullif(trim(source_accepted_by), '') is not null
        and source_accepted_at is not null
        and nullif(trim(source_acceptance_basis), '') is not null
      )
    ),
  drop constraint cybertrust_assessment_published_gate,
  add constraint cybertrust_assessment_published_gate
    check (
      publication_status <> 'published'
      or (
        active = true
        and (
          (
            editorial_review_status = 'approved'
            and approved_at is not null
            and published_at is not null
          )
          or
          (
            source_acceptance_status = 'accepted_from_academy'
            and source_accepted_at is not null
            and published_at is not null
          )
        )
      )
    );

create index cybertrust_assessment_source_acceptance_idx
  on public.cybertrust_assessment_questions(source_acceptance_status, module_number);

create or replace view public.cybertrust_assessment_question_public
with (security_invoker = true)
as
select
  question_id,
  module_id,
  module_number,
  lesson_id,
  primary_domain,
  prompt,
  options,
  sort_order
from public.cybertrust_assessment_questions
where active = true
  and publication_status = 'published'
  and (
    editorial_review_status = 'approved'
    or source_acceptance_status = 'accepted_from_academy'
  );

alter view public.cybertrust_assessment_question_public
  set (security_invoker = true);
