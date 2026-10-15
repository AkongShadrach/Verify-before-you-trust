# Challenge topic mapping — batch 05

Status: **Applied to production and verified by returned updated slugs**  
Branch: `game-development`  
Scope: 25 active challenges that had no topic assignment. Updates set the area and topic fields only, and were guarded by `security_topic_id IS NULL`.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| m04-document-scholarship | The Scholarship Form | Identity Protection | sensitive-identity-requests |
| m04-document-sim-helper | The SIM Registration Helper | Identity Protection | sensitive-identity-requests |
| m04-impersonation-cloned-profile | The Cloned Profile | Scam, Phishing & Social Engineering | impersonation |
| m04-impersonation-community-leader | The Community Leader | Scam, Phishing & Social Engineering | impersonation |
| m04-impersonation-fake-relative | The Fake Relative | Scam, Phishing & Social Engineering | impersonation |
| m04-impersonation-manager-request | The Manager Request | Scam, Phishing & Social Engineering | impersonation |
| m04-impersonation-perfect-copy | The Perfect Copy | Scam, Phishing & Social Engineering | impersonation |
| m04-protect-data-handler | The Data Handler | Privacy & Personal Data | sensitive-information |
| m04-protect-data-minimum | The Data Minimum | Privacy & Personal Data | personal-information |
| m04-protect-identity-defense | The Identity Defense | Identity Protection | identity-information |
| m04-protect-identity-misuse | The Identity Misuse | Identity Protection | identity-information |
| m04-protect-old-posts | The Old Posts | Privacy & Personal Data | oversharing |
| m04-session-extension | The Browser Extension | Device & Mobile Security | app-download-safety |
| m04-session-force-signout | The Clean Sign-Out | Account Security | sessions-connected-devices |
| m04-session-public-computer | The Public Computer | Account Security | shared-device-account-safety |
| m04-session-security-alert | The Security Alert | Account Security | sessions-connected-devices |
| m04-session-unknown-device | The Unknown Device | Account Security | sessions-connected-devices |
| m04-verification-bank-update | The Bank Update Notice | Financial & Payment Security | banking-scams |
| m04-verification-official-form | The Official-Looking Form | Network & Internet Security | website-verification |
| m04-verification-profile-check | The Profile Check | Scam, Phishing & Social Engineering | impersonation |
| m04-verification-recovery-alert | The Recovery Verification | Account Security | account-recovery |
| m04-verification-recruitment-check | The Recruitment Check | Scam, Phishing & Social Engineering | recruitment-scams |
| m06-almost-spelling | The Almost-Spelling | Network & Internet Security | website-verification |
| m06-cert-warning | The Certificate Warning | Network & Internet Security | secure-connections |
| m06-download-warning | The Unsafe Download Warning | Network & Internet Security | safe-browsing |

## Verification
- SQL update returned all 25 expected challenge slugs.
- A fresh count after the update reported **117 active challenges still missing a topic**.
- No application code or frontend behavior was changed in this batch.
- No merge to `main` was performed.
