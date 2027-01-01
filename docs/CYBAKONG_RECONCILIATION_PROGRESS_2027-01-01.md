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

The 240-lesson inventory is recorded. A duplicate content-source issue was found for Module 21: the same six lesson IDs exist in both `devices.ts` and `lost-devices.ts`. The runtime lookup checks the `devices.ts` version before the `lost-devices.ts` version. Both registries are included in the fallback chain, but the `devices.ts` records win for the six duplicate IDs because they appear first.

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


## Additional content-level findings and changes

### Consumer-facing source audits completed in this pass

- Authentication and Nigerian payments: MFA, OTP/PIN handling, POS safety, payment confirmation, payment fraud and transfer scams.
- Account recovery and access: recovery methods, active sessions, connected apps, security notifications, SIM/mobile security and fake support.
- Phishing and impersonation: phishing messages, impersonation, social engineering, suspicious links, urgency and recruitment scams.
- Identity, device and web safety: identity information, data exposure, identity documents, device security, app downloads and website verification.
- Crypto and wallet safety: recovery phrases, transaction verification, networks/RPCs, token visibility, wallet troubleshooting and wrong addresses.
- Incident response and recovery: first response, account compromise, financial scam response, evidence preservation, lost-device response and reporting/escalation.

### Additional business-source audits

- Business payment verification, approval controls, invoice fraud, executive impersonation, supplier bank-detail changes and payment incident response.
- Business account security, administrator access, MFA, business recovery, roles/permissions and least privilege.

The 38-article business crosswalk remains preliminary for the business sources not included in those focused audits.

### Academy lesson expansions committed

- `lib/academy/lesson-content/protect-personal-information.ts`: added BVN as a sensitive financial identity identifier, clearly distinguished from passwords and OTPs.
- `lib/academy/lesson-content/password-security.ts`: expanded `CT-A02-M03-L03` to distinguish password spraying from credential stuffing and brute-force guessing; added a knowledge-check question.
- `tests/cybakong-ai/academy-source-reconciliation.test.mjs`: regression assertions for both additions.

**CI:** GitHub Actions run `53137585868` for commit `217e66df6a9ec716f775849761b90a025a335b6b` completed successfully. Automated tests passed and TypeScript validation passed.

### Preview and production status

- A fresh Vercel preview was requested for the tested code commit `217e66df6a9ec716f775849761b90a025a335b6b`: deployment `dpl_AzAgQgo1sSBPibxdPu6juKRVePMi`, URL `https://verify-before-you-trust-cybakong-27m84nrw7.vercel.app`.
- Its latest reported state remains **QUEUED** with no build events yet. It is not preview-verified.
- The existing production deployment remains `dpl_6A9unNb77SVsZQgKDtFLfh8JvpoT`, created from the earlier `fix/cybakong-public-intercommunity-flow` commit. No new production deployment was found for `main`.
- The main branch tree was restored to exactly the same tree hash as its pre-reconciliation baseline. The reconciliation documents are now present on `feature/cybakong-ai-gateway`; no reconciliation document remains in the current main tree.

## Immediate next actions

1. Continue detailed content review for the remaining Knowledge Center and business sources, especially identity, telecom, financial and payment material.
2. Complete the 24 general VBYT pages' full comparison against their candidate Academy lesson blocks and knowledge checks; the content-objective crosswalk is recorded, but adaptation is not complete.
3. Compare the two Module 21 content versions and consolidate useful local scenarios into one canonical runtime source.
4. Resolve the Vercel preview queue and verify the exact tested commit before calling it preview-ready.
5. Continue to preserve preview-first and no-production-mutation boundaries.


## Latest continuation — Module 21 duplicate-source review

- Rechecked the six duplicate lesson IDs in `devices.ts` and `lost-devices.ts` against the actual runtime lookup in `lib/academy/index.ts`.
- Confirmed both registries are in the fallback chain, but `ACADEMY_LESSON_CONTENT` from `devices.ts` is checked before `LOST_DEVICE_LESSON_CONTENT` from `lost-devices.ts`. The `devices.ts` records therefore win for all six duplicated IDs; the second records are shadowed, not omitted from the chain.
- Recorded a targeted comparison in `CYBAKONG_ACADEMY_CONTENT_REGISTRY_CONFLICTS.md`. The active content is broader, while the unused version contributes useful response details that must be checked against the active blocks before any deletion.
- The active file already includes Nigerian examples such as a Ugep phone-sharing scenario, a Calabar–Ugep missing-device journey and a Calabar cybercafé session. This avoids treating the local context as absent simply because the alternate file also contains it.
- Consolidation is not yet complete: all six complete block arrays and knowledge checks still need a final comparison. No learner-facing lesson code was changed in this continuation.
- Documentation update committed on `feature/cybakong-ai-gateway`: `675c8a70da673399635d8778b1395d85d992ccdd`.

The next content pass should continue with source-body-to-lesson comparisons for the remaining identity, telecom, device and financial articles, then move into the detailed 24-page general Learning Center comparison. Existing 240 learner-visible Academy lessons remain in place; internal editorial labels must not be used to disable them.


## Additional identity and privacy audit checkpoint

- Rechecked the VBYT sources `sensitive-identity-requests`, `identity-verification`, `lost-stolen-phone-explained`, `shared-device-account-safety`, `app-permissions-explained`, `device-updates-explained`, `screen-locks`, `oversharing-explained`, `sensitive-information-explained`, `what-not-to-share-explained`, `banking-scams`, `marketplace-payments`, `public-wifi`, `secure-connections`, and `remote-access-scams` against the native Academy lesson files.
- Confirmed M12 already contains a dedicated NIN lesson with Nigeria-specific examples, independent-verification steps, OTP separation, and a knowledge check. The M12 identity-verification lesson was nevertheless missing an explicit BVN/NIN example in its practical explanation.
- Added a Nigeria-specific paragraph to the existing M12 identity-verification lesson explaining how to verify requests for BVN, NIN, identity-document images and bank details, and explicitly distinguishing identity identifiers from authentication secrets. No new duplicate lesson was created.
- Confirmed the active M18 device content includes lost/stolen-device response and remote-lock guidance. The separate `lost-devices.ts` content includes additional local examples; preserve the active `devices.ts` runtime source and merge only unique useful examples after a complete block-level comparison.
- Confirmed M13 privacy content includes app-permission concepts, including microphone, camera and location, but the remaining work is to compare exact operational steps and knowledge checks against the source article rather than treating keyword presence as complete coverage.
- Code change commit: `3711b6cf150fa66e2b600b1db1bd998762d32079` on `feature/cybakong-ai-gateway`.
- GitHub Actions run `53140324712` was queued at checkpoint time; no test result is claimed yet.
- Production branch and production database remain untouched. No production deployment was requested or performed.


## Registry precedence correction — 2027-01-01

