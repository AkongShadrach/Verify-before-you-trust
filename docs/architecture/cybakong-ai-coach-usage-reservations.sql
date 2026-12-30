-- DESIGN DRAFT ONLY — not a migration and not applied to any database.
-- Generate the final migration with `supabase migration new cybakong_ai_coach_usage_reservations`.
-- Review locally, apply only to a non-production/preview database, then verify.
--
-- Atomic monthly reservation ledger for public CybaKong AI Cyber Coach.
-- IMPORTANT: expires_at is an operational age marker, NOT an automatic quota release.
-- Reserved rows continue counting until finalization or a verified safe release.
-- Never expire/release an ambiguous provider outcome automatically.
-- RPCs run as SECURITY INVOKER: service_role has explicit table privileges,
-- so these functions do not need SECURITY DEFINER or an RLS bypass.
-- Existing public tool usage keys and Pi usage are deliberately untouched.
-- user_id is the verified UUID from the primary CybaKong auth project. This
-- isolated ledger intentionally has no auth.users foreign key: test identities
-- remain in the primary auth project and are not copied into this database.

create table if not exists public.cybakong_ai_coach_usage_monthly (
  user_id uuid not null,
  usage_month date not null,
  used_count integer not null default 0 check (used_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, usage_month)
);

create table if not exists public.cybakong_ai_coach_reservations (
  reservation_id uuid primary key,
  user_id uuid not null,
  usage_month date not null,
  plan text not null check (plan in ('free', 'premium')),
  status text not null check (status in ('reserved', 'consumed', 'released')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  finalized_at timestamptz,
  input_tokens integer not null default 0 check (input_tokens >= 0),
  output_tokens integer not null default 0 check (output_tokens >= 0),
  model text,
  provider_request_id text,
  provider_outcome text not null default 'pending'
    check (provider_outcome in ('pending', 'not_invoked', 'succeeded', 'unknown')),
  reconciliation_status text not null default 'not_required'
    check (reconciliation_status in ('not_required', 'pending', 'reconciled', 'manual_review')),
  provider_error_code text,
  last_checked_at timestamptz
);

create index if not exists cybakong_ai_coach_reservations_active_idx
  on public.cybakong_ai_coach_reservations (user_id, usage_month, expires_at)
  where status = 'reserved';

alter table public.cybakong_ai_coach_usage_monthly enable row level security;
alter table public.cybakong_ai_coach_reservations enable row level security;
revoke all on public.cybakong_ai_coach_usage_monthly from anon, authenticated;
revoke all on public.cybakong_ai_coach_reservations from anon, authenticated;
grant select, insert, update, delete on public.cybakong_ai_coach_usage_monthly to service_role;
grant select, insert, update, delete on public.cybakong_ai_coach_reservations to service_role;

create or replace function public.reserve_cybakong_ai_coach_usage(
  p_user_id uuid,
  p_reservation_id uuid,
  p_plan text,
  p_monthly_limit integer,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_month date;
  v_used integer;
  v_reserved integer;
  v_limit integer;
  v_resets_at timestamptz;
begin
  if p_user_id is null or p_reservation_id is null or p_now is null
     or p_plan is null or p_monthly_limit is null
     or p_plan not in ('free', 'premium')
     or (p_plan = 'free' and p_monthly_limit <> 10)
     or (p_plan = 'premium' and p_monthly_limit <> 100) then
    raise exception 'Invalid CybaKong AI usage reservation';
  end if;

  v_limit := p_monthly_limit;
  v_month := date_trunc('month', p_now at time zone 'UTC')::date;
  v_resets_at := ((v_month + interval '1 month')::timestamp at time zone 'UTC');

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_month::text, 0));

  insert into public.cybakong_ai_coach_usage_monthly (user_id, usage_month)
  values (p_user_id, v_month)
  on conflict (user_id, usage_month) do nothing;

  select used_count into v_used
  from public.cybakong_ai_coach_usage_monthly
  where user_id = p_user_id and usage_month = v_month
  for update;

  select count(*)::integer into v_reserved
  from public.cybakong_ai_coach_reservations
  where user_id = p_user_id
    and usage_month = v_month
    and status = 'reserved';

  if v_used + v_reserved >= v_limit then
    return jsonb_build_object(
      'allowed', false,
      'used', v_used,
      'limit', v_limit,
      'remaining', 0,
      'resetsAt', v_resets_at
    );
  end if;

  insert into public.cybakong_ai_coach_reservations (
    reservation_id, user_id, usage_month, plan, status, created_at, expires_at
  ) values (
    p_reservation_id, p_user_id, v_month, p_plan, 'reserved', p_now, p_now + interval '2 minutes'
  );

  return jsonb_build_object(
    'allowed', true,
    'used', v_used,
    'limit', v_limit,
    'remaining', greatest(v_limit - v_used - v_reserved - 1, 0),
    'resetsAt', v_resets_at
  );
