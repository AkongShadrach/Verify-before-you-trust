# Module 32 Assessment Question Review — Evidence, Reporting and Recovery

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 32 — Evidence, Reporting and Recovery  
**Source:** `lib/academy/lesson-content/evidence-reporting-recovery.ts`  
**Question ID prefix:** `CT-A08-M32`  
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

All six curriculum lessons and all 24 Academy knowledge-check questions were found in the registered source file. The module covers digital evidence fundamentals, preserving messages and transaction records, incident reporting, backup integrity, controlled restoration and post-incident improvement.

The main editorial issue is overlap with Modules 08, 21 and 29–31. General advice to preserve screenshots, report to a bank, redact secrets, retain complaint references and review account persistence is already taught in stronger specialist questions. Module 32 should concentrate on the evidence lifecycle and general recovery discipline: provenance, authenticity, safe collection, backup validation, restoration records and measurable lessons learned.

All recommendations apply to independent formal-assessment copies only. Academy source content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Digital Evidence

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L01-Q01 | Keep | Sound broad definition. Digital evidence is not limited to screenshots or law-enforcement collection; it can include relevant records from devices, services and people. |
| CT-A08-M32-L01-Q02 | Revise | Integrity is important, but the current item is a bare definition. Test the difference between a file hash indicating a later change and proof that the content is authentic or true. |
| CT-A08-M32-L01-Q03 | Revise | Correctly identifies screenshot limitations, but the answer is broad. Make the scenario test missing sender/source context and the need to preserve the original message or provider record. |
| CT-A08-M32-L01-Q04 | Keep | Strong authorisation and privacy boundary. Evidence collection must not involve guessing credentials, bypassing access controls or entering another person's account without authority. |

**Proposed rewrite — CT-A08-M32-L01-Q02**

A responder calculates a cryptographic hash of an exported log file and records it in the evidence inventory. What can the hash help establish later?

A. That the named employee definitely created the log  
B. That the log's contents are factually true  
C. Whether the file matches the version that was hashed, helping detect subsequent changes  
D. That the log contains every event that occurred

**Correct option:** C  
**Explanation:** A hash can help identify whether a file has changed since the recorded hash was calculated. It does not prove authorship, completeness, source authenticity or truth. Those require additional provenance and corroboration.

**Proposed rewrite — CT-A08-M32-L01-Q03**

An employee sends an image of a suspicious message to the response team. The image shows the text but not the sender address, message headers or surrounding conversation. What is the best next step, if the original remains available?

A. Treat the image as conclusive proof of who sent the message  
B. Preserve the original message through an authorised process and record its source and collection details; retain the screenshot as a supporting copy  
C. Delete the original because the image is easier to read  
D. Click the message link to see whether the sender is genuine

**Correct option:** B  
**Explanation:** A screenshot can be useful, but it may omit sender and technical context. Preserve the original through an authorised process, record provenance and avoid interacting with suspicious links or attachments merely to collect evidence.

### Lesson 2 — Preserving Screenshots, Messages and Transaction Records

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L02-Q01 | Keep | Good practical instruction to retain an original email and headers where available. This tests source preservation rather than screenshot interpretation alone. |
| CT-A08-M32-L02-Q02 | Merge into Module 08 payment-evidence canonical | Sender-provided transfer screenshots versus recipient-side credit is a payment confirmation competency already assessed in Module 08. |
| CT-A08-M32-L02-Q03 | Keep | Strong evidence-handling distinction: retain the original and create a separate redacted working copy for wider sharing. |
| CT-A08-M32-L02-Q04 | Merge into Module 31 evidence-secrets canonical | The prohibition on including PINs, OTPs and recovery phrases in an evidence bundle is already covered by Module 31's stronger financial evidence-redaction item. |

