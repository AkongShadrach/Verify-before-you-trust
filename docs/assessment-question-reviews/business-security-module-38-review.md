# Module 38 Assessment Question Review — Business Incident Response

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 38 — Business Incident Response  
**Source:** `lib/academy/lesson-content/business-incident-response.ts`  
**Source SHA:** `07f60db8441a63d8d192e91eac50017cb83aa0c2`  
**Question ID prefix:** `CT-A09-M38`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 6 |
| Revise | 5 |
| Merge | 13 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lessons and all 24 source questions were present. The module spans incident triage, business mailbox compromise, technical investigation, data exposure, lost devices, malware and financial incidents.

This module substantially overlaps Modules 29–32 (general incident response, account/device compromise, financial incident response, evidence/reporting/recovery), Module 21 (lost devices), Module 30 (sessions/tokens and persistence), and Module 37 (business payment controls). The formal assessment should preserve the business-specific investigative and governance competencies while avoiding repeated generic incident definitions, containment steps, evidence-handling basics and bank-reporting advice.

All recommendations apply to independent formal-assessment copies only. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Incident Response

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L01-Q01 | Merge into Module 29 incident-recognition canonical | Reporting a credible suspicious sign-in before confirming a breach is already covered by the general incident-identification and reporting competency. |
| CT-A09-M38-L01-Q02 | Merge into Module 29 initial-triage canonical | Recording what happened, when, affected assets, known impact and actions taken is the established incident-triage skill. |
| CT-A09-M38-L01-Q03 | Merge into CT-A08-M30-L01-Q04 / Module 30 containment-persistence canonical | Revoking sessions and restricting a compromised account overlap the stronger account-compromise response and persistence checklist. |
| CT-A09-M38-L01-Q04 | Merge into Module 32 evidence-preservation canonical | Preserving original messages, logs and action records is already assessed in the evidence/reporting module. |

### Lesson 2 — Responding to Business Account Compromise

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L02-Q01 | Keep | Strong business-mailbox compromise scenario combining unfamiliar successful access, an unauthorised forwarding rule and a disputed supplier message. It tests correlation of multiple indicators rather than treating one alert as proof. |
| CT-A09-M38-L02-Q02 | Merge into CT-A08-M30-L01-Q04 | Password reset alone may leave sessions, tokens, app passwords or forwarding persistence. Module 30 already owns this technical checklist. |
| CT-A09-M38-L02-Q03 | Revise | The clean-device principle is sound but generic. Make the scenario test how responders safely regain administrative control when the affected administrator's normal workstation may be monitored or compromised. |
| CT-A09-M38-L02-Q04 | Revise | The independently verified supplier-contact step repeats Module 07/37. Reframe it as a coordinated business response that warns the supplier, identifies affected instructions and prevents duplicate or replacement payment while preserving the mailbox evidence. |

**Proposed rewrite — CT-A09-M38-L02-Q03**

The only administrator for a compromised cloud mailbox normally signs in from a workstation that may also be infected. Which approach best reduces the risk of exposing the recovery process to the attacker?

A. Use the same workstation and keep the suspicious session open  
B. Use a trusted clean device and a separately verified administrative route, following the organisation's containment procedure  
C. Follow the recovery link in the suspicious mailbox  
D. Ask the suspected attacker to confirm which administrator account is safe

**Correct option:** B  
**Explanation:** If the usual workstation may be compromised, responders should not assume it is safe for password resets or privileged actions. Use a trusted clean device and independently verified administrator access, and follow the incident team's approved containment procedure.

**Proposed rewrite — CT-A09-M38-L02-Q04**

A compromised finance mailbox may have sent several supplier messages requesting changes to payment instructions. What should the incident coordinator do after securing a trusted communication route?

A. Warn affected suppliers through previously verified contacts, identify the messages and payment instructions in scope, coordinate with finance to pause unverified changes, and preserve the original mailbox evidence  
B. Delete the mailbox immediately and assume all suppliers have seen the warning  
C. Send a replacement bank account to every supplier  
D. Wait for suppliers to report losses before taking action

**Correct option:** A  
**Explanation:** Business email compromise can affect multiple counterparties and payment instructions. A coordinated response identifies the scope, warns affected suppliers through trusted channels, pauses unverified changes and preserves original evidence. Do not assume that a password reset or one warning message resolves every exposure.

