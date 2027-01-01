# CybaKong Academy — Lesson Content Registry Conflict Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Compare Academy lesson-content files with the runtime lookup in `lib/academy/index.ts`.

## Finding: duplicate Module 21 content records

The exact six lesson IDs for Module 21 (`CT-A06-M21-L01` through `CT-A06-M21-L06`) appear in two files:

1. `lib/academy/lesson-content/devices.ts`
2. `lib/academy/lesson-content/lost-devices.ts`

The `devices.ts` file contains the Module 18, Module 19 and Module 21 lesson records. The separate `lost-devices.ts` file contains another six records using the same Module 21 IDs.

## Runtime lookup behaviour — verified against the current branch

In `lib/academy/index.ts`:

- `ACADEMY_LESSON_CONTENT` is imported from `./lesson-content/devices`.
- `LOST_DEVICE_LESSON_CONTENT` is imported from `./lesson-content/lost-devices` and also exported.
- The `getAcademyLessonContent(lessonId)` fallback chain checks `ACADEMY_LESSON_CONTENT[lessonId]` **before** `LOST_DEVICE_LESSON_CONTENT[lessonId]`.

Therefore, for the six duplicated Module 21 IDs, the `devices.ts` record wins and is returned first. The `lost-devices.ts` record is present in the lookup chain but is shadowed for those six IDs; it is not the runtime-selected content for them. This is a precedence conflict, not an unimported-file finding.

## Targeted content comparison

A targeted comparison of all six lesson IDs, their opening content and representative scenarios confirms that the files are not interchangeable copies:

- The active `devices.ts` records are substantially longer (about 22 minutes per lesson) and provide broader explanations, additional controls and more extensive scenario/assessment material.
- The shadowed `lost-devices.ts` records are shorter (roughly 12–14 minutes) and use a more compact, action-oriented teaching sequence.
- Both versions include Nigerian context. The active source already contains local examples including a Ugep business owner lending a phone, a Calabar–Ugep missing-device journey, and a Calabar cybercafé session.
- The shadowed source's missing-phone scenario adds practical response emphasis: distinguish loss from confirmed theft, do not confront a suspected thief, contact the mobile operator through an official route to suspend/replace a SIM when appropriate, contact banks/payment providers promptly if exposed, and weigh evidence/recovery needs before remote erasure.
- The active source already covers the core concepts of connected accounts, SIM/recovery dependency, device-finding limits, IMEI limitations and account recovery. The shadowed source should therefore be treated as a source of candidate refinements, not as a second lesson sequence.

## Consolidation decision

Keep `devices.ts` as the canonical runtime source for Module 21. Do not add a second set of learner-facing lessons or change the runtime lookup chain merely to activate the duplicate file.

Before removing `lost-devices.ts`, compare all six complete block arrays and knowledge checks. Transfer only genuinely useful omissions into the corresponding active lesson. In particular, verify that the active lost-device response lesson explicitly preserves these safety points:

1. A missing device is not automatically proof of compromise; assess what is known.
2. Do not confront a suspected thief or travel to an unsafe location to recover a device.
3. Contact the mobile operator and financial providers through independently verified official channels when relevant.
4. Protect the primary email, financial accounts, sessions, recovery methods and SIM/number.
5. Preserve useful evidence and consider the consequences before remotely erasing a device.
6. Treat unexpected recovery-help messages and requests for OTPs, PINs or passwords as suspicious.

After the complete comparison, remove the shadowed duplicate only if repository-wide import/reference checks confirm it is no longer needed. Add a regression test that proves every Academy lesson ID resolves to one canonical content record and flags duplicate IDs across lesson-content files.

## Why this matters

- There are two competing content sources for the same six learner-facing lesson IDs.
- Future edits made only to `lost-devices.ts` will not change the content returned by `getAcademyLessonContent` while the earlier `devices.ts` record remains.
- The duplicate file may contain useful alternative or earlier content that should be reviewed before it is discarded.
- This is a content-source/maintainability issue, not evidence that learners lack a Module 21 lesson.

## Scope boundary

This is a targeted content comparison, not yet a signed-off block-by-block and question-by-question consolidation. No source lesson file was changed in this pass. The canonical-source decision is documented; do not delete the duplicate or alter learner access until the complete comparison and regression checks are finished.
