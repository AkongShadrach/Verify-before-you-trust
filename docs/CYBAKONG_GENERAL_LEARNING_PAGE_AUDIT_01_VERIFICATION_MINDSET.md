# General VBYT Learning Page 01 — Verification Mindset Content Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `verify-before-you-trust` in `lib/learning-curriculum.ts`  
**Academy destination:** Module 01 — The Verification Mindset  
**Scope:** Source objective, outcome, practice focus, verification focus/method, improvement focus, all six Academy lesson bodies, scenarios and knowledge checks.

## Source objective

The general page teaches learners to pause before consequential actions, identify the claim being made, and confirm it through a channel independent of the request. Its practice focus is to decide what evidence is needed before trusting a request, link, person or payment. Its verification method names an official website/app, a previously known phone number or another independently found trusted channel. Its improvement focus asks learners to adopt a repeatable verification habit.

## Lesson-by-lesson comparison

| Academy lesson | Existing teaching contribution | Coverage judgement |
|---|---|---|
| `CT-A01-M01-L01` | Defines the verification mindset; teaches pause, claim identification, risk identification, independent route selection, evidence matching and proportionate decision-making. Scenario: a Ugep business receives changed supplier bank details through WhatsApp. | Direct and comprehensive match to the source page's central objective and practice focus. |
| `CT-A01-M01-L02` | Separates appearance from proof; evaluates logos, display names, screenshots, caller knowledge and evidence from authoritative sources. Scenario: a payment alert that looks official. | Covers the source's proof-versus-appearance requirement with practical payment and identity examples. |
| `CT-A01-M01-L03` | Breaks compound messages into separate claims, converts vague warnings into checkable questions and rejects instructions that attempt to prove themselves. Scenario: an urgent scholarship message. | Covers the source's claim-identification step and improves the learner's ability to test each assertion independently. |
| `CT-A01-M01-L04` | Defines independent verification, explains circular verification and shows why a second source is not necessarily independent. Scenario: a supplier changes bank details. | Direct match to the source's independent-channel verification method. |
| `CT-A01-M01-L05` | Teaches source, context and destination checks; covers cropped/forwarded material, exact domains, QR/short links and changed payment destinations. | Extends the source's request/link/person/payment verification practice with operational checks. |
| `CT-A01-M01-L06` | Turns the module into a risk-proportionate daily routine; covers trusted contacts, family/business routines, evidence retention and avoiding storage of secrets. | Direct match to the source's improvement focus and repeatable verification habit. |

## Scenario and assessment comparison

The six existing lessons include relevant Nigerian and everyday-use contexts, including supplier-payment changes in Ugep, bank/payment alerts, scholarship requests, and family money requests. The knowledge checks test the main source behaviours: independent contact selection, payment confirmation against the receiving account, distinguishing HTTPS from organisational legitimacy, breaking compound claims apart, checking source/context/destination, and applying a repeatable pause-and-check routine.

No separate lesson is needed for this source page. The six Academy lessons already divide its central objective into teachable skills without requiring a duplicate introductory module.

## Adaptation requirements

1. Keep Module 01 as the native CybaKong destination for this source page.
2. Do not send CybaKong learners to the general VBYT `/learn` page as a substitute for the Academy content.
3. The general curriculum metadata references the general VBYT `/analyzer` route as a verification tool. Any in-lesson tool link or CTA must be checked against the actual public CybaKong route and point to an available native CybaKong tool; do not copy the general VBYT URL into CybaKong.
4. Preserve the distinction between evidence appropriate to the claim: receiving-account records for payments, independently verified contacts for identity/requests, and exact-domain checks for websites.
5. Keep the source slug `verify-before-you-trust` in the provenance/crosswalk so future changes remain traceable.

## Disposition

**Covered by existing lessons; no new lesson required.** This is a content-objective and lesson-body review of the six mapped Academy records. It does not certify every route or CTA in the rendered UI; those must be checked separately in the app and preview.

## Evidence inspected

- `lib/learning-curriculum.ts`: source record for `verify-before-you-trust`, including outcome, lesson, practice focus, verification focus/method, improvement focus, scenario slugs and route metadata.
- `lib/academy/lesson-content/verification-mindset.ts`: complete content records for `CT-A01-M01-L01` through `CT-A01-M01-L06`, including scenario blocks and knowledge-check prompts.
- `lib/academy/index.ts`: Academy content lookup confirms Module 01 uses the `VERIFICATION_MINDSET_LESSON_CONTENT` registry.
