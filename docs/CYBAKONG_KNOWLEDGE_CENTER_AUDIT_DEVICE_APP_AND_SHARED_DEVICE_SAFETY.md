# CybaKong Academy — Knowledge Center Audit: Device, App and Shared-Device Safety

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Disposition:** Seven published sources are covered by existing Academy lessons. Map only; no new lesson or runtime expansion is justified.

## Published sources and destinations

| Source slug | Academy destination | Disposition |
|---|---|---|
| `shared-device-account-safety` | M06 `CT-A02-M06-L04`; supporting M18 L01/L02 | **Covered — map only** |
| `malware-protection` | M18 L01/L04/L05; M19 L01/L02/L04/L05/L06 | **Covered — map only** |
| `screen-locks` | M18 L02 | **Covered — map only** |
| `app-permissions-explained` | M19 L03; supporting M13 L03 | **Covered — map only** |
| `device-updates-explained` | M18 L03; supporting M18 L01 | **Covered — map only** |
| `lost-stolen-phone-explained` | M21 L01–L06; supporting M18 L06 and M30 | **Covered — map only** |
| `app-website-permissions` | M13 L03 and M19 L03 | **Covered — map only** |

## Source-to-lesson comparison

### Shared devices

The short source warns about saved passwords, active sessions, private information, separate profiles, signing out and browser password storage. M06 L04 directly teaches shared-device and public-workstation risks, safe use and exit routines, with cybercafé and shared-office scenarios. M18 reinforces physical device handling, guest/app-pinning options and separation of personal, work and shared use.

**Decision:** Covered. Do not create another shared-device lesson.

### Malware protection and security warnings

The source's essential control is to keep built-in protections enabled, respect warnings, avoid disabling safeguards to install flagged software, and use trusted containment/recovery steps if malware is suspected. M18 establishes layered device security and warns against treating one symptom as proof of compromise. M19 expands safe application installation, suspicious app identification, sideloaded APK risk, malicious behaviour and response when an app resists removal. M18/M19 scenarios include fake updates, fake loan apps, suspicious support calls, malicious wallet apps and unsolicited APKs.

**Decision:** Covered. Keep the distinction between malware symptoms, evidence-based investigation and safe containment; do not tell learners that every slow or warm phone is infected.

### Screen locks

M18 L02 covers strong, unique PINs/passwords, biometric fallback limitations, predictable codes, observation risks, automatic locking and sensitive lock-screen notifications. Its practical scenario addresses a borrowed phone. This materially exceeds the short source's basic screen-lock advice.

**Decision:** Covered.

### App and website permissions

M19 L03 teaches permission purpose, least access, permission review and refusal of unrelated access, with a scenario where a calculator requests contacts and microphone access. M13 L03 provides the privacy/data-governance perspective, including the free photo-filter application scenario. The two lessons complement each other without duplicating the learning objective: device/app capability control versus privacy and information exposure.

**Decision:** Covered. Preserve the distinction between app permissions and account-connected application authorisations (M06 L02).

### Device updates

M18 L03 addresses trusted update channels, fake urgent update prompts, automatic update settings and older devices that may no longer receive security support. The fake Android update scenario directly tests the source's central warning not to install update files from unexpected messages.

**Decision:** Covered.

### Lost or stolen phones

M21 L01–L06 provide the full response sequence: assess exposure, protect people and accounts, use official device-finding controls, avoid unsafe recovery attempts, contact relevant providers, secure sessions and authentication/recovery methods, preserve useful evidence, handle identifiers safely and restore onto a replacement device without reintroducing compromise. Scenarios include a missing phone after a customer visit, cybercafé session exposure, inaccurate location, a bank alert after phone loss, a fake tracking offer and replacement-device recovery.

The M21 registry was previously consolidated so that `devices.ts` is the single canonical source for all six M21 lesson IDs; no shadow registry should be reintroduced.

**Decision:** Covered. Map the source across M21 and supporting M18/M30 rather than adding a duplicate lost-phone lesson.

## Registry and implementation checks

- M18, M19 and M21 records are contained in `lib/academy/lesson-content/devices.ts` and the canonical `ACADEMY_LESSON_CONTENT` registry.
- M06 L04 is in `lib/academy/lesson-content/account-sessions-and-connected-applications.ts`.
- M13 L03 is in `lib/academy/lesson-content/privacy-permissions-and-digital-exposure.ts`.
- The Academy index imports the relevant registries and includes them in `getAcademyLessonContent`.
- Existing lesson records contain relevant structured blocks, scenario content and knowledge checks. This audit does not claim a browser end-to-end test or a production learner-status change.

## Editorial decision

All seven source articles are **covered — map only**. No new Academy lesson, runtime change or database update is required. Retain the source-to-lesson provenance and preserve these distinctions:
- device screen lock versus account authentication;
- device/app permissions versus connected-account grants;
- trusted updates versus unsolicited update links/APKs;
- suspected malware versus proof of compromise;
- device location signals versus verified physical identity/location;
- device locking versus account/session containment and recovery.

No production database rows were changed. No paid API was called. No production deployment was performed.
