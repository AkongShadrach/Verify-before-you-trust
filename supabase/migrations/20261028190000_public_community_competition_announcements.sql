create or replace function public.get_public_community_competition_announcements(p_limit integer default 8)
returns table (
  competition_id uuid,
  competition_title text,
  competition_description text,
  community_name text,
  competition_type text,
  starts_at timestamptz,
  ends_at timestamptz,
  competition_status text
)
language sql
stable
security definer
set search_path = ''
as $$
  select x.competition_id, x.competition_title, x.competition_description,
         x.community_name, x.competition_type, x.starts_at, x.ends_at,
         case
           when x.stored_status = 'cancelled' then 'cancelled'
           when now() < x.starts_at then 'upcoming'
           when now() <= x.ends_at then 'live'
           else 'completed'
         end as competition_status
  from (
    select e.id as competition_id, e.title as competition_title,
           coalesce(e.description, '') as competition_description,
           c.name as community_name, 'community'::text as competition_type,
           e.starts_at, e.ends_at, e.status as stored_status
    from public.competition_community_events e
    join public.competition_communities c on c.id = e.community_id
    where c.discovery_visibility = 'discoverable' and e.status <> 'cancelled'
    union all
    select i.id, i.title, coalesce(i.description, ''),
           concat(ca.name, ' vs ', cb.name), 'inter-community'::text,
           i.starts_at, i.ends_at, i.status
    from public.intercommunity_competitions i
    join public.competition_communities ca on ca.id = i.community_a_id
    join public.competition_communities cb on cb.id = i.community_b_id
    join public.competition_community_connections cc
      on cc.status = 'approved'
     and ((cc.community_a_id = i.community_a_id and cc.community_b_id = i.community_b_id)
       or (cc.community_a_id = i.community_b_id and cc.community_b_id = i.community_a_id))
    where i.status in ('accepted', 'active', 'completed')
      and ca.discovery_visibility = 'discoverable' and cb.discovery_visibility = 'discoverable'
  ) x
  order by case when now() between x.starts_at and x.ends_at then 0
                when x.starts_at > now() then 1 else 2 end, x.starts_at desc
  limit greatest(1, least(coalesce(p_limit, 8), 12));
$$;
revoke all on function public.get_public_community_competition_announcements(integer) from public;
grant execute on function public.get_public_community_competition_announcements(integer) to anon, authenticated;