A direct re-read of `lib/academy/index.ts` corrected the earlier wording in this checkpoint: `LOST_DEVICE_LESSON_CONTENT` **is** imported and included in the `getAcademyLessonContent` fallback chain. However, `ACADEMY_LESSON_CONTENT` from `devices.ts` is checked first, and it already contains all six Module 21 IDs. Consequently, the second set of Module 21 records in `lost-devices.ts` is shadowed by first-match precedence. The detailed registry audit has been corrected to reflect this distinction.

No runtime lesson content or lookup order was changed in this correction. Keep `devices.ts` canonical while completing the full six-lesson comparison. Do not delete the second file until all useful unique content has been checked and repository references are reviewed.

Documentation correction commit is on `feature/cybakong-ai-gateway`; `main`, production data and production deployment remain outside this work.


## Latest continuation — general Learning Center page audits 01–02

Two of the 24 general VBYT Learning Center pages have now received lesson-by-lesson comparisons against all six corresponding Academy lesson records, including scenarios and knowledge-check prompts:

- `verify-before-you-trust` → Module 01. Existing lessons cover the verification mindset, claim identification, evidence matching, independent channels, source/context/destination checks and a repeatable routine. No new lesson is needed. Any tool CTA must use a verified native CybaKong route rather than the general VBYT `/analyzer` route.
- `slow-down-under-pressure` → Module 02. Existing lessons cover urgency, artificial deadlines, fear, threats, authority/familiarity, rewards and a complete response process. Nigerian examples include family emergency requests, grant fees/NIN requests, fake police payment demands, executive WhatsApp instructions and crypto reward traps. No new lesson is needed.

Audit records:
- `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_01_VERIFICATION_MINDSET.md`
- `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_02_PRESSURE_RESISTANCE.md`

**General Learning Center detailed page audits:** 2 of 24 completed. The remaining 22 pages still require the same lesson-body, scenario, assessment and native-link comparison.

## Latest validation and preview state

- The workflow run for code commit `3711b6cf150fa66e2b600b1db1bd998762d32079` was initially cancelled during the test step. The cancelled job was re-run and the run subsequently completed successfully. This validates the BVN/NIN identity-verification content change on that code commit.
- The latest documentation-only push has a separate GitHub Actions run queued; it is not yet a completed CI result.
- A fresh Vercel preview was requested for feature branch commit `9fa13034c5d459b03a69e2cf5b097c262eccb785`: deployment `dpl_223qGkbRqZLBKXEodjUpGGnWJEdc`, URL `https://verify-before-you-trust-cybakong-2rqxkmcvd.vercel.app`. Its current state is **QUEUED**, with no build events returned. It is not ready or preview-verified.
- The earlier preview deployment for `217e66df6a9ec716f775849761b90a025a335b6b` also remains queued. Do not use either URL as a verified test environment until Vercel reports READY and the expected commit is confirmed.
- No production deployment or production database mutation was performed.


## General Learning Center page 03 audit — Proof vs. Appearance

Completed a lesson-by-lesson comparison of source page `recognize-proof-vs-appearance` against all six Module 01 lessons, their scenarios/callouts and knowledge-check prompts.

- Destination: Module 01 — The Verification Mindset.
- Direct coverage: L02 explicitly distinguishes appearance from evidence and teaches evaluation of logos, payment alerts, screenshots and authoritative records.
- Supporting coverage: L01 (claim and evidence matching), L03 (claim decomposition), L04 (independent/authoritative sources), L05 (source, context and destination), L06 (repeatable proof checklist and safe evidence retention).
- Local examples already present include supplier bank-detail changes, receiving-account checks, grant portals, bank-logo websites and urgent family payment requests.
- Disposition: **covered by existing lessons; no new lesson required**. No content code change was justified by this audit.
- Reminder: receiving-side account/provider records—not a sender's screenshot—confirm payment receipt. HTTPS and a familiar logo do not prove organisational identity.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_03_PROOF_VS_APPEARANCE.md`.

**Detailed general Learning Center audits:** 3 of 24 completed. Pages 01 and 03 both map to Module 01; their overlap is intentional and no duplicate learner lesson is being added.


## General Learning Center page 04 audit — Protect the Email Gateway

Completed the content-objective review for `protect-the-email-gateway`.

- The legacy M03-only association was too narrow. The actual objective is covered across M03 Password Security, M04 Strong Authentication, M05 Secure Account Recovery and M06 Account Sessions and Connected Applications.
- Existing lessons already explain why primary email is a high-value recovery account, how to protect it with unique credentials and MFA, how to secure recovery routes, and how to review unexpected sessions and connected-app access.
- Disposition: **covered by existing Academy content; no new lesson and no runtime code change**.
- The source's general VBYT `/secure-accounts#email-accounts` CTA must not be copied into the separate CybaKong public app. Any future CTA must use a verified native CybaKong route.
- The audit also records the new editorial quality standard: concise, substantial lessons; one primary objective; minimal repetition; a strong practical example; actionable steps; and a focused knowledge check. A 5–8 minute standard lesson is a useful editorial target, not a rigid cap. Complex skills may need longer.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_04_PROTECT_EMAIL_GATEWAY.md`.

**Detailed general Learning Center audits:** 4 of 24 completed. The remaining 20 pages still require the same source-to-lesson comparison. Existing learner access remains unchanged.


## General Learning Center page 05 audit — Build Strong Authentication

Completed the source-to-Academy objective comparison for `build-strong-authentication`.

- Destination: Module 04 — Strong Authentication, all six existing lesson records.
- Coverage includes authentication factors, MFA, authenticator choices (SMS, authenticator apps, security keys and passkeys), OTP/PIN/recovery-secret protection, MFA fatigue, approval scams and response to unexpected prompts.
- The source's WhatsApp-code and bank-call-OTP scenarios align with existing OTP and social-engineering objectives; no duplicate lesson is required.
- Disposition: **covered; no new lesson and no runtime code change**.
- Editorial finding: M04 is comprehensive but some lessons are estimated at 20–22 minutes and have substantial sections. Future refinement should consolidate repeated introductions and warnings, preserve important safety distinctions, and retain focused scenario-based checks. A 5–8 minute standard lesson is a guide, not a rigid limit.
- General VBYT practice/assessment links must not be copied into the separate CybaKong app; any future CTA must use a verified CybaKong-native route.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_05_STRONG_AUTHENTICATION.md`.

**Detailed general Learning Center audits:** 5 of 24 completed. Nineteen pages remain.


## General Learning Center page 06 audit — Secure the Recovery Route

Completed the source-to-Academy objective comparison for `secure-account-recovery`.

