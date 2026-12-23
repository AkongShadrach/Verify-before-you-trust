-- Bridge only public CybaKong rows out of the legacy compatibility tables.
-- Public identities are stored as "public:<Supabase Auth UUID>" in the legacy
-- pi_uid columns. Real Pi identities are intentionally excluded.
--
-- This migration is additive: it preserves every legacy row and copies public
-- communities, memberships, accepted/pending invitations and player
-- registrations into the UUID-based VBYT competition tables.

begin;

do $$
begin
  if exists (
    select 1
    from public.cybertrust_pi_competition_communities legacy
    join public.competition_communities current on current.id = legacy.id
    where legacy.created_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
      and current.name is distinct from legacy.name
  ) then
    raise exception 'Public CybaKong community ID collision detected; refusing to bridge mismatched community records.';
  end if;

  if exists (
    select 1
    from public.cybertrust_pi_intercommunity_competitions legacy
    join public.intercommunity_competitions current on current.id = legacy.id
    where legacy.proposed_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
      and current.title is distinct from legacy.title
  ) then
    raise exception 'Public CybaKong competition ID collision detected; refusing to bridge mismatched competition records.';
  end if;
end;
$$;

-- 1. Copy public communities, retaining their existing community IDs.
insert into public.competition_communities (
  id, name, description, community_type, created_by, join_code,
  created_at, discovery_visibility, competition_requests_enabled
)
select
  legacy.id,
  legacy.name,
  legacy.description,
  legacy.community_type,
  case when legacy.created_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.created_by_pi_uid from 8)::uuid end,
  legacy.join_code,
  legacy.created_at,
  legacy.discovery_visibility,
  legacy.competition_requests_enabled
from public.cybertrust_pi_competition_communities legacy
join public.profiles creator
  on creator.id = case when legacy.created_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.created_by_pi_uid from 8)::uuid end
where legacy.created_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
on conflict do nothing;

-- 2. Copy only memberships whose namespaced UUID resolves to a public profile.
insert into public.competition_community_members (
  community_id, user_id, role, joined_at
)
select
  legacy.community_id,
  case when legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.pi_uid from 8)::uuid end,
  legacy.role,
  legacy.joined_at
from public.cybertrust_pi_competition_community_members legacy
join public.competition_communities community on community.id = legacy.community_id
join public.profiles member_profile
  on member_profile.id = case when legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.pi_uid from 8)::uuid end
where legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
on conflict do nothing;

-- 3. Copy public-created competitions only when both communities and both
-- public account identities can be resolved. Preserve status and schedule.
insert into public.intercommunity_competitions (
  id, community_a_id, community_b_id, proposed_by, title, description,
  starts_at, ends_at, status, created_at, responded_by, responded_at,
  workflow_status
)
select
  legacy.id,
  legacy.community_a_id,
  legacy.community_b_id,
  case when legacy.proposed_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.proposed_by_pi_uid from 8)::uuid end,
  legacy.title,
  legacy.description,
  legacy.starts_at,
  legacy.ends_at,
  legacy.status,
  legacy.created_at,
  case
    when legacy.responded_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
      then case when legacy.responded_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.responded_by_pi_uid from 8)::uuid end
    else null
  end,
  legacy.responded_at,
  'interest_open'
from public.cybertrust_pi_intercommunity_competitions legacy
join public.competition_communities community_a on community_a.id = legacy.community_a_id
join public.competition_communities community_b on community_b.id = legacy.community_b_id
join public.profiles proposer
  on proposer.id = case when legacy.proposed_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.proposed_by_pi_uid from 8)::uuid end
left join public.profiles responder
  on responder.id = case when legacy.responded_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.responded_by_pi_uid from 8)::uuid end
where legacy.proposed_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
  and (
    legacy.responded_by_pi_uid is null
    or (
      legacy.responded_by_pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
      and responder.id is not null
    )
  )
on conflict do nothing;

-- 4. Copy public player registrations for competitions successfully bridged.
insert into public.intercommunity_competition_players (
  competition_id, community_id, user_id, baseline_xp
)
select
  legacy.competition_id,
  legacy.community_id,
  case when legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.pi_uid from 8)::uuid end,
  legacy.baseline_xp
from public.cybertrust_pi_intercommunity_competition_players legacy
join public.intercommunity_competitions competition
  on competition.id = legacy.competition_id
join public.competition_communities community
  on community.id = legacy.community_id
join public.profiles player
  on player.id = case when legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then substring(legacy.pi_uid from 8)::uuid end
where legacy.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
on conflict do nothing;

commit;