### Lesson 3 — Investigating Business Account Compromise

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L03-Q01 | Keep | Distinct technical investigation competency: correlate identity, API-token and database records to determine the scope of privileged access. |
| CT-A09-M38-L03-Q02 | Merge into Module 32 evidence-integrity/provenance canonical | Preserving original logs and recording collection/handling provenance is already covered by the evidence module. |
| CT-A09-M38-L03-Q03 | Keep | Strong uncertainty discipline: database access is evidenced, but export is not established. Do not infer either no exposure or confirmed theft. |
| CT-A09-M38-L03-Q04 | Keep | Retaining original timestamps/time zones and documenting normalisation is a distinct cross-system investigation skill, not merely generic evidence preservation. |

### Lesson 4 — Responding to Business Data Exposure

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L04-Q01 | Keep | Distinguishes existence of a public access route from proof that files were viewed or downloaded. Important business exposure assessment. |
| CT-A09-M38-L04-Q02 | Keep | Distinct containment-versus-evidence decision: disable public access while preserving the original sharing configuration and access logs. |
| CT-A09-M38-L04-Q03 | Revise | The current item is a generic referral to legal/privacy/compliance. Make it test the incident team's immediate responsibility to preserve facts and escalate promptly without independently declaring legal notification outcomes. |
| CT-A09-M38-L04-Q04 | Merge into CT-A09-M38-L03-Q03 | Both questions test incomplete logging and the need to document that access/export cannot be established. Keep the more concrete database-investigation question in Lesson 3. |

**Proposed rewrite — CT-A09-M38-L04-Q03**

A cloud folder containing employee and client information was publicly accessible for an unknown period. What should the incident coordinator do about possible notification obligations?

A. Announce that every affected person must be notified immediately, without assessing the facts  
B. Decide alone that no notification is required because downloads are unconfirmed  
C. Preserve the exposure facts and timeline, restrict access, and promptly refer the incident to the organisation's authorised privacy/legal/compliance leads to assess applicable duties  
D. Delete the folder and logs before anyone else reviews them

**Correct option:** C  
**Explanation:** Notification duties depend on the data, affected people, risk, jurisdiction, contracts and applicable time limits. The incident coordinator should preserve facts, contain exposure and escalate promptly to authorised privacy/legal/compliance decision-makers rather than making unsupported legal conclusions.

### Lesson 5 — Responding to Lost Devices and Malware Incidents

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L05-Q01 | Merge into Module 21 lost-device canonical | Reporting a missing encrypted laptop and assessing stored data, sessions and connected access are already covered by the lost/stolen-device module. |
| CT-A09-M38-L05-Q02 | Revise | The current instruction to follow isolation guidance and contact responders is generic and overlaps Module 29. Use a business operations scenario to test coordinated isolation of an affected endpoint while avoiding indiscriminate shutdown of unrelated critical systems. |
| CT-A09-M38-L05-Q03 | Merge into Module 29 ransomware/evidence-preservation canonical | Avoiding reboot or wipe before responder guidance is already covered in the general incident-response module. |
| CT-A09-M38-L05-Q04 | Merge into CT-A08-M30-L01-Q04 | Reviewing sessions, tokens, credentials and connected services after endpoint loss/compromise is the Module 30 persistence checklist. |

**Proposed rewrite — CT-A09-M38-L05-Q02**

Ransomware is detected on one workstation used by the finance team. The same network also supports a separate production system. What should the business incident coordinator prioritise?

A. Disconnect every business system without assessing operational and safety consequences  
B. Coordinate prompt isolation of the affected workstation under the incident plan, alert technical and business owners, and assess connected systems before taking wider containment actions  
C. Keep the affected workstation online so staff can finish their work  
D. Restore all finance files from the most recent backup before responders assess the incident

**Correct option:** B  
**Explanation:** Containment should limit spread while accounting for business continuity and safety. Isolate the affected endpoint using the organisation's approved procedure, alert the response team and system owners, and assess dependencies before extending isolation or beginning restoration. Backup and recovery decisions belong to the controlled recovery process.

### Lesson 6 — Business Payment Incidents and Escalation

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M38-L06-Q01 | Merge into Module 31 official bank-reporting canonical | Prompt contact with the bank through a verified official channel after an unfamiliar transfer is already covered in financial incident response. |
| CT-A09-M38-L06-Q02 | Merge into Module 31 safe-account/secondary-fraud canonical | Refusing an unsolicited safe-account instruction and contacting the bank independently is already covered. |
| CT-A09-M38-L06-Q03 | Merge into Module 31 financial-evidence canonical | Preserving transaction records, original messages, approval history and timestamps is already covered in the financial incident module. |
| CT-A09-M38-L06-Q04 | Revise | Investigating the instruction path is useful, but the current question overlaps generic business-email-compromise detection. Reframe it around post-incident control improvement and testing whether remediation actually prevents a repeat payment diversion. |

