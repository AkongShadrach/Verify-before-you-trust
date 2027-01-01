# CybaKong Academy — Lesson Content Registry Conflict Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Compare Academy lesson-content files with the runtime lookup in `lib/academy/index.ts`.

## Finding: duplicate Module 21 content records

The exact six lesson IDs for Module 21 (`CT-A06-M21-L01` through `CT-A06-M21-L06`) appear in two files:

1. `lib/academy/lesson-content/devices.ts`
2. `lib/academy/lesson-content/lost-devices.ts`

The `devices.ts` file contains the Module 18, Module 19 and Module 21 lesson records. The separate `lost-devices.ts` file contains another six records using the same Module 21 IDs.

## Runtime lookup behaviour

In `lib/academy/index.ts`:

- `ACADEMY_LESSON_CONTENT` is imported from `./lesson-content/devices`.
- `LOST_DEVICE_LESSON_CONTENT` is exported from `./lesson-content/lost-devices`.
- The `getAcademyLessonContent(lessonId)` fallback chain includes `ACADEMY_LESSON_CONTENT[lessonId]`.
- The fallback chain does **not** include `LOST_DEVICE_LESSON_CONTENT[lessonId]`.

Therefore, the content returned at runtime for the six Module 21 IDs is the version in `devices.ts`. The separate `lost-devices.ts` version is not selected by this lookup function.

## Why this matters

- There are two competing content sources for the same six learner-facing lesson IDs.
- Future edits made only to `lost-devices.ts` would not change the content returned by `getAcademyLessonContent`.
- The unused file may contain useful alternative or earlier content that should be reviewed before it is discarded.
- This is a content-source/maintainability issue, not evidence that learners lack a Module 21 lesson.

## Recommended resolution

1. Treat the `devices.ts` Module 21 records as the currently active runtime source until a deliberate consolidation is approved.
2. Compare the six `lost-devices.ts` records with the six active `devices.ts` records, block by block and knowledge-check by knowledge-check.
3. Retain the strongest and most accurate content in one canonical source.
4. If `devices.ts` remains canonical, remove the unused export and archive/delete the duplicate file only after confirming no other direct imports depend on it.
5. If `lost-devices.ts` is chosen as canonical, update the lookup chain deliberately and remove the duplicate records from `devices.ts`.
6. Add a regression test proving each Academy lesson ID resolves to exactly one canonical content record and that no duplicate IDs exist across lesson-content files.

## Scope boundary

No source file was changed by this audit. The duplicate is recorded for resolution during the content reconciliation and registry cleanup. Do not make an automatic merge or delete either file without comparing the full lesson blocks and knowledge checks.
