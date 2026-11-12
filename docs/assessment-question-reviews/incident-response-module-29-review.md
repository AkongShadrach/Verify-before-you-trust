# Module 29 Assessment Question Review — First Response to a Security Incident

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 29 — First Response to a Security Incident  
**Source:** `lib/academy/lesson-content/incident-response.ts`  
**Question ID prefix:** `CT-A08-M29`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 10 |
| Revise | 7 |
| Merge | 7 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 knowledge-check questions were found. The module offers a sensible incident-response sequence: understand what constitutes an incident, recognise indicators, assess urgency and impact, contain active harm, avoid unsafe recovery, and prepare a personal response plan.

The principal editorial risk is overlap with dedicated modules on account compromise (Module 30), financial incident response (Module 31), device security and lost devices (Modules 18–21), payment verification (Modules 07–10), recovery phrases (Module 24), and evidence preservation (Modules 08, 21 and 27). Module 29 should assess the overarching response process and decision framework; specialist modules should assess detailed account, financial, device and crypto procedures.

Seven questions are recommended for consolidation into stronger canonical items. Seven should be revised to improve decision quality, operational context or distractor strength. Ten remain useful candidates.

All changes apply only to independent formal-assessment copies. Academy source content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Cybersecurity Incidents

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L01-Q01 | Keep | Sound definition: an incident is a security-relevant event that compromises or credibly threatens information, accounts, devices or services. |
| CT-A08-M29-L01-Q02 | Revise | The confidentiality definition is accurate but too much of a vocabulary recall item. Test confidentiality, integrity and availability in a practical situation. |
| CT-A08-M29-L01-Q03 | Merge into CT-A08-M30-L01-Q04 | An unauthorised recovery-number change belongs with Module 30's consolidated sessions, recovery-details and connected-applications persistence review. |
| CT-A08-M29-L01-Q04 | Keep | Strong incident-reporting discipline: separate observed facts from assumptions so responders can assess evidence. |

**Proposed rewrite — CT-A08-M29-L01-Q02**

A staff member discovers that a confidential customer file was changed without authorisation, while the service remains available. Which security objective has been directly affected?

A. Availability, because the service is offline  
B. Integrity, because information was altered without authorisation  
C. Confidentiality, because the file was necessarily published  
D. Convenience, because the staff member must review the file

**Correct option:** B  
**Explanation:** Integrity concerns the accuracy and trustworthiness of information and systems. Unauthorised alteration is an integrity impact. Confidentiality concerns unauthorised disclosure, while availability concerns access to a service or information when needed. One incident can affect more than one objective, but the scenario directly establishes an integrity issue.

### Lesson 2 — Recognising Signs of a Security Incident

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L02-Q01 | Revise | A successful unfamiliar sign-in plus messages sent without the owner's knowledge is a strong combination. Improve it by distinguishing corroborating indicators from an isolated location or failed attempt. |
| CT-A08-M29-L02-Q02 | Keep | Appropriate safe check: independently open the official service and review account activity rather than following an embedded alert link. |
| CT-A08-M29-L02-Q03 | Keep | Technically sound warning that IP-based location is approximate and can be affected by routing, travel and provider data. |
| CT-A08-M29-L02-Q04 | Merge into CT-A08-M30-L01-Q04 | Account containment and reviewing persistent access belongs with Module 30's consolidated compromise-response canonical. Preserve the warning-contacts action as supporting guidance. |

**Proposed rewrite — CT-A08-M29-L02-Q01**

A user receives an alert about an unfamiliar sign-in. The location is unusual, but the alert alone is not conclusive. Which additional finding most strongly supports treating this as a likely account compromise?

A. The user travelled recently and the location estimate is different  
B. There was one failed sign-in attempt with no other suspicious activity  
C. A successful session is visible that the user cannot explain, and the account sent messages the user did not create  
D. The service performed a routine security update

**Correct option:** C  
**Explanation:** An unexplained successful session combined with unauthorised account activity provides stronger evidence than an unfamiliar location or isolated failed attempt. Location estimates can be imprecise. Verify through the service's official account activity and response process.

