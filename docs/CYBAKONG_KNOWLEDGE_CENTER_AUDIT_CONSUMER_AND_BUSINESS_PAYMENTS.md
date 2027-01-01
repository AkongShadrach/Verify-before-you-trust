# CybaKong Academy — Knowledge Center Audit: Consumer and Business Payments

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Five published Knowledge Center sources compared with existing Academy Modules 07, 10 and 37.  
**Disposition:** All five are covered by existing lessons; map only. No new lesson or runtime expansion is justified.

## Sources and exact Academy destinations

| Published source | Academy destination | Disposition |
|---|---|---|
| `banking-scams` — Banking Scams: Protect the Account, Not the Caller | M10 `CT-A03-M10-L01`; supporting M04 L04 and M15 | **Covered — map only** |
| `marketplace-payments` — Marketplace Payments: Keep the Verification Inside the Transaction | M10 `CT-A03-M10-L03`, L05 and L06 | **Covered — map only** |
| `supplier-vendor-payment-verification` — Supplier and Vendor Payment Verification | M37 `CT-A09-M37-L01`, L05 and L06 | **Covered — map only** |
| `verify-before-paying` — Verify Before You Pay | M07 L01–L06; supporting M08, M09 and M10 | **Covered — map only** |
| `verify-before-you-pay` — Verify Before You Pay: A Personal Payment Safety Habit | M07 L01–L06 | **Covered — map only** |

The two payment sources have different slugs and different levels of detail. Preserve both source records and map both to the same existing M07 learning sequence; do not create duplicate lessons.

## Lesson-level comparison

### Module 07 — Verify Before You Pay

Reviewed all six records in `lib/academy/lesson-content/verify-before-you-pay.ts`, including their structured blocks, scenarios and 24 knowledge-check questions.

The six-lesson sequence covers:
- Verifying the payment purpose, recipient and authority.
- Recognising unusual requests, pressure and secrecy.
- Independently confirming a person or organisation through a trusted channel.
- Checking new or changed beneficiary details and resisting account substitution.
- Distinguishing a legitimate payment obligation from a manipulated request.
- Applying a repeatable pause, verify, compare and authorise decision process.

The 12 practical scenarios include changed supplier accounts, a familiar contact's emergency request, school-fee account changes, similar supplier names, altered invoices, new rent collection details, urgent school-fee and delivery-fee messages, executive transfers, stranded-relative requests, online purchase pressure and supplier deadlines.

This content substantially exceeds both source articles. The shorter Payments & Money article is a concise reminder of the same recipient, purpose, amount, destination and urgency checks, not a distinct objective.

### Module 10 — Banking, Transfer and Marketplace Scams

Reviewed all six records in `lib/academy/lesson-content/banking-transfer-and-marketplace-scams.ts`, including structured blocks, practical scenarios and 24 knowledge-check questions.

Relevant coverage includes:
- M10 L01: fake bank contacts, account-blocking messages, OTP/PIN requests, fake support and independent bank contact.
- M10 L02: unusual transfer requests, familiar-contact impersonation and independent identity verification.
- M10 L03 and L05: marketplace transaction integrity, payment confirmation, buyer/seller deception and pressure to move outside the platform.
- M10 L04: changed payment details and supplier-account substitution.
- M10 L06: recognising and responding to suspicious banking and marketplace requests.

The source articles' key warnings—never trust a screenshot as proof, do not move a transaction blindly outside the marketplace, and do not use the suspicious message's own contact details to verify it—are taught in the existing lessons and decision checks.

### Module 37 — Business Payment Security

Reviewed the six lesson records in `lib/academy/lesson-content/business-payment-security.ts` and confirmed their generated lesson IDs and four-question assessment structure (24 questions total).

The module covers payment purpose and authority, underlying purchase and delivery evidence, invoice integrity, beneficiary validation, independent supplier contact, executive impersonation, separation of duties, approval limits, emergency exceptions, payment-system security, audit records and incident response.

The short supplier/vendor source is already covered by M37 L01 and L05/L06. The broader business payment source audit also confirms the distinction between consumer payment safety and organisational payment controls.

## Registry verification

Confirmed the three content modules are exported and imported by `lib/academy/index.ts`, and their records are included in `getAcademyLessonContent`:
- `VERIFY_BEFORE_YOU_PAY_LESSON_CONTENT`
- `BANKING_TRANSFER_AND_MARKETPLACE_SCAMS_LESSON_CONTENT`
- `BUSINESS_PAYMENT_SECURITY_LESSON_CONTENT`

The records inspected include 18 lessons and 72 knowledge-check questions across M07, M10 and M37, with practical scenarios in each consumer lesson and in the business payment module.

## Editorial decision

**Covered — map only. No runtime change.**

Do not create a second payment-verification module or separate lessons for short summaries of banking scams, marketplace payments or supplier verification. Preserve the existing distinction between:
- personal payment decisions (M07),
- banking, transfer and marketplace scam patterns (M10),
- business payment governance and approval controls (M37).

The long-form `verify-before-paying` source contains many repeated explanations and 42 numbered sections. Its depth is useful as a source reference, but it should not be copied wholesale into the Academy. The Academy already teaches its distinct objectives in a structured progression. Any later editorial compression should focus on reducing repetition in long lessons while preserving decision-critical content.

No production database rows were changed. No paid API was called. No production deployment was performed.
