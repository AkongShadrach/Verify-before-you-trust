-- Canonical 30-achievement catalogue for Verify Before You Trust.
-- STEP 1 ONLY: catalogue identity and requirement definitions.
-- Do not apply to production until requirement mappings and XP rewards are approved
-- and the evaluator/award integration has passed database tests.
--
-- Safety rules:
--   * preserve existing badge IDs and all earned rows;
--   * only reuse the three semantically compatible records: OTP Guardian,
--     7-Day Defender, and the Campaign 01 completion badge renamed Season Conqueror;
--   * keep other legacy records inactive rather than deleting or repurposing them;
--   * new achievements remain inactive with 0 XP until Step 2 approves XP and
--     Step 3 validates each requirement against the live challenge catalogue.
--
-- This file is a development-branch implementation draft; it has NOT been run.

begin;

-- Preserve legacy definitions/history, but prevent them from appearing as part of
-- the new 30-achievement collection.
update public.challenge_badges
set active = false
where slug in (
  'first-verification',
  'friendly-stranger',
  'urgency-defender',
  'phishing-spotter',
  'bank-impersonation-defender'
);

-- Reuse existing compatible records by slug so IDs and earned history survive.
update public.challenge_badges
set name = 'OTP Guardian',
    description = 'Protect one-time passwords and verification codes.',
    category = 'fraud_prevention',
    sort_order = 10,
    active = true
where slug = 'otp-guardian';

update public.challenge_badges
set slug = 'seven-day-defender',
    name = '7-Day Defender',
    description = 'Complete at least one eligible challenge on seven consecutive days.',
    category = 'consistency_participation',
    requirement = '{"type":"streak","value":7}'::jsonb,
    sort_order = 26,
    active = true
where slug = 'seven-day-defender';

-- Preserve the existing Campaign 01 achievement ID and earned rows while
-- giving it the agreed collection name. Trust Guardian remains the Level 7 rank.
update public.challenge_badges
set slug = 'season-conqueror',
    name = 'Season Conqueror',
    description = 'Complete every active mission in Season 1: The Art of Deception.',
    category = 'season_mission_completion',
    requirement = '{"type":"campaign_slug","value":"the-art-of-deception"}'::jsonb,
    sort_order = 27,
    active = true
where slug = 'trust-guardian';

-- Canonical target rows. New definitions are deliberately inactive until XP and
-- challenge/mission mappings are approved and tested in the following steps.
-- Requirement payloads are explicit and machine-readable where the threshold is
-- already agreed. Specialist challenge lists below are candidates, not approved
-- mappings; they must be validated before activation.
insert into public.challenge_badges
  (slug, name, description, icon, category, requirement, xp_reward, active, sort_order)
