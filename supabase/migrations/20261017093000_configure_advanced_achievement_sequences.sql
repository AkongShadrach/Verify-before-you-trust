-- Configure the three advanced achievements using verified active catalogue slugs.
-- Apply after 20261017090000_add_sequence_based_achievement_requirements.sql.
-- Keep changes on game-development until tested in a non-production database.

begin;

do $migration$
declare
  v_count integer;
begin
  select count(*) into v_count
  from public.challenge_badges
  where slug in ('master-of-deception', 'scam-survivor', 'deception-destroyer');

  if v_count <> 3 then
    raise exception 'Expected exactly three advanced achievement rows, found %', v_count;
  end if;

  -- Fail closed if any configured sequence points to a missing or inactive record.
  -- This prevents an achievement from becoming permanently unreachable after migration.
  if exists (
    select required.slug
    from unnest(array[
      'the-impersonation-file',
      'protect-your-identity',
      'the-first-response',
      'contain-the-damage',
      'secure-the-account',
      'the-investment-hook',
      'follow-the-money'
    ]) as required(slug)
    left join public.challenge_missions m on m.slug = required.slug and m.active = true
    where m.id is null
  ) then
    raise exception 'Advanced achievement sequence references a missing or inactive mission';
  end if;

  if exists (
    select required.slug
    from unnest(array[
      'gauntlet-money-investment-v1',
      'gauntlet-money-pos-v1',
      'gauntlet-money-refund-v1',
      'gauntlet-contact-support-v1',
      'gauntlet-recovery-second-scam-v1'
    ]) as required(slug)
    left join public.challenge_definitions d on d.slug = required.slug and d.active = true
    where d.id is null
  ) then
    raise exception 'Scam Survivor sequence references a missing or inactive challenge';
  end if;

  -- Require every designated advanced security mission, not any five missions.
  update public.challenge_badges
  set requirement = jsonb_build_object(
        'type', 'mission_slugs_all',
        'mission_slugs', jsonb_build_array(
          'the-impersonation-file',
          'protect-your-identity',
          'the-first-response',
          'contain-the-damage',
          'secure-the-account'
        )
      ),
      description = 'Complete all five designated advanced security missions.'
  where slug = 'master-of-deception';

  get diagnostics v_count = row_count;
  if v_count <> 1 then
    raise exception 'Expected to update Master of Deception exactly once, updated % rows', v_count;
  end if;

  -- Require completion of a fixed expert-level challenge sequence.
  update public.challenge_badges
  set requirement = jsonb_build_object(
        'type', 'challenge_slugs_completed_all',
        'challenge_slugs', jsonb_build_array(
          'gauntlet-money-investment-v1',
          'gauntlet-money-pos-v1',
          'gauntlet-money-refund-v1',
          'gauntlet-contact-support-v1',
          'gauntlet-recovery-second-scam-v1'
        )
      ),
      description = 'Complete all five designated expert-level scam-response challenges.'
  where slug = 'scam-survivor';

  get diagnostics v_count = row_count;
  if v_count <> 1 then
    raise exception 'Expected to update Scam Survivor exactly once, updated % rows', v_count;
  end if;

  -- Require all designated advanced scam-related missions.
  update public.challenge_badges
  set requirement = jsonb_build_object(
        'type', 'mission_slugs_all',
        'mission_slugs', jsonb_build_array(
          'the-impersonation-file',
          'the-investment-hook',
          'follow-the-money'
        )
      ),
      description = 'Complete all three designated advanced scam-detection missions.'
  where slug = 'deception-destroyer';

  get diagnostics v_count = row_count;
  if v_count <> 1 then
    raise exception 'Expected to update Deception Destroyer exactly once, updated % rows', v_count;
  end if;
end;
$migration$;

commit;
