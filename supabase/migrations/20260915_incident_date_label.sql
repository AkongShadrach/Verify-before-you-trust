-- Store a public incident-date label separately from date_reported.
-- This avoids inventing an exact day when the case only establishes the month/year.
alter table public.incidents add column if not exists incident_date_label text;
update public.incidents set incident_date_label = 'July 2026' where id = '001';
