-- The module reward RPC runs as SECURITY INVOKER from the trusted server-side
-- service-role client. Give that role only the table operations the function needs.
grant select, insert, update on table public.cybertrust_pi_lesson_progress to service_role;

-- Reconcile modules completed after the original migration ran. The reward RPC
-- checks completed_at and awards each module only once.
do $$
declare
  v_module record;
begin
  for v_module in
    select pi_uid, module_slug, max(module_number) as module_number
      from public.cybertrust_pi_individual_lesson_progress
     where status = 'completed'
     group by pi_uid, module_slug
    having count(distinct lesson_id) = 6
  loop
    perform public.record_cybertrust_pi_lesson(
      v_module.pi_uid,
      v_module.module_slug,
      v_module.module_number,
      true,
      25
    );
  end loop;
end;
$$;

-- Individual lesson progress is the source of truth for dashboard lesson counts.
update public.cybertrust_pi_progress p
   set lessons_started = counts.lessons_started,
       lessons_completed = counts.lessons_completed,
       updated_at = now()
  from (
    select pi_uid,
           count(*)::integer as lessons_started,
           count(*) filter (where status = 'completed')::integer as lessons_completed
      from public.cybertrust_pi_individual_lesson_progress
     group by pi_uid
  ) counts
 where p.pi_uid = counts.pi_uid;
