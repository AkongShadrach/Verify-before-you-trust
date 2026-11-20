-- Extend the CybaKong Pi notification engine to community connections,
-- team membership, inter-community invitations and community competition events.

create or replace function public.cybakong_pi_notify_community_connection()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_a_name text;
  v_b_name text;
  v_recipient record;
  v_type text;
  v_title text;
  v_body text;
begin
  select c.name into v_a_name
  from public.cybertrust_pi_competition_communities c where c.id = new.community_a_id;
  select c.name into v_b_name
  from public.cybertrust_pi_competition_communities c where c.id = new.community_b_id;

  if tg_op = 'INSERT' then
    perform public.cybakong_pi_emit_notification(
      new.requested_by_pi_uid,
      'community_connection_request_sent',
      'Community connection request sent',
      'Your request to connect ' || coalesce(v_a_name, 'your community') || ' with ' || coalesce(v_b_name, 'the other community') || ' has been sent.',
      jsonb_build_object('connection_id', new.id, 'href', '/pi/dashboard/competition/communities/connections'),
      'pi-community-connection:sent:' || new.id::text || ':' || new.requested_by_pi_uid
    );

    for v_recipient in
      select m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id = new.community_b_id and m.role in ('owner', 'admin')
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid,
        'community_connection_request_received',
        'New community connection request',
        coalesce(v_a_name, 'A community') || ' has requested to connect with ' || coalesce(v_b_name, 'your community') || '.',
        jsonb_build_object('connection_id', new.id, 'href', '/pi/dashboard/competition/communities/connections'),
        'pi-community-connection:received:' || new.id::text || ':' || v_recipient.pi_uid
      );
    end loop;
  elsif old.status = 'pending' and new.status in ('approved', 'declined') then
    v_type := case when new.status = 'approved' then 'community_connection_accepted' else 'community_connection_declined' end;
    v_title := case when new.status = 'approved' then 'Community connection approved' else 'Community connection declined' end;
    v_body := case when new.status = 'approved'
      then coalesce(v_b_name, 'The receiving community') || ' approved your request to connect with ' || coalesce(v_a_name, 'your community') || '.'
      else coalesce(v_b_name, 'The receiving community') || ' declined your request to connect with ' || coalesce(v_a_name, 'your community') || '.'
    end;

    for v_recipient in
      select m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id = new.community_a_id
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid, v_type, v_title, v_body,
        jsonb_build_object('connection_id', new.id, 'status', new.status, 'href', '/pi/dashboard/competition/communities/connections'),
        'pi-community-connection:response:' || new.id::text || ':' || new.status || ':' || v_recipient.pi_uid
      );
    end loop;
  elsif new.status = 'removed' and old.status is distinct from 'removed' then
    for v_recipient in
      select distinct m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id in (new.community_a_id, new.community_b_id)
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid, 'community_connection_removed', 'Community connection removed',
        'The official connection between ' || coalesce(v_a_name, 'one community') || ' and ' || coalesce(v_b_name, 'the other community') || ' has been removed.',
        jsonb_build_object('connection_id', new.id, 'href', '/pi/dashboard/competition/communities/connections'),
        'pi-community-connection:removed:' || new.id::text || ':' || v_recipient.pi_uid
      );
    end loop;
  end if;

  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_community_connection() from public, anon, authenticated;
drop trigger if exists cybakong_pi_community_connection_notifications
  on public.cybertrust_pi_competition_community_connections;
create trigger cybakong_pi_community_connection_notifications
after insert or update of status on public.cybertrust_pi_competition_community_connections
for each row execute function public.cybakong_pi_notify_community_connection();

create or replace function public.cybakong_pi_notify_intercommunity_competition()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_a_name text;
  v_b_name text;
  v_recipient record;
  v_type text;
  v_title text;
  v_body text;
