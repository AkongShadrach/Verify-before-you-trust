# Financial and Payment Security — Module 08 Review

**Module:** Payment Confirmation and Evidence  
**Source:** `lib/academy/lesson-content/payment-confirmation-and-evidence.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is draft. This review does not approve or publish formal assessment items.

## Executive result

All 24 questions were extracted and reviewed. The module covers a valuable progression: verify a payment in the receiving account, understand transaction states, distinguish authorisation from settlement, handle pending/failed/reversed transactions, preserve evidence, protect unrelated financial data, and manage complaints.

The principal editorial weakness is repetition. Several items test the same rule in slightly different wording: a sender's debit or screenshot is not proof of recipient credit; pending transactions should be traced before retrying; never share OTPs with callers claiming to help; and use official provider channels.

**Recommendation:** retain the full competency coverage, but revise overlapping assessment copies. Keep original Academy lesson content unchanged. The independent formal assessment bank should use distinct decision contexts rather than repeating the same “check with your bank” answer.

## Review rubric

Each item was assessed for:
- one clearly defensible best answer;
- alignment with the intended lesson competency;
- realistic context and sufficient evidence;
- plausible distractors;
- explanation quality and technical precision;
- distinctness within Module 08 and against Module 07;
- appropriate handling of financial evidence and sensitive information.

## Findings and dispositions

### 1. Screenshot versus receiving-account evidence

Related items:
- `CT-A03-M08-L01-Q01`
- `CT-A03-M08-L01-Q03`
- `CT-A03-M08-L03-Q02`

All test that a screenshot/order confirmation supplied by a payer is not proof of received funds. The first is a merchant release decision, the second asks which record is strongest, and the third concerns a marketplace dashboard.

**Disposition**
- Keep `L01-Q01` as the canonical practical seller decision: do not release goods until receipt is confirmed through the receiving account or authorised provider.
- Keep `L01-Q03` as a distinct evidence-hierarchy question, but sharpen the phrase “reconciled against the sale” to include the correct amount, payer/reference and invoice/order.
- Keep `L03-Q02` because platform order creation and platform payment/fulfilment status are distinct from a bank transfer screenshot. Make the platform's own documented fulfilment status central.

### 2. Debit without recipient credit / pending transfer / duplicate payment

Related items:
- `CT-A03-M08-L01-Q02`
- `CT-A03-M08-L01-Q04`
- `CT-A03-M08-L03-Q04`
- `CT-A03-M08-L04-Q01`

These substantially overlap: sender is debited, recipient has not received funds, transaction remains pending or unresolved, and the safe response is to retain the reference and ask the provider to trace it before retrying.

**Disposition**
- Keep `L01-Q02` as the canonical customer-side “debited but not credited” provider-trace item.
- Keep `L04-Q01` as a POS/bank transfer pending-state decision only if the stem is made specifically about the status shown by the payer's provider and the learner must choose what information to give the provider.
- Revise `L01-Q04` to distinguish pending from failed: ask what pending means operationally and why neither final success nor permanent failure should be assumed without provider status.
- Revise `L03-Q04` to focus on the merchant's release policy and communication with the customer, rather than repeating “keep the reference and wait”. Make clear that the merchant should not mark the invoice paid without the required recipient-side credit/provider confirmation.

### 3. Transaction reference limitations

Related items:
- `CT-A03-M08-L02-Q02`
- `CT-A03-M08-L01-Q02`
- `CT-A03-M08-L04-Q01`

`L02-Q02` correctly tests that a reference identifies a payment attempt but does not prove completion, correct destination or settlement. The other items also mention retaining the reference.

**Disposition:** Keep `L02-Q02` as the canonical concept question. In other items, references should be contextual evidence to provide to the provider, not the main competency being tested again.

### 4. OTP disclosure to fake bank support

Related items:
- `CT-A03-M08-L02-Q03`
- `CT-A03-M08-L06-Q01`

These are near-duplicates: a caller claiming to be bank support/fraud staff asks for an OTP while a transfer is unresolved.

**Disposition**
- Keep `L06-Q01` as the canonical OTP-protection question.
- Revise `L02-Q03` to test a different response path: after ending the suspicious call, the learner should report the contact and ask the bank to trace the transfer using the transaction reference, without disclosing secrets. The item must not simply restate the OTP prohibition.
- Both should clearly state that OTPs/PINs must never be disclosed to callers, including callers who know transaction details.

### 5. Independent official-channel verification

Related items:
- `CT-A03-M08-L02-Q01`
- `CT-A03-M08-L02-Q03`
- `CT-A03-M08-L04-Q04`
- `CT-A03-M08-L06-Q01`

These repeat the principle of opening the bank's own app or contacting the bank independently rather than using a supplied link or unofficial support contact.

**Disposition**
- Keep `L02-Q01` for avoiding a fake “payment confirmation” link.
- Keep `L04-Q04` for recognising an unofficial recovery-fee scam, but strengthen the stem so the learner must distinguish a legitimate provider dispute process from a third-party “agent”.
- Treat `L02-Q03` and `L06-Q01` as described in the OTP cluster, with different competencies: transaction tracing/reporting versus secret protection.

### 6. Authorisation versus settlement

Related items:
- `CT-A03-M08-L03-Q01`
- `CT-A03-M08-L03-Q03`

These are related but distinct: one asks what a merchant should do when terminal and dashboard statuses conflict; the other asks what card authorisation means.

**Disposition**
- Keep `L03-Q03` as the canonical definition/limitation question.
- Keep `L03-Q01` as the operational merchant decision. Clarify that the relevant acquiring provider's rules and merchant dashboard govern fulfilment; do not imply a universal status sequence across all payment systems.

### 7. Failed POS result, customer debit and provider process

Related items:
- `CT-A03-M08-L04-Q02`
- `CT-A03-M08-L06-Q02`

Both involve a POS terminal reporting failure while the customer's account shows a debit. Both correctly advise provider investigation rather than a second charge or improvised refund.

**Disposition**
- Keep `L04-Q02` as the immediate merchant/customer handling scenario.
- Revise `L06-Q02` to a reconciliation question using the terminal reference, merchant/acquirer record and issuer/customer evidence. Avoid repeating the same “retain reference and follow provider process” wording; test how to reconcile conflicting records and document the outcome.
- Do not claim that every debit will automatically reverse or that a failed slip conclusively proves no authorisation occurred.

### 8. Refund versus reversal

Item:
- `CT-A03-M08-L04-Q03`

**Disposition:** Keep, with technical caution. The exact meanings and processing of reversals/refunds can vary by payment rail and provider. The explanation appropriately points to provider records and definitions. Avoid presenting a simplistic universal timeline or guaranteed outcome.

### 9. Evidence integrity, minimisation and chain of custody

Related items:
- `CT-A03-M08-L05-Q01`
- `CT-A03-M08-L05-Q02`
- `CT-A03-M08-L05-Q03`
- `CT-A03-M08-L05-Q04`

These test distinct evidence-handling controls and should remain:
- preserve original and annotate a working copy;
- minimise/redact unrelated financial information when sharing an authorised copy;
- log source, collector, time and authorised handling/access;
- follow retention/legal-hold procedures before deletion.

**Disposition:** Keep all four. Refine `L05-Q03` to mention secure storage and integrity controls in addition to a handling log. For `L05-Q04`, avoid giving legal advice: say follow the organisation's approved legal-hold and records-retention procedure and obtain the appropriate legal/compliance direction where needed.

### 10. Unexpected transfer and return request

Item:
- `CT-A03-M08-L06-Q04`

**Disposition:** Keep. This is an important and distinct scenario: an unexpected credit may be mistaken or fraudulent, and a stranger's request to return it to a different account must not be followed. The account holder should contact their own bank/provider through official channels and follow its documented correction process. Do not advise spending, withdrawing or independently redirecting the funds.

## Cross-module comparison with Module 07 — Verify Before You Pay

Module 07 and Module 08 are adjacent but should assess different stages of the payment lifecycle.

| Shared theme | Module 07 emphasis | Module 08 emphasis | Recommendation |
|---|---|---|---|
| Payment request verification | Confirm requester, authority, purpose, beneficiary and route before paying | Confirm the resulting transaction state after an attempted payment | Keep distinct; do not reuse “verify the request” stems in Module 08 |
| Beneficiary/name checks | Verify destination before authorising | Reconcile the received transaction to the correct sale/invoice | Avoid reusing name-enquiry items |
| Urgent or fake support contact | Resist pressure before money leaves | Fake support exploiting a pending/disputed transfer | Module 08 should focus on post-transaction tracing and credential protection |
| Evidence preservation | Preserve suspicious request and payment records after suspected fraud | Preserve transaction evidence, chain of custody and complaint records | Keep Module 08's deeper evidence-handling skills; avoid duplicating generic “save the message” questions |
| Payment completion | Check purpose, amount and route before authorising | Distinguish screenshot, debit, pending, authorisation, settlement, reversal and actual receipt | Maintain clear lifecycle separation |

**Cross-module overlap to watch:** Module 07 already includes immediate bank contact and evidence preservation after a fraudulent payment. Module 08 should not simply ask the same incident-response question again. Its distinctive focus is the accuracy and interpretation of payment status/evidence, reconciliation, handling and provider complaint tracking.

## Proposed assessment-copy rewrites

These proposals apply only to the independent formal assessment copies. Academy source files remain unchanged.

### Rewrite A — distinguish pending from failed (`CT-A03-M08-L01-Q04`)

**Proposed stem:** A transfer is marked “pending” in the provider's transaction history. The sender has been debited, but the recipient has not yet received a credit. Which interpretation is safest?

**Best-answer direction:** The transaction has not reached a confirmed final state. Do not assume success or permanent failure; retain the reference and follow the provider's status/trace process before retrying.

### Rewrite B — merchant release policy (`CT-A03-M08-L03-Q04`)

**Proposed stem:** A customer presents a debit alert for a transfer, but your business account has no matching credit. Your sales policy requires confirmed receipt before goods are released. What should the staff member communicate and do?

**Best-answer direction:** Explain that the debit alert is not proof of receipt, keep the order pending under the published policy, and provide the transaction reference/instructions for the customer to trace it with their provider. Do not request a duplicate payment while status is unresolved.

### Rewrite C — post-call reporting and tracing (`CT-A03-M08-L02-Q03`)

**Proposed stem:** You end a suspicious call from someone claiming to be bank support. The caller had asked for an OTP while discussing a transfer that has not reached the recipient. What should you do next?

**Best-answer direction:** Report the attempted OTP request to the bank through its official channel, ask the provider to trace the transfer using the reference, and follow account-protection advice. Do not disclose any code.

### Rewrite D — school payment reconciliation (`CT-A03-M08-L02-Q04`)

**Proposed stem:** A school receives a bank credit for the exact amount of a learner's outstanding fee, but the payment narration contains no learner name or invoice reference and several learners owe the same amount. What should the accounts officer do?

**Best-answer direction:** Keep the credit unallocated until payer/learner details are verified through reliable records or an authorised payer confirmation; do not mark an arbitrary learner as paid.

### Rewrite E — complaint tracking (`CT-A03-M08-L06-Q03`)

**Proposed stem:** A customer disputes a transfer that remains unresolved after the bank has opened a case. Which recordkeeping approach best supports follow-up and accountability?

**Best-answer direction:** Maintain the provider case reference, transaction reference, submission dates/evidence, responsible case owner, status updates, next follow-up and verified outcome in an access-controlled register.

## Technical and editorial accuracy notes

1. **Screenshots:** A payer-supplied screenshot is not authoritative proof of receipt. Confirm through the recipient's own authorised account/provider records.
2. **Debit is not credit:** A debit on the sender's account does not, by itself, prove the intended recipient received funds.
3. **Pending:** A pending status is not necessarily final success or final failure. Follow the relevant provider's process; avoid premature duplicate payment.
4. **Transaction references:** A reference is an identifier for tracing, not proof of settlement, receipt, correct beneficiary or irreversibility.
5. **Card authorisation and settlement:** These are distinct concepts in many card systems. Exact status labels and release requirements depend on the acquiring provider/payment rail.
6. **POS debit with failed result:** Do not promise an automatic reversal or invent a fixed reversal timeframe. Refer to issuer/acquirer records and provider procedures.
7. **Refund/reversal:** Use provider-specific definitions and transaction records; avoid implying the terms are interchangeable across all rails.
8. **OTP and PIN:** Never disclose them to callers or unofficial support agents, even if the caller knows transaction details.
9. **Unexpected incoming transfer:** Do not send funds to a different account supplied by a stranger. Ask the user's own provider to verify and handle any correction.
10. **Evidence:** Preserve an unmodified original; make clearly identified working copies for annotations/redaction. Restrict access and document handling.
11. **Privacy:** Share only information necessary for the authorised investigation. Retain the original securely.
12. **Retention/legal hold:** Follow approved organisational procedures and appropriate legal/compliance direction; do not present the lesson as a substitute for legal advice.

## Formal assessment-bank recommendations

- Assign primary domain **Financial and Payment Security**.
- Optional secondary tags: transaction reconciliation, payment evidence, POS, incident reporting, privacy, fraud response.
- Keep stable independent assessment IDs and source Academy question IDs/version lineage.
- Preserve stable option IDs and server-side correct-answer mapping; randomise option order server-side.
- Never expose answer keys or correct option IDs in browser payloads.
- Snapshot question and option text for each attempt so historical results remain immutable.
- Do not automatically publish based on this review; formal approval remains a separate stage.
- Escalate provider-specific payment-rail or legal/retention claims if later wording makes a concrete jurisdictional assertion.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 13 |
| Revise assessment copy to remove overlap / sharpen competency | 11 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

These are editorial dispositions for independent formal assessment copies, not publication approvals. No Academy source question was deleted, modified or approved for publication.

## Next step

Proceed to **Module 09 — POS Transaction Safety in Nigeria**. Review its 24 questions and compare them with Modules 07 and 08, especially around POS debit/failed/pending/reversal outcomes, amount confirmation and payment evidence.
