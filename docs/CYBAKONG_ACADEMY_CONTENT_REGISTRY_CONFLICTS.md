# CybaKong Academy — Lesson Content Registry Conflict Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Complete comparison and resolution of duplicate Module 21 lesson records.

## Finding

The six Module 21 IDs (`CT-A06-M21-L01` through `CT-A06-M21-L06`) previously existed in both `lib/academy/lesson-content/devices.ts` and `lib/academy/lesson-content/lost-devices.ts`. The resolver selected `devices.ts` first, so the second registry was shadowed.

## Complete six-lesson comparison

Compared all six records in both files, including lesson blocks, scenario content and all four knowledge-check questions per lesson.

| Lesson | Canonical `devices.ts` focus | Shadowed `lost-devices.ts` additional focus |
|---|---|---|
| M21 L01 | Device exposure, loss versus theft, preparation, safe first response, remote lock/erase, evidence and follow-up | Calabar–Ugep bus-journey example, compact first-response sequence, SIM/bank contact and recovery-helper scam warning |
| M21 L02 | Shared identities, public computers, credential protection, lending a personal phone, session closure and suspected exposure | Ugep cybercafé scenario, separate profiles, downloads and sign-out routine |
| M21 L03 | Location-service limits, location/lock/erase distinctions, setup, privacy, safe locking, evidence and verification | Outdated-location example and warning about paid public IMEI tracking |
| M21 L04 | Prioritised identity containment, trusted-device use, email, session revocation, financial services, SIM/messaging, work/cloud accounts and evidence | Lagos small-business owner example; account recovery order and bank alert response |
| M21 L05 | IMEI purpose and limits, safe lookup, reporting, suspicious tracking services, privacy and device records | Port Harcourt paid IMEI-tracking scam scenario and identifier-handling emphasis |
| M21 L06 | Containment, replacement-device trust, secure setup, trusted backups, SIM recovery, account restoration, recovered-device handling and closure | Cross River recovered-phone scenario, unfamiliar app/session alert and cautious restoration |

Each version contained four knowledge-check questions per lesson. The question sets test overlapping core decisions, but use different wording and scenario framing. The canonical set is more extensive and is retained as the learner-facing source.

## Consolidation decision and safety review

**Keep `devices.ts` as the sole canonical source.** Its six lessons are materially more comprehensive, and already preserve the unique safety controls that mattered in the shorter file:

- A missing device does not prove compromise; assess what is known.
- Do not confront a suspected thief or act on an approximate map location.
- Contact the mobile operator and financial providers through official channels when relevant.
- Protect primary email, financial accounts, sessions, recovery methods and SIM access.
- Preserve useful evidence and consider recovery implications before remote erasure.
- Treat unsolicited recovery messages and requests for passwords or authentication codes as suspicious.
- Retain local context, including Ugep/Calabar cybercafé and travel examples and a Port Harcourt business-owner incident.

No additional learner-facing blocks or questions were needed: the canonical lessons already cover these controls, with more detailed scenarios and knowledge checks. Copying the shorter content into the longer lessons would add repetition rather than a missing learning objective.

## Runtime cleanup

- Removed the duplicate `LOST_DEVICE_LESSON_CONTENT` export/import and lookup entry from `lib/academy/index.ts`.
- Removed the shadowed `lib/academy/lesson-content/lost-devices.ts` file after verifying the canonical records cover its distinct safety points.
- Added regression checks that all six Module 21 IDs occur exactly once in the canonical file, key safety controls remain present, and the resolver no longer references the shadow registry.

This is a source-maintainability cleanup; the selected learner-facing lesson content remains the canonical `devices.ts` content. It does not intentionally change learner access or lesson IDs.

## Validation boundary

The changes are committed to `feature/cybakong-ai-gateway`. Automated test execution and CI status must be checked separately. No production database mutation or production deployment was performed.