values
  ('scam-slayer-detection', 'Scam Slayer', 'Correctly identify scam patterns across approved scam-detection challenges.', 'shield-alert', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission01-familiar-profile","friendly-stranger-second-v1","friendly-stranger-third-v1","mission02-reward-deadline","urgency-second-v1","mission02-grant-deadline","urgency-third-v1"],"value":3}', 0, false, 1),
  ('phish-finder', 'Phish Finder', 'Correctly identify phishing attempts across approved suspicious-message challenges.', 'mail-search', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission03-delivery-fee-link","phishing-second-v1","phishing-third-v1","mission03-grant-registration-link","mission04-account-verification-notice"],"value":3}', 0, false, 2),
  ('impersonator-exposed', 'Impersonator Exposed', 'Correctly identify impersonation attempts across approved challenges.', 'user-check', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m04-impersonation-cloned-profile","m04-impersonation-community-leader","m04-impersonation-fake-relative","m04-impersonation-manager-request","m04-impersonation-perfect-copy","m04-verification-profile-check"],"value":3}', 0, false, 3),
  ('bait-breaker', 'Bait Breaker', 'Recognise deceptive investment and reward bait in approved challenges.', 'target', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-investment-guaranteed","m03-investment-celebrity","m03-investment-dashboard","m03-investment-recruitment","mission02-grant-deadline","mission03-grant-registration-link"],"value":3}', 0, false, 4),
  ('link-detective', 'Link Detective', 'Correctly spot suspicious links and lookalike domains in approved challenges.', 'link', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission03-delivery-fee-link","mission03-grant-registration-link","mission03-bank-alert-link","m03-payment-link-domain","m03-payment-link-lookalike"],"value":3}', 0, false, 5),
  ('spoof-spotter', 'Spoof Spotter', 'Detect spoofed bank messages and channels in approved challenges.', 'scan-eye', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission04-bank-whatsapp-account","mission04-bank-support-agent","m04-verification-bank-update","mission04-ussd-security-alert"],"value":3}', 0, false, 6),
  ('red-flag-hunter', 'Red Flag Hunter', 'Recognise urgency, payment and investment warning signs in approved challenges.', 'flag-triangle-right', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission02-reward-deadline","urgency-second-v1","mission02-grant-deadline","urgency-third-v1","m03-investment-guaranteed","m03-payment-overpayment","m03-money-third-party-account"],"value":3}', 0, false, 7),

  ('fraud-fighter', 'Fraud Fighter', 'Correctly complete approved fraud-prevention challenges.', 'shield-check', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-payment-fake-alert","m03-payment-screenshot","m03-pos-fake-reversal","m03-pos-transfer-mismatch","m03-payment-wrong-recipient","m03-payment-overpayment"],"value":3}', 0, false, 8),
  ('payment-protector', 'Payment Protector', 'Correctly complete approved payment and transfer safety challenges.', 'wallet', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-payment-screenshot","m03-payment-fake-alert","m03-payment-link-amount","m03-payment-wrong-recipient","m03-pos-transfer-mismatch","m03-pos-fake-reversal"],"value":3}', 0, false, 9),
  ('money-shield', 'Money Shield', 'Correctly identify unsafe money requests and financial scams.', 'banknote', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-money-emergency-transfer","m03-money-third-party-account","m03-investment-guaranteed","m03-investment-celebrity","m03-investment-recruitment","m03-payment-overpayment"],"value":3}', 0, false, 11),
  ('wallet-watcher', 'Wallet Watcher', 'Correctly complete approved crypto-wallet and transaction safety challenges.', 'wallet-cards', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m07-browser-wallet","m07-compromise","m07-new-device","m07-wallet-password","m07-address-check","m07-explorer","m07-network-mismatch","m07-fake-rpc"],"value":3}', 0, false, 12),
  ('impersonation-exposer', 'Impersonation Exposer', 'Correctly identify impersonation attempts across approved channels.', 'user-round-search', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m04-impersonation-cloned-profile","m04-impersonation-community-leader","m04-impersonation-fake-relative","m04-impersonation-manager-request","m04-impersonation-perfect-copy","mission04-bank-whatsapp-account"],"value":3}', 0, false, 13),
  ('scam-interceptor', 'Scam Interceptor', 'Choose safe actions that interrupt a scam before financial loss.', 'shield-alert', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-money-safe-account","m03-payment-link-support","m07-fake-support","m08-second-scam","mission04-bank-support-agent"],"value":3}', 0, false, 14),

  ('account-fortress', 'Account Fortress', 'Correctly complete approved account-protection challenges.', 'lock-keyhole', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-02-password-manager","m02-05-breach-notice","m05-lock-backup","m05-lock-checkup","m08-security-email"],"value":3}', 0, false, 15),
  ('password-pro', 'Password Pro', 'Correctly complete approved password-security challenges.', 'key-round', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-01-reused-password","gauntlet-access-password-v1","m02-02-password-manager","m08-new-credential"],"value":3}', 0, false, 16),
  ('mfa-master', 'MFA Master', 'Correctly complete approved multi-factor authentication challenges.', 'smartphone', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-code-authenticator","m03-code-push","m08-mfa-reset","gauntlet-access-approval-v1","m06-qr-login"],"value":3}', 0, false, 17),
  ('transaction-tracker', 'Transaction Tracker', 'Correctly verify transaction details, recipient addresses, and payment evidence in approved challenges.', 'receipt', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m07-address-check","m07-explorer","m07-network-mismatch","m03-payment-wrong-recipient","m03-payment-fake-alert","m03-payment-screenshot"],"value":3}', 0, false, 18),
  ('session-sentinel', 'Session Sentinel', 'Correctly respond to suspicious sessions and unfamiliar-device alerts.', 'monitor-check', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-03-login-alert","m04-session-force-signout","m04-session-security-alert","m04-session-unknown-device","m08-session-reset","m08-session-review"],"value":3}', 0, false, 19),
  ('privacy-protector', 'Privacy Protector', 'Correctly complete approved privacy and personal-data safety challenges.', 'eye-off', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["privacy-reset-account-cleanup-v1","m06-sensitive-action","m04-session-public-computer","m06-shared-exit"],"value":3}', 0, false, 20),
  ('access-defender', 'Access Defender', 'Correctly respond to account-access threats in approved challenges.', 'shield-check', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m08-login","m08-security-email","m04-session-unknown-device","m04-session-security-alert","m08-session-reset"],"value":3}', 0, false, 21),
  ('credential-guardian', 'Credential Guardian', 'Correctly complete approved credential-protection challenges.', 'fingerprint', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-01-reused-password","m02-05-breach-notice","m08-new-credential","m03-code-screen-share","mission05-login-code-request"],"value":3}', 0, false, 22),

  ('challenge-regular', 'Challenge Regular', 'Complete 10 distinct challenges.', 'target', 'consistency_participation', '{"type":"challenge_count","value":10}', 0, false, 23),
  ('steady-learner', 'Steady Learner', 'Complete 25 distinct challenges.', 'graduation-cap', 'consistency_participation', '{"type":"challenge_count","value":25}', 0, false, 24),
  ('three-day-defender', '3-Day Defender', 'Complete at least one eligible challenge on three consecutive days.', 'calendar-check', 'consistency_participation', '{"type":"streak","value":3}', 0, false, 25),

  ('master-of-deception', 'Master of Deception', 'Complete the designated advanced security missions.', 'crown', 'season_mission_completion', '{"type":"pending_review","scope":"designated_advanced_security_missions"}', 0, false, 28),
  ('scam-survivor', 'Scam Survivor', 'Complete the designated high-difficulty challenge sequence.', 'shield', 'season_mission_completion', '{"type":"pending_review","scope":"designated_high_difficulty_challenge_sequence"}', 0, false, 29),
  ('deception-destroyer', 'Deception Destroyer', 'Complete the designated advanced scam-detection mission sequence.', 'swords', 'season_mission_completion', '{"type":"pending_review","scope":"advanced_scam_detection_mission_sequence"}', 0, false, 30)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    icon = excluded.icon,
    category = excluded.category,
    requirement = excluded.requirement,
    -- Do not overwrite XP or activate new achievements in Step 1.
    active = false,
    sort_order = excluded.sort_order;

commit;
