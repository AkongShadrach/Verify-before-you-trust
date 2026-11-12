-- Atomic, server-only grading for CyberTrust Assessment Centre.
-- All writes occur in one PostgreSQL transaction; a failed validation rolls back every answer update.

grant select, insert, update, delete on table public.cybertrust_assessment_attempts to service_role;
grant select, insert, update, delete on table public.cybertrust_assessment_attempt_questions to service_role;

create or replace function public.submit_cybertrust_assessment_attempt(
  p_attempt_id uuid,
  p_pi_uid text,
  p_answers jsonb
)
returns jsonb
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_attempt public.cybertrust_assessment_attempts%rowtype;
  v_question record;
  v_selected text;
  v_correct_count integer := 0;
  v_total integer := 0;
  v_answer_count integer := 0;
  v_now timestamptz := now();
  v_score integer;
begin
  if p_attempt_id is null or p_pi_uid is null or length(trim(p_pi_uid)) = 0 then
    raise exception 'Invalid assessment identity or attempt.';
  end if;

  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then
    raise exception 'Answers must be a JSON object.';
  end if;

  select *
    into v_attempt
    from public.cybertrust_assessment_attempts
   where id = p_attempt_id
     and pi_uid = p_pi_uid
   for update;

  if not found then
    raise exception 'Assessment attempt not found.';
  end if;

  if v_attempt.status <> 'in_progress' then
    raise exception 'Assessment attempt has already been submitted.';
  end if;

  select count(*)::integer
    into v_total
    from public.cybertrust_assessment_attempt_questions
   where attempt_id = p_attempt_id;

  if v_total = 0 or v_total <> v_attempt.question_count then
    raise exception 'Assessment question set is incomplete.';
  end if;

  select count(*)::integer
    into v_answer_count
    from jsonb_object_keys(p_answers);

  if v_answer_count <> v_total then
    raise exception 'Submitted answer count does not match the assessment.';
  end if;

  for v_question in
    select question_id, question_snapshot, correct_option_id_snapshot
      from public.cybertrust_assessment_attempt_questions
     where attempt_id = p_attempt_id
     order by question_order
     for update
  loop
    if not (p_answers ? v_question.question_id::text) then
      raise exception 'A required answer is missing.';
    end if;

    if jsonb_typeof(p_answers -> v_question.question_id::text) <> 'string' then
      raise exception 'An answer has an invalid format.';
    end if;

    v_selected := p_answers ->> v_question.question_id::text;

    if not exists (
      select 1
        from jsonb_array_elements(coalesce(v_question.question_snapshot -> 'options', '[]'::jsonb)) as options(option)
       where option ->> 'id' = v_selected
    ) then
      raise exception 'An answer does not match the available options.';
    end if;

    if not exists (
      select 1
        from jsonb_array_elements(coalesce(v_question.question_snapshot -> 'options', '[]'::jsonb)) as options(option)
       where option ->> 'id' = v_question.correct_option_id_snapshot
    ) then
      raise exception 'The stored answer key is invalid.';
    end if;

    if v_selected = v_question.correct_option_id_snapshot then
      v_correct_count := v_correct_count + 1;
    end if;

    update public.cybertrust_assessment_attempt_questions
       set selected_option_id = v_selected,
           is_correct = (v_selected = v_question.correct_option_id_snapshot),
           answered_at = v_now
     where attempt_id = p_attempt_id
       and question_id = v_question.question_id;
  end loop;

  v_score := round((v_correct_count::numeric / v_total) * 100)::integer;

  update public.cybertrust_assessment_attempts
     set status = 'submitted',
         answered_count = v_total,
         correct_count = v_correct_count,
         score_percent = v_score,
         xp_awarded = 0,
         submitted_at = v_now,
         updated_at = v_now
   where id = p_attempt_id
     and pi_uid = p_pi_uid
     and status = 'in_progress';

  if not found then
    raise exception 'Assessment attempt was submitted elsewhere.';
  end if;

  return jsonb_build_object(
    'attemptId', p_attempt_id,
    'questionCount', v_total,
    'answeredCount', v_total,
    'correctCount', v_correct_count,
    'scorePercent', v_score,
    'xpAwarded', 0,
    'submittedAt', v_now
  );
end;
$$;

revoke all on function public.submit_cybertrust_assessment_attempt(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.submit_cybertrust_assessment_attempt(uuid, text, jsonb) to service_role;
