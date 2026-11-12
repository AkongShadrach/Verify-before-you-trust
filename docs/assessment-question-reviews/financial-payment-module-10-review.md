# Financial and Payment Security — Module 10 Review

**Module:** Banking, Transfer and Marketplace Scams  
**Source:** `lib/academy/lesson-content/banking-transfer-and-marketplace-scams.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is draft. This review does not approve or publish formal assessment items.

## Executive result

All 24 questions were extracted and reviewed. The module addresses bank impersonation/phishing, OTP theft, fraudulent transfer instructions, beneficiary changes, marketplace off-platform payments, fake delivery fees, screenshot-based payment fraud, overpayment/refund scams and immediate post-transfer response.

The core competencies are valuable, but several scenarios repeat almost verbatim:
- fake bank messages/callers requesting OTPs;
- changed supplier or beneficiary account details;
- payment screenshots without a matching credit;
- urgent requests to bypass verification;
- immediate bank contact after a fraudulent transfer.

**Recommendation:** retain the full competency coverage but rewrite overlapping formal assessment copies to test distinct decisions and contexts. Keep all Academy source content unchanged. Module 10 should focus on recognising and responding to fraud attempts across banking, transfer and marketplace interactions, rather than duplicating the detailed payment-status and POS mechanics already covered in Modules 08–09.

## Review rubric

Each item was checked for one defensible best answer, alignment with the lesson objective, contextual realism, plausible distractors, explanation quality, technical accuracy, and distinction within the module and across Modules 07–09.

## Findings and dispositions

### 1. Bank impersonation and OTP theft — repeated

Related items:
- `CT-A03-M10-L01-Q01`
- `CT-A03-M10-L01-Q02`
- `CT-A03-M10-L06-Q01`

These all centre on a purported bank contact using account-blocking or support language to obtain an OTP or password.

**Disposition**
- Keep `L01-Q01` as the canonical bank-phishing message with a malicious link requesting both password and OTP. Its key competency is independent verification of an account warning.
- Revise `L01-Q02` to focus on the risk created by posting a banking complaint publicly: an unsolicited “support” account uses details from the complaint to build credibility. Test how to identify and report the impersonation without engaging in private messages.
- Keep `L06-Q01` as the canonical voice-call OTP disclosure scenario. Make it clear that the caller's knowledge of account details does not establish identity.

### 2. Payment screenshots and unconfirmed credits — repeated across several lessons

Related items:
- `CT-A03-M10-L01-Q03`
- `CT-A03-M10-L03-Q01`
- `CT-A03-M10-L05-Q02`
- `CT-A03-M10-L06-Q03`

All test that a payer-supplied screenshot or notification is not proof of a credit in the seller's account.

**Disposition**
- Keep `L03-Q01` as the canonical marketplace seller scenario, including the concrete ₦280,000 amount and unpaid platform order.
- Revise `L01-Q03` into a business-account reconciliation decision: the seller sees a transfer notification on the buyer's device, but the receiving account has no matching credit. Test the distinction between evidence controlled by the sender and records controlled by the recipient.
- Revise `L05-Q02` to test an alleged overpayment/refund request, with explicit risk of refunding money never received. Do not repeat the generic “wait for credit” stem.
- Revise `L06-Q03` to test fulfilment controls when a marketplace order remains unconfirmed, including the seller's obligation to follow platform order status and dispute process rather than an informal chat.

### 3. Changed supplier or beneficiary account — repeated heavily

Related items:
- `CT-A03-M10-L02-Q02`
- `CT-A03-M10-L04-Q01`
- `CT-A03-M10-L04-Q02`
- `CT-A03-M10-L06-Q02`

All test independently verifying changed payment instructions through a previously trusted channel, not the same email/chat thread.

**Disposition**
- Keep `L02-Q02` as the canonical supplier bank-detail change with business approval and documentation.
- Keep `L04-Q02` as the distinct beneficiary-name limitation question: a similar name is not proof that the destination belongs to the intended supplier.
- Revise `L04-Q01` to test a compromised email-thread scenario where the supplier's legitimate mailbox may have been accessed by an attacker. The learner must preserve the suspicious message and use the pre-existing contact record, not reply within the same thread.
- Revise `L06-Q02` to test an operational control after independent confirmation: the supplier confirms the change, but the organisation's required maker-checker or authorised beneficiary-update process is not complete. Do not pay until the required controls are satisfied.

### 4. Family impersonation and third-party beneficiary

Item:
- `CT-A03-M10-L02-Q01`

**Disposition:** Keep. This tests a familiar profile, urgency, a request not to call and a third-party account. Strengthen the question to require both independent identity verification and a credible explanation/confirmation of why the third party is the intended recipient. A matching profile photo or identity document supplied in the same chat is not independent proof.

### 5. Beneficiary mismatch and name enquiry

Related items:
- `CT-A03-M10-L02-Q03`
- `CT-A03-M10-L04-Q02`

The first asks what to do when the beneficiary name does not match; the second asks whether a similar name proves ownership.

**Disposition**
- Keep `L02-Q03` as the practical stop-before-authorisation mismatch decision.
- Keep `L04-Q02` as the conceptual limitation question, but avoid making the two stems interchangeable. Use `L02-Q03` for a clear mismatch and `L04-Q02` for a near-match that could falsely reassure a payer.
- Ensure neither item implies that name enquiry is universally available or definitive across all Nigerian payment channels. State “where available” when referring to a bank's displayed beneficiary-name check.

### 6. Marketplace off-platform payment and delivery fee scams

Related items:
- `CT-A03-M10-L03-Q02`
- `CT-A03-M10-L03-Q03`
- `CT-A03-M10-L05-Q01`
- `CT-A03-M10-L05-Q04`

These are related but represent distinct stages of marketplace fraud.

**Disposition**
- Keep `L03-Q02` for a seller attempting to move payment outside the authorised marketplace checkout.
- Keep `L03-Q03` for a fake courier/delivery-release fee that conflicts with the official order record.
- Keep `L05-Q01` for a high-pressure bargain/deposit scam with refusal of inspection and a personal-account payment request.
- Keep `L05-Q04` as a broader safe-fulfilment principle, but make the correct answer more operational: use the platform's approved payment, delivery/collection and dispute process; document handover and retain relevant evidence. Avoid a generic list that could be answered without understanding the scenario.

### 7. Urgency, secrecy and bypassing business approval

Item:
- `CT-A03-M10-L04-Q03`

**Disposition:** Keep. This is a distinct business executive-impersonation scenario. Sharpen it so the learner must distinguish a genuine managerial instruction from a request that bypasses normal approvals. Verify through a trusted separate channel and preserve existing approval controls.

### 8. Post-transfer response and recovery scams — repeated

Related items:
- `CT-A03-M10-L02-Q04`
- `CT-A03-M10-L04-Q04`
- `CT-A03-M10-L06-Q04`

All instruct the learner to contact the bank/payment provider immediately after sending money to a fraudulent destination.

**Disposition**
- Keep `L02-Q04` as the canonical individual response to a transfer made to an impersonator: contact the bank promptly, provide transaction details, ask about tracing/recall options and preserve evidence.
- Revise `L04-Q04` into a business incident-coordination scenario after a fraudulent invoice payment: contact the provider, alert internal finance/security contacts, notify the genuine supplier through verified details and preserve the original invoice/email trail. Do not pay the genuine supplier again without coordinating the incident and accounting consequences.
- Revise `L06-Q04` to focus on recognising and avoiding recovery scammers who promise guaranteed refunds for a fee. It should still direct the victim to the bank through official channels, but the primary competency should be rejecting the recovery scam and preserving evidence.

## Cross-module comparison with Modules 07–09

| Theme | Earlier module coverage | Module 10's distinct focus |
|---|---|---|
| Changed payment instructions | Module 07: supplier change verification, authority and approval | Fraudulent invoices, compromised email threads, family/manager impersonation and marketplace beneficiary changes |
| Payment screenshot | Module 08: screenshot versus receiving-account evidence | Marketplace-specific pressure, order status, overpayment and refund manipulation |
| Pending/failed/POS | Modules 08–09: provider statuses, POS debit/receipt mismatch, reversal and duplicate-payment handling | Do not re-teach POS status mechanics; focus on scammer tactics exploiting payment uncertainty |
| OTP and fake bank support | Modules 08–09: OTP protection during payment tracing and POS interactions | Bank impersonation via phishing, public complaint targeting and account-blocking threats |
| Immediate fraud response | Modules 07–09: provider contact and evidence preservation | Transfer to impersonator, fraudulent invoice coordination and recovery-scam avoidance |
| Beneficiary validation | Module 07: supplier callback and payment controls | Clear versus near-match beneficiary names, third-party account explanations and impersonation contexts |

**Boundary rule:** Module 10 should teach recognition of the scam pattern and safe decision in context. It should not repeat the full mechanics of payment confirmation (Module 08) or POS authorisation/status handling (Module 09).

## Proposed assessment-copy rewrites

These are proposals for independent formal assessment copies only. Academy source files remain unchanged.

### Rewrite A — public complaint targeting (`CT-A03-M10-L01-Q02`)

**Proposed stem:** After you post publicly that a transfer is missing, an account using your bank's logo sends you a direct message, quotes the amount you mentioned and asks for your OTP to “open a trace”. What is the safest response?

**Best-answer direction:** Do not disclose the OTP or continue through the unsolicited account. Report/block the impersonator as appropriate and contact the bank through independently verified support channels.

### Rewrite B — receiving-account reconciliation (`CT-A03-M10-L01-Q03`)

**Proposed stem:** A customer displays a transfer notification on their phone and says a business payment has succeeded. Your receiving account has no matching credit. What should staff do before releasing the goods?

**Best-answer direction:** Keep the goods/order on hold under the business process and verify the payment in the business's own authorised account/provider records; do not treat the sender's notification as proof.

### Rewrite C — compromised supplier email thread (`CT-A03-M10-L04-Q01`)

**Proposed stem:** A supplier's email thread contains a new bank account and a message saying the old account is closed. The message appears in the usual thread, but the change is unexpected. What is the safest verification route?

**Best-answer direction:** Pause payment and contact the supplier using contact information already held in the approved supplier record, then follow the documented beneficiary-change approval process. Do not reply only to the same thread or use a number in the new message.

### Rewrite D — approval after confirmation (`CT-A03-M10-L06-Q02`)

**Proposed stem:** Your supplier independently confirms a new beneficiary account by calling the number in your approved supplier record. Your finance policy still requires a second authorised approver to approve beneficiary changes. What should happen next?

**Best-answer direction:** Record the verification and complete the required second approval and controlled record update before paying the new beneficiary.

### Rewrite E — business response to fraudulent invoice payment (`CT-A03-M10-L04-Q04`)

**Proposed stem:** A business discovers that it paid an invoice to an account controlled by an impersonator. Which response best coordinates the immediate next steps?

**Best-answer direction:** Contact the bank/payment provider promptly with transaction details, alert authorised finance/security leadership, preserve the original invoice and communications, and notify the genuine supplier through established contact details. Do not promise recovery.

### Rewrite F — recovery scam after transfer fraud (`CT-A03-M10-L06-Q04`)

**Proposed stem:** After reporting a fraudulent transfer, you receive a message from someone claiming to be a recovery specialist who guarantees a refund if you pay an upfront “processing fee” and share your bank login. What should you do?

**Best-answer direction:** Do not pay or share credentials. Preserve the message and continue only with the bank/payment provider and relevant authorities through independently verified channels.

## Technical and editorial accuracy notes

1. **Bank identity:** A logo, display name, caller knowledge of transaction details or social-media profile does not authenticate a bank representative.
2. **OTP/password:** Never disclose authentication secrets to callers, social-media accounts, marketplace contacts or recovery agents.
3. **Credential exposure:** If a password is entered on a suspicious page, treat it as exposed. Contact the bank promptly through a verified channel and follow its account-security instructions; review activity and secure linked access.
4. **Changed beneficiary:** A legitimate email account or existing thread may be compromised. Use a contact route established before the change and follow documented authorisation controls.
5. **Name enquiry:** A displayed or similar beneficiary name is a useful signal where available, not definitive proof of account ownership, authority or legitimacy.
6. **Third-party account:** A familiar person's request to pay another person's account needs independent verification of both the request and the intended beneficiary relationship.
7. **Marketplace protections:** Keep payment and dispute handling within the marketplace's authorised workflow where applicable. Ratings, profile history and private chats are not proof of safety.
8. **External payment links:** Do not enter banking credentials or OTPs on links supplied by sellers/couriers. Independently access the official platform.
9. **Overpayment/refund:** Verify actual incoming funds in the receiving account and use an authorised refund process; never refund based solely on a screenshot or notification.
10. **Recovery:** Contacting a bank promptly may create an opportunity to trace, flag or attempt recall, but recovery is not guaranteed. Avoid fixed timelines or promises.
11. **Evidence:** Preserve original messages, invoices, transaction references and relevant records. Do not delete evidence or pay a recovery agent.
12. **Nigeria-specific claims:** Avoid stating that all banks or payment channels provide identical name-enquiry, recall or reversal features. Qualify provider-dependent steps.

## Formal assessment-bank recommendations

- Primary domain: **Financial and Payment Security**.
- Optional secondary tags: bank impersonation, phishing, business email compromise, beneficiary verification, marketplace fraud, transfer scams, incident response, recovery scams.
- Keep source Academy question ID and lesson/version lineage for every independent assessment copy.
- Stable option IDs and answer mappings remain server-side; randomise question and option order server-side.
- Never expose correct-answer keys or option IDs to browser payloads.
- Store immutable question/option snapshots for completed attempts.
- Do not automatically publish on the basis of this review; approval and publication remain separate lifecycle stages.
- Escalate only if a future revision makes jurisdiction-specific claims about bank recall, marketplace liability or regulatory reporting.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 12 |
| Revise assessment copy to remove overlap / sharpen competency | 12 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

These are editorial recommendations for independent formal assessment copies, not publication approvals. No Academy source question was deleted, modified or approved for publication.

## Next step

The **Financial and Payment Security** domain review is complete across Modules 07–10 (96 source questions screened). Proceed to **Identity Protection — Module 11**. Review all 24 questions and compare them against the financial, account-security and social-engineering questions already screened, especially around identity documents, personal-data exposure and impersonation.
