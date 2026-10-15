# Challenge topic mapping — batch 09

Status: **Applied to production and verified by returned updated slugs**  
Scope: 25 active challenges previously missing topics. Only taxonomy fields were changed; updates required the topic to still be NULL.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| mission03-bank-alert-link | The Bank Alert Link | Financial & Payment Security | banking-scams |
| mission03-delivery-fee-link | The Delivery Fee Link | Scam, Phishing & Social Engineering | phishing |
| mission03-grant-registration-link | The Grant Registration Link | Scam, Phishing & Social Engineering | grant-scams |
| mission04-account-verification-notice | The Account Verification Notice | Scam, Phishing & Social Engineering | phishing |
| mission04-bank-support-agent | The Bank Support Agent | Scam, Phishing & Social Engineering | fake-support |
| mission04-bank-whatsapp-account | The Bank WhatsApp Account | Scam, Phishing & Social Engineering | impersonation |
| mission04-pos-verification-agent | The POS Verification Agent | Financial & Payment Security | pos-safety |
| mission04-ussd-security-alert | The USSD Security Alert | Financial & Payment Security | banking-scams |
| mission05-bank-otp-call | The Bank OTP Call | Account Security | otp-authentication-secrets |
| mission05-login-code-request | The Login Code Request | Account Security | otp-authentication-secrets |
| mission05-whatsapp-registration-code | The WhatsApp Registration Code | Account Security | otp-authentication-secrets |
| otp-second-v1 | The Verification Request | Account Security | otp-authentication-secrets |
| otp-third-v1 | The Missing Code | Account Security | otp-authentication-secrets |
| phishing-second-v1 | The Delivery Message | Scam, Phishing & Social Engineering | phishing |
| phishing-third-v1 | The Account Notice | Scam, Phishing & Social Engineering | phishing |
| privacy-app-contacts-v1 | The Contacts Request | Privacy & Personal Data | app-website-permissions |
| privacy-app-location-v1 | The Location Request | Privacy & Personal Data | app-website-permissions |
| privacy-app-microphone-v1 | The Microphone Request | Privacy & Personal Data | app-website-permissions |
| privacy-app-notification-v1 | The Notification Access | Privacy & Personal Data | app-website-permissions |
| privacy-app-sms-v1 | The SMS Permission | Privacy & Personal Data | app-website-permissions |
| privacy-broker-data-copy-v1 | The Data Copy | Privacy & Personal Data | personal-information |
| privacy-broker-free-service-v1 | The Free Service | Privacy & Personal Data | data-exposure |
| privacy-broker-loyalty-v1 | The Loyalty App | Privacy & Personal Data | personal-information |
| privacy-broker-marketing-v1 | The Marketing List | Privacy & Personal Data | oversharing |
| privacy-broker-quiz-v1 | The Personality Quiz | Privacy & Personal Data | personal-information |

## Verification
- SQL update returned all 25 expected challenge slugs.
- Fresh database count after update: **17 active challenges still missing a topic**.
- No application code was changed; no merge to `main` was performed.
