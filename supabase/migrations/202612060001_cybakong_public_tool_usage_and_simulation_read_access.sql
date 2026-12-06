-- Public CybaKong tool allowances and Preview Simulation Lab read access.
-- This is additive: it creates a dedicated public-account usage table and
-- grants the backend service role read access to the existing simulation catalogue.

create table if not exists public.cybakong_public_tool_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  feature_key text not null check (feature_key in (
    'scam_analyzer',
    'url_link_checker',
    'message_email_analyzer',
    'crypto_safety_checker',
    'personal_security_checker'
  )),
  usage_month date not null,
  used_count integer not null default 0 check (used_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, feature_key, usage_month)
);

alter table public.cybakong_public_tool_usage enable row level security;
revoke all on public.cybakong_public_tool_usage from anon, authenticated;
grant select, insert, update, delete on public.cybakong_public_tool_usage to service_role;

create or replace function public.consume_cybakong_public_tool_usage(
  p_user_id uuid,
  p_feature_key text,
  p_limit integer default 3,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_month date;
  v_used integer;
  v_premium boolean;
  v_resets_at timestamptz;
begin
  if p_user_id is null or p_feature_key not in (
    'scam_analyzer',
    'url_link_checker',
    'message_email_analyzer',
    'crypto_safety_checker',
    'personal_security_checker'
  ) or p_limit is null or p_limit < 1 or p_limit > 100 then
    raise exception 'Invalid public CybaKong tool usage request';
  end if;

  if auth.role() <> 'service_role' and auth.uid() is distinct from p_user_id then
    raise exception 'Not authorized to consume another user allowance';
  end if;

  v_premium := public.cybakong_public_user_has_premium(p_user_id, p_now);
  v_month := date_trunc('month', p_now at time zone 'UTC')::date;
  v_resets_at := ((v_month + interval '1 month')::timestamp at time zone 'UTC');

  if v_premium then
    return jsonb_build_object(
      'allowed', true,
      'premium', true,
      'used', 0,
      'limit', null,
      'remaining', null,
      'resetsAt', v_resets_at
    );
  end if;

  insert into public.cybakong_public_tool_usage(user_id, feature_key, usage_month, used_count, updated_at)
  values (p_user_id, p_feature_key, v_month, 1, p_now)
  on conflict (user_id, feature_key, usage_month)
  do update set
    used_count = public.cybakong_public_tool_usage.used_count + 1,
    updated_at = excluded.updated_at
  where public.cybakong_public_tool_usage.used_count < p_limit
  returning used_count into v_used;

  if v_used is not null then
    return jsonb_build_object(
      'allowed', true,
      'premium', false,
      'used', v_used,
      'limit', p_limit,
      'remaining', greatest(p_limit - v_used, 0),
      'resetsAt', v_resets_at
    );
  end if;

  select used_count into v_used
  from public.cybakong_public_tool_usage
  where user_id = p_user_id
    and feature_key = p_feature_key
    and usage_month = v_month;

  return jsonb_build_object(
    'allowed', false,
    'premium', false,
    'used', coalesce(v_used, p_limit),
    'limit', p_limit,
    'remaining', 0,
    'resetsAt', v_resets_at
  );
end;
$$;

revoke all on function public.consume_cybakong_public_tool_usage(uuid, text, integer, timestamptz) from public, anon;
grant execute on function public.consume_cybakong_public_tool_usage(uuid, text, integer, timestamptz) to authenticated, service_role;

grant select on public.simulation_scenarios to service_role;
grant select on public.security_areas to service_role;
grant select on public.cybakong_public_simulation_attempts to service_role;
