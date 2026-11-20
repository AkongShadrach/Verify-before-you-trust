-- CybaKong Pi notification centre and individual competition lifecycle events.
-- Pi identities are separate from Supabase Auth user IDs, so these records are
-- deliberately keyed to the verified cybertrust_pi_profiles.pi_uid identity.

create table if not exists public.cybakong_pi_notifications (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  type text not null check (char_length(type) between 1 and 80),
  title text not null check (char_length(title) between 1 and 180),
  body text not null check (char_length(body) between 1 and 2000),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object'),
  dedupe_key text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists cybakong_pi_notifications_user_created_idx
  on public.cybakong_pi_notifications (pi_uid, created_at desc);

create index if not exists cybakong_pi_notifications_unread_idx
  on public.cybakong_pi_notifications (pi_uid, created_at desc)
  where read_at is null;

create unique index if not exists cybakong_pi_notifications_dedupe_idx
  on public.cybakong_pi_notifications (pi_uid, dedupe_key)
  where dedupe_key is not null;

alter table public.cybakong_pi_notifications enable row level security;
revoke all on public.cybakong_pi_notifications from anon, authenticated;
grant select, insert, update, delete on public.cybakong_pi_notifications to service_role;

-- One trusted insert path for application modules and database lifecycle triggers.
create or replace function public.cybakong_pi_emit_notification(
  p_pi_uid text,
  p_type text,
  p_title text,
  p_body text,
  p_data jsonb default '{}'::jsonb,
  p_dedupe_key text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
begin
  if p_pi_uid is null or not exists (
    select 1 from public.cybertrust_pi_profiles p where p.pi_uid = p_pi_uid
  ) then
    return null;
  end if;

  insert into public.cybakong_pi_notifications (
    pi_uid, type, title, body, data, dedupe_key
  )
  values (
    p_pi_uid,
    p_type,
    p_title,
    p_body,
    coalesce(p_data, '{}'::jsonb),
    p_dedupe_key
  )
  on conflict (pi_uid, dedupe_key) where dedupe_key is not null do nothing
  returning id into v_id;

  if v_id is null and p_dedupe_key is not null then
    select n.id into v_id
    from public.cybakong_pi_notifications n
    where n.pi_uid = p_pi_uid and n.dedupe_key = p_dedupe_key
    limit 1;
  end if;

  return v_id;
end;
$function$;

revoke all on function public.cybakong_pi_emit_notification(text,text,text,text,jsonb,text)
  from public, anon, authenticated;
grant execute on function public.cybakong_pi_emit_notification(text,text,text,text,jsonb,text)
  to service_role;

-- Notify the invitee when a challenge arrives and the inviter when the
-- invitation is accepted or declined. The database transition is authoritative.
create or replace function public.cybakong_pi_notify_competition_invitation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_inviter_name text;
  v_invitee_name text;
begin
  select p.pi_username into v_inviter_name
  from public.cybertrust_pi_profiles p where p.pi_uid = new.inviter_pi_uid;

  select p.pi_username into v_invitee_name
  from public.cybertrust_pi_profiles p where p.pi_uid = new.invitee_pi_uid;

  if tg_op = 'INSERT' then
    perform public.cybakong_pi_emit_notification(
      new.invitee_pi_uid,
      'competition_invitation_received',
      'New competition invitation',
      coalesce(v_inviter_name, 'A CybaKong pioneer') || ' has challenged you to an individual competition.',
      jsonb_build_object(
        'invitation_id', new.id,
        'href', '/pi/dashboard/competition/invitations'
      ),
      'pi-competition-invitation:received:' || new.id::text || ':' || new.invitee_pi_uid
    );
  elsif old.status = 'pending' and new.status in ('accepted', 'declined') then
    perform public.cybakong_pi_emit_notification(
      new.inviter_pi_uid,
      case when new.status = 'accepted'
        then 'competition_invitation_accepted'
        else 'competition_invitation_declined'
      end,
      case when new.status = 'accepted'
        then 'Competition invitation accepted'
        else 'Competition invitation declined'
      end,
      case when new.status = 'accepted'
        then coalesce(v_invitee_name, 'Your opponent') || ' accepted your challenge. Your match preparation room is ready.'
        else coalesce(v_invitee_name, 'Your opponent') || ' declined your competition invitation.'
      end,
      jsonb_build_object(
        'invitation_id', new.id,
        'status', new.status,
        'href', '/pi/dashboard/competition/invitations'
      ),
      'pi-competition-invitation:response:' || new.id::text || ':' || new.status || ':' || new.inviter_pi_uid
    );
  end if;

  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_competition_invitation()
  from public, anon, authenticated;

drop trigger if exists cybakong_pi_competition_invitation_notifications
  on public.cybertrust_pi_competition_invitations;

create trigger cybakong_pi_competition_invitation_notifications
after insert or update of status on public.cybertrust_pi_competition_invitations
for each row execute function public.cybakong_pi_notify_competition_invitation();

-- Match lifecycle events cover room creation, opponent readiness, countdown,
-- match launch and completion. These triggers also cover state changes made by
-- background/API reconciliation, not only a particular frontend button.
create or replace function public.cybakong_pi_notify_competition_match()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_href text;
begin
  v_href := '/pi/dashboard/competition/matches/' || new.id::text;

  if tg_op = 'INSERT' then
    perform public.cybakong_pi_emit_notification(
      new.player_one_pi_uid,
      'competition_match_preparing',
      'Your match preparation room is ready',
      'Your accepted challenge has become a match. Configure the challenge and confirm readiness with your opponent.',
      jsonb_build_object('match_id', new.id, 'invitation_id', new.invitation_id, 'href', v_href),
      'pi-competition-match:preparing:' || new.id::text || ':' || new.player_one_pi_uid
    );
    perform public.cybakong_pi_emit_notification(
      new.player_two_pi_uid,
      'competition_match_preparing',
      'Your match preparation room is ready',
      'Your accepted challenge has become a match. Visit the competition room and confirm readiness with your opponent.',
      jsonb_build_object('match_id', new.id, 'invitation_id', new.invitation_id, 'href', v_href),
      'pi-competition-match:preparing:' || new.id::text || ':' || new.player_two_pi_uid
    );
    return new;
  end if;

  if new.player_one_ready is distinct from old.player_one_ready then
    perform public.cybakong_pi_emit_notification(
      new.player_two_pi_uid,
      case when new.player_one_ready then 'competition_opponent_ready' else 'competition_opponent_unready' end,
      case when new.player_one_ready then 'Your opponent is ready' else 'Your opponent changed readiness' end,
      case when new.player_one_ready then 'Your opponent has confirmed readiness. Confirm yours to start the countdown.' else 'Your opponent is no longer marked as ready.' end,
      jsonb_build_object('match_id', new.id, 'href', v_href),
      'pi-competition-match:readiness:' || new.id::text || ':player-one:' || coalesce(new.player_one_ready_at::text, transaction_timestamp()::text) || ':' || new.player_two_pi_uid
    );
  end if;

  if new.player_two_ready is distinct from old.player_two_ready then
    perform public.cybakong_pi_emit_notification(
      new.player_one_pi_uid,
      case when new.player_two_ready then 'competition_opponent_ready' else 'competition_opponent_unready' end,
      case when new.player_two_ready then 'Your opponent is ready' else 'Your opponent changed readiness' end,
      case when new.player_two_ready then 'Your opponent has confirmed readiness. Confirm yours to start the countdown.' else 'Your opponent is no longer marked as ready.' end,
      jsonb_build_object('match_id', new.id, 'href', v_href),
      'pi-competition-match:readiness:' || new.id::text || ':player-two:' || coalesce(new.player_two_ready_at::text, transaction_timestamp()::text) || ':' || new.player_one_pi_uid
    );
  end if;

  if new.status is distinct from old.status then
    if new.status = 'countdown' then
      perform public.cybakong_pi_emit_notification(
        new.player_one_pi_uid, 'competition_countdown_started', 'Competition countdown started',
        'Both players are ready. The match countdown has begun.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:countdown:' || new.id::text || ':' || new.player_one_pi_uid
      );
      perform public.cybakong_pi_emit_notification(
        new.player_two_pi_uid, 'competition_countdown_started', 'Competition countdown started',
        'Both players are ready. The match countdown has begun.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:countdown:' || new.id::text || ':' || new.player_two_pi_uid
      );
    elsif new.status = 'active' then
      perform public.cybakong_pi_emit_notification(
        new.player_one_pi_uid, 'competition_started', 'Your competition has started',
        'The countdown is complete. Your head-to-head challenge is now live.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:started:' || new.id::text || ':' || new.player_one_pi_uid
      );
      perform public.cybakong_pi_emit_notification(
        new.player_two_pi_uid, 'competition_started', 'Your competition has started',
        'The countdown is complete. Your head-to-head challenge is now live.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:started:' || new.id::text || ':' || new.player_two_pi_uid
      );
    elsif new.status = 'completed' then
      perform public.cybakong_pi_emit_notification(
        new.player_one_pi_uid, 'competition_completed', 'Competition completed',
        'Your match has ended. Open the match room to review the final scores and result.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:completed:' || new.id::text || ':' || new.player_one_pi_uid
      );
      perform public.cybakong_pi_emit_notification(
        new.player_two_pi_uid, 'competition_completed', 'Competition completed',
        'Your match has ended. Open the match room to review the final scores and result.',
        jsonb_build_object('match_id', new.id, 'href', v_href),
        'pi-competition-match:completed:' || new.id::text || ':' || new.player_two_pi_uid
      );
    elsif new.status = 'cancelled' then
      perform public.cybakong_pi_emit_notification(
        new.player_one_pi_uid, 'competition_cancelled', 'Competition cancelled',
        'This match has been cancelled.',
        jsonb_build_object('match_id', new.id, 'href', '/pi/dashboard/competition'),
        'pi-competition-match:cancelled:' || new.id::text || ':' || new.player_one_pi_uid
      );
      perform public.cybakong_pi_emit_notification(
        new.player_two_pi_uid, 'competition_cancelled', 'Competition cancelled',
        'This match has been cancelled.',
        jsonb_build_object('match_id', new.id, 'href', '/pi/dashboard/competition'),
        'pi-competition-match:cancelled:' || new.id::text || ':' || new.player_two_pi_uid
      );
    end if;
  end if;

  return new;
end;
$function$;

revoke all on function public.cybakong_pi_notify_competition_match()
  from public, anon, authenticated;

drop trigger if exists cybakong_pi_competition_match_notifications
  on public.cybertrust_pi_competition_matches;

create trigger cybakong_pi_competition_match_notifications
after insert or update on public.cybertrust_pi_competition_matches
for each row execute function public.cybakong_pi_notify_competition_match();
