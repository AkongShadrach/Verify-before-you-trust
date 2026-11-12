-- Formal editorial review metadata and approval/publication gates.
-- Applied to VERIFY_BEFORE_YOU_TRUST while assessment tables were empty.

alter table public.cybertrust_assessment_questions
  add column editorial_outcome text,
  add column difficulty text,
  add column competency text,
  add column item_type text,
  add column secondary_tags jsonb not null default '[]'::jsonb,
  add column review_rubric jsonb not null default '{}'::jsonb,
  add column review_notes text,
  add column reviewed_by text,
  add column reviewed_at timestamptz,
  add column approved_at timestamptz,
  add column published_at timestamptz,
  add column revision_number integer not null default 1,
  add column revision_reason text,
  add column canonical_question_id uuid,
  add column retired_at timestamptz;

alter table public.cybertrust_assessment_questions
  add constraint cybertrust_assessment_editorial_outcome_check
    check (editorial_outcome is null or editorial_outcome in ('keep','revise','merge','exclude','specialist_review')),
  add constraint cybertrust_assessment_difficulty_check
    check (difficulty is null or difficulty in ('foundational','intermediate','advanced')),
  add constraint cybertrust_assessment_item_type_check
    check (item_type is null or item_type in ('knowledge','scenario_judgement')),
  add constraint cybertrust_assessment_review_status_check
    check (editorial_review_status in ('pending','under_review','revision_required','specialist_review','approved','excluded','merged')),
  add constraint cybertrust_assessment_publication_status_check
    check (publication_status in ('draft','published','retired')),
  add constraint cybertrust_assessment_secondary_tags_array
    check (jsonb_typeof(secondary_tags) = 'array'),
  add constraint cybertrust_assessment_review_rubric_object
    check (jsonb_typeof(review_rubric) = 'object'),
  add constraint cybertrust_assessment_revision_number_positive
    check (revision_number >= 1),
  add constraint cybertrust_assessment_canonical_question_fk
    foreign key (canonical_question_id)
    references public.cybertrust_assessment_questions(question_id)
    on delete set null,
  add constraint cybertrust_assessment_approval_metadata_complete
    check (
      editorial_review_status <> 'approved'
      or (
        editorial_outcome = 'keep'
        and difficulty is not null
        and nullif(trim(competency), '') is not null
        and item_type is not null
        and nullif(trim(reviewed_by), '') is not null
        and reviewed_at is not null
        and approved_at is not null
      )
    ),
  add constraint cybertrust_assessment_published_gate
    check (
      publication_status <> 'published'
      or (
        editorial_review_status = 'approved'
        and approved_at is not null
        and published_at is not null
        and active = true
      )
    ),
  add constraint cybertrust_assessment_retired_inactive
    check (publication_status <> 'retired' or active = false);

create index cybertrust_assessment_review_queue_idx
  on public.cybertrust_assessment_questions(editorial_review_status, module_number, sort_order);
create index cybertrust_assessment_outcome_idx
  on public.cybertrust_assessment_questions(editorial_outcome);
create index cybertrust_assessment_canonical_question_idx
  on public.cybertrust_assessment_questions(canonical_question_id);
