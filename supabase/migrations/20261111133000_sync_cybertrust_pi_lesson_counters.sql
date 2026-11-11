-- Keep the Pi profile's lesson counters synchronized with the canonical
-- individual-lesson progress ledger (not the legacy module reward ledger).
create or replace function public.sync_cybertrust_pi_lesson_counters()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  update public.cybertrust_pi_progress p
     set lessons_started = (
           select count(*)::integer
             from public.cybertrust_pi_individual_lesson_progress i
            where i.pi_uid = new.pi_uid
         ),
         lessons_completed = (
           select count(*)::integer
             from public.cybertrust_pi_individual_lesson_progress i
            where i.pi_uid = new.pi_uid
              and i.status = 'completed'
         ),
         updated_at = now()
   where p.pi_uid = new.pi_uid;
  return new;
end;
$function$;

drop trigger if exists trg_sync_cybertrust_pi_lesson_counters
  on public.cybertrust_pi_individual_lesson_progress;

create trigger trg_sync_cybertrust_pi_lesson_counters
after insert or update of status
on public.cybertrust_pi_individual_lesson_progress
for each row
execute function public.sync_cybertrust_pi_lesson_counters();

-- Reconcile all existing Pi learner counters with their individual lesson rows.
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
