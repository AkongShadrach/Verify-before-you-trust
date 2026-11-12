# Module 31 Assessment Question Review — Financial Incident Response

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 31 — Financial Incident Response  
**Source:** `lib/academy/lesson-content/financial-incident-response.ts`  
**Question ID prefix:** `CT-A08-M31`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 9 |
| Revise | 8 |
| Merge | 7 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six curriculum lessons and all 24 question records were present in the Academy source. The module provides a sound end-to-end financial incident workflow: recognise suspicious financial activity, contact the institution through verified routes, understand transfer recall limitations, handle card/POS incidents, protect remaining funds, and maintain a factual case record.

The main editorial weakness is repetition across Modules 07–10 and 29–30. In particular, “contact the bank promptly,” “use an official channel,” “keep transaction details,” and “do not expect a guaranteed refund” recur in similar forms. The formal assessment should preserve the distinct financial competencies without testing the same generic bank-contact response several times.

All recommendations apply to independent formal-assessment copies only. Academy lesson content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Financial Security Incidents

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L01-Q01 | Keep | A clear definition that establishes the scope of financial incidents: exposure of funds, payment credentials or financial account access. |
| CT-A08-M31-L01-Q02 | Keep — canonical prompt reporting | Appropriate immediate response to an unauthorised debit. Keep this as the canonical general “contact the institution promptly” item; the duplicate in Lesson 3 should merge here. |
| CT-A08-M31-L01-Q03 | Keep | Strong evidence-minimisation rule: retain transaction reference, amount, time and merchant details, never authentication secrets. Distinct from the more detailed transfer trace question in Lesson 3. |
| CT-A08-M31-L01-Q04 | Keep | Important limitation: reporting is necessary but does not guarantee reimbursement. Keep as the canonical recovery-expectations item. |

### Lesson 2 — Responding to Unauthorised Bank Transactions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L02-Q01 | Keep | Good independent-channel verification question. It tests how to locate the genuine bank contact route rather than trusting a number supplied by a caller. |
| CT-A08-M31-L02-Q02 | Keep | Clear OTP refusal and independent follow-up. Retain because it tests an authentication-secret disclosure attempt, not just reporting. |
| CT-A08-M31-L02-Q03 | Keep — canonical transfer recall limitation | Correctly explains that reversal/recall options depend on payment type, timing and institutions involved. The near-identical Lesson 3 recall question should merge here. |
| CT-A08-M31-L02-Q04 | Revise | A complaint reference is useful, but the item is currently simple recall. Make the learner distinguish a case reference from a transaction reference and understand what each is used for. |

**Proposed rewrite — CT-A08-M31-L02-Q04**

After reporting an unauthorised transfer, the bank gives you a complaint reference. You also have the transaction reference from the payment record. Which statement is correct?

A. The complaint reference proves the recipient has returned the money  
B. The transaction reference replaces the need to keep the bank's complaint reference  
C. The complaint reference helps the bank track your case, while the transaction reference identifies the payment record being investigated  
D. Both references are authentication codes that should be sent to anyone who calls

**Correct option:** C  
**Explanation:** A transaction reference identifies a payment or payment attempt; a complaint/case reference identifies the report opened with the institution. Keep both and share them only through verified support or reporting channels when requested. Neither is a password or proof of reimbursement.

### Lesson 3 — Reporting Fraudulent Transfers to Financial Institutions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L03-Q01 | Merge into CT-A08-M31-L01-Q02 | Repeats the immediate instruction to contact the sending institution promptly after a fraudulent transfer. Keep L01-Q02 as the general canonical response; Lesson 3 should focus on evidence and case progression. |
| CT-A08-M31-L03-Q02 | Revise | Useful transfer-tracing details, but the distractors include obvious secrets. Make it test a complete, non-secret payment trace record and exclude speculation or credentials. |
| CT-A08-M31-L03-Q03 | Merge into CT-A08-M31-L02-Q03 | Same recall limitation already covered by the stronger canonical item in Lesson 2. |
| CT-A08-M31-L03-Q04 | Revise | Preserving the invoice/email is useful, but strengthen it to assess suspected payment-instruction manipulation and preservation of the original communication without treating it as proof of sender identity. |

**Proposed rewrite — CT-A08-M31-L03-Q02**

A customer reports that a transfer was sent to a fraudulent beneficiary. Which information is most useful to provide through the bank's verified fraud-reporting channel?

A. The transaction reference, date/time, amount, destination account details shown in the payment record and a concise description of what happened  
B. The customer's PIN, OTP and full online-banking password  
C. A guessed identity of the person who received the money  
D. Only a screenshot with the account balance cropped out and no transaction details

