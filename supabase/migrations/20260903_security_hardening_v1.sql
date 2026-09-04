-- Production security hardening for Verify Before You Trust.
--
-- Goals:
-- 1. Remove anonymous EXECUTE access from privileged SECURITY DEFINER RPCs.
-- 2. Keep intentionally public read/statistics RPCs callable anonymously.
-- 3. Give sensitive audit/control tables explicit, root-admin-only SELECT policies
--    instead of leaving RLS enabled with no policy.
--
-- Do not add broad INSERT/UPDATE/DELETE policies to these tables. They are
-- written through trusted server-side SECURITY DEFINER operations.

-- Privileged forum/admin operations must never be callable by anon.
revoke execute on function public.apply_forum_moderation_action(uuid, uuid, uuid, text, text, text) from anon;
revoke execute on function public.moderate_forum_content(uuid, uuid, uuid, text, text, text) from anon;
revoke execute on function public.moderate_forum_reply(uuid, text, text) from anon;
revoke execute on function public.moderate_forum_report(uuid, text, text) from anon;
revoke execute on function public.moderate_forum_topic(uuid, text, text) from anon;
revoke execute on function public.manage_admin_role(uuid, text) from anon;
revoke execute on function public.root_set_account_status(uuid, text, text) from anon;
revoke execute on function public.root_list_account_status_changes() from anon;
revoke execute on function public.root_list_moderation_actions() from anon;
revoke execute on function public.root_list_registered_accounts() from anon;
revoke execute on function public.root_list_role_changes() from anon;
revoke execute on function public.root_list_users() from anon;
revoke execute on function public.record_forum_moderation_action(uuid, uuid, uuid, text, text, text, text) from anon;

-- The profile status trigger helper is not a public RPC.
revoke execute on function public.prevent_unauthorized_profile_status_change() from anon;

-- Explicit least-privilege policies for sensitive audit/control tables.
-- Root administrators may read these records; normal users receive no rows.

create policy "root administrators can read root administrator registry"
on public.root_administrators
for select
to authenticated
using (
  user_id = (select auth.uid())
);

create policy "root administrators can read role change audit"
on public.admin_role_changes
for select
to authenticated
using (
  exists (
    select 1
    from public.root_administrators ra
    where ra.user_id = (select auth.uid())
  )
);

create policy "root administrators can read account status audit"
on public.account_status_changes
for select
to authenticated
using (
  exists (
    select 1
    from public.root_administrators ra
    where ra.user_id = (select auth.uid())
  )
);

create policy "root administrators can read moderation audit"
on public.forum_moderation_actions
for select
to authenticated
using (
  exists (
    select 1
    from public.root_administrators ra
    where ra.user_id = (select auth.uid())
  )
);
