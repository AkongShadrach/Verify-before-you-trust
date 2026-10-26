# Challenge topic mapping — batch 10

Status: **Applied to production and verified by returned updated slugs**  
Scope: final 17 active challenges that were missing topics. Only taxonomy fields were changed; each row update required the topic to still be NULL.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| privacy-overshare-document-v1 | The Document Photo | Privacy & Personal Data | oversharing |
| privacy-overshare-family-v1 | The Family Detail | Privacy & Personal Data | oversharing |
| privacy-overshare-location-v1 | The Location Overshare | Privacy & Personal Data | oversharing |
| privacy-overshare-travel-v1 | The Travel Update | Privacy & Personal Data | oversharing |
| privacy-overshare-work-v1 | The Work Badge | Privacy & Personal Data | oversharing |
| privacy-profile-birthday-v1 | The Birthday Profile | Privacy & Personal Data | personal-information |
| privacy-profile-email-v1 | The Primary Email | Privacy & Personal Data | personal-information |
| privacy-profile-old-posts-v1 | The Old Posts | Privacy & Personal Data | oversharing |
| privacy-profile-phone-v1 | The Public Phone Number | Privacy & Personal Data | personal-information |
| privacy-profile-questions-v1 | The Security Questions | Privacy & Personal Data | sensitive-information |
| privacy-reset-account-cleanup-v1 | The Account Cleanup | Privacy & Personal Data | privacy-settings |
| privacy-reset-app-audit-v1 | The Privacy Audit | Privacy & Personal Data | app-website-permissions |
| privacy-reset-breach-data-v1 | The Breached Data | Privacy & Personal Data | data-exposure |
| privacy-reset-minimize-v1 | The Privacy Minimum | Privacy & Personal Data | personal-information |
| privacy-reset-public-search-v1 | The Search Result | Privacy & Personal Data | data-exposure |
| urgency-second-v1 | The Airtime Deadline | Scam, Phishing & Social Engineering | urgency-pressure |
| urgency-third-v1 | The Grant Countdown | Scam, Phishing & Social Engineering | grant-scams |

## Verification
- SQL update returned all 17 expected challenge slugs.
- Fresh database count: **0 active challenges missing a topic**.
- Final taxonomy consistency query returned zero active challenges missing areas, zero active challenge topic mismatches, zero active simulations missing areas, and zero active simulation topic mismatches.
- No application code was changed; no merge to `main` was performed.