### Lesson 3 — Understanding Incident Reporting and Escalation

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L03-Q01 | Merge into Module 31 official financial reporting canonical | The question specifically concerns an unauthorised bank transfer. Module 31 already tests prompt reporting through a bank's independently verified official channel. |
| CT-A08-M32-L03-Q02 | Revise | A factual incident report is a core general competency. Strengthen it to include a concise timeline, affected systems, observed impact, containment already taken and clearly labelled uncertainties. |
| CT-A08-M32-L03-Q03 | Merge into Module 31 complaint-reference canonical | The use of a complaint reference to track a bank case is already assessed in Module 31. |
| CT-A08-M32-L03-Q04 | Merge into Module 31 independent-contact canonical | Verifying a support number independently rather than using one supplied in a suspicious message repeats the stronger financial reporting-channel item in Module 31. |

**Proposed rewrite — CT-A08-M32-L03-Q02**

An employee is submitting an internal report after a suspected compromise of a shared business account. Which report is most useful to the response team?

A. A factual timeline, affected account/service, observed indicators and impact, containment steps already taken, relevant evidence references, and a clear distinction between confirmed facts and unresolved assumptions  
B. A suspected attacker's name presented as certain, even though there is no supporting evidence  
C. The employee's password and OTP so responders can reproduce the incident  
D. A short statement that “the internet was hacked,” with no time, system or activity details

**Correct option:** A  
**Explanation:** A useful report helps responders understand what happened, when, what was affected and what has already been done. Label uncertainty, preserve evidence references and never include authentication secrets.

### Lesson 4 — Understanding Backups and Data Recovery

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L04-Q01 | Revise | Correct warning that synchronisation can replicate deletions or corruption, but the question should test the practical difference between synchronisation, version history and a separate protected backup. |
| CT-A08-M32-L04-Q02 | Keep | Strong ransomware-recovery safeguard: verify that the backup predates the incident and is safe before restoration. |
| CT-A08-M32-L04-Q03 | Keep | Good operational test: a successful backup job does not prove that data can be restored and opened. |
| CT-A08-M32-L04-Q04 | Revise | Correct RTO definition, but the distractors are weak and it omits the common RPO confusion. Test the distinct time and data-loss objectives. |

**Proposed rewrite — CT-A08-M32-L04-Q01**

A small organisation uses cloud synchronisation for its shared documents. An employee accidentally deletes a folder, and the deletion appears on other connected devices. What does this demonstrate?

A. Synchronisation is always an independent, immutable backup  
B. Synchronisation may replicate deletions or unwanted changes; the organisation should check version history and a separate protected backup  
C. Every synchronised service keeps all deleted files forever  
D. Disconnecting one laptop automatically restores the folder on every device

**Correct option:** B  
**Explanation:** Synchronisation keeps locations aligned and can replicate accidental or malicious changes. Version history or recycle-bin features may help, but a separate protected backup with tested restoration provides an additional recovery path. Retention features vary by service and configuration.

**Proposed rewrite — CT-A08-M32-L04-Q04**

A business sets an RTO of four hours and an RPO of thirty minutes for a critical service. What do these targets mean?

A. The service must be restored within four hours, and the recovery process should aim to lose no more than thirty minutes of data  
B. The service can remain unavailable for thirty minutes, and four hours of data may be lost  
C. The service must be backed up four times each hour  
D. The targets guarantee that no data will ever be lost

**Correct option:** A  
**Explanation:** Recovery Time Objective (RTO) is the target time for restoring a service. Recovery Point Objective (RPO) is the maximum targeted period of data loss measured in time. These are planning objectives, not guarantees; actual recovery depends on tested capability and incident conditions.

### Lesson 5 — Restoring Information Safely

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L05-Q01 | Keep | Important sequencing principle: contain the compromise and secure access before restoring sensitive information into an account that an attacker may still control. |
| CT-A08-M32-L05-Q02 | Revise | Validation is important but the current wording is generic. Make it test reconciliation of restored records against expected counts, versions or business checks, without assuming a successful restore is automatically complete. |
| CT-A08-M32-L05-Q03 | Merge into Module 30 account-persistence canonical | Reviewing forwarding rules, sessions and connected applications after email compromise is already assessed in Module 30. |
| CT-A08-M32-L05-Q04 | Keep | Good restoration accountability: record backup source, restoration time, actions and errors. Keep credentials out of restoration logs. |

**Proposed rewrite — CT-A08-M32-L05-Q02**

