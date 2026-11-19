-- Add a bounded lease to feature reservations so crashed requests do not
-- permanently occupy a Free allowance. Existing reservations receive a
-- conservative expiry based on their last update time.

alter table public.cybakong_pi_feature_usage
  add column if not exists reservation_expires_at timestamptz;

update public.cybakong_pi_feature_usage
   set reservation_expires_at = updated_at + interval '15 minutes'
 where usage_status = 'reserved'
   and reservation_expires_at is null;

create or replace function public.cybakong_reserve_feature_usage(
  p_pi_uid text,
  p_feature_key text,
  p_resource_key text,
  p_period_key text,
  p_usage_limit integer,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_existing public.cybakong_pi_feature_usage%rowtype;
  v_used integer;
  v_has_existing boolean := false;
begin
  if p_pi_uid is null or length(trim(p_pi_uid)) = 0
    or p_feature_key is null or length(trim(p_feature_key)) = 0
    or p_resource_key is null or length(trim(p_resource_key)) = 0
    or p_period_key is null or length(trim(p_period_key)) = 0
    or p_usage_limit is null or p_usage_limit < 1 then
    raise exception 'Invalid CybaKong usage reservation arguments.';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(p_pi_uid || ':' || p_feature_key || ':' || p_period_key, 0)
  );

  select *
    into v_existing
    from public.cybakong_pi_feature_usage
   where pi_uid = p_pi_uid
     and feature_key = p_feature_key
     and resource_key = p_resource_key
     and period_key = p_period_key
   for update;

  v_has_existing := found;

  if v_has_existing and v_existing.usage_status = 'consumed' then
    select count(*)::integer into v_used
      from public.cybakong_pi_feature_usage
     where pi_uid = p_pi_uid and feature_key = p_feature_key
       and period_key = p_period_key
       and usage_status in ('reserved', 'consumed');
    return jsonb_build_object(
      'allowed', true, 'already_recorded', true,
      'usage_status', 'consumed', 'used', v_used, 'limit', p_usage_limit
    );
  end if;

  if v_has_existing and v_existing.usage_status = 'reserved'
     and v_existing.reservation_expires_at > now() then
    select count(*)::integer into v_used
      from public.cybakong_pi_feature_usage
     where pi_uid = p_pi_uid and feature_key = p_feature_key
       and period_key = p_period_key
       and usage_status in ('reserved', 'consumed');
    return jsonb_build_object(
      'allowed', true, 'already_recorded', true,
      'usage_status', 'reserved', 'used', v_used, 'limit', p_usage_limit
    );
  end if;

  -- Reclaim an expired reservation before checking the allowance.
  if v_has_existing and v_existing.usage_status = 'reserved' then
    update public.cybakong_pi_feature_usage
       set usage_status = 'released',
           reservation_expires_at = null,
           updated_at = now()
     where id = v_existing.id;
  end if;

  select count(*)::integer into v_used
    from public.cybakong_pi_feature_usage
   where pi_uid = p_pi_uid and feature_key = p_feature_key
     and period_key = p_period_key
     and usage_status in ('reserved', 'consumed');

  if v_used >= p_usage_limit then
    return jsonb_build_object(
      'allowed', false, 'already_recorded', false,
      'usage_status', null, 'used', v_used, 'limit', p_usage_limit
    );
  end if;

  if v_has_existing then
    update public.cybakong_pi_feature_usage
       set usage_status = 'reserved',
           metadata = coalesce(p_metadata, '{}'::jsonb),
           reservation_expires_at = now() + interval '15 minutes',
           updated_at = now()
     where id = v_existing.id;
  else
    insert into public.cybakong_pi_feature_usage (
      pi_uid, feature_key, resource_key, period_key, usage_status,
      metadata, reservation_expires_at
    ) values (
      p_pi_uid, p_feature_key, p_resource_key, p_period_key, 'reserved',
      coalesce(p_metadata, '{}'::jsonb), now() + interval '15 minutes'
    );
  end if;

  return jsonb_build_object(
    'allowed', true, 'already_recorded', false,
    'usage_status', 'reserved', 'used', v_used + 1, 'limit', p_usage_limit
  );
end;
$$;

create or replace function public.cybakong_finalize_feature_usage(
  p_pi_uid text,
  p_feature_key text,
  p_resource_key text,
  p_period_key text,
  p_outcome text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_status text;
begin
  if p_pi_uid is null or length(trim(p_pi_uid)) = 0
    or p_feature_key is null or length(trim(p_feature_key)) = 0
    or p_resource_key is null or length(trim(p_resource_key)) = 0
    or p_period_key is null or length(trim(p_period_key)) = 0
    or p_outcome is null or p_outcome not in ('consume', 'release') then
    raise exception 'Invalid CybaKong usage finalization arguments.';
  end if;

  update public.cybakong_pi_feature_usage
     set usage_status = case when p_outcome = 'consume' then 'consumed' else 'released' end,
         reservation_expires_at = null,
         updated_at = now()
   where pi_uid = p_pi_uid
     and feature_key = p_feature_key
     and resource_key = p_resource_key
     and period_key = p_period_key
     and (
       usage_status = 'reserved'
       or (usage_status = 'consumed' and p_outcome = 'consume')
     )
  returning usage_status into v_status;

  if v_status is null then
    return jsonb_build_object('updated', false, 'usage_status', null);
  end if;

  return jsonb_build_object('updated', true, 'usage_status', v_status);
end;
$$;

revoke all on function public.cybakong_reserve_feature_usage(text, text, text, text, integer, jsonb)
  from public, anon, authenticated;
revoke all on function public.cybakong_finalize_feature_usage(text, text, text, text, text)
  from public, anon, authenticated;

grant execute on function public.cybakong_reserve_feature_usage(text, text, text, text, integer, jsonb)
  to service_role;
grant execute on function public.cybakong_finalize_feature_usage(text, text, text, text, text)
  to service_role;

comment on column public.cybakong_pi_feature_usage.reservation_expires_at is
  'Expiry of an in-flight usage reservation; expired reservations may be reclaimed.';