**Correct option:** A  
**Explanation:** A traceable, factual record helps the institution identify the payment and assess available action. Never provide PINs, OTPs, passwords or recovery secrets. Distinguish observed payment details from assumptions about who controls the destination account.

**Proposed rewrite — CT-A08-M31-L03-Q04**

A company discovers that an email thread containing a supplier invoice was altered to show a different beneficiary account. What should the finance team do with the original message and invoice?

A. Delete them because the bank has already been contacted  
B. Edit the email to remove the suspicious account number before saving the only copy  
C. Preserve the original message and attachments in a controlled location, record how the change was discovered, and provide relevant copies through the authorised investigation channel  
D. Forward the invoice to every supplier contact and ask them to identify the sender

**Correct option:** C  
**Explanation:** Original communications may help establish how payment instructions were changed and when. Preserve originals, restrict access and share relevant evidence through authorised channels. An email address or message thread alone does not prove who actually sent or controlled the message.

### Lesson 4 — Responding to Card and POS Fraud

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L04-Q01 | Merge into Module 09 POS amount-discrepancy canonical | The overcharge/amount discrepancy and reporting with transaction evidence are already assessed in the dedicated POS safety module. Keep this source ID as provenance rather than repeating the same POS dispute. |
| CT-A08-M31-L04-Q02 | Merge into Module 09 POS evidence canonical | Receipt, transaction reference, amount and time as POS dispute evidence are covered in Module 09. |
| CT-A08-M31-L04-Q03 | Keep | A distinct card-compromise response: contact the issuer and ask about blocking/freezing the card. Keep this because it tests a protective control rather than POS receipt reconciliation. |
| CT-A08-M31-L04-Q04 | Merge into Module 09 pending/declined POS canonical | A terminal's failed status alongside a debit is a POS transaction-state and duplicate-payment issue already covered in Module 09 and Module 08. |

### Lesson 5 — Protecting Remaining Funds After Suspected Fraud

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L05-Q01 | Revise | The “safe account” scam warning is important but the current distractors make the answer too obvious. Add a credible caller who knows partial transaction details and tests whether the learner will transfer funds or independently verify the warning. |
| CT-A08-M31-L05-Q02 | Merge into Module 30 account-recovery canonical | Securing email and phone channels used for account recovery/authentication is already addressed in Module 30. Retain provenance; Module 31 should focus on financial containment and payment controls. |
| CT-A08-M31-L05-Q03 | Revise | Reviewing new beneficiaries and standing instructions is valuable. Make it a concrete post-compromise control review, including scheduled transfers, saved beneficiaries and linked payment authorisations where the institution supports them. |
| CT-A08-M31-L05-Q04 | Revise | The verified-channel rule repeats Lesson 2. Reframe it as a decision about which protective restriction to request and how to confirm it has taken effect, without promising every institution offers identical controls. |

**Proposed rewrite — CT-A08-M31-L05-Q01**

A caller correctly states the amount and time of a recent debit, then says the bank has opened a fraud case and instructs you to move your remaining balance to a “temporary safe account.” What is the safest response?

A. Transfer the funds because the caller knows the transaction details  
B. Refuse the transfer, end the call and contact the bank using a contact route independently verified from the bank's official app, card or website  
C. Ask the caller to send a different safe-account number  
D. Share an OTP so the caller can place the account under protection

**Correct option:** B  
**Explanation:** Transaction details can be obtained from notifications, compromised accounts or other sources and do not authenticate a caller. Banks do not need customers to transfer funds to a caller-supplied “safe account.” End the interaction and independently contact the institution. Never disclose an OTP or PIN.

**Proposed rewrite — CT-A08-M31-L05-Q03**

After a business account is compromised, the bank confirms that access has been restricted. Before normal payments resume, what should the authorised finance team review?

A. Only the account display name  
B. New or changed beneficiaries, standing instructions, scheduled transfers and saved payment authorisations, then confirm any necessary changes with the bank  
C. Only the most recent successful login location  
D. All supplier records should be deleted without checking which are legitimate

**Correct option:** B  
**Explanation:** An attacker may have added or changed payment routes before access was restricted. Review the payment instructions and authorisations available in the institution's service, verify legitimate records and coordinate with the bank before resuming normal activity.

**Proposed rewrite — CT-A08-M31-L05-Q04**

You suspect that a card and its associated banking access have been exposed. Which request should you make through the issuer's verified channel?

A. Ask the issuer to guarantee that no further loss is possible  
B. Ask an unsolicited caller to block the card  
C. Ask the issuer which immediate controls are available, such as card blocking/replacement and review of affected access, and obtain confirmation of the actions taken  
D. Share the card PIN so the issuer can identify the account

