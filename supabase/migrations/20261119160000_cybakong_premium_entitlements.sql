-- CybaKong Premium entitlement foundation.
-- Payment verification and entitlement changes are server-only. Existing learner
-- progress, XP, XRupees, achievements and activity records are intentionally untouched.

create table if not exists public.cybakong_pi_subscriptions (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  plan_key text not null check (plan_key in ('premium_monthly','premium_annual')),
  status text not null default 'pending'
    check (status in ('pending','active','expired','cancelled','failed')),
  starts_at timestamptz,
  expires_at timestamptz,
  payment_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybakong_subscription_period_check check (
    (status <> 'active') or
    (starts_at is not null and expires_at is not null and expires_at > starts_at)
  )
);

create index if not exists cybakong_pi_subscriptions_user_status_idx
  on public.cybakong_pi_subscriptions(pi_uid, status, expires_at desc);
create unique index if not exists cybakong_pi_one_active_subscription_per_user
  on public.cybakong_pi_subscriptions(pi_uid)
  where status = 'active';

create table if not exists public.cybakong_pi_payments (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  subscription_id uuid references public.cybakong_pi_subscriptions(id) on delete set null,
  pi_payment_id text not null unique,
  plan_key text not null check (plan_key in ('premium_monthly','premium_annual')),
  amount numeric(20,8) not null check (amount > 0),
  currency text not null default 'Pi' check (currency = 'Pi'),
  status text not null default 'pending'
    check (status in ('pending','approved','completed','verified','failed','cancelled','refunded')),
  verification_payload jsonb not null default '{}'::jsonb,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cybakong_pi_payments_user_created_idx
  on public.cybakong_pi_payments(pi_uid, created_at desc);
create index if not exists cybakong_pi_payments_status_idx
  on public.cybakong_pi_payments(status, created_at desc);

create table if not exists public.cybakong_pi_feature_usage (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  feature_key text not null,
  resource_key text not null,
  period_key text not null default 'lifetime',
  usage_status text not null default 'consumed'
    check (usage_status in ('reserved','consumed','released')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(pi_uid, feature_key, resource_key, period_key)
);

create index if not exists cybakong_pi_feature_usage_counter_idx
  on public.cybakong_pi_feature_usage(pi_uid, feature_key, period_key, usage_status);

create table if not exists public.cybakong_pi_entitlement_events (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  event_type text not null,
  subscription_id uuid references public.cybakong_pi_subscriptions(id) on delete set null,
  payment_id uuid references public.cybakong_pi_payments(id) on delete set null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cybakong_pi_entitlement_events_user_created_idx
  on public.cybakong_pi_entitlement_events(pi_uid, created_at desc);

alter table public.cybakong_pi_subscriptions enable row level security;
alter table public.cybakong_pi_payments enable row level security;
alter table public.cybakong_pi_feature_usage enable row level security;
alter table public.cybakong_pi_entitlement_events enable row level security;

-- The Pi application uses its trusted server-side Supabase secret key for these
-- operations. No browser role receives direct table access.
revoke all on public.cybakong_pi_subscriptions from anon, authenticated;
revoke all on public.cybakong_pi_payments from anon, authenticated;
revoke all on public.cybakong_pi_feature_usage from anon, authenticated;
revoke all on public.cybakong_pi_entitlement_events from anon, authenticated;

grant all on public.cybakong_pi_subscriptions to service_role;
grant all on public.cybakong_pi_payments to service_role;
grant all on public.cybakong_pi_feature_usage to service_role;
grant all on public.cybakong_pi_entitlement_events to service_role;

comment on table public.cybakong_pi_subscriptions is
  'CybaKong Premium subscription periods for verified Pi identities.';
comment on table public.cybakong_pi_payments is
  'Server-verified Pi payment ledger; Pi payment IDs are unique for idempotency.';
comment on table public.cybakong_pi_feature_usage is
  'Server-recorded Free-tier usage, deduplicated by learner, feature, resource and period.';
comment on table public.cybakong_pi_entitlement_events is
  'Audit log for subscription, payment and entitlement lifecycle changes.';