- Destination: Module 05 — Secure Account Recovery, all six existing lesson records.
- Coverage includes recovery-route foundations, recovery email and phone security, backup/recovery codes, fake recovery and support scams, recovery incident response, SIM compromise and recovery planning.
- Source scenarios `account-recovery-scam` and `email-password-reset` align with existing Academy objectives.
- Disposition: **covered; no new lesson and no runtime code change**.
- Editorial finding: all six M05 lessons are estimated at 22 minutes and contain approximately 26–29 blocks each. This module should receive a focused compression pass: remove repeated introductions and warnings, preserve critical recovery-code, SIM and incident-response decisions, and use concise practical scenarios. A 5–8 minute standard lesson is a guide, not a rigid limit.
- General VBYT routes in the source must not be copied into the separate CybaKong app; any future CTA must be verified as CybaKong-native.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_06_SECURE_RECOVERY_ROUTE.md`.

**Detailed general Learning Center audits:** 6 of 24 completed. Eighteen pages remain.


## General Learning Center page 07 audit — Verify Before You Pay

Completed the source-to-Academy objective comparison for `verify-before-you-pay`.

- Destination: Module 07 — Verify Before You Pay, all six existing lesson records.
- Coverage includes requester and purpose verification, recipient/beneficiary checks, changed account details, trusted channels, payment pressure and the final pay/pause/refuse decision.
- Source scenarios `fake-payment-screenshot` and `pos-amount-change` are already represented in the wider payment curriculum, primarily M08 and M09; no duplicate M07 lesson is needed.
- Disposition: **covered; no new lesson and no runtime code change**.
- Boundary finding: M07 teaches whether to authorise a payment; M08 teaches whether funds actually arrived and what transaction evidence/status means; M09 teaches POS terminal amount approval and POS-specific disputes.
- Editorial finding: M07 lessons are estimated at 22 minutes each and contain approximately 27–31 blocks. Condense repeated verification introductions while preserving the unique skill of each lesson and avoiding duplication with M08/M09. A 5–8 minute standard lesson is a guide, not a rigid limit.
- Do not copy general VBYT practice, verification or assessment routes into CybaKong without confirming a native destination.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_07_VERIFY_BEFORE_YOU_PAY.md`.

**Detailed general Learning Center audits:** 7 of 24 completed. Seventeen pages remain.


## General Learning Center page 08 audit — A Payment Screenshot Is Not Proof

Completed the source-to-Academy objective comparison for `payment-screenshots-are-not-proof` (knowledge source `payment-confirmation-explained`).

- Destination: Module 08 — Payment Confirmation and Evidence, all six existing lesson records.
- Coverage includes screenshot/alert limitations, receiving-account confirmation, transaction references, initiation/authorisation/settlement, pending/failed/reversed states, evidence preservation and dispute/fraud response.
- Source scenario `fake-payment-screenshot` is directly represented in M08 L01 and reinforced in L02/L03.
- Critical rule retained: a sender's screenshot, debit alert or reference number does not prove the recipient has received funds. Confirm through the recipient-controlled account or authorised merchant record.
- Disposition: **covered; no new lesson and no runtime code change**.
- Boundary finding: M07 is pre-payment legitimacy; M08 is transaction receipt/status/evidence; M09 is POS terminal amount approval and POS-specific disputes.
- Editorial finding: M08 lessons are estimated at 22 minutes each and contain approximately 26–30 blocks. Reduce repeated confirmation instructions while preserving the distinct payment lifecycle, status, evidence and incident-response skills. A 5–8 minute standard lesson is a guide, not a rigid limit.
- Do not copy general VBYT verification, simulation or assessment routes into CybaKong without confirming a native destination.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_08_PAYMENT_SCREENSHOTS_NOT_PROOF.md`.

**Detailed general Learning Center audits:** 8 of 24 completed. Sixteen pages remain.


## General Learning Center page 09 audit — Check the POS Amount

Completed the source-to-Academy objective comparison for `check-the-pos-amount` (knowledge source `pos-safety-nigeria`).

- Destination: Module 09 — POS Transaction Safety in Nigeria, all six existing lesson records.
- Coverage includes final amount checks, amount-switching/extra-zero manipulation, customer visibility of the terminal, receipt interpretation, pending/failed/reversed transactions, duplicate-debit handling, PIN/card/phone safety and suspicious POS operators.
- Source scenarios `pos-amount-change` and `pos-double-charge` are represented across M09 L01/L02/L05 and L03/L04 respectively.
- Disposition: **covered; no new lesson and no runtime code change**.
- Boundary finding: M07 is pre-payment legitimacy; M08 is receipt/status/evidence; M09 is POS terminal approval and POS-specific disputes. Avoid copying M08's full transaction lifecycle into M09.
- Editorial finding: M09 lessons are estimated at 22 minutes each and contain approximately 24–27 blocks. Consolidate repeated screen-check and amount-switching explanations while preserving the before-approval routine, PIN safety and POS-specific failure/duplicate-debit response. A 5–8 minute standard lesson is a guide, not a rigid limit.
- Do not copy general VBYT simulation, knowledge or assessment routes into CybaKong without confirming a native destination.

Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_09_CHECK_POS_AMOUNT.md`.

**Detailed general Learning Center audits:** 9 of 24 completed. Fifteen pages remain.


## General Learning Center detailed audit — Page 10

- Audited source `protect-your-personal-information` against all six Module 11 lesson records and checked supporting Modules 12 and 13.
- Confirmed coverage of minimum-necessary disclosure, sensitive data, BVN/NIN and identity identifiers, OTP/PIN secrecy, oversharing, family/children privacy, digital documents, data minimisation, redaction, safe channels and exposure response.
- The source's excessive training-registration form, NIN giveaway, unsolicited network OTP call, unnecessary ID copy and fake-support scenarios are represented across M11 and M12.
- Disposition: covered; no new lesson or runtime change. M11 lessons estimate 22 minutes each; a later editorial pass should condense repeated explanations while preserving distinctions and practical checks.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_10_PROTECT_PERSONAL_INFORMATION.md`.
- Audit commit: `79f9fb4896370a23d4e00cd63cd213de6f3a81a3`.
- Detailed general Learning Center audits: **10 of 24 completed; 14 remain**.
- No production database change or production deployment.


## General Learning Center detailed audit — Page 11

- Audited `identity-information` against all six Module 12 lesson records and their knowledge checks; compared scope with Module 11.
- Confirmed coverage of physical/digital identity documents, NIN protection, requester and authority verification, safe submission, accepted redaction, identity harvesting, and suspected identity misuse/theft response.
- Page 11 overlaps with Page 10's minimum-necessary disclosure principle but provides a distinct identity-document workflow. No new lesson or runtime change is needed.
- M12 lessons estimate 22 minutes each; future compression should remove repeated generic privacy explanations while preserving the six distinct skills. NIN/document images are sensitive identifiers, not passwords or OTPs; never disclose OTPs for routine identity verification.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_11_SHARE_ONLY_WHAT_IS_NEEDED.md`.
- Audit commit: `7a6ab0299273aeaa4dc11ff18ee7b7233751cfca`.
- Detailed general Learning Center audits: **11 of 24 completed; 13 remain**.
- No production database change or production deployment.


## General Learning Center detailed audit — Page 12

