# Module 37 Assessment Question Review — Business Payment Security

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 37 — Business Payment Security  
**Source:** `lib/academy/lesson-content/business-payment-security.ts`  
**Source SHA:** `f1867cc0812df9364b4648d37039357fb689510a`  
**Question ID prefix:** `CT-A09-M37`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 5 |
| Revise | 5 |
| Merge | 14 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 source questions were present. The module covers business payment verification, approval controls, invoice fraud, executive impersonation, supplier bank-detail changes and payment workflow design.

The source is relevant, but many questions repeat already-reviewed material from Module 07 (supplier and payment verification), Module 15 (executive impersonation), and Module 31 (financial incident response). There are also repeated beneficiary-change, invoice-matching and approval-control questions within this module. The formal assessment bank should preserve the distinct control competencies, not repeat the same callback or urgency response in multiple forms.

All recommendations apply to independent formal-assessment copies only. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Payment Verification

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L01-Q01 | Merge into Module 07 invoice-reconciliation canonical | Checking the order, delivery, amount and beneficiary is already covered by the stronger supplier-payment verification workflow. Keep the Module 07 version that distinguishes commercial evidence from beneficiary verification. |
| CT-A09-M37-L01-Q02 | Merge into CT-A03-M07-L03-Q01 | Independent verification of changed supplier bank details is the established Module 07 canonical competency. |
| CT-A09-M37-L01-Q03 | Keep | Three-way matching of purchase authorisation, invoice and independently confirmed receipt is a distinct control. Retain the explicit warning that this does not prove ownership of the beneficiary account. |
| CT-A09-M37-L01-Q04 | Merge into Module 07 urgency/approval-bypass canonical | Pausing when pressured to bypass payment checks is already covered by Module 07's executive impersonation and approval-control items. |

### Lesson 2 — Business Payment Approval Controls

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L02-Q01 | Keep | Separation of payment preparation and approval is a core organisational control and should remain a canonical item in this module. |
| CT-A09-M37-L02-Q02 | Revise | The current checklist is broad and overlaps the invoice verification questions. Reframe it around an approver noticing that the invoice is valid but the payment request's purpose or beneficiary does not match the approved commitment. |
| CT-A09-M37-L02-Q03 | Keep | Payment threshold splitting is a distinct control-evasion behaviour. Retain and make clear that deliberately dividing transactions to evade a limit is not legitimate approval. |
| CT-A09-M37-L02-Q04 | Revise | The current answer combines individual identities, authentication and audit records. Make the scenario test whether an approval is attributable and independently recorded, rather than restating generic account security. |

**Proposed rewrite — CT-A09-M37-L02-Q02**

A finance approver sees an invoice that matches the purchase order and delivery record. However, the payment request directs funds to an account that is not the approved supplier beneficiary. What should the approver do?

A. Approve it because the goods were delivered  
B. Hold the payment and require the beneficiary discrepancy to be resolved through the supplier-change verification and approval process  
C. Ask the preparer to change the supplier record without supporting evidence  
D. Release the payment and investigate the account later

**Correct option:** B  
**Explanation:** Evidence that a purchase occurred does not establish that the requested destination is legitimate. Commercial matching and beneficiary verification are separate controls. A discrepancy must be resolved before release.

**Proposed rewrite — CT-A09-M37-L02-Q04**

A company uses an online banking platform for supplier payments. Which record best demonstrates that a high-value payment received the required independent approval?

A. A shared finance-team password and a message saying “approved”  
B. A screenshot with no identifiable approver or transaction reference  
C. An attributable approval event linked to the specific payment, recorded under the approver's own account in the authorised workflow  
D. A verbal assurance from the employee who prepared the payment

**Correct option:** C  
**Explanation:** The approval record should identify the authorised approver and the specific transaction, and should be retained in the approved system. Shared credentials and detached screenshots weaken attribution and auditability.

