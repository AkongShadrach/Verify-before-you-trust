-- Server-only A2U integration test ledger. No browser role can read or mutate payouts.
create table if not exists public.cybakong_pi_a2u_payments (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  purpose text not null check (purpose in ('integration_test')),
  pi_payment_id text unique,
  txid text unique,
  amount numeric(20,8) not null check (amount > 0),
  memo text not null,
  status text not null default 'initiating'
    check (status in ('initiating','created','submitted','completed','failed','blocked')),
  metadata jsonb not null default '{}'::jsonb,
  error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (pi_uid, purpose)
);

create index if not exists cybakong_pi_a2u_payments_status_created_idx
  on public.cybakong_pi_a2u_payments(status, created_at desc);

alter table public.cybakong_pi_a2u_payments enable row level security;
revoke all on public.cybakong_pi_a2u_payments from public, anon, authenticated;
grant all on public.cybakong_pi_a2u_payments to service_role;

comment on table public.cybakong_pi_a2u_payments is
  'Server-only audit ledger for the one-time, fixed-amount Pi Testnet A2U integration self-test.';
