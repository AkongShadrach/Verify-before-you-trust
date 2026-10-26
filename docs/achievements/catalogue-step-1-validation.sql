-- Step 1 catalogue validation preflight (READ ONLY).
-- Run against the development database AFTER applying
-- 20261016120000_canonicalize_30_achievement_catalogue.sql.
-- This script does not change data.

-- 1) Expected 30 catalogue records by agreed category.
with expected(slug, name, category) as (
  values
    ('scam-slayer-detection','Scam Slayer','scam_detection'),
    ('phish-finder','Phish Finder','scam_detection'),
    ('impersonator-exposed','Impersonator Exposed','scam_detection'),
    ('bait-breaker','Bait Breaker','scam_detection'),
    ('link-detective','Link Detective','scam_detection'),
    ('spoof-spotter','Spoof Spotter','scam_detection'),
    ('red-flag-hunter','Red Flag Hunter','scam_detection'),
    ('otp-guardian','OTP Guardian','fraud_prevention'),
    ('fraud-fighter','Fraud Fighter','fraud_prevention'),
    ('payment-protector','Payment Protector','fraud_prevention'),
    ('money-shield','Money Shield','fraud_prevention'),
    ('wallet-watcher','Wallet Watcher','fraud_prevention'),
    ('impersonation-exposer','Impersonation Exposer','fraud_prevention'),
    ('scam-interceptor','Scam Interceptor','fraud_prevention'),
    ('account-fortress','Account Fortress','account_security'),
    ('password-pro','Password Pro','account_security'),
    ('mfa-master','MFA Master','account_security'),
    ('recovery-hero','Recovery Hero','account_security'),
    ('session-sentinel','Session Sentinel','account_security'),
    ('privacy-protector','Privacy Protector','account_security'),
    ('access-defender','Access Defender','account_security'),
    ('credential-guardian','Credential Guardian','account_security'),
    ('challenge-regular','Challenge Regular','consistency_participation'),
    ('steady-learner','Steady Learner','consistency_participation'),
    ('three-day-defender','3-Day Defender','consistency_participation'),
    ('seven-day-defender','7-Day Defender','consistency_participation'),
    ('season-conqueror','Season Conqueror','season_mission_completion'),
    ('master-of-deception','Master of Deception','season_mission_completion'),
    ('scam-survivor','Scam Survivor','season_mission_completion'),
    ('deception-destroyer','Deception Destroyer','season_mission_completion')
)
select e.slug, e.name as expected_name, e.category as expected_category,
       b.name as actual_name, b.category as actual_category,
       b.active, b.xp_reward,
       case
         when b.id is null then 'MISSING'
         when b.name <> e.name or b.category <> e.category then 'MISMATCH'
         else 'OK'
       end as validation
from expected e
left join public.challenge_badges b on b.slug = e.slug
order by e.category, e.slug;

-- 2) Category counts for the canonical set.
select category, count(*) as row_count,
       count(*) filter (where active) as active_count
from public.challenge_badges
where slug in (
  'scam-slayer-detection','phish-finder','impersonator-exposed','bait-breaker',
  'link-detective','spoof-spotter','red-flag-hunter','otp-guardian',
  'fraud-fighter','payment-protector','money-shield','wallet-watcher',
  'impersonation-exposer','scam-interceptor','account-fortress','password-pro',
  'mfa-master','recovery-hero','session-sentinel','privacy-protector',
  'access-defender','credential-guardian','challenge-regular','steady-learner',
  'three-day-defender','seven-day-defender','season-conqueror',
  'master-of-deception','scam-survivor','deception-destroyer'
)
group by category
order by category;

-- 3) Check every slug referenced by the specialist challenge requirements.
-- Any result means the mapping references a missing/inactive challenge and must
-- be corrected before activating that achievement.
with mapped_slugs(slug) as (
  values
    ('mission01-familiar-profile'),('friendly-stranger-second-v1'),('friendly-stranger-third-v1'),
    ('mission02-reward-deadline'),('urgency-second-v1'),('mission02-grant-deadline'),('urgency-third-v1'),
    ('mission03-delivery-fee-link'),('phishing-second-v1'),('phishing-third-v1'),
    ('mission03-grant-registration-link'),('mission04-account-verification-notice'),
    ('m04-impersonation-cloned-profile'),('m04-impersonation-community-leader'),
    ('m04-impersonation-fake-relative'),('m04-impersonation-manager-request'),
    ('m04-impersonation-perfect-copy'),('m04-verification-profile-check'),
    ('m03-investment-guaranteed'),('m03-investment-celebrity'),('m03-investment-dashboard'),
    ('m03-investment-recruitment'),('mission03-bank-alert-link'),('m03-payment-link-domain'),
    ('m03-payment-link-lookalike'),('mission04-bank-whatsapp-account'),
    ('mission04-bank-support-agent'),('m04-verification-bank-update'),('mission04-ussd-security-alert'),
    ('m03-payment-fake-alert'),('m03-payment-screenshot'),('m03-pos-fake-reversal'),
    ('m03-pos-transfer-mismatch'),('m03-payment-wrong-recipient'),('m03-payment-overpayment'),
    ('m03-money-third-party-account'),('m03-money-emergency-transfer'),('m03-payment-link-amount'),
    ('m07-browser-wallet'),('m07-compromise'),('m07-new-device'),('m07-wallet-password'),
    ('m07-address-check'),('m07-explorer'),('m07-network-mismatch'),('m07-fake-rpc'),
    ('m03-money-safe-account'),('m03-payment-link-support'),('m07-fake-support'),('m08-second-scam'),
    ('m02-02-password-manager'),('m02-05-breach-notice'),('m05-lock-backup'),('m05-lock-checkup'),
    ('m08-security-email'),('m02-01-reused-password'),('gauntlet-access-password-v1'),
    ('m08-new-credential'),('m03-code-authenticator'),('m03-code-push'),('m08-mfa-reset'),
    ('gauntlet-access-approval-v1'),('m06-qr-login'),('m02-04-recovery-email'),
    ('m04-verification-recovery-alert'),('m08-recovery-channel'),('m02-03-login-alert'),
    ('m04-session-force-signout'),('m04-session-security-alert'),('m04-session-unknown-device'),
    ('m08-session-reset'),('m08-session-review'),('privacy-reset-account-cleanup-v1'),
    ('m06-sensitive-action'),('m04-session-public-computer'),('m06-shared-exit'),
    ('m08-login'),('m03-code-screen-share'),('mission05-login-code-request')
)
select distinct m.slug as missing_or_inactive_challenge_slug
from mapped_slugs m
left join public.challenge_definitions d
  on d.slug = m.slug and d.active = true
where d.id is null
order by m.slug;

-- 4) Definitions still blocked from activation must remain inactive/zero XP until
-- their requirement mappings and XP rewards are approved.
select slug, name, active, xp_reward, requirement
from public.challenge_badges
where slug in (
  'scam-slayer-detection','phish-finder','impersonator-exposed','bait-breaker',
  'link-detective','spoof-spotter','red-flag-hunter','fraud-fighter',
  'payment-protector','money-shield','wallet-watcher','impersonation-exposer',
  'scam-interceptor','account-fortress','password-pro','mfa-master','recovery-hero',
  'session-sentinel','privacy-protector','access-defender','credential-guardian',
  'challenge-regular','steady-learner','three-day-defender','master-of-deception',
  'scam-survivor','deception-destroyer'
)
and (active or xp_reward <> 0)
order by slug;