- Audited `clean-up-your-digital-exposure` against all six Module 13 lesson records and their knowledge checks; checked Module 06 for session and connected-app cleanup.
- Confirmed coverage of public exposure review, privacy settings, app permissions, location/metadata, removal requests, cloud-file access, old listings, forgotten accounts and safe account closure.
- All eight source scenarios have relevant Academy destinations. Disposition: covered; no new lesson or runtime change.
- Important safeguard: preserve potential incident evidence before requesting deletion; search de-indexing or removing a post does not guarantee all copies are gone. Check recovery dependencies before closing old accounts.
- M13 lessons estimate 22 minutes each; future compression should preserve the six distinct practical skills and the find-assess-preserve-act-verify sequence.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_12_CLEAN_UP_DIGITAL_EXPOSURE.md`.
- Audit commit: `cf1fe29e5856b96818a1f8f76e13b52b0c406fb4`.
- Detailed general Learning Center audits: **12 of 24 completed; 12 remain**.
- No production database change or production deployment.


## General Learning Center detailed audit — Page 13

- Audited `spot-a-phishing-message` against all six M14 lesson records and their knowledge checks.
- Confirmed coverage of phishing patterns, sender identity, domain/link inspection, HTTPS limitations, attachments, cross-channel attacks, reporting and post-interaction recovery.
- Both source scenarios (`bank-alert-link`, `delivery-fee-phishing`) map to existing lessons. Disposition: covered; no new lesson or runtime change.
- Preserved key distinctions: display name/caller ID is not identity proof; HTTPS is not organisation proof; verify changed supplier/payment details using an independent known channel; never forward suspicious clickable links.
- M14 lessons estimate 22 minutes each; future editorial compression should reduce repeated introductions while retaining each distinct skill and Nigerian banking/delivery examples.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_13_SPOT_PHISHING_MESSAGE.md`.
- Audit commit: `53c7b5a244c5d18d80da9da39a380780a2e5efbf`.
- Detailed general Learning Center audits: **13 of 24 completed; 11 remain**.
- No production database change or production deployment.


## General Learning Center detailed audit — Page 14

- Audited `verify-a-person-separately` against all six M15 lesson records and their knowledge checks; checked M14 as supporting sender/channel context.
- Confirmed coverage of familiar-person and organisation impersonation, cloned profiles, fake support, caller-ID manipulation, independent-channel verification, incident response and secondary recovery scams.
- All four source scenarios (`fake-support-whatsapp`, `family-emergency`, `scam-call-recording`, `personal-details-impersonation`) map to existing Academy lessons. Disposition: covered; no new lesson or runtime change.
- Preserved the central decision rule: verify the person and request separately using a previously trusted or independently obtained contact route; do not use contact details supplied by the suspicious request. Never disclose OTP/PIN/password or install remote-access software at an unexpected caller's direction.
- M15 lessons estimate 22 minutes each; future compression should reduce repeated identity-verification explanations while preserving the distinct family, compromised-account, fake-support, institutional and business contexts.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_14_VERIFY_PERSON_SEPARATELY.md`.
- Audit commit: `76ded74c78d850056f256a93e9f687fa453efb51`.
- Detailed general Learning Center audits: **14 of 24 completed; 10 remain**.
- No production database change or production deployment.


## General Learning Center detailed audit — Page 15

- Audited source `recognize-fake-offers` against all six Module 16 lesson records and their scenario/knowledge-check content; checked supporting boundaries with Modules 02, 14, 15 and 17.
- Confirmed coverage of suspicious opportunity patterns, independent organisation and programme verification, recruitment fraud, grant/beneficiary-fee fraud, investment promises and authorisation, charity appeals, fake prizes/giveaways, group data protection and incident response.
- Source practice scenarios `social-media-dm`, `job-interview-fee` and `fake-recruitment-fee` align with the existing M16 scope. Regional examples include Port Harcourt recruitment/NIN exposure, Calabar's purported ₦5 million grant and ₦35,000 validation demand, and scenarios from Ghana and Kenya.
- Preserved key distinctions: a genuine vacancy does not authenticate a recruiter or payment route; not every disclosed application fee is fraudulent; company registration does not establish investment authorisation; charity registration does not authorise every fundraiser; verify the specific opportunity and destination.
- Disposition: covered by existing M16 lessons; no new lesson or runtime code change. M16 lessons are estimated at 22 minutes each and should receive a later compression pass that removes repeated generic checklists while retaining the distinct opportunity-specific decisions and incident-response actions.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_15_RECOGNIZE_FAKE_OFFERS.md`.
- Audit commit: `d88a188d6c85d11344ccb603b588e682caa07d66`.
- Detailed general Learning Center audits: **15 of 24 completed; 9 remain**.
- No production database mutation or production deployment.


## General Learning Center detailed audit — Page 16

- Audited source `secure-your-phone` against the three direct Module 18 records present in `lib/academy/lesson-content/devices.ts` and checked supporting lost-device response material in `lib/academy/lesson-content/lost-devices.ts` (Module 21).
- Confirmed direct coverage of device exposure and connected controls, screen-lock strength and lock-screen privacy, and safe operating-system/application updates through official channels.
- Confirmed supporting lost-device actions include protecting priority accounts, using official device-finding services safely, avoiding fake tracking/recovery offers, distinguishing location/lock/erase, preserving evidence, protecting the SIM/eSIM and revoking sessions.
- The source maps nine scenario slugs: `fake-bank-app`, `sim-swap-warning`, `fake-bank-support`, `lost-phone-recovery-scam`, `phone-permission`, `browser-security-warning`, `screen-share-support`, `old-device-session` and `malware-after-install`. This page audit does not claim each slug has been individually matched; remaining themes are to be reconciled against the relevant dedicated device/application/network/incident-response destinations in subsequent audits.
- Disposition: core objective covered by existing lessons; no new lesson or runtime code change. Three inspected Module 18 lessons are estimated at 22 minutes and should receive a later compression pass while retaining distinct controls and practical checks.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_16_SECURE_YOUR_PHONE.md`.
- Audit commit: `ccafb981d44f1fd7f8e3f48d95233fb1e53e9679`.
- Detailed general Learning Center audits: **16 of 24 completed; 8 remain**.
- No production database mutation or production deployment.


## General Learning Center detailed audit — Page 17

- Audited `think-before-installing` against the six Module 19 lesson IDs found in the device-security content registry, and supporting Module 18 malware/device-compromise lessons.
- Confirmed content for trusted app sources, publisher and app identity checks, APK/sideloading, permission least privilege, fake banking/financial apps, cracked/modified apps, integrity verification, and response after suspicious installation or credential exposure.
- Source scenario slugs: `fake-bank-app`, `malicious-apk`, `phone-permission`, `fake-security-update`, `job-interview-apk`, `remote-support-install`, `grant-application-install`, `delivery-app-install`, `cracked-software-download`. Academy examples include an unverified WhatsApp school attendance APK, a wallet bonus link, an unfamiliar loan app requesting contacts/SMS/accessibility, and apps that resist removal.
- Key distinctions preserved: app stores reduce but do not eliminate risk; APK is a format not a malware verdict; legitimate enterprise sideloading differs from unsolicited APK distribution; permission needs depend on app purpose; uninstalling does not undo exposed credentials or recovery phrases.
- **Registry/maintainability flag:** The M19 lesson headings and assessment IDs appear embedded in the unusually large `CT-A06-M18-L06` content record in `devices.ts`. This audit does not claim independent learner-facing resolution of all six M19 records. A separate resolver/registry integrity check is required before asserting the lesson navigation is correct. No runtime change made.
- Disposition: content is present in existing M19 material; no new lesson. Audit recommends a later compression and registry-structure review.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_17_THINK_BEFORE_INSTALLING.md`.
- Audit commit: `38fd91a483535857dfc89a679c02c5d67e24d8a7`.
- Detailed general Learning Center audits: **17 of 24 completed; 7 remain**.
- No production database mutation or production deployment.


