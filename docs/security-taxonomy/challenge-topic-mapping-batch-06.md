# Challenge topic mapping — batch 06

Status: **Applied to production and verified by returned updated slugs**  
Scope: 25 active challenges previously missing a topic. Updates changed taxonomy fields only and were guarded by `security_topic_id IS NULL`.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| m06-extension-warning | The Extension Warning | Device & Mobile Security | app-download-safety |
| m06-extra-ending | The Extra Domain Ending | Network & Internet Security | website-verification |
| m06-forget-network | The Forgotten Network | Network & Internet Security | public-wifi |
| m06-message-preview | The Message Preview | Privacy & Personal Data | sensitive-information |
| m06-missing-security | The Missing Security Signal | Network & Internet Security | safe-browsing |
| m06-password-warning | The Password Page Warning | Network & Internet Security | website-verification |
| m06-qr-event | The Event QR | Network & Internet Security | website-verification |
| m06-qr-login | The QR Login | Account Security | mfa-authentication |
| m06-qr-menu | The QR Menu | Network & Internet Security | website-verification |
| m06-qr-payment | The QR Payment Destination | Financial & Payment Security | payment-verification |
| m06-qr-sticker | The QR Sticker | Scam, Phishing & Social Engineering | phishing |
| m06-redirect | The Redirect Chain | Network & Internet Security | website-verification |
| m06-repeated-warning | The Repeated Warning | Network & Internet Security | safe-browsing |
| m06-search-ad | The Search Ad | Network & Internet Security | safe-browsing |
| m06-sensitive-action | The Sensitive Action | Account Security | account-takeover |
| m06-shared-document | The Shared Document | Privacy & Personal Data | secure-file-sharing |
| m06-shared-exit | The Shared Computer Exit | Account Security | shared-device-account-safety |
| m06-short-link | The Short Link | Network & Internet Security | website-verification |
| m06-subdomain | The Subdomain Trick | Network & Internet Security | website-verification |
| m06-trusted-bookmark | The Trusted Bookmark | Network & Internet Security | website-verification |
| m06-trusted-connection | The Trusted Connection | Network & Internet Security | secure-connections |
| m06-vpn-assumption | The VPN Assumption | Network & Internet Security | public-wifi |
| m07-address-check | The Address Check | Crypto & Digital Asset Security | wallet-address-verification |
| m07-backup-test | The Backup Test | Incident Response & Recovery | backups-data-recovery |
| m07-browser-wallet | The Browser Wallet Prompt | Crypto & Digital Asset Security | wallet-security |

## Verification
- SQL update returned all 25 expected slugs.
- Fresh database count after update: **92 active challenges still missing a topic**.
- No application code was changed; no merge to `main` was performed.
