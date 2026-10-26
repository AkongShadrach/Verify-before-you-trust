-- Expand the challenge achievement catalogue from 8 to 30 without deleting or
-- replacing existing badge IDs or earned records. Achievement XP is paid by the
-- existing award_challenge_badge_once() RPC, which is idempotent.
begin;

-- Normalize the existing achievements into the agreed category model.
update public.challenge_badges
set category = case
  when slug in ('first-verification','friendly-stranger','urgency-defender','phishing-spotter') then 'scam_detection'
  when slug in ('bank-impersonation-defender','otp-guardian') then 'fraud_prevention'
  when slug = 'seven-day-defender' then 'consistency_participation'
  when slug in ('trust-guardian','scam-slayer') then 'season_mission_completion'
  else category
end
where slug in (
  'first-verification','friendly-stranger','urgency-defender','phishing-spotter',
  'bank-impersonation-defender','otp-guardian','seven-day-defender',
  'trust-guardian','scam-slayer'
);

-- New achievements are intentionally seeded with machine-readable requirements.
-- SPECIALIST MAPPINGS BELOW ARE DRAFT: challenge sets and the proposed threshold
-- of 3 distinct correct mapped challenges have not been approved. Validate every
-- slug, scenario and answer key before release. XP values are also unapproved.
-- Definitions alone do not award achievements; the evaluator runs separately.
insert into public.challenge_badges
  (slug, name, description, icon, category, requirement, xp_reward, active, sort_order)
