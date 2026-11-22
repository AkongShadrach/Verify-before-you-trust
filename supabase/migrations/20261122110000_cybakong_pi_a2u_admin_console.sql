-- Controlled Testnet A2U admin-console ledger.
-- Server-only: browser roles cannot read or modify payout records.
create table if not exists public.cybakong_pi_a2u_admin_payments (
  id uuid primary key default gen_random_uuid(),
  admin_pi_uid text not null,
  recipient_pi_uid text not null,
  recipient_wallet_address text not null,
  amount numeric(20,8) not null check (amount > 0 and amount <= 0.01),
  memo text not null,
  network text not null check (network = 'Pi Testnet'),
  pi_payment_id text unique,
  txid text unique,
  status text not null default 'initiating'
    check (status in ('initiating','created','submitted','completed','failed','cancelled','blocked')),
  error_code text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint cybakong_pi_a2u_admin_recipient_uid_unique unique (recipient_pi_uid),
  constraint cybakong_pi_a2u_admin_wallet_unique unique (recipient_wallet_address)
);

create index if not exists cybakong_pi_a2u_admin_payments_status_created_idx
  on public.cybakong_pi_a2u_admin_payments(status, created_at desc);

alter table public.cybakong_pi_a2u_admin_payments enable row level security;
revoke all on public.cybakong_pi_a2u_admin_payments from public, anon, authenticated;
grant all on public.cybakong_pi_a2u_admin_payments to service_role;

comment on table public.cybakong_pi_a2u_admin_payments is
  'Server-only ledger for developer-authorized, fixed 0.01 Pi Testnet A2U qualification payouts. One payment per Pi UID and receiving wallet.';
