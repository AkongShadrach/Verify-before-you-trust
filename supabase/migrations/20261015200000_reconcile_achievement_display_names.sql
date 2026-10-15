-- Reconcile achievement display names with the agreed Verify Before You Trust catalogue.
-- Slugs and row IDs are deliberately retained so existing earned-badge links remain valid.
begin;

update public.challenge_badges
set name = case slug
  when 'scam-pattern-reader' then 'Red Flag Hunter'
  when 'phishing-proof' then 'Phish Finder'
  when 'social-engineering-spotter' then 'Bait Breaker'
  when 'scam-interceptor' then 'Fraud Fighter'
  when 'payment-sentinel' then 'Payment Protector'
  when 'impersonation-detector' then 'Impersonation Exposer'
  when 'fraud-response-ready' then 'Money Shield'
  when 'evidence-preserver' then 'Transaction Tracker'
  when 'account-locksmith' then 'Account Fortress'
  when 'password-fortress' then 'Password Pro'
  when 'mfa-champion' then 'MFA Master'
  when 'privacy-guardian' then 'Privacy Protector'
  when 'device-defender' then 'Access Defender'
  when 'crypto-custodian' then 'Credential Guardian'
  when 'secure-by-habit' then 'Session Sentinel'
  when 'mission-complete-three' then 'Scam Survivor'
  when 'mission-complete-ten' then 'Deception Destroyer'
  else name
end
where slug in (
  'scam-pattern-reader','phishing-proof','social-engineering-spotter',
  'scam-interceptor','payment-sentinel','impersonation-detector',
  'fraud-response-ready','evidence-preserver','account-locksmith',
  'password-fortress','mfa-champion','privacy-guardian','device-defender',
  'crypto-custodian','secure-by-habit','mission-complete-three','mission-complete-ten'
);

-- The account-recovery achievement is explicitly part of Account Security.
update public.challenge_badges
set category = 'account_security'
where slug = 'recovery-hero';

commit;