**Proposed rewrite — CT-A09-M38-L06-Q04**

A business investigation finds that an attacker used a compromised mailbox to request a supplier bank-detail change, and the payment workflow accepted it without an independent callback. Which corrective action best addresses the control failure?

A. Remind staff to be more careful but leave the payment workflow unchanged  
B. Delete the compromised mailbox and close the investigation  
C. Require a documented independent verification and separate approval for beneficiary changes, then test the revised workflow with a controlled scenario and retain the result  
D. Allow the supplier to approve changes to its own beneficiary record

**Correct option:** C  
**Explanation:** Corrective action should address the failed control, assign ownership and be tested for effectiveness. Awareness reminders alone do not repair a workflow that permits one compromised communication channel to change payment details without independent verification.

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| Module 29 incident-recognition canonical | CT-A09-M38-L01-Q01 | Reporting credible indicators before a breach is confirmed. |
| Module 29 initial-triage canonical | CT-A09-M38-L01-Q02 | Initial factual incident record and scope/impact triage. |
| CT-A08-M30-L01-Q04 | CT-A09-M38-L01-Q03 | Account containment and persistence review. |
| Module 32 evidence-preservation canonical | CT-A09-M38-L01-Q04 | Preservation of original messages, logs and action records. |
| CT-A08-M30-L01-Q04 | CT-A09-M38-L02-Q02 | Password reset does not necessarily revoke sessions, tokens or persistence. |
| Module 32 evidence-integrity/provenance canonical | CT-A09-M38-L03-Q02 | Original log preservation and collection provenance. |
| CT-A09-M38-L03-Q03 | CT-A09-M38-L04-Q04 | Duplicate uncertainty about whether incomplete logs establish data export/download. |
| Module 21 lost-device canonical | CT-A09-M38-L05-Q01 | Missing encrypted laptop still requires a lost-device risk assessment. |
| Module 29 ransomware/evidence-preservation canonical | CT-A09-M38-L05-Q03 | Do not reboot or wipe a suspected infected device without responder guidance. |
| CT-A08-M30-L01-Q04 | CT-A09-M38-L05-Q04 | Review connected sessions, tokens, credentials and services. |
| Module 31 official bank-reporting canonical | CT-A09-M38-L06-Q01 | Prompt bank contact after an unfamiliar business transfer. |
| Module 31 safe-account/secondary-fraud canonical | CT-A09-M38-L06-Q02 | Refuse an unsolicited safe-account transfer instruction. |
| Module 31 financial-evidence canonical | CT-A09-M38-L06-Q03 | Preserve transaction, message and approval evidence. |

Where a canonical is described by competency rather than a single exact ID, use the strongest already-reviewed item in the named module and record all source IDs. Do not invent canonical IDs. Every merged source ID must remain in provenance; do not delete Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 38 boundary |
|---|---|---|
| Module 21 — Lost, Stolen and Shared Devices | Missing devices, encryption, remote controls and connected access | Module 21 owns the lost-device response; Module 38 may use device incidents as business context but should not repeat the generic checklist. |
| Module 29 — First Response to a Security Incident | Incident recognition, triage, containment, ransomware and evidence | Module 29 owns general incident-response fundamentals. Module 38 should assess business coordination, technical investigation and organisational decision-making. |
| Module 30 — Account and Device Compromise | Sessions, tokens, forwarding, connected applications and persistence | Module 30 owns the detailed technical containment/persistence checklist. Module 38 uses it as an investigative dependency. |
| Module 31 — Financial Incident Response | Bank contact, safe-account scams, transaction evidence and case reporting | Module 31 owns post-transfer response. Module 38 should focus on business incident coordination and root-cause/control remediation. |
| Module 32 — Evidence, Reporting and Recovery | Evidence integrity, collection provenance, reports and recovery | Module 32 owns general evidence handling and reporting. Module 38 retains specialised cross-system log analysis and business exposure assessment. |
| Module 37 — Business Payment Security | Supplier changes, approvals and payment diversion | Module 37 owns preventive payment controls. Module 38 owns response and corrective action after those controls fail. |
| Module 39 — Business Backup and Recovery | Backups, restoration and ransomware recovery | Module 39 owns backup integrity, restoration and recovery planning. Module 38 owns immediate incident coordination and safe containment. |

