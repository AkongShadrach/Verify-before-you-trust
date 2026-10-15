# Challenge topic mapping — batch 08

Status: **Applied to production and verified by returned updated slugs**  
Scope: 25 active challenges previously missing topics. Updates changed taxonomy fields only and only touched rows whose topic was still NULL.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| m08-final-check | The Recovery Check | Incident Response & Recovery | account-data-recovery |
| m08-fraud-alert | The Fraud Alert | Incident Response & Recovery | financial-scam-response |
| m08-lessons | The Lessons Learned | Incident Response & Recovery | reporting-escalation |
| m08-login | The Login You Did Not Make | Account Security | account-takeover |
| m08-message-record | The Message Record | Incident Response & Recovery | evidence-preservation |
| m08-mfa-reset | The MFA Reset | Account Security | mfa-authentication |
| m08-new-credential | The New Credential | Account Security | password-credential-security |
| m08-original-file | The Original File | Incident Response & Recovery | evidence-preservation |
| m08-payment-contact | The Payment Contact | Incident Response & Recovery | financial-scam-response |
| m08-recovery-channel | The Recovery Channel | Account Security | account-recovery |
| m08-recovery-watch | The Recovery Watch | Incident Response & Recovery | account-data-recovery |
| m08-scam-report | The Scam Report | Incident Response & Recovery | reporting-escalation |
| m08-screenshot-evidence | The Screenshot Evidence | Incident Response & Recovery | evidence-preservation |
| m08-second-scam | The Second Scam | Scam, Phishing & Social Engineering | fake-support |
| m08-security-email | The Security Email | Account Security | account-takeover |
| m08-session-reset | The Session Reset | Account Security | sessions-connected-devices |
| m08-session-review | The Session Review | Account Security | sessions-connected-devices |
| m08-stop-signing | The Stop Signal | Crypto & Digital Asset Security | transaction-verification |
| m08-timeline | The Incident Timeline | Incident Response & Recovery | evidence-preservation |
| m08-transaction-record | The Transaction Record | Incident Response & Recovery | evidence-preservation |
| m08-trusted-device | The Trusted Recovery Device | Incident Response & Recovery | account-data-recovery |
| m08-trusted-warning | The Trusted Warning | Incident Response & Recovery | first-response |
| mission02-grant-deadline | The Grant Deadline | Scam, Phishing & Social Engineering | grant-scams |
| mission02-interview-payment | The Interview Payment | Scam, Phishing & Social Engineering | recruitment-scams |
| mission02-reward-deadline | The Reward Deadline | Scam, Phishing & Social Engineering | urgency-pressure |

## Verification
- SQL update returned all 25 expected challenge slugs.
- Fresh database count after update: **42 active challenges still missing a topic**.
- No application code was changed; no merge to `main` was performed.
