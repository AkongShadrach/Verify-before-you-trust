-- Consolidate Security Hub settings into the existing public.profiles table.
-- This avoids maintaining duplicate profile/preference stores.

alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists deletion_requested_at timestamptz;

create unique index if not exists profiles_username_unique on public.profiles (lower(username)) where username is not null;

update public.profiles p
set
  username = coalesce(p.username, up.username),
  avatar_url = coalesce(p.avatar_url, up.avatar_url),
  deletion_requested_at = coalesce(p.deletion_requested_at, up.deletion_requested_at),
  preferences = coalesce(p.preferences, '{}'::jsonb)
    || jsonb_build_object(
      'theme', coalesce(pref.theme, 'system'),
      'accent_color', coalesce(pref.accent_color, 'blue'),
      'layout', coalesce(pref.layout, 'comfortable'),
      'card_visibility', coalesce(pref.card_visibility, '{}'::jsonb),
      'notifications', coalesce(pref.notifications, '{}'::jsonb),
      'privacy', coalesce(pref.privacy, '{}'::jsonb)
    )
from public.user_profiles up
left join public.user_preferences pref on pref.user_id = up.id
where p.id = up.id;

-- Preserve existing profile rows that did not have a matching user_profiles row.
update public.profiles
set preferences = coalesce(preferences, '{}'::jsonb)
  || jsonb_build_object(
    'theme', coalesce(preferences->>'theme', 'system'),
    'accent_color', coalesce(preferences->>'accent_color', 'blue'),
    'layout', coalesce(preferences->>'layout', 'comfortable'),
    'card_visibility', coalesce(preferences->'card_visibility', '{}'::jsonb),
    'notifications', coalesce(preferences->'notifications', '{"security_alerts":true,"login_alerts":true,"assessment_notifications":true,"consultation_notifications":true}'::jsonb),
    'privacy', coalesce(preferences->'privacy', '{"personalization":true,"analytics":true}'::jsonb)
  );

drop trigger if exists on_auth_user_created_settings on auth.users;
drop trigger if exists user_profiles_updated_at on public.user_profiles;
drop trigger if exists user_preferences_updated_at on public.user_preferences;
drop function if exists public.handle_new_user_settings();
drop function if exists public.set_settings_updated_at();
drop table if exists public.user_preferences;
drop table if exists public.user_profiles;