**Correct option:** C  
**Explanation:** Available controls differ by institution and product. Contact the issuer through a verified route, describe the suspected exposure, request appropriate restrictions and replacement guidance, and record the case reference and confirmation. No single control guarantees that every related account or payment route is secure.

### Lesson 6 — Documenting Financial Incidents and Following Up

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M31-L06-Q01 | Revise | A timeline is valuable, but the question should distinguish facts from assumptions and capture the sequence across discovery, transaction, reporting and follow-up. |
| CT-A08-M31-L06-Q02 | Merge into Module 08 evidence-preservation canonical | Preserving original receipts and messages for investigation is already covered by the dedicated payment evidence module. |
| CT-A08-M31-L06-Q03 | Keep | Strong, safety-critical evidence-redaction rule: never share PINs, OTPs or passwords. Keep the item, while ensuring redaction does not destroy relevant non-secret transaction evidence. |
| CT-A08-M31-L06-Q04 | Revise | Correctly says new activity must be reported without waiting for an earlier case to close. Make the response explicitly include urgent containment, a new record and linkage to the existing case. |

**Proposed rewrite — CT-A08-M31-L06-Q01**

A customer is preparing a financial-fraud report. Which incident timeline is most useful to the bank or authorised investigator?

A. A sequence of dated times and events: when the request/message arrived, when the payment was initiated, when it appeared, when it was discovered, when the bank was contacted and the case references, clearly separating observed facts from assumptions  
B. A list of suspected names without dates or supporting records  
C. Only the total amount, with all transaction details deleted  
D. A rewritten version of the messages that removes details the customer considers embarrassing

**Correct option:** A  
**Explanation:** A factual chronology helps reconstruct what happened and when. Record times, transaction identifiers, contact attempts and case references. Label uncertainty rather than presenting assumptions as facts, and preserve original records separately.

**Proposed rewrite — CT-A08-M31-L06-Q04**

A bank is still investigating an earlier fraudulent transfer when you notice a second unauthorised debit. What should you do?

A. Wait for the first complaint to close before reporting anything else  
B. Delete the first complaint and start again next month  
C. Report the new debit promptly through the verified channel, request urgent review of ongoing exposure, preserve its transaction details and ask that it be linked to the existing case where appropriate  
D. Contact the person who received the funds and offer another payment

**Correct option:** C  
**Explanation:** New unauthorised activity may indicate continuing exposure and requires prompt attention. Report it as a new event, provide its own transaction details and ask the institution to connect it to the existing case if appropriate. Do not assume that an open complaint automatically covers later transactions.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| CT-A08-M31-L01-Q02 — prompt reporting of unauthorised debit | CT-A08-M31-L03-Q01 | Repeats the immediate instruction to contact the sending institution after a fraudulent transfer. |
| CT-A08-M31-L02-Q03 — transfer recall limitations | CT-A08-M31-L03-Q03 | Same limitation: recall may be possible but success depends on payment circumstances and institutions. |
| Module 09 POS amount-discrepancy/dispute canonical | CT-A08-M31-L04-Q01 | POS overcharge and supporting dispute evidence belong in the dedicated POS module. |
| Module 09 POS evidence canonical | CT-A08-M31-L04-Q02 | Repeats the receipt/reference/amount/time evidence set for a POS dispute. |
| Module 09 pending/declined POS canonical | CT-A08-M31-L04-Q04 | POS terminal status conflicting with account debit; duplicate-payment risk. |
| Module 30 account-recovery canonical | CT-A08-M31-L05-Q02 | Email and phone recovery/authentication-channel security is assessed in the account compromise module. |
| Module 08 payment evidence-preservation canonical | CT-A08-M31-L06-Q02 | General preservation of original receipts and messages is covered in the payment evidence module. |

The Module 29 provisional merge candidate `CT-A08-M29-L03-Q01` (urgent unauthorised financial activity) is now assigned to this module's financial incident-response scope. Confirm the exact canonical formal-bank item during implementation; this review does not itself modify or publish the formal question bank.

