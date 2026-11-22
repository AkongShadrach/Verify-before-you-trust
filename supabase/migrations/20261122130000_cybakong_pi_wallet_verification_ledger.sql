-- Server-only record of a Pi user's voluntary wallet_address authorization.
-- Never store the Pi OAuth access token or any wallet secret.
create table if not exists public.cybakong_pi_wallet_verifications (
  pi_uid text primary key references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  pi_username text,
  wallet_address text not null check (wallet_address ~ '^G[A-Z2-7]{55}$'),
  granted_scopes text[] not null default array['username','wallet_address']::text[],
  verification_status text not null default 'verified'
    check (verification_status in ('verified','revoked','failed')),
  verified_at timestamptz not null default now(),
  last_verified_at timestamptz not null default now(),
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cybakong_pi_wallet_verifications_status_idx
  on public.cybakong_pi_wallet_verifications(verification_status, last_verified_at desc);

alter table public.cybakong_pi_wallet_verifications enable row level security;
revoke all on public.cybakong_pi_wallet_verifications from public, anon, authenticated;
grant all on public.cybakong_pi_wallet_verifications to service_role;

comment on table public.cybakong_pi_wallet_verifications is
  'Server-only evidence that Pi returned a matching UID and public wallet address after voluntary wallet_address authorization. No OAuth tokens or private keys are stored.';
