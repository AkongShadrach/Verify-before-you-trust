-- Activate the canonical 30-achievement catalogue.
-- This follows 20261016120000_canonicalize_30_achievement_catalogue.sql.
-- New achievement XP is intentionally 0 until the owner sets approved rewards.
-- This migration makes all 30 catalogue entries visible and uses evaluator-supported
-- requirement types for the three advanced achievements.

begin;

update public.challenge_badges
set active = true
where slug in (
  'scam-slayer-detection','phish-finder','impersonator-exposed','bait-breaker',
  'link-detective','spoof-spotter','red-flag-hunter','otp-guardian',
  'fraud-fighter','payment-protector','money-shield','wallet-watcher',
  'impersonation-exposer','scam-interceptor','account-fortress','password-pro',
  'mfa-master','recovery-hero','session-sentinel','privacy-protector',
  'access-defender','credential-guardian','challenge-regular','steady-learner',
  'three-day-defender','seven-day-defender','season-conqueror',
  'master-of-deception','scam-survivor','deception-destroyer'
);

update public.challenge_badges
set requirement = '{"type":"mission_count","value":5}'::jsonb,
    active = true
where slug = 'master-of-deception';

update public.challenge_badges
set requirement = '{"type":"challenge_count","value":20}'::jsonb,
    active = true
where slug = 'scam-survivor';

update public.challenge_badges
set requirement = '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-investment-guaranteed","m03-investment-celebrity","m03-payment-overpayment","m04-impersonation-perfect-copy","m07-fake-support"],"value":3}'::jsonb,
    active = true
where slug = 'deception-destroyer';

commit;
