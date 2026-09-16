create table if not exists public.incident_submissions (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  status text not null default 'Submitted' check (status in ('Submitted','Under Review','Needs More Information','Verified','Published','Rejected','Private/Restricted')),
  reporter_name text,
  reporter_email text,
  reporter_phone text,
  incident_date date,
  country text,
  state_region text,
  category text not null,
  amount_involved numeric,
  amount_currency text default 'NGN',
  what_happened text not null,
  warning_signs text,
  what_happened_after text,
  actions_taken text,
  evidence_available boolean not null default false,
  evidence_description text,
  consent_to_follow_up boolean not null default false,
  consent_to_anonymized_publication boolean not null default false,
  reviewer_notes text,
  reviewed_at timestamptz,
  published_incident_id text references public.incidents(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists incident_submissions_status_idx on public.incident_submissions(status);
create index if not exists incident_submissions_submitted_at_idx on public.incident_submissions(submitted_at desc);

alter table public.incident_submissions enable row level security;

drop policy if exists "Public can submit incidents for review" on public.incident_submissions;
create policy "Public can submit incidents for review"
on public.incident_submissions
for insert
to anon, authenticated
with check (
  what_happened is not null
  and length(trim(what_happened)) >= 20
  and category is not null
  and length(trim(category)) > 0
  and consent_to_anonymized_publication = true
);

drop policy if exists "Authenticated users can review incident submissions" on public.incident_submissions;
create policy "Authenticated users can review incident submissions"
on public.incident_submissions
for select
to authenticated
using (true);

drop policy if exists "Authenticated reviewers can update incident submissions" on public.incident_submissions;
create policy "Authenticated reviewers can update incident submissions"
on public.incident_submissions
for update
 to authenticated
using (true)
with check (true);

drop policy if exists "Public cannot read incident submissions" on public.incident_submissions;

create or replace function public.set_incident_submission_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists incident_submissions_updated_at on public.incident_submissions;
create trigger incident_submissions_updated_at
before update on public.incident_submissions
for each row execute function public.set_incident_submission_updated_at();

grant insert on public.incident_submissions to anon;
grant insert, select, update on public.incident_submissions to authenticated;
