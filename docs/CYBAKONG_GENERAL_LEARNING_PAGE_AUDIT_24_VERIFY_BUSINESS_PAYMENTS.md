# CybaKong Academy — General Learning Center Page 24 Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `verify-business-payments` — Verify Business Payments and Changes  
**Knowledge Center source:** `payment-fraud`  
**Primary Academy destination:** Module 37 — Business Payment Security  
**Supporting destination:** Module 38, Lesson 6 — Business Payment Incidents and Escalation

## Source objective and scope

Page 24 teaches learners to independently verify consequential business payment instructions before approval, especially changed supplier bank details, urgent payment requests and other unusual instructions. Its stated outcome is the ability to create an independent verification step before a consequential business action.

The curriculum entry includes 12 scenario slugs covering supplier bank changes, executive payment requests, changed invoices, crypto-wallet changes, QR codes, payment links, fake payment screenshots, test payments, duplicate payments, last-minute beneficiary changes, confidential instructions and familiar suppliers using new contacts. The verification route is `/verify/payment-fraud`.

## Academy registry and lesson inspection

Inspected all six Module 37 records in `lib/academy/lesson-content/business-payment-security.ts`:

| Lesson | Audited coverage |
|---|---|
| `CT-A09-M37-L01` — Understanding Business Payment Verification | Confirm the business purpose, order, delivery, invoice, amount, beneficiary and approvals; independently verify changes; secure channels; preserve records; pause and escalate discrepancies. |
| `CT-A09-M37-L02` — Business Payment Approval Controls | Payment lifecycle, separation of duties, approval limits, payment splitting, high-risk checks, individual platform identities, evidence-based approvals, emergency exceptions and reconciliation. |
| `CT-A09-M37-L03` — Recognising Business Invoice Fraud | Invoice substitution, altered beneficiary details, compromised supplier mailboxes, purchase/delivery evidence, independent confirmation and response to suspected fraudulent transfers. |
| `CT-A09-M37-L04` — Executive Impersonation and Payment Fraud | Voice-note and executive impersonation, synthetic media, secrecy and urgency, independent callbacks, normal approval and evidence preservation. |
| `CT-A09-M37-L05` — Verifying Supplier Bank Detail Changes | Supplier master-data protection, known-contact verification, beneficiary validation, independent internal approval and audit trail. |
| `CT-A09-M37-L06` — Establishing Secure Business Payment Procedures | End-to-end payment workflow, leadership accountability, emergency procedures, consistent enforcement, traceability and reconciliation. |

All six records are distinct top-level lesson IDs. Each has four knowledge-check questions (24 total). The registry is exported and imported in `lib/academy/index.ts`, and `getAcademyLessonContent` includes it in the lookup chain. The companion Module 38 record `CT-A09-M38-L06` covers payment-incident reporting, verified bank contact, containment, investigation, evidence, case management and recovery/control review; it also has four knowledge-check questions.

## Verification guidance route

Inspected `app/verify/payment-fraud/page.tsx`. It provides 12 practical checks and 12 corresponding scenarios. Coverage includes:

- Identify the exact changed detail; pause the payment until verified.
- Contact the supplier through previously stored trusted details, not contact information introduced by the change request.
- Verify the commercial purpose, invoice, amount, beneficiary and authority separately.
- Treat crypto address, asset and network changes as new instructions.
- Inspect QR-code and payment-link destinations before authorising.
- Do not accept payer-supplied screenshots as proof of receipt; check the business's own bank/payment record.
- Record who verified a change, when, how and which destination was confirmed.
- Escalate unresolved mismatches and move to incident response if funds may already have been misdirected.

The route links to first-response guidance and back to the Page 24 learning route. Repository inspection confirms the route and content are present; this audit is not an end-to-end browser test.

## Scenario mapping and regional relevance

| Page 24 scenario | Existing Academy destination |
|---|---|
| Supplier bank change / familiar supplier, new contact | M37 L01 and L05 |
| Urgent CEO or confidential payment | M37 L02 and L04 |
| Changed or substituted invoice | M37 L01 and L03 |
| New crypto wallet, QR code or payment link | M37 L01; supported by the route's explicit destination checks |
| Fake payment screenshot | M37 L01 and M03; M32 evidence/reporting provides supporting evidence principles |
| Test payment or duplicate payment | M37 L01 and L02; verify authoritative transaction status before repeating a payment |
| Last-minute beneficiary change | M37 L01 and L05 |
| Payment already compromised | M38 L06, with M31 for personal financial incidents |

The examples are applicable to Nigerian and African businesses using bank transfers, supplier invoices, WhatsApp/email instructions, POS/payment platforms and crypto payments. The content correctly avoids assuming that every bank offers identical beneficiary confirmation or transfer-recall facilities. It does not promise that a fraudulent payment can be recovered.

## Important controls and distinctions retained

- A genuine supplier, invoice or email thread does not authenticate a changed beneficiary.
- Beneficiary-name matching is one check, not proof that the supplier authorised the instruction.
- Verify the business obligation and destination independently; these are separate questions.
- A second approver must review the purpose, amount, beneficiary and evidence rather than merely click approve.
- Small businesses may use documented owner/manager review and independent reconciliation as compensating controls where full separation of duties is impractical.
- A small test transfer does not replace independent verification.
- A screenshot is not proof of settled funds; check the authoritative bank or payment record.
- If a transfer may be fraudulent, contact the bank/provider promptly through a verified official channel. Do not promise reversal or follow unsolicited safe-account/recovery instructions.

## Disposition

**Covered by existing Academy content — map; no new lesson and no runtime change recommended.** Module 37 directly covers the Page 24 objective, while Module 38 L06 provides the distinct organisational incident-response destination. The verification route contains practical checks and scenarios aligned with the source. The existing material is more comprehensive than the short curriculum summary; adding another lesson would duplicate payment verification and approval skills.

A future editorial compression pass should review M37's six lessons for repeated urgency, independent verification and pause/escalation explanations, while preserving the distinct skills and all decision-focused knowledge checks. The lesson builder's default estimates and actual learner experience should be reviewed together before changing durations.

## Audit limits

- This is a source-to-content and resolver-registration audit, not an end-to-end learner UI or production integration test.
- The 12 curriculum scenario slugs are mapped to learning objectives; this does not assert one-to-one published simulation database coverage for every slug.
- No production database mutation, paid API call or production deployment was performed.