All merged source IDs must remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 31 boundary |
|---|---|---|
| Module 07 — Verify Before You Pay | Supplier/beneficiary changes and payment authorisation | Module 07 prevents fraudulent payments before authorisation; Module 31 responds after suspected financial compromise or loss. |
| Module 08 — Payment Confirmation and Evidence | Pending/failed status, references, evidence and complaints | Module 08 owns transaction-state interpretation and payment proof; Module 31 owns the broader financial incident and case response. |
| Module 09 — POS Transaction Safety in Nigeria | POS discrepancies, receipts, duplicate debits and disputes | Module 09 owns detailed POS terminal decisions; Module 31 focuses on card blocking and wider financial containment. |
| Module 10 — Banking, Transfer and Marketplace Scams | Scam recognition, fake bank support and transfer fraud | Module 10 owns recognising fraud approaches; Module 31 owns the post-incident financial response. |
| Module 29 — First Response to a Security Incident | Incident triage and urgent containment | Module 29 owns the general response framework; Module 31 owns financial-specific actions and limitations. |
| Module 30 — Account and Device Compromise | Compromised email/phone recovery channels | Module 30 owns account/device recovery; Module 31 checks financial payment routes and linked financial exposure. |
| Module 32 — Evidence, Reporting and Recovery | Evidence preservation and reporting | Module 32 owns general digital evidence and recovery; Module 31 records financial transaction evidence and case progression. |

## 5. Technical accuracy and safety notes

1. **Prompt reporting:** Report suspected unauthorised transactions to the sending/issuing institution as soon as practical through a verified official channel. Do not promise that speed guarantees reversal.
2. **Transaction references:** A reference helps identify a payment attempt or record. It does not by itself prove settlement, beneficiary identity, refund or recovery.
3. **Complaint references:** A case reference tracks the institution's complaint or investigation. It is distinct from the transaction reference.
4. **Transfer recall:** Recall, trace, freeze or recovery options depend on payment rail, transaction status, timing, receiving institution, jurisdiction and applicable rules. Do not promise that a completed transfer can always be reversed.
5. **OTP/PIN protection:** Never disclose OTPs, PINs, passwords, CVVs or recovery secrets to callers or people claiming to be bank staff. A caller's knowledge of transaction details does not authenticate them.
6. **Safe-account fraud:** Treat requests to transfer funds to a “safe,” “temporary,” “holding” or “verification” account as highly suspicious. Independently contact the institution; do not use contact details supplied by the caller.
7. **POS and card controls:** A disputed POS amount, pending debit or failed terminal display requires the specific transaction-status and evidence process taught in Module 09. Card blocking/replacement options vary by issuer.
8. **Remaining funds:** Review beneficiaries, scheduled/standing instructions, saved payment methods and authorisations available through the institution. Do not assume every bank exposes identical controls.
9. **Evidence:** Preserve original messages, receipts, invoices and transaction records. Keep a controlled copy and record provenance. Redact authentication secrets before sharing, but do not remove relevant non-secret transaction details.
10. **Facts versus assumptions:** Record what was observed, when it occurred, what the bank confirmed and what remains uncertain. Do not identify a suspected recipient as the perpetrator without evidence.
11. **New activity:** A new debit during an open complaint is a fresh event requiring prompt reporting and containment. Link case references where the institution supports it.
12. **Nigeria context:** Bank complaint routes, transfer recall processes, card controls, timelines and escalation requirements can change and vary by institution and payment channel. Validate exact procedures against current official bank and regulator information before publication. Do not hard-code unverified phone numbers, deadlines or guaranteed outcomes.
13. **No recovery guarantee:** Neither a complaint reference, police report, recall request nor paid recovery intermediary guarantees return of funds. Be alert to secondary recovery scams.
14. **Privacy:** Share only the minimum necessary financial and identity information with verified institutions or authorised investigators. Never send full card credentials or authentication secrets as evidence.

No question currently requires specialist escalation for this editorial review. Institution-specific dispute windows, payment-rail rules, card protections and Nigerian regulatory escalation routes must be verified against current official sources before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply eight rewrites: L02-Q04, L03-Q02, L03-Q04, L05-Q01, L05-Q03, L05-Q04, L06-Q01 and L06-Q04.
- Consolidate the seven source questions listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Incident Response and Recovery**. Optional secondary tags: Financial and Payment Security, Banking, Card Security, POS, Evidence Preservation and Fraud Reporting.
- Keep one primary domain per question for scoring; secondary tags must not double-count the item.
- Keep answer keys server-side; never send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy lesson status does not imply formal assessment approval.

## 7. Final recommendation

**Disposition: 9 keep, 8 revise, 7 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 31 should assess the financial incident lifecycle: identify the incident, report promptly through verified channels, understand the limits of transfer recall, protect cards and remaining funds, preserve transaction evidence, and follow the case without exposing authentication secrets or trusting recovery intermediaries. Detailed POS transaction-state mechanics and generic evidence preservation should remain in their stronger specialist modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 32 — Evidence, Reporting and Recovery.