end;
$$;

create or replace function public.finalize_cybakong_ai_coach_usage(
  p_reservation_id uuid,
  p_input_tokens integer,
  p_output_tokens integer,
  p_model text,
  p_provider_request_id text,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_reservation public.cybakong_ai_coach_reservations%rowtype;
begin
  if p_reservation_id is null or p_now is null
     or p_input_tokens is null or p_output_tokens is null
     or p_input_tokens < 0 or p_output_tokens < 0 then
    raise exception 'Invalid CybaKong AI usage finalization';
  end if;

  select * into v_reservation
  from public.cybakong_ai_coach_reservations
  where reservation_id = p_reservation_id
  for update;

  if not found then raise exception 'CybaKong AI reservation not found'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_reservation.user_id::text || ':' || v_reservation.usage_month::text, 0));

  if v_reservation.status = 'consumed' then
    return jsonb_build_object('finalized', true, 'idempotent', true);
  end if;
  if v_reservation.status <> 'reserved' then
    raise exception 'CybaKong AI reservation is no longer active';
  end if;

  update public.cybakong_ai_coach_reservations
  set status = 'consumed',
      finalized_at = p_now,
      input_tokens = p_input_tokens,
      output_tokens = p_output_tokens,
      model = left(coalesce(p_model, ''), 120),
      provider_request_id = nullif(left(coalesce(p_provider_request_id, ''), 200), ''),
      provider_outcome = 'succeeded',
      reconciliation_status = 'reconciled',
      provider_error_code = null,
      last_checked_at = p_now
  where reservation_id = p_reservation_id;

  update public.cybakong_ai_coach_usage_monthly
  set used_count = used_count + 1, updated_at = p_now
  where user_id = v_reservation.user_id and usage_month = v_reservation.usage_month;

  if not found then
    raise exception 'Monthly usage ledger row is missing; transaction rolled back';
  end if;

  return jsonb_build_object('finalized', true, 'idempotent', false);
end;
$$;

create or replace function public.record_cybakong_ai_coach_provider_outcome(
  p_reservation_id uuid,
  p_provider_outcome text,
  p_provider_request_id text,
  p_provider_error_code text,
  p_now timestamptz default now(),
  p_input_tokens integer default null,
  p_output_tokens integer default null,
  p_model text default null
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_status text;
begin
  if p_reservation_id is null or p_now is null
     or p_provider_outcome is null
     or p_provider_outcome not in ('succeeded', 'unknown')
     or ((p_input_tokens is null) <> (p_output_tokens is null))
     or (p_input_tokens is not null and p_input_tokens < 0)
     or (p_output_tokens is not null and p_output_tokens < 0)
     or (p_provider_outcome = 'succeeded' and
         (p_input_tokens is null or p_output_tokens is null or nullif(trim(coalesce(p_model, '')), '') is null)) then
    raise exception 'Invalid CybaKong AI provider outcome';
  end if;

  select status into v_status
  from public.cybakong_ai_coach_reservations
  where reservation_id = p_reservation_id
  for update;

  if not found then raise exception 'CybaKong AI reservation not found'; end if;
  if v_status <> 'reserved' then
    return jsonb_build_object('recorded', false, 'reservation_status', v_status);
  end if;

  -- Preserve a prior success; allow later success evidence to resolve unknown.
  update public.cybakong_ai_coach_reservations
  set provider_outcome = case
        when provider_outcome = 'succeeded' then 'succeeded'
        else p_provider_outcome
      end,
      provider_request_id = coalesce(nullif(left(coalesce(p_provider_request_id, ''), 200), ''), provider_request_id),
      provider_error_code = case
        when provider_outcome = 'succeeded' then provider_error_code
        when p_provider_outcome = 'succeeded' then null
        else nullif(left(coalesce(p_provider_error_code, ''), 80), '')
      end,
      input_tokens = coalesce(p_input_tokens, input_tokens),
      output_tokens = coalesce(p_output_tokens, output_tokens),
      model = coalesce(nullif(left(coalesce(p_model, ''), 120), ''), model),
      reconciliation_status = 'pending',
      last_checked_at = p_now
  where reservation_id = p_reservation_id;

  return jsonb_build_object('recorded', true, 'reconciliation_status', 'pending');
end;
$$;

-- Operator/service-role recovery: consume a reservation only after the
-- provider success and its actual token usage have been durably recorded.
-- This function never resolves unknown outcomes and never releases quota.
create or replace function public.reconcile_cybakong_ai_coach_succeeded(
  p_reservation_id uuid,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_reservation public.cybakong_ai_coach_reservations%rowtype;
begin
  if p_reservation_id is null or p_now is null then
    raise exception 'Invalid CybaKong AI reconciliation request';
  end if;

  select * into v_reservation
  from public.cybakong_ai_coach_reservations
  where reservation_id = p_reservation_id
  for update;

  if not found then raise exception 'CybaKong AI reservation not found'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_reservation.user_id::text || ':' || v_reservation.usage_month::text, 0));

  if v_reservation.status = 'consumed' then
    return jsonb_build_object('reconciled', true, 'idempotent', true);
  end if;
  if v_reservation.status <> 'reserved' then
    raise exception 'CybaKong AI reservation is no longer active';
  end if;
  if v_reservation.provider_outcome <> 'succeeded'
     or v_reservation.input_tokens < 0
     or v_reservation.output_tokens < 0
     or nullif(trim(coalesce(v_reservation.model, '')), '') is null then
    raise exception 'Reservation lacks durable confirmed provider success and token usage';
  end if;

  update public.cybakong_ai_coach_reservations
  set status = 'consumed',
      finalized_at = p_now,
      reconciliation_status = 'reconciled',
      provider_error_code = null,
      last_checked_at = p_now
  where reservation_id = p_reservation_id;

  update public.cybakong_ai_coach_usage_monthly
  set used_count = used_count + 1, updated_at = p_now
  where user_id = v_reservation.user_id and usage_month = v_reservation.usage_month;

  if not found then
    raise exception 'Monthly usage ledger row is missing; transaction rolled back';
  end if;

  return jsonb_build_object('reconciled', true, 'idempotent', false);