## General Learning Center detailed audit — Page 18

- Audited `verify-the-website` against six distinct Module 23 Academy records (`CT-A06-M23-L01`–`L06`) in `lib/academy/lesson-content/browsing.ts`.
- Confirmed resolver visibility: `BROWSING_LESSON_CONTENT` is exported and included in the `getAcademyLessonContent` lookup chain in `lib/academy/index.ts`. This is different from the unusual Module 19 content placement flagged in Page 17.
- Coverage: exact domains and misleading subdomains; HTTPS/TLS/certificate limits; lookalike pages; browser warnings; downloads and permissions; redirects and shortened links; safe URL reputation checking; privacy risks of submitting secret-bearing URLs to public scanners; safe browsing on shared devices; incident response.
- Source scenario slugs include lookalike/misleading domains, HTTP login, padlock misconception, browser warning, shortened link, search ad, QR login, malicious download, domain expiry, bank alert/KYC, grant and delivery-fee links. Academy scenarios include fake delivery fee, fake investment portal with valid certificate, cloned mobile banking login, browser-blocked bank page, wallet destination change and community grant link.
- Important distinctions preserved: HTTPS does not prove business legitimacy; redirects can be legitimate; a clean URL reputation result is not a guarantee; private reset/invitation URLs should not be submitted to public scanners; do not enter PINs, OTPs or wallet recovery phrases into unsolicited pages.
- Source curriculum recommends the VBYT `/link-checker` route. The audit does not claim current runtime availability or successful end-to-end operation; that needs a separate route/product test.
- Disposition: existing M23 coverage is sufficient; no new lesson or runtime change.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_18_VERIFY_THE_WEBSITE.md`.
- Audit commit: `b3dd4bffe119f241ea4b95af5ded8de0c129e2be`.
- Detailed general Learning Center audits: **18 of 24 completed; 6 remain**.
- No production deployment or production database mutation.


## General Learning Center detailed audit — Page 19

- Audited `protect-your-recovery-phrase` against six distinct Module 24 records (`CT-A07-M24-L01`–`L06`) in `lib/academy/lesson-content/wallet-recovery.ts`.
- Confirmed resolver registration: `WALLET_RECOVERY_LESSON_CONTENT` is exported, imported and included in `getAcademyLessonContent` in `lib/academy/index.ts`.
- Coverage: wallet/key fundamentals; custodial vs self-custody; phrase purpose and optional wallet passphrase; safe setup and offline backup; screenshot/cloud exposure; fake support, sync/migration and airdrop phishing; hardware-wallet setup context; phrase disclosure response and evidence preservation.
- Academy examples include a replacement-phone wallet, support screenshot request, fake migration notice, phone-gallery phrase storage, fake administrator and phrase entered into a fake migration form.
- Nine source scenario slugs were recorded in the audit. The audit maps their learning objectives to M24 but does not claim a one-to-one database scenario mapping for every slug.
- Critical distinctions: legitimate restoration in a verified wallet app differs from unsolicited web forms; a disclosed phrase must be treated as compromised even before funds move; uninstalling a fake site/app does not revoke an exposed phrase; recovery services cannot guarantee stolen asset recovery.
- Disposition: existing M24 coverage sufficient; no new lesson or runtime change. Concise editorial pass may consolidate repeated warnings while retaining distinct backup, recovery and incident-response skills.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_19_PROTECT_RECOVERY_PHRASE.md`.
- Audit commit: `07e98f31a0016232b255c0f6955167ee3dd27846`.
- Detailed general Learning Center audits: **19 of 24 completed; 5 remain**.
- No production deployment or production database mutation.


## General Learning Center detailed audit — Page 20

- Audited `verify-a-crypto-transaction` (knowledge article `crypto-transaction-verification`) against all six Module 25 lesson records and their knowledge checks; checked supporting Module 26 network/RPC lessons.
- Confirmed resolver visibility: `TRANSACTION_LESSON_CONTENT` is exported, imported and included in `getAcademyLessonContent` in `lib/academy/index.ts`. All six M25 records are distinct top-level records, each with four knowledge-check questions.
- Coverage includes transaction purpose and lifecycle; signing and contract/token approvals; complete destination verification; address poisoning and clipboard substitution; QR-code risks; asset/token identity and decimals; amount/fee review; network and explorer selection; hashes, confirmation/finality, application credit and safe response to wrong or suspicious transfers.
- The 20 source scenario slugs were recorded and their learning objectives mapped to M25/M26. This audit does not claim one-to-one published simulation database coverage for every slug.
- Preserved critical distinctions: a valid address does not prove beneficiary identity; a genuine hash can describe an unrelated transaction; ticker symbols do not uniquely identify assets; a successful network record does not guarantee service credit; there is no universal confirmation count; never repeat a delayed payment before checking the original; signing does not certify a website or contract as honest.
- Regional examples include an Abuja small-business supplier payment and a Calabar electronics seller facing a screenshot-based payment claim.
- Disposition: existing M25/M26 coverage sufficient; no new lesson and no runtime code change. M25 lessons are estimated at 22–24 minutes and should receive a later compression pass to reduce repeated lifecycle/explorer explanations without losing distinct skills or knowledge checks.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_20_VERIFY_CRYPTO_TRANSACTION.md`.
- Audit commit: `8f58c71adaf44d3d309e8108403510cfc886d6a8`.
- Detailed general Learning Center audits: **20 of 24 completed; 4 remain**.
- No production database mutation or production deployment.


## General Learning Center detailed audit — Page 21

- Audited `first-response-when-something-goes-wrong` (Knowledge Center article `incident-first-response`) against all six Module 29 incident-response lessons and all six Module 31 financial-incident lessons; checked the supporting M30 account/device and M32 evidence/reporting destinations and the M21 lost-device boundary.
- Confirmed the six M29 records are distinct and the `INCIDENT_RESPONSE_LESSON_CONTENT` registry is imported and included in `getAcademyLessonContent`. Each M29 lesson contains four knowledge-check questions (24 total); M31 likewise has six lessons with four questions each.
- Coverage includes incident recognition and triage, scope/priority, safe containment, account/device and financial protection, recovery readiness, evidence preservation, official reporting/escalation and personal response planning.
- Recorded all 20 source scenario slugs and mapped their objectives to the relevant Academy modules. This audit does not claim one-to-one published simulation database coverage for every slug.
- Preserved distinctions: immediate containment must not be delayed by evidence collection; use independently verified official provider channels; do not follow attacker-supplied recovery instructions; never disclose OTPs/PINs/passwords/private keys/recovery phrases; do not transfer funds to a caller's “safe account”; do not repeat a delayed or failed-looking payment before checking the original; incident reporting does not guarantee reimbursement or reversal.
- Nigerian financial scenarios include unauthorised debit, supplier invoice redirection and POS/card discrepancies.
- Disposition: M29 plus M30/M31/M32 and M21 provide sufficient coverage; no new lesson or runtime code change. M29 lessons run 23–24 minutes and M31 lessons about 24 minutes; later editorial review should consolidate repeated generic explanations without erasing specialist response steps.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_21_FIRST_RESPONSE_INCIDENT.md`.
- Audit commit: `bc05fae28a1cb5ffa680296a346caa30d73e878a`.
- Detailed general Learning Center audits: **21 of 24 completed; 3 remain**.
- No production database mutation or production deployment.

