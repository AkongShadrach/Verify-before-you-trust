create or replace function public.log_profile_security_activity()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.display_name is distinct from old.display_name
     or new.username is distinct from old.username then
    insert into public.security_activity(user_id, event_type, event_label, metadata)
    values (new.id, 'profile_updated', 'Profile updated', jsonb_build_object(
      'display_name_changed', new.display_name is distinct from old.display_name,
      'username_changed', new.username is distinct from old.username
    ));
  end if;

  if new.avatar_url is distinct from old.avatar_url then
    insert into public.security_activity(user_id, event_type, event_label, metadata)
    values (
      new.id,
      case when new.avatar_url is null then 'profile_avatar_removed' else 'profile_avatar_updated' end,
      case when new.avatar_url is null then 'Profile picture removed' else 'Profile picture updated' end,
      '{}'::jsonb
    );
  end if;

  if new.preferences is distinct from old.preferences then
    insert into public.security_activity(user_id, event_type, event_label, metadata)
    values (new.id, 'preferences_updated', 'Security Hub preferences updated', '{}'::jsonb);
  end if;

  if new.deletion_requested_at is distinct from old.deletion_requested_at
     and new.deletion_requested_at is not null then
    insert into public.security_activity(user_id, event_type, event_label, metadata)
    values (new.id, 'account_deletion_requested', 'Account deletion requested', '{}'::jsonb);
  end if;

  return new;
end;
$$;

drop trigger if exists profiles_security_activity_trigger on public.profiles;
create trigger profiles_security_activity_trigger
after update of display_name, username, avatar_url, preferences, deletion_requested_at
on public.profiles
for each row
execute function public.log_profile_security_activity();

revoke execute on function public.log_profile_security_activity() from public, anon, authenticated;