end;
$$;

create or replace function public.release_cybakong_ai_coach_usage(
  p_reservation_id uuid,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_reservation public.cybakong_ai_coach_reservations%rowtype;
begin
  if p_reservation_id is null or p_now is null then
    raise exception 'Invalid CybaKong AI reservation';
  end if;

  select * into v_reservation
  from public.cybakong_ai_coach_reservations
  where reservation_id = p_reservation_id
  for update;

  if not found then raise exception 'CybaKong AI reservation not found'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_reservation.user_id::text || ':' || v_reservation.usage_month::text, 0));

  if v_reservation.status = 'released' then
    return jsonb_build_object('released', true, 'idempotent', true);
  end if;
  if v_reservation.status = 'consumed' then
    return jsonb_build_object('released', false, 'already_consumed', true);
  end if;
  -- Only release when the provider was never invoked.
  if v_reservation.provider_outcome <> 'pending' then
    return jsonb_build_object(
      'released', false,
      'provider_outcome', v_reservation.provider_outcome,
      'requires_reconciliation', true
    );
  end if;

  update public.cybakong_ai_coach_reservations
  set status = 'released',
      finalized_at = p_now,
      provider_outcome = 'not_invoked',
      reconciliation_status = 'reconciled',
      last_checked_at = p_now
  where reservation_id = p_reservation_id;

  return jsonb_build_object('released', true, 'idempotent', false);
end;
$$;

revoke all on function public.reserve_cybakong_ai_coach_usage(uuid, uuid, text, integer, timestamptz) from public, anon, authenticated;
revoke all on function public.finalize_cybakong_ai_coach_usage(uuid, integer, integer, text, text, timestamptz) from public, anon, authenticated;
revoke all on function public.record_cybakong_ai_coach_provider_outcome(uuid, text, text, text, timestamptz, integer, integer, text) from public, anon, authenticated;
revoke all on function public.reconcile_cybakong_ai_coach_succeeded(uuid, timestamptz) from public, anon, authenticated;
revoke all on function public.release_cybakong_ai_coach_usage(uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.reserve_cybakong_ai_coach_usage(uuid, uuid, text, integer, timestamptz) to service_role;
grant execute on function public.finalize_cybakong_ai_coach_usage(uuid, integer, integer, text, text, timestamptz) to service_role;
grant execute on function public.record_cybakong_ai_coach_provider_outcome(uuid, text, text, text, timestamptz, integer, integer, text) to service_role;
grant execute on function public.reconcile_cybakong_ai_coach_succeeded(uuid, timestamptz) to service_role;
grant execute on function public.release_cybakong_ai_coach_usage(uuid, timestamptz) to service_role;