### Lesson 3 — Recognising Business Invoice Fraud

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L03-Q01 | Merge into CT-A03-M07-L03-Q01 | A replacement invoice with new bank details is the same changed-beneficiary verification competency already represented in Module 07. |
| CT-A09-M37-L03-Q02 | Keep | A genuine supplier mailbox may be compromised. This is a distinct business-email-compromise signal; a familiar sender address does not authenticate a new instruction. |
| CT-A09-M37-L03-Q03 | Merge into CT-A09-M37-L01-Q03 | Both questions test matching an approved purchase with independently confirmed delivery or service records. Retain the clearer three-way-match item in Lesson 1. |
| CT-A09-M37-L03-Q04 | Merge into Module 31 official financial-incident reporting canonical | Prompt bank contact through an official route and evidence preservation after a fraudulent transfer are already covered in Module 31. |

### Lesson 4 — Executive Impersonation and Payment Fraud

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L04-Q01 | Merge into Module 15 executive-impersonation canonical | Secrecy and pressure to bypass normal approval are already covered in the social-engineering module. |
| CT-A09-M37-L04-Q02 | Merge into Module 15 independent-verification canonical | Verifying an unusual executive request through a previously known contact route is already covered there. |
| CT-A09-M37-L04-Q03 | Revise | Synthetic voice is a useful emerging threat, but the item should test verification of a specific payment instruction rather than merely identify deepfake audio as possible. |
| CT-A09-M37-L04-Q04 | Merge into Module 15 executive-control canonical | Seniority does not exempt a requester from verification and approval controls; this repeats Module 15's executive-impersonation principle. |

**Proposed rewrite — CT-A09-M37-L04-Q03**

A finance officer receives a voice note that sounds like the managing director, instructing an urgent transfer to a new beneficiary. The director's messaging account is also known to the officer. What should happen before any payment is made?

A. Treat the voice note and familiar account as sufficient approval  
B. Transfer a small amount first to test the destination  
C. Independently verify the specific instruction through a previously established contact route and complete the normal beneficiary and approval checks  
D. Ask the sender to repeat the voice note more slowly

**Correct option:** C  
**Explanation:** A familiar voice or account can be imitated or compromised. Verification must establish that the actual payment instruction and beneficiary are authorised, using an independent channel and the organisation's normal controls.

### Lesson 5 — Verifying Supplier Bank Detail Changes

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L05-Q01 | Merge into CT-A03-M07-L03-Q01 | A genuine invoice paired with a fraudulent replacement beneficiary is the same supplier bank-change scenario. |
| CT-A09-M37-L05-Q02 | Merge into CT-A03-M07-L03-Q01 | Using a previously verified supplier contact to validate changed details is already represented by the Module 07 canonical item. |
| CT-A09-M37-L05-Q03 | Revise | The current explanation correctly limits beneficiary-name matching, but the scenario is too abstract. Test what an approver should conclude when the displayed name matches but the independently verified supplier account does not match the proposed destination. |
| CT-A09-M37-L05-Q04 | Merge into CT-A09-M37-L02-Q01 | Separating change entry, independent verification and approval is the same separation-of-duties competency. Retain the general canonical in Lesson 2. |

**Proposed rewrite — CT-A09-M37-L05-Q03**

A bank's beneficiary-name check displays a close match to the supplier's registered name. However, the account number differs from the destination independently confirmed by the supplier's authorised representative. What should the finance approver do?

A. Approve the payment because the displayed name is close  
B. Treat the name check as one signal only, stop the payment and resolve the account-number discrepancy through the organisation's verified change process  
C. Assume the bank has authenticated the supplier's email  
D. Pay a small amount and ask the supplier to confirm receipt

**Correct option:** B  
**Explanation:** A beneficiary-name result does not authenticate the sender or override a conflicting account number. The destination must match the independently confirmed and properly approved supplier details before payment.

### Lesson 6 — Establishing Secure Business Payment Procedures

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M37-L06-Q01 | Revise | The current end-to-end sequence is useful but too broad and overlaps multiple earlier questions. Refocus on post-payment reconciliation: compare bank execution records with the approved payment instruction and investigate discrepancies independently. |
| CT-A09-M37-L06-Q02 | Merge into CT-A09-M37-L02-Q01 | Emergency exceptions must still preserve separation of duties and authorisation. The core control is already represented by the approval canonical; avoid another generic urgency question. |
| CT-A09-M37-L06-Q03 | Keep | Independent reconciliation after payment is distinct from pre-payment approval. Retain the principle that a person other than the preparer should review records where practicable. |
| CT-A09-M37-L06-Q04 | Merge into CT-A03-M07-L03-Q01 | This repeats independent supplier contact, beneficiary validation and separate approval for a bank-detail change. |