## 5. Technical accuracy and safety notes

1. **Incident threshold:** A credible indicator should be reported for assessment even before compromise or impact is confirmed. Distinguish a suspicious event from a confirmed incident.
2. **Triage:** Record observed facts, source, time, affected assets, known impact, actions taken and uncertainty. Do not announce a root cause or attribute an attacker prematurely.
3. **Containment:** Revoking sessions, disabling accounts, isolating endpoints and restricting sharing are distinct actions. Use authorised controls and preserve the evidence needed for investigation.
4. **Mailbox compromise:** Correlate successful sign-ins, MFA events, forwarding rules, delegated access, app grants, outbound messages and supplier reports. An isolated location anomaly is not proof by itself.
5. **Credential reset:** A password change may not revoke active sessions, refresh tokens, app passwords, API keys or third-party grants. Verify relevant persistence mechanisms separately.
6. **Clean administration:** When an endpoint may be compromised, use a trusted clean device and independently verified administrator route for containment and recovery. Avoid entering new credentials into a suspected monitored device.
7. **Supplier communication:** Use contact details already held in trusted records, not details from the suspicious instruction. Coordinate warnings, payment holds and scope with finance and business owners.
8. **API and database investigation:** Correlate identity-provider, endpoint, API gateway, cloud audit and database logs. Token creation or access to a database does not by itself prove data export.
9. **Evidence integrity:** Preserve original records, document source and collection method, restrict access and retain original timestamps. A hash can support integrity checking but does not prove that the source record was truthful or complete.
10. **Time normalisation:** Keep original timestamps and time-zone metadata. If a normalised timeline is created, document the conversion and retain the original values.
11. **Data exposure:** Public accessibility establishes a potential access path, not proof of viewing or downloading. Incomplete logs should be described as a limitation; do not infer either zero access or confirmed exfiltration.
12. **Containment and evidence:** Restrict public sharing promptly through authorised controls while preserving configuration details and access logs. Do not leave a dangerous exposure active solely to collect more evidence.
13. **Notification duties:** Data-breach notification depends on the data, affected people, risk, jurisdiction, contracts and applicable rules. The incident coordinator should preserve facts and escalate promptly to authorised privacy/legal/compliance leads; do not invent deadlines or universal requirements.
14. **Ransomware:** Follow the incident plan for isolation and escalation. Avoid connecting backup media, running unverified cleanup tools, wiping or rebooting devices before responder guidance. Consider safety and business dependencies before wider isolation.
15. **Lost devices:** Encryption reduces risk but does not remove the need to assess device state, stored data, active sessions, connected services and account exposure.
16. **Payment fraud:** Contact banks/payment providers through verified official channels promptly. A recall or tracing attempt may be possible, but recovery is never guaranteed.
17. **Corrective action:** Root-cause analysis should identify the failed control, assign an owner, set a measurable action and test effectiveness. Awareness training alone is not sufficient where the workflow itself permits the failure.
18. **Nigeria-specific claims:** Bank reporting routes, payment recall features, regulator escalation and notification requirements vary and can change. Verify current official requirements before publishing precise instructions.

No question requires specialist escalation for this editorial review. Any final public-facing legal notification guidance, bank escalation contacts or jurisdiction-specific deadlines must be checked by qualified personnel against current official sources.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply five rewrites: L02-Q03, L02-Q04, L04-Q03, L05-Q02 and L06-Q04.
- Consolidate the 13 source items listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Incident Response, Business Email Compromise, Cloud Investigation, API Security, Data Exposure, Privacy Escalation, Malware, Ransomware, Financial Incident Response and Corrective Action.
- Use one primary domain per question for scoring; secondary tags must not double-count an item.
- Keep correct answers server-side; never expose correct option IDs in browser payloads.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 6 keep, 5 revise, 13 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 38 should own business incident coordination and investigation: correlated mailbox-compromise indicators, API/database scope analysis, evidence-aware uncertainty, cross-system timelines, public data exposure containment, privacy escalation and tested corrective action. General incident triage, account persistence, lost-device steps, evidence handling and bank reporting remain in their stronger specialist modules. This gives the business pathway a distinct response layer without duplicating the fundamentals already assessed elsewhere.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 39 — Business Backup and Recovery.
