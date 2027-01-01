# CybaKong Knowledge Center Audit — Business Incident Response

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Nine published production Knowledge Center records inspected using read-only SQL.  
**Disposition:** All nine are covered by existing Academy lessons; map only. No new lesson or runtime expansion is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `business-incident-response-explained` | M38 L01 | M38 L02–L06 | Covered — map only |
| `business-account-compromise-incident` | M38 L02/L03 | M38 L01; M34 account protection | Covered — map only |
| `business-account-compromise-response` | M38 L02/L03 | M38 L01/L06; M34 account protection | Covered — map only |
| `business-data-exposure-incident` | M38 L04 | M38 L01/L03; M40 evidence and improvement | Covered — map only |
| `business-lost-stolen-device-incident` | M38 L05 | M21 L01–L06; M38 L01 | Covered — map only |
| `business-malware-ransomware-incident` | M38 L05 | M39 L04; M38 L01/L03 | Covered — map only |
| `business-payment-incident-response` | M38 L06 | M37 L01–L05; M38 L01/L02 | Covered — map only |
| `business-suspicious-payment-incident` | M38 L06 | M37 L01–L05; M38 L01 | Covered — map only |
| `business-incident-escalation` | M38 L01/L06 | M38 L02–L05 | Covered — map only |

## Source-body comparison

### Business incident response framework — `business-incident-response-explained` (2,862 characters)

The source introduces incident recognition, a response lifecycle, stopping unsafe activity, verification, containment, evidence preservation, escalation, recovery and post-incident review. Its SME-friendly premise is that a small organisation can begin with named responsibilities and a simple process.

M38 L01 is the direct destination. It teaches incident classification, impact and urgency, roles and authority, trusted reporting routes, triage, authorised containment, evidence handling, investigation, recovery, communications, escalation and lessons learned. The Academy includes a Lagos trading-company scenario involving multiple suspicious sign-ins and a supplier payment-change message. The source is a concise summary of the existing lesson, not a missing objective.

### Business account compromise — `business-account-compromise-incident` (2,436 characters) and `business-account-compromise-response` (4,366 characters)

Both sources address suspicious sign-ins, MFA and recovery changes, unfamiliar devices, connected applications, account containment, related accounts, evidence and escalation. The longer response article adds a practical first-response sequence, payment impact, high-impact escalation triggers and clear internal responsibilities.

M38 L02 directly covers account compromise indicators, identity/privilege assessment, trusted coordination, session and token revocation, recovery/MFA changes, persistence through inbox rules and application grants, connected services, evidence and financial impact. M38 L03 provides the deeper investigation sequence: scope, evidence, timeline, identity/device/application correlation, actions performed, persistence, data exposure and impact. M34 supports preventive business account controls. These two sources are overlapping summaries of the same M38 pathway; retain both source records as references, but do not create duplicate Academy lessons.

### Business data exposure — `business-data-exposure-incident` (2,027 characters)

The source covers recognition, information classification, exposure path and time window, containment without destroying evidence, access assessment, affected people, legal/contractual assessment, escalation and controlled communication.

M38 L04 directly addresses these objectives in greater depth: data categories and sensitivity, exposure path, permission containment, audit evidence, access/download uncertainty, affected people, privacy/legal assessment and communication. M38 L01 supplies incident coordination; M38 L03 supplies investigation and evidence practices; M40 supports evidence retention and post-incident improvement. The source's warning not to assume notification obligations are identical across incidents is preserved by the Academy's requirement for qualified assessment rather than invented blanket rules.

### Lost or stolen business device — `business-lost-stolen-device-incident` (1,890 characters)

The source asks organisations to report the loss, identify what the device could access, use approved device controls, review sessions and authentication/recovery methods, and document the incident.

M38 L05 directly combines lost-device and malware response for the business context. It covers device identity and assignment, encryption limitations, business data and session exposure, approved lock/locate/wipe decisions, session and token revocation, safe credential reset, evidence and connected-service assessment. M21 L01–L06 supplies the underlying personal/device security sequence. The business-specific accountability and impact are retained in M38, so a duplicate lesson is unnecessary.

### Malware and ransomware — `business-malware-ransomware-incident` (2,282 characters)

The source teaches warning signs, prompt reporting, avoiding improvised deletion/reinstallation, authorised isolation, evidence preservation, backup assessment, recovery limits and professional support.

M38 L05 directly covers malware symptoms, reporting, controlled isolation, avoiding unapproved cleanup tools or removable media, assessing spread to shared systems, preserving endpoint/identity/network evidence and coordinating recovery. M39 L04 provides the separate business recovery/backup objective. The source's caution that ransom payment does not guarantee recovery and requires appropriate professional/legal assessment is consistent with the existing response and recovery separation. No additional malware lesson is justified from this source.

### Business payment incidents — `business-payment-incident-response` (3,349 characters) and `business-suspicious-payment-incident` (1,988 characters)

Both sources cover stopping pending suspicious payments, contacting the financial provider through an independently verified route, preserving transaction and communication evidence, reviewing related accounts and payments, and escalating internally. The longer article adds a review of the failed process and controls; the shorter source gives a compact supplier-bank-change example.

M38 L06 directly covers payment incident types, immediate facts, verified bank/provider contact, case references, secondary recovery scams, payment-pathway containment, approval-chain investigation, evidence and escalation. M37 L01–L05 teaches the preventive controls: business obligation and invoice verification, beneficiary changes, approvals, supplier verification and executive impersonation. M38 L02 supports investigation where a compromised business identity initiated the payment. The two sources overlap materially and should map to the same M38 response lesson, with M37 retained as prevention/support. Do not create two separate payment-incident lessons.

### Business incident escalation — `business-incident-escalation` (2,132 characters)

The source identifies high-impact triggers (financial loss, privileged accounts, sensitive information, multiple accounts/devices, malware/ransomware, disruption and lost devices), uncertainty, internal contacts and possible external assistance.

M38 L01 already teaches impact/urgency, roles, authority and escalation. M38 L06 applies escalation to payment incidents, while L02–L05 provide the relevant account, investigation, data and device-specific contexts. The Academy appropriately distinguishes the decision to escalate from the technical response itself. No standalone escalation lesson is needed.

## Academy content and assessment validation

- Reviewed the six M38 lesson records in `lib/academy/lesson-content/business-incident-response.ts`.
- Checked supporting M37 business-payment content and M21 device-security coverage.
- Confirmed M38 is exported, imported and included in the Academy lesson resolver; supporting modules are likewise registered.
- M38's six records each use the shared lesson builder, which constructs four knowledge-check questions per lesson (24 total). The lesson sequence separates the general response framework, account compromise, investigation, data exposure, device/malware incidents and payment incidents.
- The source overlaps are handled through mapping rather than lesson proliferation. M38's scenario-led structure and decision checks remain the learner-facing curriculum.

## Editorial decision

All nine sources are **covered — map only**. Preserve M38's six distinct incident-response decisions. Do not split the duplicate account-compromise or payment-incident source pairs into additional lessons. Keep preventive controls in M34/M37, device handling in M21, and business recovery in M39. This keeps the business learning path concise while retaining the response distinctions that matter.

**Result:** Nine sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