**Proposed rewrite — CT-A09-M37-L06-Q01**

After a batch of supplier payments is released, the finance officer's reconciliation shows that one bank debit does not match any approved payment instruction. What is the best next step?

A. Edit the approval register so the amounts appear to match  
B. Ignore the difference if the total batch value is correct  
C. Preserve the bank and approval records, investigate the unmatched debit through the authorised finance-control process and escalate any suspected unauthorised transaction  
D. Ask the payment preparer to approve the debit retrospectively without review

**Correct option:** C  
**Explanation:** Reconciliation should identify differences between executed transactions and approved instructions. Preserve records, investigate the discrepancy independently and escalate suspected unauthorised activity rather than altering evidence or creating retrospective approval.

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| Module 07 invoice-reconciliation canonical | CT-A09-M37-L01-Q01 | Confirming purchase, delivery, amount and beneficiary is already represented in the supplier-payment verification module. |
| CT-A03-M07-L03-Q01 | CT-A09-M37-L01-Q02 | Independent verification of changed supplier bank details. |
| Module 07 urgency/approval-bypass canonical | CT-A09-M37-L01-Q04 | Pressure to bypass normal payment checks. |
| CT-A03-M07-L03-Q01 | CT-A09-M37-L03-Q01 | Replacement invoice with new beneficiary is the same supplier bank-change competency. |
| CT-A09-M37-L01-Q03 | CT-A09-M37-L03-Q03 | Duplicate purchase-order/invoice/delivery matching competency. |
| Module 31 official financial-incident reporting canonical | CT-A09-M37-L03-Q04 | Reporting suspected fraudulent transfer promptly through the bank's official route and preserving evidence. |
| Module 15 executive-impersonation canonical | CT-A09-M37-L04-Q01 | Secrecy and pressure to bypass approval. |
| Module 15 independent-verification canonical | CT-A09-M37-L04-Q02 | Independent verification of a purported executive instruction. |
| Module 15 executive-control canonical | CT-A09-M37-L04-Q04 | Seniority does not exempt payment requests from controls. |
| CT-A03-M07-L03-Q01 | CT-A09-M37-L05-Q01 | Genuine invoice paired with a fraudulent replacement beneficiary. |
| CT-A03-M07-L03-Q01 | CT-A09-M37-L05-Q02 | Use of previously verified supplier contact details. |
| CT-A09-M37-L02-Q01 | CT-A09-M37-L05-Q04 | Separation of bank-detail change entry, verification and approval. |
| CT-A09-M37-L02-Q01 | CT-A09-M37-L06-Q02 | Emergency payment exceptions still require independent authorisation and control. |
| CT-A03-M07-L03-Q01 | CT-A09-M37-L06-Q04 | Repeated supplier change verification, beneficiary validation and separate approval. |

Where a canonical is described by competency rather than a single exact ID, use the strongest already-reviewed item in the named module and record all source IDs. Do not invent canonical IDs. Every merged source ID must remain in provenance; do not delete Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 37 boundary |
|---|---|---|
| Module 07 — Verify Before You Pay | Supplier changes, beneficiary checks, urgency, independent callbacks and payment approval | Module 07 owns general payment-verification decisions and supplier-change callback canonical items. Module 37 should add business-specific segregation, reconciliation and invoice-control competencies. |
| Module 08 — Payment Confirmation and Evidence | Transaction references, receipts, pending/debit status and evidence | Module 08 owns whether funds were actually received or settled. Module 37 owns pre-payment business authorisation and post-payment reconciliation against approved instructions. |
| Module 10 — Banking, Transfer and Marketplace Scams | Bank impersonation, changed beneficiaries and fraudulent transfers | Module 10 owns general consumer/banking scam scenarios. Module 37 owns organisational payment governance and business invoice controls. |
| Module 15 — Impersonation and Fake Support | Executive impersonation, urgent requests and independent verification | Module 15 owns the social-engineering pattern. Module 37 should not repeat the generic “verify the executive” question; it should assess the payment-control workflow that must still be followed. |
| Module 31 — Financial Incident Response | Bank contact, case reporting and evidence after a fraudulent transfer | Module 31 owns incident reporting and response after suspected loss. Module 37 owns prevention and business payment controls before and during payment execution. |
| Module 34 — Business Account Protection | Individual accounts and accountability | Module 34 owns account protection. Module 37 uses individual attributable identities in payment approval records, not generic account-security questions. |
| Module 35 — Business Access Management | Roles, permissions and separation of responsibilities | Module 35 owns access governance. Module 37 applies segregation of duties to financial preparation, beneficiary changes, approval and reconciliation. |