A team restores a customer-record database from backup. The restore process reports success, but the team has not checked whether the expected records and relationships are present. What should happen before the system is returned to normal use?

A. Assume the restore is complete because the software displayed “success”  
B. Publish the database so customers can check it  
C. Validate the restored data against approved completeness and integrity checks, test key application functions and document any gaps  
D. Delete the pre-incident backup immediately

**Correct option:** C  
**Explanation:** A successful restore operation does not by itself prove that the recovered data is complete, consistent or usable. Validate against expected records and application checks, document exceptions and obtain the required authorisation before normal use.

### Lesson 6 — Learning from Incidents and Preventing Recurrence

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M32-L06-Q01 | Keep | Appropriate purpose for a post-incident review: understand what happened and improve controls, rather than assign blame without evidence or promise zero future incidents. |
| CT-A08-M32-L06-Q02 | Merge into Module 07 supplier-payment-change canonical | Independent verification and separate approval for changed supplier bank details are already covered in Module 07's stronger payment-prevention material. |
| CT-A08-M32-L06-Q03 | Revise | Correctly says corrective actions should be tested, but make the evidence of effectiveness concrete: owner, success criteria, test result and follow-up. |
| CT-A08-M32-L06-Q04 | Keep | Strong reporting discipline: distinguish confirmed facts from hypotheses to avoid turning an unverified explanation into an asserted cause. |

**Proposed rewrite — CT-A08-M32-L06-Q03**

After a phishing incident, an organisation introduces a new approval step for external payment-detail changes. Which evidence best shows that the corrective action is effective?

A. The policy document has been uploaded  
B. The manager says the team understands it  
C. A controlled test demonstrates that an unauthorised change is stopped, the authorised approval is recorded, and exceptions are tracked for follow-up  
D. The incident report has been closed

**Correct option:** C  
**Explanation:** A control is not proven effective merely because it has been documented or announced. Test it against the risk it is intended to reduce, retain the result, assign an owner and monitor exceptions.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 08 payment screenshot/recipient-credit canonical | CT-A08-M32-L02-Q02 | Sender-provided transfer image is not proof that funds reached the recipient. |
| Module 31 financial evidence-redaction canonical | CT-A08-M32-L02-Q04 | Do not include PINs, OTPs, passwords or recovery secrets in evidence bundles. |
| Module 31 official bank reporting canonical | CT-A08-M32-L03-Q01 | Bank transfer incidents should be reported through the independently verified bank channel. |
| Module 31 complaint-reference canonical | CT-A08-M32-L03-Q03 | A complaint reference helps track the bank's case; it does not guarantee an outcome. |
| Module 31 independent-contact canonical | CT-A08-M32-L03-Q04 | Verify support contact details independently rather than using details in a suspicious message. |
| Module 30 account-persistence canonical | CT-A08-M32-L05-Q03 | Sessions, forwarding rules and connected applications are detailed account-compromise controls. |
| Module 07 supplier-payment-change canonical | CT-A08-M32-L06-Q02 | Independent supplier verification and separate approval are payment-prevention controls. |

All seven merged source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 32 boundary |
|---|---|---|
| Module 07 — Verify Before You Pay | Supplier bank-detail changes and approval controls | Module 07 owns detailed payment-prevention controls; Module 32 may use the incident as a post-incident learning example. |
| Module 08 — Payment Confirmation and Evidence | Screenshots, transaction records and evidence redaction | Module 08 owns payment-status proof and payment evidence; Module 32 owns general evidence principles and provenance. |
| Module 21 — Lost, Stolen and Shared Devices | Device evidence and safe preservation | Module 21 owns device-loss response; Module 32 owns the general evidence-handling lifecycle. |
| Module 29 — First Response to a Security Incident | Fact-based incident reports and response chronology | Module 29 owns incident triage and first response; Module 32 owns evidence quality, reporting records and lessons learned. |
| Module 30 — Account and Device Compromise | Account persistence and secure restoration | Module 30 owns account/device containment; Module 32 owns general data restoration and validation. |
| Module 31 — Financial Incident Response | Bank reporting, complaint references and financial evidence | Module 31 owns financial response; Module 32 owns general reporting and evidence-handling principles. |
| Modules 33–40 — Business Security | Corrective actions, backups, governance and business continuity | Module 32 establishes general recovery and improvement concepts; business modules apply them to organisational controls and continuity. |