### Lesson 3 — Assessing Immediate Security Risks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L03-Q01 | Merge into CT-A08-M31-L01-Q02 | An active unauthorised debit/transfer is the immediate financial-reporting scenario owned by Module 31's canonical prompt-reporting item. |
| CT-A08-M29-L03-Q02 | Merge into Module 07 supplier-payment-change canonical | Independently verifying a supplier's changed bank details and pausing payment is already assessed in the financial-payment module. |
| CT-A08-M29-L03-Q03 | Revise | The idea that risk changes as evidence changes is sound but abstract. Test reassessment when new evidence reveals wider scope or ongoing access. |
| CT-A08-M29-L03-Q04 | Revise | Good prioritisation principle, but the distractors are weak. Make learners weigh ongoing harm, severity, scope and time sensitivity rather than popularity or noise. |

**Proposed rewrite — CT-A08-M29-L03-Q03**

An organisation initially believes one staff mailbox was accessed without permission. New evidence shows that the mailbox contains password-reset messages for several business systems and an unfamiliar forwarding rule is active. What should the response lead do?

A. Keep the original low-risk assessment because it was recorded first  
B. Update the assessment to reflect the wider potential impact, investigate affected dependent accounts and prioritise containment  
C. Delete the forwarding rule and close the incident without recording it  
D. Assume every business system has definitely been accessed

**Correct option:** B  
**Explanation:** Incident scope and severity are provisional and should change when reliable evidence changes the risk picture. The new evidence suggests possible exposure of dependent accounts, but it does not prove that every connected system was accessed. Reassess, preserve relevant evidence and contain proportionately.

**Proposed rewrite — CT-A08-M29-L03-Q04**

You are helping prioritise several reported security events. Which should normally receive the most immediate attention?

A. A routine password-expiry reminder  
B. An old, closed alert with no new evidence  
C. An active event where an attacker appears to be changing recovery details and using the account to target other people  
D. A cosmetic issue on a public information page

**Correct option:** C  
**Explanation:** Prioritise credible ongoing harm, the potential scope and the time available to contain it. Recovery changes and active misuse can extend access and harm additional people. Follow the relevant incident procedure and escalate promptly.

### Lesson 4 — Containing an Active Security Incident

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L04-Q01 | Keep | Correctly distinguishes containment from eradication and recovery. |
| CT-A08-M29-L04-Q02 | Revise | The ransomware response is directionally sound but needs more precise user action: stop using the device, avoid experimenting, notify authorised responders, and follow isolation instructions that account for organisational/safety context. |
| CT-A08-M29-L04-Q03 | Merge into Module 21 evidence-preservation canonical | The warning against immediately wiping an affected device because it may destroy evidence is already covered in the lost/compromised-device and evidence-preservation content. |
| CT-A08-M29-L04-Q04 | Keep | Important safety boundary: an ordinary employee must not disconnect critical safety or operational systems without following authorised emergency procedures. |

**Proposed rewrite — CT-A08-M29-L04-Q02**

A work laptop displays a ransomware note and files are becoming inaccessible. You are not part of the incident-response team. What should you do?

A. Run a decryption program found through a web search  
B. Continue using shared folders to see whether other files are affected  
C. Notify the authorised response team immediately, stop using the device and follow the organisation's approved isolation instructions; do not wipe or experiment with it  
D. Pay the displayed demand before informing anyone

**Correct option:** C  
**Explanation:** Ransomware may spread or cause further damage if users continue normal activity or experiment with untrusted tools. Promptly notify authorised responders and follow approved isolation procedures. Do not independently wipe the device or make payment decisions. Physical safety and critical-service continuity take priority where relevant.

### Lesson 5 — What to Do Before Attempting Recovery

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L05-Q01 | Revise | Correctly warns that connected backups may be affected. Make the learner check isolation, restore-point integrity and malware/compromise scope before reconnecting. |
| CT-A08-M29-L05-Q02 | Keep | Sound recovery gate: establish containment, assess cause and verify clean recovery sources before restoring operations. |
| CT-A08-M29-L05-Q03 | Merge into Module 24 compromised-phrase canonical | A disclosed recovery phrase and the need to treat the wallet as compromised are already covered in Module 24. |
| CT-A08-M29-L05-Q04 | Keep | Good post-recovery monitoring principle: detect persistence, recurrence and unresolved weaknesses. |

**Proposed rewrite — CT-A08-M29-L05-Q01**

A business plans to restore files after a suspected ransomware incident. A backup drive was connected to the affected computer during the incident. What should happen before the backup is used?

A. Connect it to another computer immediately because backups cannot be affected  
B. Treat it as potentially exposed, keep it isolated and have authorised responders assess its integrity and suitability before restoration  
C. Format the affected computer first and assume the backup is clean  
D. Upload the backup to an unknown online recovery service

