# Financial and Payment Security — Module 09 Review

**Module:** POS Transaction Safety in Nigeria  
**Source:** `lib/academy/lesson-content/pos-transaction-safety-in-nigeria.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is draft. This review does not approve or publish formal assessment items.

## Executive result

All 24 questions were extracted and reviewed. The module addresses important local risks: amount manipulation (including the ₦1,000-to-₦10,000 example), hidden terminal displays, unauthorised PIN/OTP handling, pending or failed transactions, duplicate debits, reversal confirmation, and evidence for bank complaints.

The main editorial issue is substantial repetition in two areas:
- the same amount discrepancy and refusal-to-authorise decision appears in Lessons 01, 05 and 06;
- pending/failed POS debits and avoiding duplicate payment recur across Lessons 01, 03 and 04.

There is also overlap with Module 08 around pending/failed POS transactions, debit-without-credit, official provider tracing, OTP requests from fake bank support and confirming an actual reversal. The module should retain POS-specific contexts, but should not simply restate Module 08's generic transaction-status questions.

**Recommendation:** retain the competencies, revise near-duplicate formal assessment copies into distinct POS decisions, and keep Academy source content unchanged.

## Review rubric

Each question was checked for a single defensible best answer, competency alignment, contextual realism, plausible distractors, explanation quality, technical accuracy, and distinction from other questions in this and adjacent modules.

## Findings and dispositions

### 1. Amount discrepancy and amount inspection — repeated heavily

Related items:
- `CT-A03-M09-L01-Q01`
- `CT-A03-M09-L01-Q02`
- `CT-A03-M09-L02-Q01`
- `CT-A03-M09-L02-Q02`
- `CT-A03-M09-L02-Q04`
- `CT-A03-M09-L05-Q01`
- `CT-A03-M09-L05-Q02`
- `CT-A03-M09-L06-Q02`

These repeatedly teach that the customer must inspect the full amount, compare it with the agreed price, refuse an incorrect or hidden amount, and check any corrected request independently.

**Disposition**
- Keep `L01-Q01` as the canonical tenfold amount-manipulation item. Its ₦1,000 versus ₦10,000 example is concrete and locally relevant.
- Keep `L01-Q02` as a distinct concept question about why the terminal display matters, but strengthen distractors to test the difference between the amount submitted for authorisation and a verbal quote.
- Revise `L02-Q01` into a correction-verification sequence: after the first incorrect request is cancelled, a new amount appears; the learner must independently inspect the entire new amount and verify cancellation/status of the first attempt where relevant.
- Revise `L02-Q02` to test disclosure and agreement of an additional surcharge before the terminal is presented, including asking for an itemised explanation and declining an unexplained total.
- Revise `L02-Q04` into a refusal/escalation scenario where the operator will not make the display visible; test stopping the transaction and choosing another payment channel, not simply repeating “ask to see the amount”.
- Revise `L05-Q01` into a calculation/reconciliation question: identify the tenfold discrepancy and state the exact amount that should be re-entered; require a fresh inspection before approval.
- Revise `L05-Q02` to test why a correction is a new authorisation request and must be checked from the beginning, including amount and merchant details.
- Revise `L06-Q02` to a familiarity/authority judgement: a known agent's reputation does not override a hidden display or refusal to let the customer inspect the request.

### 2. Pending, failed and duplicate POS payments — repeated

Related items:
- `CT-A03-M09-L01-Q04`
- `CT-A03-M09-L03-Q01`
- `CT-A03-M09-L03-Q03`
- `CT-A03-M09-L04-Q01`
- `CT-A03-M09-L04-Q02`
- `CT-A03-M09-L04-Q04`

These cover a pending terminal result, receipt/bank-app mismatch, missing receipt, pending debit, declined-but-debited outcome, and why not to retry immediately.

**Disposition**
- Keep `L04-Q02` as the canonical declined-but-debited POS discrepancy and complaint/evidence item.
- Keep `L03-Q03` as the distinct missing-receipt scenario: absence of a paper receipt does not prove no transaction was attempted; check account/provider records before retrying.
- Revise `L01-Q04` to focus on what a pending status means and what the customer should tell the provider, not merely “check and wait”.
- Revise `L03-Q01` to distinguish a terminal receipt marked successful from a missing customer-side entry, and ask which records must be compared (transaction reference, amount, time and account history) without implying one display always settles the matter.
- Revise `L04-Q01` into a decision about what not to do while a provider trace is open; make the risk of a duplicate debit and the record of the first attempt central.
- Revise `L04-Q04` into a status-interpretation item distinguishing pending from declined/failed, rather than another generic warning not to retry.

### 3. Receipt and transaction evidence

Related items:
- `CT-A03-M09-L02-Q03`
- `CT-A03-M09-L03-Q01`
- `CT-A03-M09-L03-Q02`
- `CT-A03-M09-L03-Q03`

These address receipt comparison, bank trace details, conflicting receipt/account records and missing receipts.

**Disposition**
- Keep `L03-Q02` as the canonical “what details help a bank trace a POS transaction?” question. It should include amount, date/time, reference, terminal/merchant details where available, and explicitly exclude PIN/OTP.
- Keep `L02-Q03` as a distinct receipt-versus-approved-amount reconciliation check. Clarify that a receipt may show transaction details but does not, by itself, prove final settlement.
- Treat `L03-Q01` and `L03-Q03` under the pending/failed cluster above to prevent duplicate evidence-hierarchy questions.

### 4. Reversal and overcharge response

Related items:
- `CT-A03-M09-L04-Q03`
- `CT-A03-M09-L05-Q03`

Both teach that an operator's promise or claim that a reversal has been initiated is not proof that funds have returned.

**Disposition**
- Keep `L04-Q03` as the canonical reversal-confirmation question: the customer should verify an actual credit in their account through an official provider channel.
- Revise `L05-Q03` to test the complete overcharge response: preserve the approved amount/receipt/debit evidence, report through the bank's official channel, obtain a complaint reference, and independently verify any credit. Avoid simply asking what proves the reversal.

### 5. OTP/PIN theft and fake bank support

Related items:
- `CT-A03-M09-L03-Q04`
- `CT-A03-M09-L06-Q01`
- `CT-A03-M09-L06-Q03`
- `CT-A03-M09-L06-Q04`

These cover a fake investigator asking for an OTP, a POS agent requesting an unlocked phone and OTP, card/PIN handling, and suspected credential exposure.

**Disposition**
- Keep `L06-Q01` as the canonical high-risk POS-agent scenario involving an unlocked phone and bank OTP. The answer should emphasise refusing access/code disclosure and retaining control of the device.
- Keep `L06-Q03` as a distinct preventive card/PIN safety practice: retain control of the card, enter the PIN personally and shield the keypad.
- Revise `L03-Q04` into a post-call reporting question: after refusing the OTP request, what transaction details should be provided to the bank through its official channel, and how should the suspicious contact be reported?
- Revise `L06-Q04` to test response sequencing after suspected credential exposure: contact the bank using a verified route, ask it to secure or restrict affected access as appropriate, change credentials through official processes, review recent activity and report unauthorised transactions. Do not imply that password change alone is sufficient.

### 6. POS-specific versus general payment evidence

Module 08 already assesses screenshots, payment references, pending and failed states, debit-without-credit, reversal confirmation, fake bank-support OTP requests, and complaint tracking.

**Disposition:** Module 09 should keep its distinct POS-specific competencies:
- customer inspects the terminal amount before authorisation;
- operator must not conceal the display or handle the customer's PIN;
- receipt/terminal/acquirer records are compared for a POS dispute;
- a missing slip does not prove that no transaction occurred;
- POS agent handling and keypad privacy;
- POS-specific amount switching and overcharge evidence.

Do not use Module 09 to repeat Module 08's generic screenshot-is-not-proof or generic transaction-reference limitations without adding a POS-specific decision.

## Cross-module comparison with Modules 07 and 08

| Shared theme | Module 07 | Module 08 | Module 09 distinction to preserve |
|---|---|---|---|
| Verify before paying | Verify requester, purpose, beneficiary, amount and payment route | Not the primary focus | Inspect the amount actually displayed by the POS terminal before authorising |
| Pending/debit without credit | General payment verification and avoid unverified retry | Transaction states, provider tracing and duplicate-payment risk | POS terminal result, issuer debit, merchant/acquirer evidence and POS complaint handling |
| Receipt/screenshots | Invoice and request authenticity | Payer screenshot versus receiving account evidence | Compare terminal receipt with approved amount and account/provider record; receipt is not settlement proof |
| Reversal | Post-payment fraud response | Refund/reversal concepts and actual credit | Confirm the POS-related credit through the customer's own official account/provider channel |
| OTP/fake support | Never disclose authentication secrets | Fake bank support during transfer tracing | POS agent/device handling and fake “POS reversal” support claims |

## Proposed assessment-copy rewrites

These are proposals for the independent formal assessment copy only. The Academy source remains unchanged.

### Rewrite A — corrected amount and first-attempt status (`CT-A03-M09-L02-Q01`)

**Proposed stem:** A POS operator cancels an incorrect ₦10,000 request after you point out that the agreed price is ₦1,000. The operator enters a new request. What must you check before authorising it?

**Best-answer direction:** Inspect the full new amount and merchant details yourself, compare them with the agreed price, and do not assume the first attempt was cancelled successfully without checking the available transaction status where a debit/authorisation may have occurred.

### Rewrite B — undisclosed surcharge (`CT-A03-M09-L02-Q02`)

**Proposed stem:** A merchant adds a service charge only after presenting the POS terminal. The total is higher than the price previously agreed. What should you do?

**Best-answer direction:** Ask for an explanation and itemisation, agree to the full total before payment, and decline or choose another payment method if the charge remains unexplained or unauthorised.

### Rewrite C — POS trace evidence (`CT-A03-M09-L03-Q01`)

**Proposed stem:** A POS slip says “successful”, but your bank app has no matching debit or transaction entry. Which approach best resolves the discrepancy?

**Best-answer direction:** Preserve the slip and compare amount, date/time, reference and available terminal/merchant details with the bank/provider's official records; do not pay again or assume settlement solely from the slip.

### Rewrite D — distinguish pending from declined (`CT-A03-M09-L04-Q04`)

**Proposed stem:** Two POS disputes occur: one transaction is marked pending, while another is marked declined but the customer's account shows a debit. Why should the customer not treat both as identical?

**Best-answer direction:** They are different reported states and may require different provider investigation paths; preserve the relevant references and obtain the provider's status/complaint guidance before retrying or assuming reversal.

### Rewrite E — overcharge response (`CT-A03-M09-L05-Q03`)

**Proposed stem:** You agreed to ₦4,000, but your account shows a ₦40,000 debit. The POS operator says the extra amount will be reversed immediately. What should you do?

**Best-answer direction:** Preserve the terminal receipt and account record, report the discrepancy through the bank's official channel, obtain a complaint reference and verify the actual credit in the account; do not rely on a verbal promise.

### Rewrite F — suspected credential compromise (`CT-A03-M09-L06-Q04`)

**Proposed stem:** After using a POS agent, you suspect the agent saw your PIN and accessed an OTP on your phone. What response best reduces further risk?

**Best-answer direction:** Contact the bank promptly through an independently verified channel, ask it to secure affected access/cards as appropriate, follow official credential-reset guidance, review recent transactions and report anything unauthorised.

## Technical and editorial accuracy notes

1. **Displayed amount:** The amount on the terminal is the amount being presented for authorisation. A verbal quote does not override the displayed transaction value.
2. **Fresh authorisation:** Every corrected or replacement request must be inspected independently; do not assume a correction is accurate.
3. **PIN privacy:** The customer should enter their own PIN and shield the keypad. A merchant/operator should not ask the customer to disclose the PIN.
4. **OTP privacy:** OTPs are authentication secrets and must not be shared with POS agents or callers claiming to reverse transactions.
5. **Pending/declined/failed:** These are provider or terminal status labels whose exact meaning and handling can vary. Do not claim a universal automatic reversal or fixed timeline.
6. **Debit does not equal merchant settlement:** A customer's debit entry is not, by itself, proof that the merchant received final funds.
7. **Receipt limits:** A receipt is useful evidence, but it does not always prove final settlement or successful credit to the intended account.
8. **No receipt:** A printer failure does not prove that no transaction was attempted. Check account/provider records before retrying.
9. **Reversal confirmation:** An initiated reversal or operator assurance is not the same as a completed credit. Confirm through the customer's own authorised account/provider channel.
10. **Complaint evidence:** Preserve receipt, amount, date/time, reference and terminal/merchant details where available. Never include PIN, password or OTP in a complaint.
11. **Compromised credentials:** Promptly contact the bank/provider through an independently verified route. The provider may need to block/reissue a card, restrict access or take other protective action; avoid promising a particular remedy.
12. **Provider differences:** Avoid inventing a reversal deadline, guaranteed recovery, or uniform POS process across all Nigerian banks, acquirers and payment providers.

## Formal assessment-bank recommendations

- Primary domain: **Financial and Payment Security**.
- Useful secondary tags: POS security, transaction verification, amount manipulation, payment reconciliation, evidence preservation, credential protection, incident reporting.
- Keep source Academy question ID and lesson/version lineage on every independent assessment copy.
- Stable option IDs and correct-answer mappings must remain server-side; randomise option order server-side.
- Never expose answer keys or correct option IDs in browser payloads.
- Preserve immutable question/option snapshots in historical attempts.
- Formal approval and publication remain separate from this editorial review.
- Specialist escalation is not required for the current wording, provided provider-specific status and reversal claims remain appropriately qualified.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 8 |
| Revise assessment copy to remove overlap / sharpen competency | 16 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

These are editorial recommendations for the independent formal assessment copies, not publication approvals. No Academy source question was deleted, modified or approved for publication.

## Next step

Proceed to **Module 10 — Banking, Transfer and Marketplace Scams**. Review all 24 questions and compare them against Modules 07–09, particularly phishing payment instructions, transfer manipulation, marketplace off-platform payments, POS payment claims and post-payment response.