begin
  select c.name into v_a_name
  from public.cybertrust_pi_competition_communities c where c.id = new.community_a_id;
  select c.name into v_b_name
  from public.cybertrust_pi_competition_communities c where c.id = new.community_b_id;

  if tg_op = 'INSERT' then
    for v_recipient in
      select m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id = new.community_b_id and m.role in ('owner', 'admin')
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid,
        'intercommunity_competition_invitation_received',
        'New inter-community competition invitation',
        coalesce(v_a_name, 'A community') || ' has challenged ' || coalesce(v_b_name, 'your community') || ': ' || new.title,
        jsonb_build_object('competition_id', new.id, 'href', '/pi/dashboard/competition/communities/intercommunity'),
        'pi-intercommunity:invitation:' || new.id::text || ':' || v_recipient.pi_uid
      );
    end loop;
    perform public.cybakong_pi_emit_notification(
      new.proposed_by_pi_uid,
      'intercommunity_competition_invitation_sent',
      'Inter-community challenge sent',
      'Your challenge to ' || coalesce(v_b_name, 'the other community') || ' has been sent.',
      jsonb_build_object('competition_id', new.id, 'href', '/pi/dashboard/competition/communities/intercommunity'),
      'pi-intercommunity:sent:' || new.id::text || ':' || new.proposed_by_pi_uid
    );
  elsif old.status = 'pending' and new.status in ('accepted', 'declined') then
    v_type := case when new.status = 'accepted' then 'intercommunity_competition_accepted' else 'intercommunity_competition_declined' end;
    v_title := case when new.status = 'accepted' then 'Community competition accepted' else 'Community competition declined' end;
    v_body := case when new.status = 'accepted'
      then coalesce(v_b_name, 'The invited community') || ' accepted the challenge from ' || coalesce(v_a_name, 'your community') || '. Team registration is now open.'
      else coalesce(v_b_name, 'The invited community') || ' declined the challenge from ' || coalesce(v_a_name, 'your community') || '.'
    end;

    for v_recipient in
      select distinct m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id in (new.community_a_id, new.community_b_id)
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid, v_type, v_title, v_body,
        jsonb_build_object('competition_id', new.id, 'status', new.status, 'href', '/pi/dashboard/competition/communities/intercommunity'),
        'pi-intercommunity:response:' || new.id::text || ':' || new.status || ':' || v_recipient.pi_uid
      );
    end loop;
  elsif new.status = 'cancelled' and old.status is distinct from 'cancelled' then
    for v_recipient in
      select distinct m.pi_uid
      from public.cybertrust_pi_competition_community_members m
      where m.community_id in (new.community_a_id, new.community_b_id)
    loop
      perform public.cybakong_pi_emit_notification(
        v_recipient.pi_uid, 'intercommunity_competition_cancelled', 'Inter-community competition cancelled',
        'The competition between ' || coalesce(v_a_name, 'one community') || ' and ' || coalesce(v_b_name, 'the other community') || ' has been cancelled.',
        jsonb_build_object('competition_id', new.id, 'href', '/pi/dashboard/competition/communities/intercommunity'),
        'pi-intercommunity:cancelled:' || new.id::text || ':' || v_recipient.pi_uid
      );
    end loop;
  end if;

  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_intercommunity_competition() from public, anon, authenticated;
drop trigger if exists cybakong_pi_intercommunity_competition_notifications
  on public.cybertrust_pi_intercommunity_competitions;
create trigger cybakong_pi_intercommunity_competition_notifications
after insert or update of status on public.cybertrust_pi_intercommunity_competitions
for each row execute function public.cybakong_pi_notify_intercommunity_competition();

-- Notify community administrators when a player joins or leaves an accepted
-- inter-community team; the joining/leaving player also receives confirmation.
create or replace function public.cybakong_pi_notify_intercommunity_player()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_competition_id uuid;
  v_community_id uuid;
  v_pi_uid text;
  v_joined_at timestamptz;
  v_title text;
  v_body text;
  v_href text;
  v_community_name text;
  v_recipient record;