**Correct option:** B  
**Explanation:** A connected backup may have been encrypted, altered or otherwise exposed during the incident. Keep it isolated and use an approved process to assess the backup and select a suitable restore point. Do not assume that a backup is clean simply because it was created before the incident.

### Lesson 6 — Building a Personal Incident Response Plan

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M29-L06-Q01 | Revise | The plan's purpose is sound, but the current answer is broad. Make it test whether the plan remains usable when the primary device or account is unavailable. |
| CT-A08-M29-L06-Q02 | Merge into Module 24 recovery-secret storage canonical | Correctly says recovery phrases should not be embedded in an incident plan; this repeats the dedicated wallet recovery material. |
| CT-A08-M29-L06-Q03 | Keep | Important continuity principle: offline trusted contacts remain available if the primary phone or email is lost or compromised. |
| CT-A08-M29-L06-Q04 | Keep | Good maintenance principle: update the plan when devices, providers, contacts or recovery methods change. |

**Proposed rewrite — CT-A08-M29-L06-Q01**

You are preparing a personal incident response plan in case your phone and primary email account become unavailable at the same time. Which arrangement makes the plan more usable?

A. Store the entire plan, all passwords and recovery phrases only in the phone's notes app  
B. Identify trusted offline contact routes, priority accounts and safe next steps, while keeping passwords and recovery secrets in their separate protected storage arrangements  
C. Depend on a single online support group to restore every account  
D. Include public links to unknown recovery agents so they can act immediately

**Correct option:** B  
**Explanation:** A useful plan must remain accessible when the primary device or account is unavailable. It should identify trusted contacts, priority accounts and response steps without exposing passwords, OTPs or recovery phrases. Store secrets separately using appropriate protected methods.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 30 account-compromise item to be confirmed after its review | CT-A08-M29-L01-Q03 | Unauthorised recovery-number change is a specific account takeover indicator and response. |
| Module 30 compromised-account item to be confirmed after its review | CT-A08-M29-L02-Q04 | Secure the compromised account and warn contacts through another trusted channel. |
| Module 31 active financial-incident item to be confirmed after its review | CT-A08-M29-L03-Q01 | Active unauthorised financial transfer belongs in the dedicated financial response module. |
| Module 07 supplier-payment-change canonical | CT-A08-M29-L03-Q02 | Changed supplier bank details and independent verification already have a dedicated assessment item. |
| Module 21 device evidence-preservation canonical | CT-A08-M29-L04-Q03 | Wiping an affected device may destroy evidence; covered in the lost/compromised-device response. |
| Module 24 compromised-phrase canonical — CT-A07-M24-L03-Q04 | CT-A08-M29-L05-Q03 | Exposed wallet recovery phrase and wallet compromise response. |
| Module 24 recovery-secret storage canonical | CT-A08-M29-L06-Q02 | Recovery phrases should not be stored inside an ordinary incident response plan. |

The Module 07, 21 and 24 mappings point to already reviewed canonical material. The Module 30 and 31 destinations have now been resolved to exact reviewed canonical source IDs: CT-A08-M30-L01-Q04 and CT-A08-M31-L01-Q02. These remain editorial recommendations until formal-bank copies are reconciled and approved. All seven source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 29 boundary |
|---|---|---|
| Module 05 — Secure Account Recovery | Recovery contact changes and account recovery | Module 05 owns account recovery controls; Module 29 owns incident recognition and triage. |
| Module 07 — Verify Before You Pay | Supplier bank-detail change and payment pause | Module 07 owns pre-payment verification; Module 29 owns broad incident prioritisation. |
| Module 08 — Payment Confirmation and Evidence | Evidence preservation and financial event records | Module 08 owns payment status/evidence; Module 29 owns incident record quality and escalation. |
| Module 21 — Lost, Stolen and Shared Devices | Avoid wiping devices and preserve evidence | Module 21 owns missing-device procedures; Module 29 owns containment principles and safety/authority boundaries. |
| Module 24 — Protect Your Wallet Recovery Phrase | Compromised phrase and secure storage | Module 24 owns wallet-specific secret handling; Module 29 owns general incident planning and response lifecycle. |
| Module 30 — Account and Device Compromise | Account compromise indicators and containment | Module 30 owns detailed account/device recovery; Module 29 owns cross-domain triage and response sequencing. |
| Module 31 — Financial Incident Response | Active unauthorised transfers and financial fraud | Module 31 owns detailed bank/payment response; Module 29 owns general risk prioritisation. |
| Module 38 — Business Incident Response | Organisational incident command and coordination | Module 29 is the personal/general foundation; Module 38 owns business roles, escalation and continuity procedures. |