## 5. Technical accuracy and safety notes

1. **Evidence types:** Digital evidence may include messages, emails, service logs, device records, transaction data, files, alerts and observations. Relevance, source, integrity and context determine its usefulness.
2. **Integrity versus authenticity:** Integrity concerns whether information has changed. Authenticity concerns whether an item is what it claims to be and came from the stated source. Neither alone proves the content is true.
3. **Hash limitations:** A cryptographic hash can help detect later changes to a file compared with a recorded hash. It does not prove who created the file, whether the original source was genuine, or whether the content is complete or truthful.
4. **Screenshots:** Screenshots can omit headers, sender identifiers, full conversation context, hidden destinations or server-side status. Preserve the original record where authorised and available.
5. **Original and working copies:** Retain an original securely. Create a separate working copy for highlighting, conversion or redaction. Record what was changed and why; never overwrite the only original.
6. **Provenance:** Record the source, affected account/device, collection time and time zone where known, collector, storage location, transfers and handling actions. State uncertainty rather than inventing missing details.
7. **Authorisation:** Collect only information you are authorised to access. Do not guess passwords, bypass access controls or enter another person's account to gather evidence.
8. **Privacy and secrets:** Minimise collection and restrict access. Never include passwords, PINs, OTPs, card security codes, private keys or wallet recovery phrases in shared evidence.
9. **Evidence versus containment:** Preserve relevant evidence where feasible, but do not delay urgent protective action during active harm. Follow the responsible provider or incident-response team's safe handling guidance.
10. **Synchronisation versus backup:** Synchronisation can replicate deletions or corruption. Version history and recycle-bin retention vary. Maintain separate protected backups and test restoration.
11. **Ransomware restoration:** Confirm that a backup predates the incident and is safe to restore. Follow incident-response guidance; do not reconnect potentially compromised systems or restore contaminated data.
12. **Backup testing:** A successful scheduled backup job does not prove that the data can be restored. Test restoration, readability, completeness and application functionality.
13. **RTO and RPO:** RTO is the target time to restore a service. RPO is the targeted maximum period of data loss measured in time. Neither is a guarantee; both should be realistic and tested.
14. **Restoration validation:** Check completeness, consistency, integrity and application behaviour against known expected results. Record errors, exceptions and approval before returning to normal operation.
15. **Post-incident learning:** Reviews should identify contributing conditions and control improvements, not assume a single cause without evidence. Corrective actions need owners, deadlines, measurable success criteria and tests.
16. **Nigeria/Africa context:** Reporting channels, privacy obligations, evidence-handling requirements and regulator procedures depend on the incident, sector and jurisdiction. Verify current official requirements before publishing prescriptive legal advice or contact details.

No question currently requires specialist escalation for this editorial review. For serious criminal matters, employment disputes, litigation, regulated-sector incidents or invasive device forensics, evidence collection and retention should follow the organisation's authorised procedures and qualified legal/forensic guidance.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L01-Q02, L01-Q03, L03-Q02, L04-Q01, L04-Q04, L05-Q02 and L06-Q03.
- Consolidate the seven source questions listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Incident Response and Recovery**. Optional secondary tags: Digital Evidence, Evidence Integrity, Incident Reporting, Backup and Recovery, Business Continuity, Privacy and Governance.
- Keep one primary domain per question for scoring; secondary tags must not double-count the item.
- Keep answer keys server-side; never send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy lesson status does not imply formal assessment approval.

## 7. Final recommendation

**Disposition: 10 keep, 7 revise, 7 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 32 should serve as the general evidence-to-improvement module. Its distinctive assessment value is evidence integrity and provenance, authorised collection, factual reporting, safe backup restoration, validation, recovery objectives and tested corrective action. Detailed payment evidence, bank reporting, account persistence and supplier verification should remain in their stronger specialist modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 33 — Business Security Foundations.
