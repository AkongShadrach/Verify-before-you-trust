drop policy if exists "Authors can edit topics" on public.forum_topics;
create policy "Authors can edit published topics" on public.forum_topics
for update to authenticated
using (author_id = (select auth.uid()) and status = 'published' and is_pinned = false)
with check (author_id = (select auth.uid()) and status = 'published' and is_pinned = false);

drop policy if exists "Authors can edit replies" on public.forum_replies;
create policy "Authors can edit published replies" on public.forum_replies
for update to authenticated
using (author_id = (select auth.uid()) and status = 'published')
with check (author_id = (select auth.uid()) and status = 'published');

create policy "Authors can remove published topics" on public.forum_topics
for update to authenticated
using (author_id = (select auth.uid()) and status = 'published' and is_pinned = false)
with check (author_id = (select auth.uid()) and status = 'removed' and is_pinned = false);

create policy "Authors can remove published replies" on public.forum_replies
for update to authenticated
using (author_id = (select auth.uid()) and status = 'published')
with check (author_id = (select auth.uid()) and status = 'removed');
