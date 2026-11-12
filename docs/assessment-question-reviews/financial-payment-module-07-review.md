# Financial and Payment Security — Module 07 Review

**Module:** Verify Before You Pay  
**Source:** `lib/academy/lesson-content/verify-before-you-pay.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is draft. This review does not approve or publish formal assessment items.

## Executive result

All 24 questions were extracted and editorially reviewed. The module teaches an important and coherent payment-verification workflow, but the six-lesson question set repeats several core scenarios too frequently. The strongest recurring pattern is the supplier bank-account change: independently verify through a previously trusted contact, confirm authority, document approval, and do not let urgency bypass controls.

**Recommendation:** retain the full learning coverage, but do not copy all 24 questions unchanged into the formal assessment bank. Keep the clearest items as canonical representatives and revise overlapping copies so they test distinct decisions. The independent assessment copy should retain source IDs and version lineage. The Academy source must remain unchanged.

## Review rubric

Each item was assessed for:
- a clear, single best answer;
- alignment with the lesson's intended competency;
- realistic and sufficiently specific context;
- plausible distractors that test judgement rather than obvious elimination;
- explanation that teaches the reason and any important limitation;
- distinction from other questions in this module and the wider bank;
- technical and operational accuracy.

## Findings and dispositions

### 1. Changed supplier bank details — heavy repetition

Related items:
- `CT-A03-M07-L01-Q01`
- `CT-A03-M07-L03-Q01`
- `CT-A03-M07-L05-Q02`
- `CT-A03-M07-L06-Q02`

These all test the same basic response: do not trust the email thread or new invoice; independently reconfirm the new destination. The lesson-specific variants are too close for four separate formal assessment slots.

**Disposition**
- Keep `L03-Q01` as the canonical independent-callback item because it explicitly tests use of an established trusted record and an authorised representative.
- Revise `L01-Q01` into an invoice/payment reconciliation problem: the invoice and purchase order match, but the beneficiary account differs from the approved vendor master record. Ask which control must stop payment.
- Revise `L05-Q02` into a payment-control sequencing question about maker-checker approval and controlled beneficiary-record updates after independent confirmation.
- Revise `L06-Q02` into a post-verification decision: the supplier has independently confirmed the change, but the organisation's second approval is still missing. The correct decision is to pause until the required approval is complete.

### 2. Name enquiry is not proof of legitimacy — repeated almost verbatim

Related items:
- `CT-A03-M07-L01-Q03`
- `CT-A03-M07-L02-Q01`
- `CT-A03-M07-L06-Q02`

All three explain that a matching beneficiary name is a useful check but does not prove the requester's authority, payment purpose, or legitimacy of the transaction.

**Disposition**
- Keep `L02-Q01` as the canonical interpretation-of-name-enquiry question.
- Revise `L01-Q03` to test a different limit: a correctly displayed beneficiary name may still belong to an unrelated third party or money mule. The learner must verify the relationship between requester, intended recipient and destination.
- Revise `L06-Q02` to test a mismatch between the independently confirmed supplier account and the account displayed at final authorisation. The learner must stop rather than rely on a matching name alone.

### 3. Emergency request from a relative — repeated scenario

Related items:
- `CT-A03-M07-L01-Q02`
- `CT-A03-M07-L05-Q03`

Both use a familiar or unfamiliar messaging identity, urgent request for money, a third-party destination, and discouragement of a call.

**Disposition**
- Keep `L01-Q02` as the personal/family impersonation canonical item.
- Revise `L05-Q03` to a different social-engineering decision: a caller claiming to be a hospital administrator asks the learner to disclose a banking OTP to “confirm” a relative's emergency payment. Test refusal to disclose authentication secrets and independent contact with the hospital/family, not simply callback verification.

### 4. Independent verification channel — related but separable

Related items:
- `CT-A03-M07-L03-Q01`
- `CT-A03-M07-L04-Q01`
- `CT-A03-M07-L04-Q03`

These test use of contact details not supplied by the suspicious request. The first is specifically a supplier callback; the second is general link/phone verification; the third is a school fee account change.

**Disposition**
- Keep `L03-Q01` for supplier account-change verification.
- Keep `L04-Q01` for the broader anti-phishing principle: do not use the phone number or link embedded in the payment request; independently locate the organisation's official contact route.
- Revise `L04-Q03` to test what evidence a parent should compare after reaching the school through its established office channel: current fee notice, approved collection account and student/payment reference. This adds a reconciliation skill rather than repeating the callback instruction.

### 5. Business authorisation and separation of duties

Related items:
- `CT-A03-M07-L02-Q04`
- `CT-A03-M07-L03-Q02`
- `CT-A03-M07-L05-Q04`

These have distinct competencies and should remain distinct if the stems and distractors are sharpened:
- `L02-Q04`: why independent approval prevents a single compromised channel/person from redirecting funds;
- `L03-Q02`: identity is not the same as authority; the person reached must be authorised to change beneficiary instructions;
- `L05-Q04`: operational design combining callback, documented change approval, a second reviewer and audit trail.

**Disposition:** Keep all three with light editorial refinement. Avoid making all correct answers simply repeat “independent verification and dual approval”; each should target its stated control.

### 6. Fraud response and evidence preservation

Related items:
- `CT-A03-M07-L03-Q04`
- `CT-A03-M07-L04-Q04`

Both involve a suspected fraudulent payment. One asks for business-side response to a potentially diverted supplier payment; the other asks what an individual should do after paying a fraudulent request.

**Disposition**
- Keep `L04-Q04` as the immediate individual response: contact the bank/payment provider through its official channel and preserve transaction evidence.
- Revise `L03-Q04` to a business incident-coordination decision: preserve original invoice and communications, alert internal finance/security contacts, notify the genuine supplier through verified details, and contact the bank promptly if funds moved. Do not imply that recovery is guaranteed.

### 7. Urgency, secrecy and bypassing approval

Related items:
- `CT-A03-M07-L05-Q01`
- `CT-A03-M07-L05-Q02`
- `CT-A03-M07-L05-Q03`
- `CT-A03-M07-L06-Q03`

The module appropriately reinforces resistance to pressure, but several items resolve to the same “pause and independently verify” answer.

**Disposition**
- Keep `L05-Q01` for executive impersonation and the refusal to bypass the callback/approval process.
- Treat `L05-Q02` under the changed-beneficiary cluster above.
- Treat `L05-Q03` under the family-emergency cluster above.
- Keep `L06-Q03` as the canonical incomplete-evidence / pause decision, but improve distractors so they represent plausible operational mistakes rather than obviously reckless actions.

## Additional items to retain with light refinement

- `CT-A03-M07-L02-Q02`: changed school-fee destination; useful consumer/institutional payment context. Make the school verification route and authorised collection arrangement explicit.
- `CT-A03-M07-L02-Q03`: near-match beneficiary name; useful for detecting destination discrepancies. Keep.
- `CT-A03-M07-L03-Q03`: rent-account change from an unfamiliar number; distinct tenancy context. Keep.
- `CT-A03-M07-L04-Q02`: email domain authentication does not prove a specific payment request was authorised. Keep; technically sound as a limitation statement.
- `CT-A03-M07-L06-Q01`: broad synthesis of purpose, requester, beneficiary, amount and route. Keep as a capstone/synthesis item, not as a routine item alongside multiple near-identical component questions.
- `CT-A03-M07-L06-Q04`: pay/pause/refuse framework. Keep as a distinct decision-framework item, though its distractors can be made more realistic.

## Proposed assessment-copy rewrites

These are editorial proposals for the independent formal assessment copy only. They do not change the Academy source.

### Rewrite A — invoice reconciliation (`CT-A03-M07-L01-Q01`)

**Proposed stem:** A finance officer checks a supplier invoice against an approved purchase order. The supplier, goods and amount match, but the account number on the invoice differs from the beneficiary in the organisation's approved supplier record. What should happen next?

**Best-answer direction:** Hold the payment and verify the beneficiary change through the supplier's previously established contact and the organisation's change-control process before updating records or paying.

### Rewrite B — payment control sequence (`CT-A03-M07-L05-Q02`)

**Proposed stem:** A supplier's authorised representative has confirmed a new account through a previously verified callback. The organisation's policy also requires a second finance approver to authorise beneficiary-record changes. What is the correct next step?

**Best-answer direction:** Record the confirmation, submit the change through the controlled approval workflow, and do not use the new destination until the required second approval is complete.

### Rewrite C — money-mule / third-party destination (`CT-A03-M07-L01-Q03`)

**Proposed stem:** A payment app displays the exact name supplied in a message, but the requester says the money must be sent to an account belonging to someone who is not named in the invoice or agreement. What should the payer establish before proceeding?

**Best-answer direction:** Independently verify why that third party is the authorised beneficiary and confirm the arrangement with the genuine organisation/person; a matching account name does not establish that relationship.

### Rewrite D — OTP disclosure in an emergency pretext (`CT-A03-M07-L05-Q03`)

**Proposed stem:** A caller claiming to be from a hospital says a relative's treatment payment is pending and asks you to read out the OTP sent by your bank to “confirm the transfer”. What is the safest response?

**Best-answer direction:** Do not disclose the OTP. Contact the hospital and relative using independently obtained contact details and make any payment only through a verified official channel.

### Rewrite E — school-fee reconciliation (`CT-A03-M07-L04-Q03`)

**Proposed stem:** A parent independently calls the school's published office number and confirms that fees are due. The WhatsApp message, however, gives a personal account that differs from the account on the school's current official fee notice. What should the parent do?

**Best-answer direction:** Do not pay the personal account; ask the authorised school office to resolve the discrepancy and confirm the approved collection destination and payment reference in an official channel.

### Rewrite F — business incident coordination (`CT-A03-M07-L03-Q04`)

**Proposed stem:** A business discovers that an employee may have paid a fraudulent replacement invoice. Which response best coordinates containment and investigation?

**Best-answer direction:** Preserve the original invoice and message trail, alert the internal finance/security response contacts, notify the genuine supplier through established details, and contact the bank/payment provider promptly with the transaction reference.

## Technical and editorial accuracy notes

1. **Name enquiry:** Correctly described as a beneficiary-detail check, not proof of authority, honesty, ownership by the intended person, or legitimacy of the request.
2. **Email authentication:** Domain authentication can support message-origin assessment but does not prove that a mailbox was uncompromised or that a particular payment instruction was authorised by the account owner.
3. **Test transfers:** A small “test” payment is not a safe substitute for verifying a new beneficiary; it can still be lost and can create false confidence.
4. **Independent callback:** Use contact information established before the suspicious change. A number printed only on the new invoice or supplied in the same message is not independent.
5. **Authority:** Verify not only the identity of the person reached but also their authority to approve the beneficiary change.
6. **Incident response:** Contact the bank/payment provider promptly through official channels; intervention or recovery may be possible but must never be promised.
7. **Authentication secrets:** OTPs, PINs, passwords and recovery phrases must not be disclosed to callers or payment requesters.
8. **Nigeria-specific wording:** Name enquiry/recipient confirmation availability and presentation can vary by bank, channel and payment rail. Wording should say “where available” and avoid implying that every transfer channel offers identical checks.

## Formal assessment-bank recommendations

- Retain source lineage for every independent assessment copy: source question ID, lesson ID/version, review disposition, revision/version and reviewer record.
- Keep one primary domain: **Financial and Payment Security**. Optional secondary tags may include social engineering, identity verification, incident response and organisational controls, but scoring should use the primary domain only.
- Use the canonical items to represent distinct competencies, not simply one item per lesson.
- Apply option-order randomisation server-side while preserving stable option IDs and answer mapping.
- Keep answer keys server-side; do not expose correct option IDs in browser payloads.
- Do not publish these items automatically. Editorial review is a recommendation, not formal approval.
- Escalate only if a later specialist review identifies a disputed payment-rail, legal/regulatory or recovery claim.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 11 |
| Revise assessment copy to remove overlap / sharpen competency | 13 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

The dispositions above are editorial recommendations for the formal assessment copies. No source question was deleted, changed or approved for publication.

## Next step

Proceed to **Module 08 — Financial and Payment Security**, extract and review all 24 source questions, then compare its candidates against this module to catch cross-module duplication before formal-bank import.
