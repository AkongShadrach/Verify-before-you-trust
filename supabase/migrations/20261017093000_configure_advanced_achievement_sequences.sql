-- Configure the three advanced achievements using verified active catalogue slugs.
-- Apply after 20261017090000_add_sequence_based_achievement_requirements.sql.
-- Keep changes on game-development until tested in a non-production database.

begin;

do $guard$
declare
  v_count integer;
begin
  select count(*) into v_count from public.challenge_badges
  where slug in ('master-of-deception', 'scam-survivor', 'deception-destroyer');
  if v_count <> 3 then
    raise exception 'Expected exactly three advanced achievement rows, found %', v_count;
  end if;
end;
$guard$;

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
if not found then raise exception 'Master of Deception achievement was not updated'; end if;

-- Require completion of a fixed expert-level challenge sequence. These slugs
-- were confirmed active and expert difficulty in the live challenge catalogue.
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
if not found then raise exception 'Scam Survivor achievement was not updated'; end if;

-- Require all designated advanced scam-related missions, rather than three
-- correct answers from a broad challenge list.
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
if not found then raise exception 'Deception Destroyer achievement was not updated'; end if;

commit;
