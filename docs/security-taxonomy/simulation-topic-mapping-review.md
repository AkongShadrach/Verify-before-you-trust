# Simulation taxonomy mapping review

Status: **review proposal only — no database changes made**  
Target branch: `game-development`  
Purpose: map active simulation scenarios to the existing 10-area taxonomy and flag area/topic mismatches for review before any migration.

## Mapping rules
- Topic slugs must exist under the proposed security area; duplicated slugs are resolved by area plus slug, not slug alone.
- Change a scenario's area only when its core learning objective belongs to another area.
- These are proposed mappings, not approved production changes. Do not apply them to production without explicit approval.
- The catalogue should be revalidated by joining each proposed area and topic slug to the actual topic IDs before generating an update migration.

## Existing active scenarios with no topic (58)

| Scenario slug | Current area | Proposed area | Proposed topic slug | Notes |
|---|---|---|---|---|
| app-permission-request | Privacy & Personal Data | Privacy & Personal Data | app-website-permissions | Minimize permissions and match access to purpose. |
| bank-kyc-link | Identity Protection | Identity Protection | sensitive-identity-requests | Verify identity-data requests independently. |
| browser-security-warning | Network & Internet Security | Network & Internet Security | secure-connections | Respond safely to browser security warnings. |
| browser-session-data | Privacy & Personal Data | Account Security | shared-device-account-safety | Protect account sessions and saved data on shared devices. |
| business-backup-check | Business & Organization Security | Business & Organization Security | business-backups | Test recovery, not just backup existence. |
| captive-portal-trick | Network & Internet Security | Network & Internet Security | public-wifi | Verify public Wi-Fi sign-in prompts. |
| crypto-address-confirmation | Crypto & Digital Asset Security | Crypto & Digital Asset Security | wallet-address-verification | Independently confirm recipient address. |
| crypto-contract-signature | Crypto & Digital Asset Security | Crypto & Digital Asset Security | token-contract-safety | Review unknown contract-signing requests. |
| crypto-duplicate-transfer | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Resolve transaction status before retrying. |
| crypto-fee-total-effect | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Verify total cost, including fees. |
| crypto-final-confirmation | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Review details before final confirmation. |
| crypto-gas-unlock-scam | Crypto & Digital Asset Security | Crypto & Digital Asset Security | crypto-recovery-scams | Recognize fabricated unlock-fee requests. |
| crypto-last-minute-network-change | Crypto & Digital Asset Security | Crypto & Digital Asset Security | network-verification | Recheck network changes independently. |
| crypto-payment-screenshot | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Do not treat screenshots as settlement proof. |
| crypto-recipient-not-received | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Verify transaction status before taking further action. |
| crypto-small-test-transfer | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Use a test transfer as a verification step. |
| crypto-swap-output-mismatch | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Compare quoted and final swap details. |
| crypto-token-network-mismatch | Crypto & Digital Asset Security | Crypto & Digital Asset Security | network-verification | Confirm token and network compatibility. |
| crypto-wrong-amount | Crypto & Digital Asset Security | Crypto & Digital Asset Security | transaction-verification | Confirm amount and recipient before approval. |
| data-breach-notification | Incident Response & Recovery | Incident Response & Recovery | first-response | Take protective steps after a breach notice. |
| deepfake-video-call | Identity Protection | Scam, Phishing & Social Engineering | impersonation | Independently verify unusual sensitive requests. |
| domain-expiry-warning | Network & Internet Security | Network & Internet Security | website-verification | Verify domain-renewal warnings through a trusted route. |
| email-compromise-first-step | Incident Response & Recovery | Incident Response & Recovery | account-compromise | Respond to suspected email compromise. |
| employee-offboarding | Business & Organization Security | Business & Organization Security | employee-onboarding-offboarding | Revoke and transfer access during offboarding. |
| evidence-before-delete | Incident Response & Recovery | Incident Response & Recovery | evidence-preservation | Preserve evidence before deleting or resetting. |
| id-watermark | Identity Protection | Identity Protection | id-documents | Limit misuse of copies of identity documents. |
| identity-mismatch | Identity Protection | Identity Protection | identity-verification | Resolve identity mismatches through trusted checks. |
| incident-crypto-stolen-response | Crypto & Digital Asset Security | Incident Response & Recovery | first-response | Respond to unauthorized crypto movement; preserve evidence and avoid secondary recovery scams. |
| incident-debited-failed-transaction | Crypto & Digital Asset Security | Financial & Payment Security | transfer-safety | Correct the apparent area mismatch; handle failed/debited payment safely. |
| incident-lost-phone | Crypto & Digital Asset Security | Incident Response & Recovery | device-loss-compromise | Correct the apparent area mismatch; secure accounts and data after device loss. |
| incident-money-scammer | Crypto & Digital Asset Security | Incident Response & Recovery | financial-scam-response | Correct the apparent area mismatch; report and respond to scam loss. |
| incident-password-exposed | Crypto & Digital Asset Security | Incident Response & Recovery | account-compromise | Correct the apparent area mismatch; secure accounts after password exposure. |
| incident-suspicious-link-only | Crypto & Digital Asset Security | Incident Response & Recovery | first-response | Correct the apparent area mismatch; respond after opening a suspicious link. |
| incident-whatsapp-takeover | Crypto & Digital Asset Security | Account Security | account-takeover | Correct the apparent area mismatch; recover a taken-over messaging account. |
| incident-wrong-recipient | Crypto & Digital Asset Security | Financial & Payment Security | transfer-safety | Correct the apparent area mismatch; respond to an accidental transfer. |
| incident-zero-wallet-balance | Crypto & Digital Asset Security | Crypto & Digital Asset Security | wallet-security | Investigate a zero balance without exposing recovery secrets. |
| leaked-password-alert | Account Security | Account Security | password-credential-security | Respond to exposed credentials. |
| least-privilege-request | Business & Organization Security | Business & Organization Security | roles-permissions | Apply least privilege to admin-access requests. |
| lost-id-response | Identity Protection | Identity Protection | id-documents | Respond to a missing identity document. |
| malicious-download-button | Network & Internet Security | Device & Mobile Security | app-download-safety | Correct the area if the lesson centers on unsafe downloads. |
| malware-after-install | Incident Response & Recovery | Device & Mobile Security | malware-protection | Correct the area if the lesson centers on detecting/removing malicious apps; response steps may be secondary. |
| new-staff-access | Business & Organization Security | Business & Organization Security | employee-onboarding-offboarding | Provision access with role-based controls. |
| nin-request-for-giveaway | Identity Protection | Identity Protection | sensitive-identity-requests | Assess unnecessary requests for sensitive identity data. |
| old-document-cleanup | Privacy & Personal Data | Privacy & Personal Data | data-exposure | Reduce exposure from old identity documents and stored copies. |
| privacy-settings-review | Privacy & Personal Data | Privacy & Personal Data | privacy-settings | Review and tighten privacy controls. |
| public-profile-oversharing | Privacy & Personal Data | Privacy & Personal Data | oversharing | Reduce unnecessary public disclosure. |
| qr-code-login | Network & Internet Security | Network & Internet Security | website-verification | Verify QR-code login destination before authenticating. |
| ransomware-screen | Incident Response & Recovery | Incident Response & Recovery | first-response | Practice initial ransomware response. |
| registration-qr-data | Privacy & Personal Data | Privacy & Personal Data | personal-information | Limit personal information collected/shared via event registration. |
| secure-file-link | Privacy & Personal Data | Privacy & Personal Data | secure-file-sharing | Share files using scoped, verified permissions. |
| selfie-verification-request | Identity Protection | Identity Protection | sensitive-identity-requests | Verify unexpected selfie/biometric requests. |
| shared-mailbox | Business & Organization Security | Business & Organization Security | business-account-security | Secure a shared finance mailbox and its access. |
| suspicious-bank-transfer | Incident Response & Recovery | Incident Response & Recovery | financial-scam-response | Respond to an unexpected or suspicious transfer. |
| token-approval-request | Crypto & Digital Asset Security | Crypto & Digital Asset Security | token-contract-safety | Inspect token approvals before signing. |
| unknown-usb-business | Business & Organization Security | Business & Organization Security | business-devices | Handle unknown removable media safely. |
| vendor-call-verification | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Independently verify supplier-detail change requests. |
| verification-code-identity | Identity Protection | Account Security | otp-authentication-secrets | Correct the area if the central lesson is protecting one-time codes from callers. |
| wrong-wallet-address | Crypto & Digital Asset Security | Crypto & Digital Asset Security | wallet-address-verification | Verify copied wallet addresses before sending. |

