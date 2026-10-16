-- Reconcile the achievement catalogue to the agreed 30 display names.
-- Existing row IDs and earned-user links are preserved. This migration is
-- development-only until mapping/XP decisions and disposable DB tests are approved.
-- New XP rewards remain TBD; this migration does not change xp_reward.

begin;

-- Reuse existing definitions where there is a defensible match. These renames
-- preserve UUIDs and earned history, but their historical unlock semantics must
-- be reviewed before production release.
update public.challenge_badges
set name = case slug
  when 'first-verification' then 'Scam Slayer'
  when 'phishing-spotter' then 'Phish Finder'
  when 'friendly-stranger' then 'Impersonator Exposed'
  when 'urgency-defender' then 'Bait Breaker'
  when 'bank-impersonation-defender' then 'Impersonation Exposer'
  when 'otp-guardian' then 'OTP Guardian'
  when 'seven-day-defender' then '7-Day Defender'
  when 'trust-guardian' then 'Season Conqueror'
  when 'scam-pattern-reader' then 'Red Flag Hunter'
  when 'phishing-proof' then 'Link Detective'
  when 'social-engineering-spotter' then 'Spoof Spotter'
  when 'scam-interceptor' then 'Scam Interceptor'
  when 'payment-sentinel' then 'Payment Protector'
  when 'impersonation-detector' then 'Fraud Fighter'
  when 'fraud-response-ready' then 'Money Shield'
  when 'evidence-preserver' then 'Wallet Watcher'
  when 'account-locksmith' then 'Account Fortress'
  when 'password-fortress' then 'Password Pro'
  when 'mfa-champion' then 'MFA Master'
  when 'recovery-hero' then 'Recovery Hero'
  when 'privacy-guardian' then 'Privacy Protector'
  when 'device-defender' then 'Access Defender'
  when 'crypto-custodian' then 'Credential Guardian'
  when 'secure-by-habit' then 'Session Sentinel'
  when 'three-day-defender' then '3-Day Defender'
  when 'challenge-regular' then 'Challenge Regular'
  when 'steady-learner' then 'Steady Learner'
  when 'mission-complete-three' then 'Scam Survivor'
  when 'mission-complete-ten' then 'Deception Destroyer'
  when 'master-of-deception' then 'Master of Deception'
  else name
end
where slug in (
  'first-verification','phishing-spotter','friendly-stranger','urgency-defender',
  'bank-impersonation-defender','otp-guardian','seven-day-defender','trust-guardian',
  'scam-pattern-reader','phishing-proof','social-engineering-spotter','scam-interceptor',
  'payment-sentinel','impersonation-detector','fraud-response-ready','evidence-preserver',
  'account-locksmith','password-fortress','mfa-champion','recovery-hero','privacy-guardian',
  'device-defender','crypto-custodian','secure-by-habit','three-day-defender',
  'challenge-regular','steady-learner','mission-complete-three','mission-complete-ten',
  'master-of-deception'
);

-- Use stable canonical slugs for the reused campaign and existing target slots.
-- Keep row IDs unchanged so challenge_user_badges foreign keys remain valid.
update public.challenge_badges
set slug = case id
  when '7e5b8d44-4579-41e0-8d0a-5078f82d24b0'::uuid then 'season-conqueror'
  when '758c91f1-6e0f-4e66-8faf-a8635304fefe'::uuid then 'scam-slayer'
  when 'e768793a-cb51-4c72-8245-5a74c9ef3604'::uuid then 'phish-finder'
  when 'ad0794b6-25a1-4528-8f1c-a9551f741f81'::uuid then 'impersonator-exposed'
  when 'b6294424-ad51-482c-976c-2d2188dedc8e'::uuid then 'bait-breaker'
  when '422b38c4-4d7f-47ef-bd2b-0e7a670f18be'::uuid then 'impersonation-exposer'
  else slug
end
where id in (
  '7e5b8d44-4579-41e0-8d0a-5078f82d24b0'::uuid,
  '758c91f1-6e0f-4e66-8faf-a8635304fefe'::uuid,
  'e768793a-cb51-4c72-8245-5a74c9ef3604'::uuid,
  'ad0794b6-25a1-4528-8f1c-a9551f741f81'::uuid,
  'b6294424-ad51-482c-976c-2d2188dedc8e'::uuid,
  '422b38c4-4d7f-47ef-bd2b-0e7a670f18be'::uuid
);

-- Restore the canonical categories for target achievements.
update public.challenge_badges
set category = case
  when name in ('Scam Slayer','Phish Finder','Impersonator Exposed','Bait Breaker','Link Detective','Spoof Spotter','Red Flag Hunter') then 'scam_detection'
  when name in ('Fraud Fighter','Payment Protector','OTP Guardian','Money Shield','Wallet Watcher','Impersonation Exposer','Scam Interceptor') then 'fraud_prevention'
  when name in ('Account Fortress','Password Pro','MFA Master','Recovery Hero','Session Sentinel','Privacy Protector','Access Defender','Credential Guardian') then 'account_security'
  when name in ('Challenge Regular','Steady Learner','3-Day Defender','7-Day Defender') then 'consistency_participation'
  when name in ('Season Conqueror','Master of Deception','Scam Survivor','Deception Destroyer') then 'season_mission_completion'
  else category
end
where active = true;

commit;
