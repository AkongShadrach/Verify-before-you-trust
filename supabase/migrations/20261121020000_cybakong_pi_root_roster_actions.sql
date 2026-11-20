-- Preserve the meaning of existing registrations: players who already joined
-- a team are treated as confirmed; only newly selected replacements need a
-- fresh confirmation from their own Pi account.
insert into public.cybertrust_pi_intercommunity_roster_state (competition_id, community_id)
select c.id, team.community_id
from public.cybertrust_pi_intercommunity_competitions c
cross join lateral (values (c.community_a_id), (c.community_b_id)) as team(community_id)
on conflict (competition_id, community_id) do nothing;

insert into public.cybertrust_pi_intercommunity_player_status
  (competition_id, pi_uid, community_id, availability_status, confirmation_status)
select p.competition_id, p.pi_uid, p.community_id, 'available', 'confirmed'
from public.cybertrust_pi_intercommunity_competition_players p
on conflict (competition_id, pi_uid) do nothing;

-- Atomic Pi inter-community roster operations.
-- Functions are SECURITY INVOKER and executable only by the server service_role.
-- The API must verify the signed Pi session and Root Admin UID before root actions.
-- Replacement responses are submitted only after the API verifies the player's own Pi UID.

create or replace function public.cybakong_pi_root_roster_action(
  p_action text,
  p_competition_id uuid,
  p_community_id uuid default null,
  p_subject_pi_uid text default null,
  p_replacement_pi_uid text default null,
  p_actor_pi_uid text default null,
  p_reason text default null
)
returns jsonb
language plpgsql
set search_path = ''
as $function$
declare
  v_competition public.cybertrust_pi_intercommunity_competitions%rowtype;
  v_roster public.cybertrust_pi_intercommunity_roster_state%rowtype;
  v_subject public.cybertrust_pi_intercommunity_competition_players%rowtype;
  v_candidate public.cybertrust_pi_competition_community_members%rowtype;
  v_xp bigint;
  v_version integer;
  v_now timestamptz := now();
