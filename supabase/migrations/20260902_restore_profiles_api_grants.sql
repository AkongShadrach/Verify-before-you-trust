-- Restore the table privileges required by the authenticated Security Hub settings UI.
-- Row Level Security still limits each user to their own profile row.

grant select, insert, update on table public.profiles to authenticated;
