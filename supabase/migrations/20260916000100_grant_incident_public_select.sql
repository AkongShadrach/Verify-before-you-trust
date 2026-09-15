grant select on table public.incidents to anon, authenticated;

drop policy if exists "Public can read published incidents" on public.incidents;

create policy "Public can read published incidents"
on public.incidents
for select
to public
using (published = true);
