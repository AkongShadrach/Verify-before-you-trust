# CybaKong Academy — Reconciliation Progress Checkpoint

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Status:** Source inventories complete; all source rows have preliminary Academy destinations; content-level verification and lesson enrichment are still in progress.  
**Production impact:** None. Work to date consists of read-only source inspection and documentation commits. No production database rows, Academy lesson content or learner access controls have been changed.

## Confirmed inventories

| Source | Confirmed count | Current state |
|---|---:|---|
| VBYT Knowledge Center | 109 published rows; 109 distinct slugs | Full metadata inventory recorded. |
| General VBYT Learning Center | 24 learning pages | All 24 structurally mapped through Academy legacy-slug relationships. |
| CybaKong Academy | 9 paths, 40 modules, 240 lesson slots | Exact lesson IDs, titles and content-source files inventoried. |

The objective is not to add 109 + 24 new lessons. Existing Academy lessons should be expanded and reused wherever they already teach the relevant objective.

## Knowledge Center reconciliation status

All 109 Knowledge Center source records now have a preliminary destination in the Academy:

- **36 priority articles:** six focused content-audit documents have been created across authentication/payments, account recovery/sessions/SIM, phishing/impersonation, identity/device/web safety, crypto/wallet safety and incident response.
- **38 business articles:** mapped to existing business modules 33–40, with duplicate clusters and audience boundaries identified.
- **35 remaining articles:** mapped to candidate existing Academy modules and exact lesson IDs in a crosswalk.

This is a destination-mapping milestone, not a claim that all 109 articles have passed paragraph-by-paragraph review. The business and remaining-35 crosswalks are preliminary and still require source-body comparison against the full Academy lesson blocks and knowledge checks. The 36 priority articles also require final lesson-by-lesson review before being marked fully reconciled.

The two similarly named payment sources are separate records with different slugs:
- `verify-before-paying` — long-form Financial Safety article.
- `verify-before-you-pay` — shorter Payments & Money reference.

Both should feed the existing consumer payment-verification module rather than produce duplicate Academy lessons.

## General Learning Center status

All 24 general VBYT learning pages have a structural Academy destination using the existing curriculum's `legacySlugs` relationships. The crosswalk identifies candidate lesson IDs and flags the email-gateway page for a multi-module review (passwords, authentication, recovery and sessions), rather than treating the initial password-security association as complete.

The 24 pages still require detailed comparison of their lesson text, practice focus, verification steps, assessment and improvement actions with the candidate Academy lessons.

## Academy registry finding

The 240-lesson inventory is recorded. A duplicate content-source issue was found for Module 21: the same six lesson IDs exist in both `devices.ts` and `lost-devices.ts`. The runtime lookup uses the `devices.ts` version; the separate `lost-devices.ts` version is not included in the `getAcademyLessonContent` lookup chain.

The active `devices.ts` version has more extensive lesson content and scenarios. The unused file contains alternative/localised scenarios, including a cybercafé example in Ugep. The two versions should be compared and their unique useful material consolidated into one canonical source before the unused file is removed or the lookup chain is changed.

## Documents created on `feature/cybakong-ai-gateway`

- `CYBAKONG_FULL_LEARNING_SOURCE_RECONCILIATION.md`
- `CYBAKONG_KNOWLEDGE_CENTER_109_SOURCE_INVENTORY.md`
- `CYBAKONG_GENERAL_LEARNING_CENTER_24_SOURCE_INVENTORY.md`
- `CYBAKONG_ACADEMY_240_LESSON_SOURCE_INVENTORY.md`
- `CYBAKONG_GENERAL_LEARNING_24_PAGE_ACADEMY_CROSSWALK.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_AUTHENTICATION_AND_NIGERIAN_PAYMENTS.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_ACCOUNT_RECOVERY_SESSIONS_SIM.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_PHISHING_IMPERSONATION_SCAMS.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_IDENTITY_DEVICE_WEB_SAFETY.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_CRYPTO_WALLET_SAFETY.md`
- `CYBAKONG_PRIORITY_CONTENT_AUDIT_INCIDENT_RESPONSE_RECOVERY.md`
- `CYBAKONG_BUSINESS_KNOWLEDGE_CENTER_38_ARTICLE_CROSSWALK.md`
- `CYBAKONG_REMAINING_35_KNOWLEDGE_CENTER_CROSSWALK.md`
- `CYBAKONG_ACADEMY_CONTENT_REGISTRY_CONFLICTS.md`

## Next execution sequence

1. Complete source-body-to-lesson-block comparisons for the remaining Knowledge Center articles, prioritising high-impact Nigerian financial, identity, telecom and device topics.
2. Complete the 24 general learning page comparisons, starting with email/account protection, payment/POS and identity/privacy.
3. Resolve the duplicate Module 21 content source after merging useful unique scenarios into the runtime-active lesson records.
4. Apply content expansions to existing Academy lessons first, preserving lesson IDs and learner routes.
5. Add a genuinely new lesson only when a distinct learning objective is absent from all existing Academy lessons and cannot be integrated coherently.
6. Add automated checks for complete source dispositions, valid Academy destinations and unique canonical lesson-content IDs.
7. Run tests and type checks, then create a fresh preview. No production deployment or production database mutation without explicit approval.

## CI status at checkpoint

The latest documentation commit checked was `e4b677dbad1e363adcebcb6000431d8bad64e1ab`. No GitHub Actions push workflow run was returned for that commit at the time of this checkpoint. Do not interpret the documentation commits as CI-verified or preview-deployed.
