-- Public CybaKong notification centre.
-- Supabase Auth users are deliberately kept separate from Pioneer pi_uid identities.
create table if not exists public.cybakong_public_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (char_length(type) between 1 and 100),
  title text not null check (char_length(title) between 1 and 180),
  body text not null check (char_length(body) between 1 and 2000),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
  dedupe_key text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists cybakong_public_notifications_user_created_idx
  on public.cybakong_public_notifications (user_id, created_at desc);
create index if not exists cybakong_public_notifications_unread_idx
  on public.cybakong_public_notifications (user_id, created_at desc)
  where read_at is null;
create unique index if not exists cybakong_public_notifications_dedupe_idx
  on public.cybakong_public_notifications (user_id, dedupe_key)
  where dedupe_key is not null;

alter table public.cybakong_public_notifications enable row level security;
revoke all on public.cybakong_public_notifications from anon, authenticated;
grant select, insert, update, delete on public.cybakong_public_notifications to service_role;

create or replace function public.cybakong_public_emit_notification(
  p_user_id uuid,
  p_type text,
  p_title text,
  p_body text,
  p_data jsonb default '{}'::jsonb,
  p_dedupe_key text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
begin
  if p_user_id is null or not exists (
    select 1 from auth.users u where u.id = p_user_id
  ) then
    return null;
  end if;

  insert into public.cybakong_public_notifications
    (user_id, type, title, body, data, dedupe_key)
  values
    (p_user_id, p_type, p_title, p_body, coalesce(p_data, '{}'::jsonb), p_dedupe_key)
  on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing
  returning id into v_id;

  if v_id is null and p_dedupe_key is not null then
    select n.id into v_id
    from public.cybakong_public_notifications n
    where n.user_id = p_user_id and n.dedupe_key = p_dedupe_key
    limit 1;
  end if;
  return v_id;
end;
$function$;

revoke all on function public.cybakong_public_emit_notification(uuid,text,text,text,jsonb,text)
  from public, anon, authenticated;
grant execute on function public.cybakong_public_emit_notification(uuid,text,text,text,jsonb,text)
  to service_role;
