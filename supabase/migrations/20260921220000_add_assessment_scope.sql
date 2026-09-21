-- Support full and focused security-area assessments.
-- Full assessments cover all active questions; focused assessments belong
-- to one security area and save only that area's answers.

alter table public.security_assessments
  add column if not exists assessment_scope text not null default 'all'
    check (assessment_scope in ('all', 'area')),
  add column if not exists security_area_id uuid null
    references public.security_areas(id);

create index if not exists security_assessments_user_scope_idx
  on public.security_assessments(user_id, assessment_scope, security_area_id, created_at desc);

notify pgrst, 'reload schema';
