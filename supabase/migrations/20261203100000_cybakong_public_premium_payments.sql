-- CybaKong public Premium billing foundation.
-- Public subscribers are keyed by Supabase Auth UUIDs, never Pioneer Pi UIDs.
-- Paystack transaction verification and all writes are server-side.
-- This migration does not modify legacy cybakong_pi_* tables or existing learner progress.

create table if not exists public.cybakong_public_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_key text not null check (plan_key in ('premium_monthly', 'premium_annual')),
  currency text not null check (currency in ('NGN', 'USD')),
  amount_minor bigint not null check (amount_minor > 0),
  billing_interval text not null check (billing_interval in ('monthly', 'annually')),
  status text not null default 'pending'
    check (status in ('pending', 'active', 'past_due', 'cancelled', 'expired', 'failed')),
  payment_provider text not null default 'paystack' check (payment_provider = 'paystack'),
  paystack_customer_code text,
  paystack_subscription_code text,
  paystack_plan_code text,
  authorization_code text,
  starts_at timestamptz,
  current_period_start timestamptz,
  current_period_end timestamptz,
  next_payment_at timestamptz,
  cancel_at_period_end boolean not null default false,
  cancelled_at timestamptz,
  ended_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybakong_public_subscription_period_check check (
    current_period_end is null or current_period_start is null
    or current_period_end > current_period_start
  )
);

create index if not exists cybakong_public_subscriptions_user_created_idx
  on public.cybakong_public_subscriptions(user_id, created_at desc);
create index if not exists cybakong_public_subscriptions_status_period_idx
  on public.cybakong_public_subscriptions(status, current_period_end);
create unique index if not exists cybakong_public_one_active_subscription_per_user
  on public.cybakong_public_subscriptions(user_id)
  where status = 'active';

create unique index if not exists cybakong_public_paystack_subscription_code_uidx
  on public.cybakong_public_subscriptions(paystack_subscription_code)
  where paystack_subscription_code is not null;

create table if not exists public.cybakong_public_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subscription_id uuid references public.cybakong_public_subscriptions(id) on delete set null,
  provider text not null default 'paystack' check (provider = 'paystack'),
  reference text not null unique,
  provider_transaction_id text unique,
  amount_minor bigint not null check (amount_minor > 0),
  currency text not null check (currency in ('NGN', 'USD')),
  plan_key text not null check (plan_key in ('premium_monthly', 'premium_annual')),
  status text not null default 'pending'
    check (status in ('pending', 'success', 'failed', 'abandoned', 'refunded', 'reversed')),
  paid_at timestamptz,
  verified_at timestamptz,
  gateway_response text,
  channel text,
  fees_minor bigint check (fees_minor is null or fees_minor >= 0),
  raw_verification jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cybakong_public_payments_user_created_idx
  on public.cybakong_public_payments(user_id, created_at desc);
create index if not exists cybakong_public_payments_subscription_idx
  on public.cybakong_public_payments(subscription_id, created_at desc);
create index if not exists cybakong_public_payments_status_idx
  on public.cybakong_public_payments(status, created_at desc);

create table if not exists public.cybakong_public_entitlement_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subscription_id uuid references public.cybakong_public_subscriptions(id) on delete set null,
  payment_id uuid references public.cybakong_public_payments(id) on delete set null,
  event_type text not null check (event_type in (
    'checkout_initialized',
    'payment_verified',
    'subscription_activated',
    'subscription_renewed',
    'subscription_past_due',
    'subscription_cancelled',
    'subscription_expired',
    'subscription_reactivated',
    'refund_recorded',
    'admin_grant',
    'admin_revoke'
  )),
  source text not null default 'system' check (source in ('system', 'paystack_webhook', 'admin')),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cybakong_public_entitlement_events_user_created_idx
  on public.cybakong_public_entitlement_events(user_id, created_at desc);
create index if not exists cybakong_public_entitlement_events_subscription_idx
  on public.cybakong_public_entitlement_events(subscription_id, created_at desc);

-- Paystack webhook events are persisted before processing. The unique provider
-- event key makes webhook retries safe and prevents duplicate entitlement changes.
create table if not exists public.cybakong_public_payment_webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'paystack' check (provider = 'paystack'),
  provider_event_key text not null unique,
  event_type text not null,
  payload jsonb not null,
  processing_status text not null default 'received'
    check (processing_status in ('received', 'processing', 'processed', 'failed', 'ignored')),
  processing_attempts integer not null default 0 check (processing_attempts >= 0),
  last_error text,
  received_at timestamptz not null default now(),
  processed_at timestamptz
);

create index if not exists cybakong_public_webhook_events_status_received_idx
  on public.cybakong_public_payment_webhook_events(processing_status, received_at);

-- RLS: subscribers can read only their own billing records. All inserts,
-- updates, webhook processing and administrative changes use service_role
-- from trusted server routes. No browser role receives write privileges.
alter table public.cybakong_public_subscriptions enable row level security;
alter table public.cybakong_public_payments enable row level security;
alter table public.cybakong_public_entitlement_events enable row level security;
alter table public.cybakong_public_payment_webhook_events enable row level security;

revoke all on public.cybakong_public_subscriptions from anon, authenticated;
revoke all on public.cybakong_public_payments from anon, authenticated;
revoke all on public.cybakong_public_entitlement_events from anon, authenticated;
revoke all on public.cybakong_public_payment_webhook_events from anon, authenticated;

grant select on public.cybakong_public_subscriptions to authenticated;
grant select on public.cybakong_public_payments to authenticated;
grant select on public.cybakong_public_entitlement_events to authenticated;

grant all on public.cybakong_public_subscriptions to service_role;
grant all on public.cybakong_public_payments to service_role;
grant all on public.cybakong_public_entitlement_events to service_role;
grant all on public.cybakong_public_payment_webhook_events to service_role;

drop policy if exists "public subscribers can read own subscriptions"
  on public.cybakong_public_subscriptions;
create policy "public subscribers can read own subscriptions"
  on public.cybakong_public_subscriptions
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "public subscribers can read own payments"
  on public.cybakong_public_payments;
create policy "public subscribers can read own payments"
  on public.cybakong_public_payments
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "public subscribers can read own entitlement events"
  on public.cybakong_public_entitlement_events;
create policy "public subscribers can read own entitlement events"
  on public.cybakong_public_entitlement_events
  for select to authenticated
  using (user_id = (select auth.uid()));

comment on table public.cybakong_public_subscriptions is
  'Public CybaKong Premium billing periods for Supabase Auth users; independent of Pioneer Pi subscriptions.';
comment on table public.cybakong_public_payments is
  'Paystack payment ledger for public CybaKong Premium. Amounts are stored in the currency minor unit.';
comment on table public.cybakong_public_entitlement_events is
  'Append-only audit history for public CybaKong subscription and entitlement lifecycle events.';
comment on table public.cybakong_public_payment_webhook_events is
  'Idempotent inbox for Paystack webhook deliveries and processing outcomes.';
