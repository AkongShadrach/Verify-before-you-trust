-- Keep the Pi activity timeline aligned with the individual Academy lesson ledger.
create or replace function public.log_cybertrust_pi_individual_lesson_activity()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if tg_op = 'INSERT' then
    insert into public.cybertrust_pi_activity(
      pi_uid, activity_type, title, description, xp_earned, metadata, created_at
    )
    values (
      new.pi_uid,
      'academy_lesson_started',
      'Lesson started',
      'Started lesson ' || new.lesson_sequence::text || ' in module ' || new.module_number,
      0,
      jsonb_build_object(
        'lesson_id', new.lesson_id,
        'module_slug', new.module_slug,
        'module_number', new.module_number
      ),
      new.started_at
    );

    if new.status = 'completed' then
      insert into public.cybertrust_pi_activity(
        pi_uid, activity_type, title, description, xp_earned, metadata, created_at
      )
      values (
        new.pi_uid,
        'academy_lesson_completed',
        'Lesson completed',
        'Completed lesson ' || new.lesson_sequence::text || ' in module ' || new.module_number,
        0,
        jsonb_build_object(
          'lesson_id', new.lesson_id,
          'module_slug', new.module_slug,
          'module_number', new.module_number,
          'knowledge_check_score', new.knowledge_check_score,
          'knowledge_check_total', new.knowledge_check_total
        ),
        coalesce(new.completed_at, now())
      );
    end if;
    return new;
  end if;

  if old.status is distinct from 'completed' and new.status = 'completed' then
    insert into public.cybertrust_pi_activity(
      pi_uid, activity_type, title, description, xp_earned, metadata, created_at
    )
    values (
      new.pi_uid,
      'academy_lesson_completed',
      'Lesson completed',
      'Completed lesson ' || new.lesson_sequence::text || ' in module ' || new.module_number,
      0,
      jsonb_build_object(
        'lesson_id', new.lesson_id,
        'module_slug', new.module_slug,
        'module_number', new.module_number,
        'knowledge_check_score', new.knowledge_check_score,
        'knowledge_check_total', new.knowledge_check_total
      ),
      coalesce(new.completed_at, now())
    );
  end if;

  return new;
end;
$function$;

drop trigger if exists trg_log_cybertrust_pi_individual_lesson_activity
  on public.cybertrust_pi_individual_lesson_progress;

create trigger trg_log_cybertrust_pi_individual_lesson_activity
after insert or update of status
on public.cybertrust_pi_individual_lesson_progress
for each row
execute function public.log_cybertrust_pi_individual_lesson_activity();

-- Backfill activity timeline entries for lesson records created before this trigger.
insert into public.cybertrust_pi_activity(
  pi_uid, activity_type, title, description, xp_earned, metadata, created_at
)
select
  i.pi_uid,
  'academy_lesson_started',
  'Lesson started',
  'Started lesson ' || i.lesson_sequence::text || ' in module ' || i.module_number,
  0,
  jsonb_build_object(
    'lesson_id', i.lesson_id,
    'module_slug', i.module_slug,
    'module_number', i.module_number
  ),
  i.started_at
from public.cybertrust_pi_individual_lesson_progress i
where not exists (
  select 1
  from public.cybertrust_pi_activity a
  where a.pi_uid = i.pi_uid
    and a.activity_type = 'academy_lesson_started'
    and a.metadata ->> 'lesson_id' = i.lesson_id
);

insert into public.cybertrust_pi_activity(
  pi_uid, activity_type, title, description, xp_earned, metadata, created_at
)
select
  i.pi_uid,
  'academy_lesson_completed',
  'Lesson completed',
  'Completed lesson ' || i.lesson_sequence::text || ' in module ' || i.module_number,
  0,
  jsonb_build_object(
    'lesson_id', i.lesson_id,
    'module_slug', i.module_slug,
    'module_number', i.module_number,
    'knowledge_check_score', i.knowledge_check_score,
    'knowledge_check_total', i.knowledge_check_total
  ),
  coalesce(i.completed_at, i.updated_at)
from public.cybertrust_pi_individual_lesson_progress i
where i.status = 'completed'
  and not exists (
    select 1
    from public.cybertrust_pi_activity a
    where a.pi_uid = i.pi_uid
      and a.activity_type = 'academy_lesson_completed'
      and a.metadata ->> 'lesson_id' = i.lesson_id
  );