## 5. Technical accuracy and safety notes

1. **Commercial matching:** Purchase orders, invoices and delivery/service records help establish that the business obligation is real. They do not authenticate the beneficiary account.
2. **Beneficiary changes:** Treat a changed account as a high-risk instruction. Use contact information established before the change, verify the representative's authority, follow the documented change process and obtain required independent approval.
3. **Compromised supplier mailbox:** A message from a genuine supplier address or existing email thread can still be fraudulent if the mailbox or session is compromised.
4. **Name enquiry:** A matching or similar beneficiary name is a useful signal where the bank/payment channel provides it. It does not prove that the requester is authorised, the account belongs to the intended supplier or the payment instruction is legitimate.
5. **Separation of duties:** Payment preparation, beneficiary maintenance, approval and reconciliation should be separated according to risk and organisational capacity. Where full separation is impractical, use documented compensating review.
6. **Threshold splitting:** Deliberately dividing a transaction to evade approval limits is a control-evasion warning sign. Legitimate staged payments should be supported by the contract and approved schedule, not designed to defeat controls.
7. **Executive impersonation:** Seniority, urgency, confidentiality, familiar writing style or a familiar voice do not replace independent verification and normal approval. Synthetic audio is one possible impersonation method, not proof that every voice note is fake.
8. **Payment platforms:** Individual identities, suitable authentication, transaction-linked approvals and retained audit records improve accountability. A screenshot or detached chat message is not a substitute for the authorised approval record.
9. **Emergency procedures:** A genuine urgent payment should use a documented exception path with independent verification, authorised approval and retained evidence. Urgency alone does not justify bypassing controls.
10. **Reconciliation:** Compare executed bank/provider records against approved instructions and investigate unmatched, duplicate, altered or unexpected debits. Do not retrospectively alter approval evidence to make records agree.
11. **Fraud response:** If funds may have been diverted, contact the bank/payment provider promptly through an official channel and preserve original records. Tracing or recall may be possible, but recovery is not guaranteed.
12. **Nigeria-specific payment features:** Beneficiary-name checks, recall processes, payment limits, approval capabilities and dispute handling vary by institution and payment rail. Avoid universal claims or guaranteed timeframes.
13. **Evidence and privacy:** Preserve original invoices, messages, approval events and transaction records. Share only the information necessary with authorised finance, security, banking or investigative contacts.
14. **Supplier master data:** Changes should be attributable, supported by verification evidence, approved by an authorised person and recorded with an effective date and audit trail.
15. **Legal and regulatory claims:** Do not state universal retention, liability or reporting deadlines without checking the applicable law, regulator and payment provider's current requirements.

No question requires specialist escalation for this editorial review. Provider-specific payment features and jurisdictional legal claims should be checked against current official sources if introduced into final published wording.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply five rewrites: L02-Q02, L02-Q04, L04-Q03, L05-Q03 and L06-Q01.
- Consolidate the 14 source items listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Financial and Payment Security, Supplier Verification, Invoice Fraud, Business Email Compromise, Payment Approval, Separation of Duties, Executive Impersonation, Reconciliation and Incident Response.
- Use one primary domain per question for scoring; secondary tags must not double-count an item.
- Keep correct answers server-side; never expose correct option IDs in browser payloads.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 5 keep, 5 revise, 14 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 37 should own the business-specific financial-control layer: commercial matching, independent payment approval, threshold-evasion detection, compromised supplier communications, attributable approval records and post-payment reconciliation. Generic supplier callbacks and beneficiary changes belong in Module 07; executive impersonation belongs in Module 15; post-transfer reporting belongs in Module 31. This keeps the assessment focused on distinct business controls rather than repeating familiar scam warnings.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 38 — Business Incident Response.