begin
  if tg_op = 'INSERT' then
    v_competition_id := new.competition_id;
    v_community_id := new.community_id;
    v_pi_uid := new.pi_uid;
    v_joined_at := new.joined_at;
    v_title := 'You joined the competition team';
    v_body := 'You are registered to represent your community in the inter-community competition.';
  else
    v_competition_id := old.competition_id;
    v_community_id := old.community_id;
    v_pi_uid := old.pi_uid;
    v_joined_at := old.joined_at;
    v_title := 'You left the competition team';
    v_body := 'Your registration for the inter-community competition has been withdrawn.';
  end if;

  select c.name into v_community_name
  from public.cybertrust_pi_competition_communities c where c.id = v_community_id;
  v_href := '/pi/dashboard/competition/communities/intercommunity';

  perform public.cybakong_pi_emit_notification(
    v_pi_uid,
    case when tg_op = 'INSERT' then 'intercommunity_team_joined' else 'intercommunity_team_left' end,
    v_title,
    v_body,
    jsonb_build_object('competition_id', v_competition_id, 'community_id', v_community_id, 'href', v_href),
    'pi-intercommunity-player:' || v_competition_id::text || ':' || v_pi_uid || ':' || tg_op || ':' || v_joined_at::text
  );

  for v_recipient in
    select m.pi_uid
    from public.cybertrust_pi_competition_community_members m
    where m.community_id = v_community_id and m.role in ('owner', 'admin') and m.pi_uid <> v_pi_uid
  loop
    perform public.cybakong_pi_emit_notification(
      v_recipient.pi_uid,
      case when tg_op = 'INSERT' then 'intercommunity_team_member_joined' else 'intercommunity_team_member_left' end,
      case when tg_op = 'INSERT' then 'A player joined your competition team' else 'A player left your competition team' end,
      coalesce(v_community_name, 'A community') || ' has a team registration update.',
      jsonb_build_object('competition_id', v_competition_id, 'community_id', v_community_id, 'href', v_href),
      'pi-intercommunity-player-admin:' || v_competition_id::text || ':' || v_pi_uid || ':' || tg_op || ':' || v_recipient.pi_uid || ':' || v_joined_at::text
    );
  end loop;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_intercommunity_player() from public, anon, authenticated;
drop trigger if exists cybakong_pi_intercommunity_player_notifications
  on public.cybertrust_pi_intercommunity_competition_players;
create trigger cybakong_pi_intercommunity_player_notifications
after insert or delete on public.cybertrust_pi_intercommunity_competition_players
for each row execute function public.cybakong_pi_notify_intercommunity_player();

-- Community-hosted competitions notify the community when they are created
-- and when their scheduled/active/completed/cancelled state changes.
create or replace function public.cybakong_pi_notify_community_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_recipient record;
  v_community_name text;
  v_type text;
  v_title text;
  v_body text;
begin
  select c.name into v_community_name
  from public.cybertrust_pi_competition_communities c where c.id = new.community_id;

  if tg_op = 'INSERT' then
    v_type := 'community_competition_event_created';
    v_title := 'New community competition scheduled';
    v_body := coalesce(v_community_name, 'Your community') || ' scheduled a competition: ' || new.title;
  elsif new.status is distinct from old.status then
    v_type := 'community_competition_event_' || new.status;
    v_title := case new.status
      when 'active' then 'Community competition is live'
      when 'completed' then 'Community competition completed'
      when 'cancelled' then 'Community competition cancelled'
      else 'Community competition updated'
    end;
    v_body := coalesce(v_community_name, 'Your community') || ' competition "' || new.title || '" is now ' || new.status || '.';
  else
    return new;
  end if;

  for v_recipient in
    select m.pi_uid
    from public.cybertrust_pi_competition_community_members m
    where m.community_id = new.community_id and m.pi_uid <> new.created_by_pi_uid
  loop
    perform public.cybakong_pi_emit_notification(
      v_recipient.pi_uid, v_type, v_title, v_body,
      jsonb_build_object('event_id', new.id, 'community_id', new.community_id, 'href', '/pi/dashboard/competition/communities'),
      'pi-community-event:' || new.id::text || ':' || v_type || ':' || v_recipient.pi_uid
    );
  end loop;

  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_community_event() from public, anon, authenticated;
drop trigger if exists cybakong_pi_community_event_notifications
  on public.cybertrust_pi_competition_community_events;
create trigger cybakong_pi_community_event_notifications
after insert or update on public.cybertrust_pi_competition_community_events
for each row execute function public.cybakong_pi_notify_community_event();
