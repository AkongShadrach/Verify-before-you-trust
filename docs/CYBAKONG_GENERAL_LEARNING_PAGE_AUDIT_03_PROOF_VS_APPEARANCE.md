# General VBYT Learning Page 03 — Proof vs. Appearance Content Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `recognize-proof-vs-appearance` in `lib/learning-curriculum.ts`  
**Academy destination:** Module 01 — The Verification Mindset  
**Scope:** Source objective, outcome, practice focus, verification focus/method, improvement focus, all six Academy lesson bodies, scenarios and knowledge checks.

## Source objective

The source page teaches learners to distinguish convincing appearance from evidence that actually proves a claim. It asks learners to identify what evidence is required before trusting a person, payment, account or website, and to build a practical proof checklist for consequential requests. Its verification methods vary by claim: official websites, known phone numbers, trusted accounts, and actual transaction or account records.

## Lesson-by-lesson comparison

| Academy lesson | Existing teaching contribution | Coverage judgement |
|---|---|---|
| `CT-A01-M01-L01` | Establishes the overall verification sequence: identify the claim, assess risk, use an independent route and match evidence to the claim. Scenario: supplier bank details change. | Provides the decision framework that prevents appearance from being mistaken for proof. |
| `CT-A01-M01-L02` | Directly distinguishes appearance from evidence; evaluates logos, alerts, screenshots and source records. Includes a receiving-account example where a payment screenshot is not accepted as proof of receipt. | Direct and strongest match to the page's central learning objective. |
| `CT-A01-M01-L03` | Teaches learners to break messages into separate claims and identify what evidence would support each one. | Supports the source's requirement to name the exact claim before choosing evidence. |
| `CT-A01-M01-L04` | Explains authoritative and independent sources, circular verification and why a second contact supplied by the suspicious message is not independent. | Covers the source's verification method and how to select a trustworthy route. |
| `CT-A01-M01-L05` | Examines source, context and destination; explains why a genuine logo, grant name or HTTPS connection does not establish legitimacy. | Extends proof evaluation to websites, links, payment destinations and context. |
| `CT-A01-M01-L06` | Converts verification into a risk-based daily routine and shared family/business practice; covers retaining useful payment evidence without storing secrets. | Covers the source's proof-checklist and improvement-focus objectives. |

## Scenario and assessment comparison

The Academy already contains practical examples of:
- A payment alert that looks official, but must be checked against the receiving account.
- A customer presenting a transfer screenshot when funds have not appeared.
- A familiar messaging profile sending changed supplier bank details.
- A real grant name used to promote a fake application portal.
- An HTTPS website displaying a bank logo.
- A genuine invoice containing an unexpected destination account.
- A family member receiving an urgent money request.

The knowledge checks test whether learners understand what a logo establishes (appearance, not authenticity), why evidence must support the exact claim, how to select independent contact routes, which record confirms receipt of a transfer, and why HTTPS alone does not establish that a site belongs to the claimed organisation.

The page's core concepts are already taught across Module 01. Its objectives do not justify a new seventh lesson or a duplicate module.

## Adaptation requirements

1. Keep Module 01 as the native CybaKong destination for this source page.
2. Preserve the important receiving-side payment rule: a screenshot, SMS or sender-side receipt is not a substitute for checking the actual receiving account or provider record.
3. Continue matching evidence to the claim. A phone number may help verify a person's identity, but it does not by itself prove payment receipt; HTTPS protects a connection but does not prove organisational identity.
4. Any general VBYT practice or assessment CTA must be replaced with a verified native CybaKong route when rendered inside the public CybaKong experience.
5. Preserve source slug `recognize-proof-vs-appearance` in provenance and crosswalk records.

## Disposition

**Covered by existing lessons; no new lesson required.** Module 01 already provides direct coverage in L02 and supporting coverage across L01 and L03–L06. No additional content change is justified by this page audit alone. The audit does not certify every rendered route or CTA; those require separate UI/preview checks.

## Evidence inspected

- `lib/learning-curriculum.ts`: complete source record for `recognize-proof-vs-appearance`, including outcome, lesson, practice focus, verification focus/method, improvement focus and scenario slugs.
- `lib/academy/lesson-content/verification-mindset.ts`: all six Module 01 content records, including lesson headings, scenario/callout titles and knowledge-check prompts.
- `lib/academy/index.ts`: Module 01 content registry and runtime lookup.
