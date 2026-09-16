drop policy if exists "Authenticated users can review incident submissions" on public.incident_submissions;
drop policy if exists "Authenticated reviewers can update incident submissions" on public.incident_submissions;

create policy "Root admins can review incident submissions"
on public.incident_submissions
for select
to authenticated
using (public.is_root_admin());

create policy "Root admins can update incident submissions"
on public.incident_submissions
for update
to authenticated
using (public.is_root_admin())
with check (public.is_root_admin());

grant select, update on public.incident_submissions to authenticated;