## Existing active scenarios with area/topic mismatch (5)

| Scenario slug | Current area | Current topic slug | Proposed area | Proposed topic slug |
|---|---|---|---|---|
| delivery-fee-link | Network & Internet Security | phishing | Scam, Phishing & Social Engineering | phishing |
| fake-charity | Financial & Payment Security | charity-scams | Scam, Phishing & Social Engineering | charity-scams |
| grant-processing-fee | Financial & Payment Security | grant-scams | Scam, Phishing & Social Engineering | grant-scams |
| screen-share-support | Device & Mobile Security | remote-access-scams | Scam, Phishing & Social Engineering | remote-access-scams |
| social-media-impersonation | Identity Protection | impersonation | Scam, Phishing & Social Engineering | impersonation |

## Validation checklist before any migration
- [ ] Resolve every proposed topic using both proposed area and topic slug.
- [ ] Confirm all 58 no-topic scenario slugs still exist and are active.
- [ ] Confirm all 5 mismatch scenario slugs still exist and are active.
- [ ] Check scenario-specific learning objectives before approving the area changes flagged above.
- [ ] Confirm zero active scenarios remain without a topic and zero area/topic mismatches remain in a read-only preview.
- [ ] Only after review, prepare a separate migration; do not execute it against production without explicit approval.

## Decisions needing human review
The following area changes are based on the scenario titles/objectives available during the audit and should be checked against the full scenario text before approval: `browser-session-data`, `deepfake-video-call`, `incident-crypto-stolen-response`, `incident-debited-failed-transaction`, `incident-lost-phone`, `incident-money-scammer`, `incident-password-exposed`, `incident-suspicious-link-only`, `incident-whatsapp-takeover`, `incident-wrong-recipient`, `malicious-download-button`, `malware-after-install`, `verification-code-identity`.