begin
  if current_user <> 'service_role' then
    raise exception using errcode = '42501', message = 'Operation is restricted to the server service role.';
  end if;
  if p_actor_pi_uid is null or length(trim(p_actor_pi_uid)) = 0 then
    raise exception using errcode = '22023', message = 'An authenticated Pi actor is required.';
  end if;
  if p_action not in ('mark_unavailable', 'select_replacement', 'submit_roster', 'confirm_replacement', 'decline_replacement') then
    raise exception using errcode = '22023', message = 'Unsupported roster action.';
  end if;

  select * into v_competition
  from public.cybertrust_pi_intercommunity_competitions
  where id = p_competition_id
  for update;
  if not found then
    raise exception using errcode = 'P0002', message = 'Competition not found.';
  end if;

  if v_competition.status <> 'accepted' or v_now >= v_competition.starts_at then
    raise exception using errcode = '55000', message = 'Roster changes are closed because the competition is not upcoming.';
  end if;

  if p_action in ('mark_unavailable', 'select_replacement', 'submit_roster') then
    if p_community_id is null or p_community_id not in (v_competition.community_a_id, v_competition.community_b_id) then
      raise exception using errcode = '22023', message = 'Choose a community participating in this competition.';
    end if;
    insert into public.cybertrust_pi_intercommunity_roster_state (competition_id, community_id)
    values (p_competition_id, p_community_id)
    on conflict (competition_id, community_id) do nothing;
    select * into v_roster
    from public.cybertrust_pi_intercommunity_roster_state
    where competition_id = p_competition_id and community_id = p_community_id
    for update;
  end if;

  if p_action = 'mark_unavailable' then
    if p_subject_pi_uid is null then
      raise exception using errcode = '22023', message = 'Select the unavailable participant.';
    end if;
    select * into v_subject
    from public.cybertrust_pi_intercommunity_competition_players
    where competition_id = p_competition_id and community_id = p_community_id and pi_uid = p_subject_pi_uid
    for update;
    if not found then
      raise exception using errcode = 'P0002', message = 'Participant is not registered for this community team.';
    end if;
    if v_roster.roster_status = 'finalized' then
      raise exception using errcode = '55000', message = 'The final lineup is locked.';
    end if;
    insert into public.cybertrust_pi_intercommunity_player_status
      (competition_id, pi_uid, community_id, availability_status, confirmation_status, unavailable_at, unavailable_reason, updated_at)
    values
      (p_competition_id, p_subject_pi_uid, p_community_id, 'unavailable', 'declined', v_now, nullif(left(trim(coalesce(p_reason, '')), 500), ''), v_now)
    on conflict (competition_id, pi_uid) do update set
      availability_status = 'unavailable',
      confirmation_status = 'declined',
      unavailable_at = v_now,
      unavailable_reason = nullif(left(trim(coalesce(p_reason, '')), 500), ''),
      updated_at = v_now;
    update public.cybertrust_pi_intercommunity_roster_state
    set roster_status = 'roster_open',
        roster_version = roster_version + 1,
        submitted_by_pi_uid = null, submitted_at = null,
        finalized_by_pi_uid = null, finalized_at = null,
        reopened_by_pi_uid = p_actor_pi_uid, reopened_at = v_now,
        updated_at = v_now
    where competition_id = p_competition_id and community_id = p_community_id
    returning roster_version into v_version;
    insert into public.cybertrust_pi_intercommunity_admin_audit
      (competition_id, community_id, actor_pi_uid, action, subject_pi_uid, roster_version, details)
    values
      (p_competition_id, p_community_id, p_actor_pi_uid, 'participant_marked_unavailable', p_subject_pi_uid, v_version,
       jsonb_build_object('reason', nullif(left(trim(coalesce(p_reason, '')), 500), ''))),
      (p_competition_id, p_community_id, p_actor_pi_uid, 'roster_reopened', p_subject_pi_uid, v_version,
       jsonb_build_object('scope', 'affected_community_only'));
    return jsonb_build_object('success', true, 'action', p_action, 'roster_version', v_version);
  elsif p_action = 'select_replacement' then
    if v_roster.roster_status <> 'roster_open' then
      raise exception using errcode = '55000', message = 'Reopen the affected community roster before selecting a replacement.';
    end if;
    if p_subject_pi_uid is null or p_replacement_pi_uid is null or p_subject_pi_uid = p_replacement_pi_uid then
      raise exception using errcode = '22023', message = 'Choose an unavailable participant and a different replacement.';
    end if;
    perform 1 from public.cybertrust_pi_intercommunity_player_status
      where competition_id = p_competition_id and pi_uid = p_subject_pi_uid
        and community_id = p_community_id and availability_status = 'unavailable'
      for update;
    if not found then
      raise exception using errcode = 'P0002', message = 'The original participant is not marked unavailable.';
    end if;
    select * into v_candidate
    from public.cybertrust_pi_competition_community_members
    where community_id = p_community_id and pi_uid = p_replacement_pi_uid
    for update;
    if not found then
      raise exception using errcode = '42501', message = 'Replacement must be a member of the affected community.';
    end if;
    if exists (select 1 from public.cybertrust_pi_intercommunity_competition_players
               where competition_id = p_competition_id and pi_uid = p_replacement_pi_uid) then
      raise exception using errcode = '23505', message = 'That player is already registered in this competition.';
    end if;
    select coalesce(total_xp, 0) into v_xp
    from public.cybertrust_pi_progress where pi_uid = p_replacement_pi_uid;
    insert into public.cybertrust_pi_intercommunity_competition_players
      (competition_id, community_id, pi_uid, baseline_xp)
    values (p_competition_id, p_community_id, p_replacement_pi_uid, coalesce(v_xp, 0));
    insert into public.cybertrust_pi_intercommunity_player_status
      (competition_id, pi_uid, community_id, availability_status, confirmation_status,
       replacement_for_pi_uid, selected_by_root_admin_pi_uid, selected_at, updated_at)
    values
      (p_competition_id, p_replacement_pi_uid, p_community_id, 'available', 'pending',
       p_subject_pi_uid, p_actor_pi_uid, v_now, v_now);
    insert into public.cybertrust_pi_intercommunity_admin_audit
      (competition_id, community_id, actor_pi_uid, action, subject_pi_uid, replacement_pi_uid, roster_version, details)
    values
      (p_competition_id, p_community_id, p_actor_pi_uid, 'replacement_selected', p_subject_pi_uid, p_replacement_pi_uid,
       v_roster.roster_version, jsonb_build_object('confirmation_required', true));
    return jsonb_build_object('success', true, 'action', p_action, 'confirmation_required', true);
  elsif p_action in ('confirm_replacement', 'decline_replacement') then
    if p_replacement_pi_uid is null then
      raise exception using errcode = '22023', message = 'Replacement player is required.';
    end if;
    select * into v_subject
    from public.cybertrust_pi_intercommunity_competition_players
    where competition_id = p_competition_id and pi_uid = p_replacement_pi_uid
    for update;
    if not found then
      raise exception using errcode = 'P0002', message = 'Replacement registration not found.';
    end if;
    select * into v_roster
    from public.cybertrust_pi_intercommunity_roster_state
    where competition_id = p_competition_id and community_id = v_subject.community_id
    for update;
    if not found or v_roster.roster_status <> 'roster_open' then
      raise exception using errcode = '55000', message = 'The replacement response window is closed.';
    end if;
    update public.cybertrust_pi_intercommunity_player_status
    set confirmation_status = case when p_action = 'confirm_replacement' then 'confirmed' else 'declined' end,
        confirmed_at = case when p_action = 'confirm_replacement' then v_now else null end,
        updated_at = v_now
    where competition_id = p_competition_id and pi_uid = p_replacement_pi_uid
      and community_id = v_subject.community_id and replacement_for_pi_uid is not null
      and confirmation_status = 'pending';
    if not found then
      raise exception using errcode = '55000', message = 'No pending replacement confirmation was found.';
    end if;
    insert into public.cybertrust_pi_intercommunity_admin_audit
      (competition_id, community_id, actor_pi_uid, action, subject_pi_uid, replacement_pi_uid, roster_version, details)
    values
      (p_competition_id, v_subject.community_id, p_actor_pi_uid,
       case when p_action = 'confirm_replacement' then 'replacement_confirmed' else 'replacement_declined' end,
       null, p_replacement_pi_uid, v_roster.roster_version, '{}'::jsonb);
    return jsonb_build_object('success', true, 'action', p_action);
  elsif p_action = 'submit_roster' then
    if v_roster.roster_status = 'finalized' then
      raise exception using errcode = '55000', message = 'The final lineup is locked.';
    end if;
    if exists (
      select 1 from public.cybertrust_pi_intercommunity_competition_players p
      left join public.cybertrust_pi_intercommunity_player_status s
        on s.competition_id = p.competition_id and s.pi_uid = p.pi_uid
      where p.competition_id = p_competition_id and p.community_id = p_community_id
        and coalesce(s.availability_status, 'available') = 'available'
        and coalesce(s.confirmation_status, 'pending') <> 'confirmed'
    ) then
      raise exception using errcode = '55000', message = 'Every available player must confirm before the roster can be submitted.';
    end if;
    if not exists (
      select 1 from public.cybertrust_pi_intercommunity_competition_players
      where competition_id = p_competition_id and community_id = p_community_id
    ) then
      raise exception using errcode = '55000', message = 'A team must have at least one registered player.';
    end if;
    update public.cybertrust_pi_intercommunity_roster_state
    set roster_status = 'submitted', roster_version = roster_version + 1,
        submitted_by_pi_uid = p_actor_pi_uid, submitted_at = v_now, updated_at = v_now
    where competition_id = p_competition_id and community_id = p_community_id
    returning roster_version into v_version;
    insert into public.cybertrust_pi_intercommunity_admin_audit
      (competition_id, community_id, actor_pi_uid, action, roster_version, details)
    values (p_competition_id, p_community_id, p_actor_pi_uid, 'roster_submitted', v_version, '{}'::jsonb);
    return jsonb_build_object('success', true, 'action', p_action, 'roster_version', v_version);
  end if;
  return jsonb_build_object('success', false);
end;
$function$;

revoke all on function public.cybakong_pi_root_roster_action(text, uuid, uuid, text, text, text, text) from public, anon, authenticated;
grant execute on function public.cybakong_pi_root_roster_action(text, uuid, uuid, text, text, text, text) to service_role;