## General Learning Center detailed audit — Page 22

- Audited `preserve-evidence-and-report` (Knowledge Center article `evidence-preservation-explained`) against all six Module 32 lesson records in `lib/academy/lesson-content/evidence-reporting-recovery.ts`; checked supporting M29 incident containment, M30 account/device compromise, M31 financial incident response and M21 lost-device boundaries.
- Confirmed `EVIDENCE_REPORTING_RECOVERY_LESSON_CONTENT` is exported, imported and included in the `getAcademyLessonContent` resolver. All six M32 records are distinct top-level records, each with four knowledge-check questions (24 total).
- M32 L01–L03 directly cover evidence types and provenance, preservation of original messages/screenshots/transaction records, privacy and redaction, factual incident reports, verified reporting channels, case references, follow-up and secondary reporting scams. M32 L04–L05 provide supporting backup/restoration content; L06 covers evidence-led review and corrective action.
- Recorded all 12 source scenario slugs in the audit. Their objectives map to existing Academy content; this does not claim one-to-one published simulation database coverage for every slug.
- Preserved critical distinctions: a payment screenshot is not proof of receipt; check the actual bank/payment account and retain transaction references; redact a separate sharing copy while protecting the original; never disclose OTPs, PINs, passwords or recovery secrets; use independently verified provider channels; do not treat a phone number, display name or IP address as proof of identity; do not delay urgent containment to collect evidence or continue engaging an attacker.
- Nigerian payment relevance is present in M32 L02 through bank, card, mobile-money and POS records and a trader scenario where a transfer screenshot is supplied but no account credit appears.
- Disposition: existing M32 plus M29–M31/M21 coverage is sufficient; no new lesson or runtime code change. M32 lessons are estimated at about 24 minutes and contain roughly 9–10 sections each; later editorial compression should reduce repetition while preserving distinct evidence, privacy and reporting decisions.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_22_PRESERVE_EVIDENCE_REPORT.md`.
- Audit commit: `c55bf59c3e7690c5a34936dbb447ea3aa4a18d72`.
- Detailed general Learning Center audits: **22 of 24 completed; 2 remain**.
- No production deployment or production database mutation.

## General Learning Center detailed audit — Page 23

- Audited `business-account-security` (Knowledge Center article `business-account-security-explained`) against all six Module 34 business-account-protection lessons, all six Module 35 business-access-management lessons and all six supporting Module 36 onboarding/offboarding lessons; checked Module 37's distinct business-payment controls.
- Confirmed the M34, M35 and M36 lesson registries are exported, imported and included in the `getAcademyLessonContent` resolver. The 18 inspected records are distinct top-level records, each with four knowledge-check questions (72 total).
- M34 covers account inventory/impact, ownership, privileged accounts, MFA, recovery, shared credentials, connected services, monitoring and account lifecycle. M35 supplies roles, permissions, least privilege, access reviews and device/role changes. M36 covers onboarding/offboarding, session/token/factor revocation, record transfer and closure verification. M37 remains the destination for independent payment/beneficiary-change controls.
- Recorded all 12 source scenario slugs and mapped their objectives to Academy modules. This does not claim one-to-one published simulation database coverage for every slug.
- Inspected `app/verify/business-account-security/page.tsx`; its practical verification guidance includes 12 checks and 12 operational examples aligned with the source page. The route is present in the repository, but this audit is not an end-to-end browser test.
- Preserved key distinctions: authentication versus authorisation; MFA's limitations and phishing-resistant options; recovery as an alternate authentication path; named accounts/delegated roles versus shared credentials; least privilege versus separation of duties; complete offboarding beyond disabling one login; and independent verification of supplier/urgent payment changes.
- Regional relevance includes Nigerian SMEs, schools, clinics, retailers, POS/finance administrators, supplier changes and business social-media accounts. Small organisations can use documented owner/manager review as a compensating control where a dedicated IT team is unavailable.
- Disposition: existing M34–M37 coverage is sufficient; no new lesson or runtime code change. M34 defaults to 14 minutes and M35 to 24 minutes; future editorial work should remove repetition across M34–M36 without collapsing distinct skills or making one oversized lesson.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_23_BUSINESS_ACCOUNT_SECURITY.md`.
- Audit commit: `2d46607e0333bf0978f7fc2e9acf7954645916ac`.
- Detailed general Learning Center audits: **23 of 24 completed; 1 remains**.
- No production deployment or production database mutation.


## General Learning Center detailed audit — Page 24

- Audited `verify-business-payments` — Verify Business Payments and Changes — against all six Module 37 business-payment lesson records and supporting Module 38 L06 business-payment incident response.
- Confirmed all six M37 records are distinct top-level lessons, each with four knowledge-check questions (24 total). The registry is exported, imported and included in `getAcademyLessonContent`. M38 L06 is also registered and contains four questions.
- M37 covers transaction and beneficiary verification, approval controls/separation of duties, invoice substitution, executive impersonation, supplier bank-detail changes and complete payment procedures. M38 L06 covers organisational response to a suspected fraudulent business payment.
- Inspected `app/verify/payment-fraud/page.tsx`: 12 verification checks and 12 practical examples cover supplier changes, executive requests, changed invoices, crypto wallets, QR codes, payment links, fake screenshots, test payments, duplicate payments, urgent changes and new supplier contacts.
- Preserved key distinctions: verify the underlying business obligation and beneficiary separately; a known supplier email may be compromised; beneficiary-name matching does not authenticate the request; a test payment does not replace verification; screenshots are not proof of receipt; use authoritative bank/payment records; contact providers through verified official channels and never promise recovery.
- Regional relevance includes Nigerian business use of bank transfers, invoices, WhatsApp/email instructions, POS/payment platforms and supplier relationships. Small organisations can use documented owner review and independent reconciliation as compensating controls.
- Disposition: existing M37/M38 coverage is sufficient; no new lesson or runtime code change. A later concise editorial pass should remove repeated explanations without collapsing distinct approval, invoice, impersonation, supplier-change and incident-response skills.
- Audit: `docs/CYBAKONG_GENERAL_LEARNING_PAGE_AUDIT_24_VERIFY_BUSINESS_PAYMENTS.md`.
- Detailed general Learning Center audits: **24 of 24 completed**.
- No production database mutation or production deployment.