## 5. Technical accuracy and safety notes

1. **Incident definition:** An incident is a security event that has compromised or credibly threatens confidentiality, integrity, availability, privacy, safety or business operations. Not every slow device, failed login or routine update is an incident.
2. **CIA triad:** Confidentiality concerns unauthorised disclosure; integrity concerns unauthorised alteration or destruction; availability concerns reliable access when needed. One event can affect multiple objectives.
3. **Incident indicators:** A single unfamiliar IP/location or failed login is not conclusive. Corroborate with successful sessions, unauthorised actions, changed recovery details, unexpected messages or other evidence.
4. **Location precision:** IP geolocation and sign-in locations can be inaccurate due to VPNs, carrier routing, proxies, mobile networks and provider estimation. Do not equate an unfamiliar city with confirmed compromise.
5. **Facts and assumptions:** Record what was observed, when and from which source. Label unverified explanations as hypotheses; do not present attribution or scope as fact without evidence.
6. **Triage:** Prioritise ongoing harm, severity, scope, safety implications and time sensitivity. Reassess as evidence changes. Do not assume all connected systems or accounts were compromised without evidence.
7. **Containment:** Containment aims to limit ongoing harm. It is distinct from eradication, recovery and lessons learned. Actions should be proportionate and authorised.
8. **Ransomware:** Do not run unknown decryptors, delete evidence, or make unilateral payment decisions. Notify authorised responders and follow safe isolation guidance. The right isolation action depends on device, network and operational/safety context.
9. **Critical systems:** Disconnecting operational technology, medical equipment, industrial control or other safety-critical systems can create physical danger. Follow authorised emergency procedures and prioritise human safety.
10. **Evidence preservation:** Avoid unnecessary wiping, resetting or changing an affected device before authorised responders determine what evidence is needed. Containment may still take priority where active harm is ongoing.
11. **Backups:** A connected backup may be affected by the same incident. Check integrity, isolation, restore-point suitability and malware/compromise scope before restoration.
12. **Recovery sequencing:** Confirm containment and understand the likely cause before restoring. Use clean, trusted recovery sources and monitor after restoration.
13. **Crypto secrets:** A disclosed recovery phrase may enable wallet restoration independently of the wallet app password. Detailed crypto response belongs in Module 24; do not embed recovery phrases in incident plans.
14. **Personal plans:** A personal plan should remain usable if the main phone, email or device is unavailable. Keep offline trusted contacts and account priorities; store secrets separately and securely.
15. **No recovery guarantee:** Reporting, containment and backups improve response capability but do not guarantee recovery of funds, files or accounts.
16. **Authority and privacy:** Employees should report through authorised channels and avoid investigating beyond their role. Share only necessary evidence with legitimate responders; protect personal and third-party data.
17. **Nigeria/Africa context:** Local bank, telecom, law-enforcement, regulator and emergency reporting channels must be verified and maintained as current before publication. Avoid embedding stale phone numbers or promising a particular intervention.
18. **Legal/regulatory obligations:** Notification deadlines, evidence duties and reporting requirements vary by jurisdiction and incident type. Avoid definitive legal advice in a general knowledge-check item.

No question currently requires specialist escalation for this editorial review. Exact organisational ransomware isolation procedures, critical-infrastructure response and current jurisdiction-specific reporting obligations require relevant organisational or local expert validation before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L01-Q02, L02-Q01, L03-Q03, L03-Q04, L04-Q02, L05-Q01 and L06-Q01.
- Consolidate the seven source questions listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Incident Response and Recovery**. Optional secondary tags: Account Security, Financial Security, Device Security, Crypto Security, Business Continuity and Evidence Preservation.
- Use one primary domain per question for domain scoring; secondary tags must not double-count the item.
- Keep answer keys server-side; never send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy content status does not imply formal assessment approval.

## 7. Final recommendation

**Disposition: 10 keep, 7 revise, 7 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 29 should remain the general incident-response foundation. Its distinctive assessment value is recognising an incident, separating facts from assumptions, weighing ongoing harm and scope, containing safely, gating recovery on verified conditions and maintaining a plan that works when primary devices or accounts are unavailable. Account, financial, device and crypto-specific actions should remain in their specialist modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 30 — Account and Device Compromise.