values
  -- Scam Detection (7 total; four existing)
  ('scam-pattern-reader', 'Scam Pattern Reader', 'Correctly identify scam warning signs across 5 challenges.', 'eye', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission02-reward-deadline","urgency-second-v1","mission02-grant-deadline","urgency-third-v1","m03-investment-guaranteed","m03-payment-overpayment","m03-money-third-party-account"],"value":3}', 75, true, 9),
  ('phishing-proof', 'Phishing Proof', 'Correctly complete 10 phishing or suspicious-message challenges.', 'shield-check', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission03-delivery-fee-link","mission03-grant-registration-link","mission03-bank-alert-link","mission04-account-verification-notice","phishing-second-v1","phishing-third-v1"],"value":3}', 100, true, 10),
  ('social-engineering-spotter', 'Social Engineering Spotter', 'Correctly complete 10 social-engineering challenges.', 'scan-eye', 'scam_detection', '{"type":"challenge_slugs_correct_count","challenge_slugs":["mission04-bank-whatsapp-account","mission04-bank-support-agent","m04-verification-bank-update","mission04-ussd-security-alert","m04-impersonation-perfect-copy","m04-impersonation-cloned-profile"],"value":3}', 100, true, 11),
  -- Fraud Prevention (7 total; two existing)
  ('scam-interceptor', 'Scam Interceptor', 'Complete 5 fraud-prevention challenges correctly.', 'shield-alert', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-money-safe-account","m03-payment-link-support","m07-fake-support","m08-second-scam","mission04-bank-support-agent"],"value":3}', 100, true, 12),
  ('payment-sentinel', 'Payment Sentinel', 'Correctly complete 5 payment or transfer safety challenges.', 'wallet', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-payment-screenshot","m03-payment-fake-alert","m03-payment-link-amount","m03-payment-wrong-recipient","m03-pos-transfer-mismatch","m03-pos-fake-reversal"],"value":3}', 100, true, 13),
  ('impersonation-detector', 'Impersonation Detector', 'Correctly identify 5 impersonation attempts.', 'user-check', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m04-impersonation-cloned-profile","m04-impersonation-community-leader","m04-impersonation-fake-relative","m04-impersonation-manager-request","m04-impersonation-perfect-copy","mission04-bank-whatsapp-account"],"value":3}', 100, true, 14),
  ('fraud-response-ready', 'Fraud Response Ready', 'Complete 10 fraud-prevention challenges correctly.', 'badge-check', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-payment-fake-alert","m03-payment-screenshot","m03-pos-fake-reversal","m03-pos-transfer-mismatch","m03-payment-wrong-recipient","m03-payment-overpayment"],"value":3}', 150, true, 15),
  ('evidence-preserver', 'Evidence Preserver', 'Complete 3 challenges about reporting and preserving fraud evidence.', 'file-check', 'fraud_prevention', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-payment-screenshot","m03-payment-fake-alert","m03-pos-fake-reversal","m03-pos-transfer-mismatch"],"value":3}', 100, true, 16),
  -- Account Security (8 total)
  ('account-locksmith', 'Account Locksmith', 'Correctly complete 5 account-protection challenges.', 'lock-keyhole', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-02-password-manager","m02-05-breach-notice","m05-lock-backup","m05-lock-checkup","m08-security-email"],"value":3}', 100, true, 17),
  ('recovery-hero', 'Recovery Hero', 'Correctly complete 3 account-recovery or recovery-phrase challenges.', 'key-round', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-04-recovery-email","m04-verification-recovery-alert","m05-lock-backup","m08-recovery-channel"],"value":3}', 100, true, 18),
  ('password-fortress', 'Password Fortress', 'Correctly complete 5 password-security challenges.', 'lock', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-01-reused-password","gauntlet-access-password-v1","m02-02-password-manager","m08-new-credential"],"value":3}', 100, true, 19),
  ('mfa-champion', 'MFA Champion', 'Correctly complete 3 multi-factor authentication challenges.', 'smartphone', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m03-code-authenticator","m03-code-push","m08-mfa-reset","gauntlet-access-approval-v1","m06-qr-login"],"value":3}', 100, true, 20),
  ('device-defender', 'Device Defender', 'Correctly complete 5 device-security challenges.', 'laptop', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m07-new-device","m04-session-unknown-device","m04-session-public-computer","m06-shared-exit"],"value":3}', 100, true, 21),
  ('privacy-guardian', 'Privacy Guardian', 'Correctly complete 5 privacy and personal-data challenges.', 'eye-off', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["privacy-reset-account-cleanup-v1","m06-sensitive-action","m04-session-public-computer","m06-shared-exit"],"value":3}', 100, true, 22),
  ('crypto-custodian', 'Crypto Custodian', 'Correctly complete 3 crypto-wallet or recovery-phrase safety challenges.', 'wallet-cards', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m07-browser-wallet","m07-compromise","m07-address-check","m07-network-mismatch","m07-fake-rpc"],"value":3}', 100, true, 23),
  ('secure-by-habit', 'Secure by Habit', 'Correctly complete 15 account-security challenges.', 'shield-check', 'account_security', '{"type":"challenge_slugs_correct_count","challenge_slugs":["m02-01-reused-password","m02-05-breach-notice","m08-new-credential","m04-session-unknown-device","m04-session-security-alert","m08-session-reset"],"value":3}', 200, true, 24),
  -- Consistency & Participation (4 total; one existing)
  ('three-day-defender', '3-Day Defender', 'Complete at least one challenge on 3 consecutive days.', 'calendar-check', 'consistency_participation', '{"type":"streak","value":3}', 75, true, 25),
  ('challenge-regular', 'Challenge Regular', 'Complete 10 distinct challenges.', 'target', 'consistency_participation', '{"type":"challenge_count","value":10}', 100, true, 26),
  ('steady-learner', 'Steady Learner', 'Complete 25 distinct challenges.', 'graduation-cap', 'consistency_participation', '{"type":"challenge_count","value":25}', 150, true, 27),
  -- Season & Mission Completion (4 total; one existing)
  ('mission-complete-three', 'Mission Trailblazer', 'Complete 3 missions in a campaign.', 'flag', 'season_mission_completion', '{"type":"mission_count","value":3}', 150, true, 28),
  ('mission-complete-ten', 'Mission Veteran', 'Complete 10 missions across campaigns.', 'trophy', 'season_mission_completion', '{"type":"mission_count","value":10}', 250, true, 29),
  ('master-of-deception', 'Master of Deception', 'Complete every active mission in a campaign.', 'crown', 'season_mission_completion', '{"type":"campaign_completion","value":1}', 300, true, 30)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    icon = excluded.icon,
    category = excluded.category,
    requirement = excluded.requirement,
    xp_reward = excluded.xp_reward,
    active = true,
    sort_order = excluded.sort_order;

commit;