## Module 21 duplicate registry — completed consolidation

- Completed a six-lesson comparison of `CT-A06-M21-L01` through `CT-A06-M21-L06` across `devices.ts` and the shadowed `lost-devices.ts`, including all lesson blocks, scenario content and four knowledge-check questions per lesson.
- Kept `devices.ts` as the sole canonical source. Its lessons already retain the useful safety points and local scenarios from the shorter duplicate: do not confront a suspected thief; use official operator and bank channels; protect sessions, email and SIM recovery; preserve evidence before remote erasure; beware recovery-help OTP/password scams; and do not assume loss proves compromise.
- Removed the shadowed registry's export/import and lookup entry from `lib/academy/index.ts`, then removed `lib/academy/lesson-content/lost-devices.ts`. No lesson IDs or learner-facing canonical lesson content were changed.
- Added regression checks for exactly one canonical record for each of the six IDs, retained safety controls, and absence of the shadow registry from the resolver.
- Detailed comparison and cleanup: `docs/CYBAKONG_ACADEMY_CONTENT_REGISTRY_CONFLICTS.md`.
- GitHub Actions validation run #360 completed successfully after the final test correction: automated tests and TypeScript validation both passed. No production deployment or production database mutation.


## Knowledge Center detailed audit — charity, grant and investment scam cluster

- Read the three published production Knowledge Center records (`charity-scams`, `grant-scams`, `investment-scams`) directly from `public.knowledge_articles` using a read-only query. Source lengths are 343–377 characters.
- Compared them with all six Module 16 records in `lib/academy/lesson-content/recognise-fake-opportunities.ts`, including structured content sections, scenarios and four knowledge-check questions per lesson (24 total). Confirmed registry export/import and resolver inclusion; Module 16 is present in the Academy curriculum.
- `charity-scams`: covered by `CT-A05-M16-L05`, supported by L06. The lesson distinguishes charity registration from authorisation of a specific fundraiser, and verifies campaign, beneficiary and payment route.
- `grant-scams`: covered by `CT-A05-M16-L03`, supported by L06. The lesson verifies funder, programme, eligibility, portal, fee, representative and member-data requests; includes a Calabar youth-organisation WhatsApp grant scenario.
- `investment-scams`: covered by `CT-A05-M16-L04`, supported by L06. The lesson tests guaranteed returns, recruitment incentives, regulator authorisation for the specific activity, withdrawal conditions, fake screenshots and wallet-secret protection.
- Disposition for all three: **covered — map only**. No new lesson or runtime expansion is justified. Avoid copying short reference notes into already comprehensive Academy content.
- Module 16 records are substantial (approximately 12.4k–16.4k source characters per lesson); future editorial compression should remove repetition without collapsing distinct objectives.
- Audit: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_CHARITY_GRANT_INVESTMENT.md`.
- Detailed Knowledge Center audits: **51 of 109** (previous 48 plus these three); remaining **58** still require focused source-body/lesson comparison. Other preliminary crosswalk counts remain unchanged.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — remote access and romance scams

- Read the published production Knowledge Center rows `remote-access-scams` and `romance-scams` using a read-only query; source lengths are 333 and 368 characters respectively.
- Compared the source bodies against `CT-A05-M17-L05` (remote-access scams) and `CT-A05-M17-L01` (romance scams) in `lib/academy/lesson-content/specialised-social-engineering-scams.ts`, including structured lesson blocks, practical controls, scenarios and all four knowledge-check questions per lesson (8 total).
- Confirmed the specialised module is exported, imported and included in the Academy lesson resolver.
- Both sources are **covered — map only**. Existing lessons teach the source objectives in substantially greater depth; no new lesson or runtime expansion is needed.
- Detailed Knowledge Center audits: **53 of 109**; **56 remain**. The 35-source crosswalk now has five individually audited source rows (charity, grant, investment, remote access and romance); its other rows remain preliminary pending detailed comparison.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — identity documents and verification requests

- Audited published source slugs `id-documents`, `identity-verification` and `sensitive-identity-requests` against the actual Module 12 Academy source file `lib/academy/lesson-content/identity-documents-and-verification.ts`.
- Reviewed M12 L01 (identity-document handling), L02 (NIN protection), L03 (verify the verifier), L04 (safe document sharing), L05 (sensitive identity requests) and L06 (identity misuse response), including scenarios and four-question knowledge checks for each reviewed lesson. Confirmed the module is exported, imported and included in the Academy resolver.
- All three sources are **covered — map only**. Existing content addresses secure copies, redaction, official submission channels, Nigerian NIN/BVN context, impersonation, excessive requests, urgency and authentication-secret boundaries. No new lesson or runtime expansion is needed.
- Detailed Knowledge Center audits: **56 of 109**; **53 remain**. No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — network and website safety

- Audited five published production sources: `network-internet-security-explained`, `public-wifi`, `safe-browsing`, `secure-connections` and `website-verification`.
- Compared the source bodies against all six M22 network lessons in `lib/academy/lesson-content/network.ts` and all six M23 browsing lessons in `lib/academy/lesson-content/browsing.ts`.
- Confirmed 12 distinct lesson records, 48 knowledge-check questions (four per lesson), 12 practical scenarios and registry export/import/resolver coverage in `lib/academy/index.ts`.
- M22 covers network components and trust boundaries, router security, public Wi-Fi, evil-twin/interception risks, HTTPS/TLS and VPN limitations, shared networks and safe response. M23 covers safe browsing, exact-domain verification, certificates and browser warnings, redirects, shortened links, permissions, independent verification and post-interaction response.
- All five sources are **covered — map only**. No new lesson or runtime change is justified.
- Audit: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_NETWORK_AND_WEBSITE_SAFETY.md`.
- Detailed Knowledge Center audits: **61 of 109**; **48 remain**. This count reflects five additional source-body/lesson-level audits after the previous 56.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — consumer and business payments

- Audited five published source slugs: `banking-scams`, `marketplace-payments`, `supplier-vendor-payment-verification`, `verify-before-paying` and `verify-before-you-pay`.
- Compared the published source bodies with all six Module 07 payment-verification lessons and all six Module 10 banking/transfer/marketplace lessons, including their structured blocks, scenarios and 24 questions per module. Reviewed all six Module 37 business-payment lesson records and their 24 generated questions.
- Confirmed the M07, M10 and M37 content registries are exported/imported and present in the Academy resolver.
- All five sources are **covered — map only**. The two similar payment sources remain separate source records but share the existing M07 destination; no duplicate lessons are needed.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_CONSUMER_AND_BUSINESS_PAYMENTS.md`.
- Detailed Knowledge Center audits: **66 of 109**; **43 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — device, app and shared-device safety

- Audited seven published source slugs: `shared-device-account-safety`, `malware-protection`, `screen-locks`, `app-permissions-explained`, `device-updates-explained`, `lost-stolen-phone-explained` and `app-website-permissions`.
- Compared source bodies against M06 L04, M18 L01–L06, M19 L01–L06, M21 L01–L06 and supporting M13 L03/M30 content. Reviewed relevant structured blocks, practical scenarios, assessment content and registry/resolver paths.
- All seven sources are **covered — map only**. No new lesson or runtime expansion is justified.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_DEVICE_APP_AND_SHARED_DEVICE_SAFETY.md`.
- Detailed Knowledge Center audits: **73 of 109**; **36 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — account sessions, connected applications, MFA and security notifications

