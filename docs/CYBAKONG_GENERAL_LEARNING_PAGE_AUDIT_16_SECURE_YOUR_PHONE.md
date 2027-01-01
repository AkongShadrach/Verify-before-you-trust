# General Learning Center Page 16 Audit — Secure Your Phone

**Source page:** `secure-your-phone` (Page 16)  
**Learning path:** Devices  
**Source area:** Device & Mobile Security  
**Primary Academy destination:** Module 18 — Device Security (`CT-A06-M18-L01` to `CT-A06-M18-L03`, as present in the inspected `devices.ts` registry)  
**Supporting destination:** Module 21 — Lost Devices (`lost-devices.ts`); account/session and incident-response lessons also support the recovery actions.

## Source objective and practice scope

The page teaches that a phone is a gateway to email, banking, messaging, recovery methods and authentication codes. Learners should protect it with a strong screen lock, current software and appropriate device controls, and prepare a response before it is lost or stolen.

The source's nine mapped scenario slugs are:
- `fake-bank-app`
- `sim-swap-warning`
- `fake-bank-support`
- `lost-phone-recovery-scam`
- `phone-permission`
- `browser-security-warning`
- `screen-share-support`
- `old-device-session`
- `malware-after-install`

The source also points learners to the device manufacturer's official settings/help resources and the mobile network/service provider's official channel after loss.

## Academy content inspected

The `devices.ts` registry contains three direct Module 18 records:

| Lesson | Verified coverage | Scenario / knowledge-check decision |
|---|---|---|
| M18 L01 — Device security foundations | Defines device security as connected physical, software, account and behaviour controls. Covers the information and sessions a device exposes, encryption limits, applications and permissions, personal/work/shared use, backups, remote lock and a monthly review. | Cross River State Android user receives an urgent message with an unknown APK claiming to protect a bank account. Checks the meaning of device security, avoids treating slowness as proof of malware, rejects unknown APK installation and recognises email's recovery importance. |
| M18 L02 — Screen locks and lock-screen privacy | Covers PIN/password/pattern/biometric options, strong unique credentials, automatic locking, lock-screen notification previews and restricted access when lending a device. | Checks safe lock-screen practice, limiting sensitive previews and allowing a colleague only the access needed rather than sharing the main passcode. |
| M18 L03 — Software updates | Explains why operating-system and app updates fix known weaknesses, how to use official update channels, and why an unsolicited APK or urgent SMS patch is unsafe. | Checks the security value and limits of updates and rejects update files supplied through unsolicited messages. |

The inspected Module 18 records are each estimated at 22 minutes. Their internal editorial `contentStatus` values are not learner-access controls; the 240 Academy lessons remain active for learners.

## Supporting lost-device coverage

Module 21's `lost-devices.ts` registry contains dedicated lost-device response material. The inspected content includes:
- Prioritising email, financial, messaging, work and cloud account protection after a device goes missing.
- Using official device-finding services carefully; approximate or stale location is not proof of a person's identity or a safe recovery location.
- Avoiding confrontation and fake tracking/recovery offers that request passwords, OTPs or advance payment.
- Distinguishing location, remote lock and remote erase; assessing evidence and recovery needs before erasing.
- Protecting the SIM/eSIM and accounts, revoking sessions, preserving evidence, and setting up a replacement device in a controlled order.

This is useful supporting coverage for the Page 16 lost-phone outcome, but does not replace the everyday phone-hardening skills in Module 18.

## Coverage boundaries and findings

- **Direct coverage is established for the core device controls**: general device security, screen locks/privacy and official software updates.
- **The lost-phone response is supported** by Module 21 and existing account/session and incident-response content.
- The source's scenario list is broader than the three direct Module 18 lessons. The remaining practice themes—SIM-swap warning, fake bank support, malicious permissions, browser warnings, screen-sharing abuse, stale sessions and post-install malware—must be checked against their dedicated Academy destinations in the subsequent device/security audits. This audit does not claim that all nine scenario slugs have been individually matched to a lesson or simulation.
- Keep the distinctions clear: a slow or warm phone is not proof of malware; a genuine bank name does not authenticate an app or support contact; an official update channel is safer than an unsolicited APK; a screen lock reduces opportunistic access but does not protect an already compromised account.
- Local relevance should be retained in later examples: a phone used for Nigerian banking, WhatsApp, email, work documents and mobile-money/payment alerts is a high-value gateway. Module 18 already includes a Cross River State example; Module 21 includes a Port Harcourt business-owner lost-phone scenario.

## Editorial quality assessment

The three inspected Module 18 lessons are each estimated at 22 minutes. This exceeds the concise, substantial Academy target and merits a later compression pass. Keep the distinct skill boundaries:
1. Device exposure and the connected control set.
2. Screen-lock strength, notification privacy and restricted lending.
3. Safe, timely updates through official channels.

Remove repeated generic device-risk explanations and duplicate lists, but retain the encryption caveat, lock-screen privacy, update-source verification and practical decision checks. Module 21's incident-response material should remain separate rather than being copied wholesale into the everyday hardening lessons.

## Disposition

**Core objective covered by existing Academy content; no new lesson or runtime code change is justified by this audit.** However, the nine mapped scenario slugs are not all individually reconciled here; their detailed mapping is left for the relevant device, application, network and incident-response page audits rather than being assumed.

**General Learning Center detailed audits:** 16 of 24 completed; 8 remain.  
**Production impact:** None. Documentation only; no production database mutation or production deployment.
