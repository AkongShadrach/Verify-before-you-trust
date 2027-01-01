# CybaKong Academy — Password, Payment, Network and Privacy Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center articles compared with existing Academy modules 03, 07, 11, 13 and 22.  
**Status:** Content comparison completed for this batch; two targeted Academy expansions committed.

## Crosswalk and findings

| Knowledge Center source | Academy destination | Disposition | Finding |
|---|---|---|---|
| `password-security-explained` — Password Security | Module 03, especially `CT-A02-M03-L01`–`L06` | **Expand existing lesson — completed** | Existing M03 covers strong/unique passwords, passphrases, password managers, reuse, credential stuffing, exposure, phishing, shared devices and recovery. The source explicitly distinguishes password spraying from credential stuffing; the Academy's M03 L03 covered credential stuffing but did not explain password spraying. Added a clear distinction and a knowledge-check question to `CT-A02-M03-L03`. |
| `verify-before-paying` — Verify Before You Pay (`verify-before-paying`) | Module 07 `verify-before-you-pay`, `CT-A03-M07-L01`–`L06`; supporting M08 and M10 | **Covered / map** | Academy M07 already teaches recipient, purpose, amount, destination, changed payment details, trusted verification channels and safe payment decisions. The source's wider context—technical transfer success is not the same as a safe payment—should remain linked to M08 payment confirmation and M10 scam scenarios. |
| `network-internet-security-explained` — Network & Internet Security | Module 22 `network-and-internet-safety`; supporting M23 | **Covered / map; no duplicate** | Existing M22 covers public Wi-Fi, captive portals, hotspots, secure connections and network risks. M23 handles websites, redirects and browser warnings. Preserve the source nuance that public Wi-Fi is not automatically unsafe, a familiar network name is not proof, and HTTPS/padlock indicators do not prove the site is the intended service. |
| `oversharing-explained` — Oversharing | Module 11 `protect-personal-information`, especially `CT-A04-M11-L04`; supporting M13 | **Covered / map** | Academy M11/M13 already covers public information, privacy, location, metadata and exposure. Use the short source as a checklist for photographs, real-time location, old posts and combinations of ordinary details. |
| `personal-information-explained` — Personal Information | Module 11, especially `CT-A04-M11-L01` and `L03` | **Covered / map; regional expansion completed** | Existing M11 covers personal information, minimum disclosure and sensitive identifiers. The Knowledge Center source explicitly names BVN alongside NIN and other identity/financial identifiers. The Academy lesson now identifies BVN as a protected financial identity identifier and clarifies that it is not itself a password or OTP. |
| `privacy-settings-explained` — Privacy Settings | Module 13 `privacy-permissions-and-digital-exposure`, especially `CT-A04-M13-L02`; supporting M11 | **Covered / map** | Existing M13 covers profile visibility, location, discoverability, connected apps and ongoing privacy review. Keep privacy settings distinct from the separate duty to verify recipients before sharing information. |

## Code changes made

1. **BVN coverage:** `lib/academy/lesson-content/protect-personal-information.ts` now includes a separate financial-identity-identifier example for BVN, with a clear distinction from passwords and OTPs.
2. **Password spraying:** `lib/academy/lesson-content/password-security.ts`, lesson `CT-A02-M03-L03`, now distinguishes credential stuffing, password spraying and brute-force guessing. A fifth knowledge-check question tests the distinction.
3. **Regression coverage:** `tests/cybakong-ai/academy-source-reconciliation.test.mjs` checks both additions.

These changes expand existing Academy lessons and preserve their IDs and routes. No new lesson or module was created, and no production database was changed.

## Nigeria/Africa adaptation checks

- BVN should be explained as sensitive financial identity information, not as an authentication secret equivalent to an OTP or PIN.
- Do not suggest that a legitimate organisation always needs a BVN or NIN; teach learners to verify the recipient, purpose and official channel.
- Password examples should avoid real personal details, predictable year suffixes and reusable templates.
- For payments, distinguish a transfer being processed successfully from the recipient and purpose being verified.
- For networks, teach users to verify public Wi-Fi names through the venue or provider independently, and to use a trusted connection for sensitive activity where practical.
- For privacy, include Nigerian identity documents, financial identifiers, location details and shared-device realities without inventing provider-specific procedures.

## Remaining validation

The code changes are committed, but this batch is not marked CI-verified until the GitHub Actions test and TypeScript workflow for the latest commit completes successfully. The remaining source articles and general VBYT learning pages still require their own detailed content comparisons.