- Audited four published source slugs: `active-sessions-explained`, `connected-apps-explained`, `mfa-explained` and `security-notifications-explained`.
- Compared source bodies with M06 L01–L05, all six M04 authentication lessons, all six M05 recovery lessons and relevant M30 post-compromise recovery content. Reviewed structured lesson blocks, scenarios and knowledge checks; confirmed registry exports/imports and resolver inclusion.
- All four sources are **covered — map only**. No new lesson or runtime expansion is justified.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_ACCOUNT_SESSIONS_MFA_NOTIFICATIONS.md`.
- Detailed Knowledge Center audits: **77 of 109**; **32 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — account recovery, authentication secrets and SIM security

- Audited three published source slugs: `account-recovery-explained`, `protect-otp-and-pins` and `sim-mobile-security-explained`.
- Compared source bodies against all six M05 recovery lessons, all six M04 authentication lessons and all six M20 SIM/mobile lessons, including lesson blocks, scenarios and four knowledge-check questions per lesson (72 questions reviewed). Confirmed registry export/import and resolver inclusion.
- All three sources are **covered — map only**. No new lesson or runtime expansion is justified. M20's relatively long existing lesson durations are flagged for the broader editorial compression pass, not as a source coverage gap.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_ACCOUNT_RECOVERY_AUTH_SECRETS_SIM.md`.
- Detailed Knowledge Center audits: **80 of 109**; **29 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — recruitment scams and crypto transaction/anti-recovery scams

- Audited four published source slugs: `recruitment-scams`, `wrong-crypto-amount-explained`, `crypto-phishing` and `crypto-recovery-scams`.
- Compared source bodies against primary Academy lessons M16 L02, M25 L03, M28 L02 and M28 L03, including lesson blocks, scenarios and four knowledge-check questions per primary lesson (16 questions). Confirmed registry export/import and resolver inclusion.
- All four sources are **covered — map only**. No new lesson or runtime expansion is justified. The long recruitment source contains many repeated examples of the same verification objective; retain it as reference rather than copying it into the concise Academy lesson.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_RECRUITMENT_AND_CRYPTO_CHECKS.md`.
- Detailed Knowledge Center audits: **84 of 109**; **25 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — identity information, oversharing and privacy controls

- Audited five published source slugs: `identity-information`, `oversharing-explained`, `privacy-settings-explained`, `sensitive-information-explained` and `what-not-to-share-explained`.
- Compared source bodies with M11 L01–L06 and M13 L01–L06, plus supporting M12 identity-document/request lessons and M04 authentication-secret coverage. Reviewed lesson structures, 18 practical scenarios across M11/M13 and 48 knowledge-check questions; confirmed registry imports and resolver inclusion.
- All five sources are **covered — map only**. No new lesson or runtime expansion is justified. Identity information is deliberately distributed across focused M11/M12/M04 lessons; copying the long source into one Academy lesson would create duplication.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_IDENTITY_INFORMATION_AND_PRIVACY.md`.
- Detailed Knowledge Center audits: **89 of 109**; **20 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — crypto wallet recovery, troubleshooting and transaction verification

- Audited six published source slugs: `crypto-recovery-phrase`, `wallet-troubleshooting-explained`, `network-rpc-explained`, `token-visibility-explained`, `crypto-transaction-verification` and `wrong-wallet-address-explained`.
- Compared source bodies against all six M24 wallet-recovery lessons, all six M25 transaction lessons, all six M26 networks/RPC lessons and all six M27 token-troubleshooting lessons. Confirmed four knowledge-check questions per lesson (96 total), relevant structured content and registry/resolver inclusion.
- All six sources are **covered — map only**. Preserve the separate learning objectives for recovery secrets, network/RPC trust, token display/troubleshooting and transaction/address verification. The long recovery-phrase source repeats its core warning and should not be copied wholesale into the Academy.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_CRYPTO_WALLET_AND_TRANSACTIONS.md`.
- Detailed Knowledge Center audits: **95 of 109**; **14 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — business incident response

- Audited nine published source slugs: `business-incident-response-explained`, `business-account-compromise-incident`, `business-account-compromise-response`, `business-data-exposure-incident`, `business-lost-stolen-device-incident`, `business-malware-ransomware-incident`, `business-payment-incident-response`, `business-suspicious-payment-incident` and `business-incident-escalation`.
- Compared the source bodies with all six M38 business incident-response lesson records, supporting M37 payment controls and M21 device-safety coverage. Confirmed M38's six records and 24 knowledge-check questions, plus registry/resolver inclusion.
- All nine sources are **covered — map only**. Two duplicate clusters (account-compromise articles and payment-incident articles) remain mapped to their shared Academy lessons; no duplicate lessons or runtime changes are justified.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_BUSINESS_INCIDENT_RESPONSE.md`.
- Detailed Knowledge Center audits: **104 of 109**; **5 remain**.
- No production database mutation, paid API call or production deployment.


## Knowledge Center detailed audit — business access reviews

- Audited published source `business-access-reviews` against the complete Module 35 Business Access Management lesson sequence.
- Compared the source with all six M35 lesson records, with direct coverage in `CT-A09-M35-L03`; inspected the lesson's structured content, practical scenario and four knowledge-check questions.
- Confirmed Module 35 registry export/import and central resolver inclusion.
- Disposition: **Covered — map only**. No lesson duplication, runtime change or new lesson is justified.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_BUSINESS_ACCESS_REVIEWS.md`.
- Detailed Knowledge Center audits: **105 of 109**; **4 remain**.
- No production database mutation, paid API call or production deployment.


## Additional detailed audit — business backup, recovery and post-incident improvement

- Audited eight published business sources: `business-backups-explained`, `business-backup-protection`, `business-backup-restoration-testing`, `business-ransomware-data-recovery`, `business-recovery-planning`, `business-recovery-responsibility`, `business-evidence-preservation` and `business-post-incident-review`.
- Compared source bodies with all six M39 and all six M40 lesson records, including structured blocks, scenarios and 48 knowledge-check questions. Confirmed both registry export/import and resolver inclusion.
- All eight sources are **covered — map only**. No new lesson or runtime change is justified.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_BUSINESS_BACKUP_RECOVERY_IMPROVEMENT.md`.
- **Headline detailed-audit count remains 105/109 pending source-level deduplication.** This cluster adds eight audited source references, but they must not be arithmetically added to the existing count because earlier priority audits and crosswalks overlap. The exact four outstanding unique source slugs still require a reconciled set comparison.
- No production database mutation, paid API call or production deployment.
