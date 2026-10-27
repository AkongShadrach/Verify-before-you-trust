create or replace function public.get_my_intercommunity_competitions()
returns table(
 competition_id uuid,
 my_community_id uuid,
 my_community_name text,
 opponent_community_id uuid,
 opponent_community_name text,
 title text,
 description text,
 starts_at timestamptz,
 ends_at timestamptz,
 status text,
 created_by_me boolean,
 my_community_xp bigint,
 opponent_xp bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
 if auth.uid() is null then
   raise exception 'Sign in to view inter-community competitions';
 end if;
 return query
 select
   e.id::uuid,
   m.community_id::uuid,
   mc.name::text,
   (case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end)::uuid,
   oc.name::text,
   e.title::text,
   e.description::text,
   e.starts_at::timestamptz,
   e.ends_at::timestamptz,
   (case
      when e.status in ('declined','cancelled') then e.status
      when e.status='pending' then 'pending'
      when now()<e.starts_at then 'accepted'
      when now()<e.ends_at then 'active'
      else 'completed'
    end)::text,
   (e.proposed_by=auth.uid())::boolean,
   coalesce((
     select sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp::bigint,0::bigint))::bigint
     from public.intercommunity_competition_players p
     left join public.challenge_user_stats s on s.user_id=p.user_id
     where p.competition_id=e.id and p.community_id=m.community_id
   ),0)::bigint,
   coalesce((
     select sum(greatest(coalesce(s.total_xp,0)::bigint-p.baseline_xp::bigint,0::bigint))::bigint
     from public.intercommunity_competition_players p
     left join public.challenge_user_stats s on s.user_id=p.user_id
     where p.competition_id=e.id and p.community_id<>m.community_id
   ),0)::bigint
 from public.intercommunity_competitions e
 join public.competition_community_members m on m.community_id in (e.community_a_id,e.community_b_id) and m.user_id=auth.uid()
 join public.competition_communities mc on mc.id=m.community_id
 join public.competition_communities oc on oc.id=case when m.community_id=e.community_a_id then e.community_b_id else e.community_a_id end
 order by e.created_at desc;
end;
$function$;
revoke all on function public.get_my_intercommunity_competitions() from public, anon;
grant execute on function public.get_my_intercommunity_competitions() to authenticated;
