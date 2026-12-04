-- Enable Supabase Realtime delivery for the public CybaKong notification feed.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'cybakong_public_notifications'
  ) then
    alter publication supabase_realtime add table public.cybakong_public_notifications;
  end if;
end;
$$;