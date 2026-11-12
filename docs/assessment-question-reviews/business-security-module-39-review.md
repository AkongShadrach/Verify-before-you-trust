# Module 39 Assessment Question Review — Business Backup and Recovery

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 39 — Business Backup and Recovery  
**Source:** `lib/academy/lesson-content/business-backup-recovery.ts`  
**Source SHA:** `9c98281d1482f59d531e12a9cb45e795301bebf7`  
**Question ID prefix:** `CT-A09-M39`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 14 |
| Revise | 3 |
| Merge | 7 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lessons and all 24 source questions were present. The module covers backup fundamentals, backup-system protection, restoration testing, ransomware recovery, business continuity planning and recovery responsibilities.

The strongest overlap is with Module 32 — Evidence, Reporting and Recovery, which already assesses synchronisation versus backup, RTO/RPO, backup testing and restoration validation. Module 29 covers safe incident-response sequencing and recovery gating; Module 38 covers business data exposure and ransomware coordination. This review keeps Module 39 focused on business-specific backup resilience, protected backup administration, restore testing against service dependencies and recovery governance.

All recommendations apply to independent formal-assessment copies only. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Backups

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L01-Q01 | Merge into CT-A08-M32-L04-Q01 | Synchronisation can replicate ransomware encryption or deletion and is not automatically an independent backup. Module 32 already owns the stronger synchronisation-versus-backup distinction. |
| CT-A09-M39-L01-Q02 | Merge into CT-A08-M32-L04-Q04 | The meaning of RPO as a targeted maximum period of data loss is already assessed in Module 32's RTO/RPO item. |
| CT-A09-M39-L01-Q03 | Merge into CT-A08-M32-L04-Q04 | The meaning of RTO as a target time to restore a service is already assessed in the same Module 32 canonical question. |
| CT-A09-M39-L01-Q04 | Merge into CT-A08-M32-L04-Q03 | A successful backup job does not prove that data can be restored and used. Module 32 owns this general backup-test principle. |

### Lesson 2 — Protecting Business Backup Systems

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L02-Q01 | Keep | Distinct backup-plane security issue: using one unrestricted administrator identity for production and backups creates a shared attack path that can destroy both live data and recovery copies. |
| CT-A09-M39-L02-Q02 | Keep | Important protection property: immutability can restrict modification/deletion during a configured retention window, without guaranteeing protection from every attack or configuration failure. |
| CT-A09-M39-L02-Q03 | Keep | Distinct key-management competency. Encrypted backups are unusable if the organisation loses access to required decryption keys. |
| CT-A09-M39-L02-Q04 | Keep | Useful detection/control monitoring: unexpected mass deletion of recovery points or shortening of retention should trigger investigation. |

### Lesson 3 — Testing Business Backup Restoration

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L03-Q01 | Revise | Application/database dependency validation overlaps Module 32's general restore-completeness and application-functionality item. Preserve the business-service context but test dependency order and owner validation rather than merely whether files and a database exist. |
| CT-A09-M39-L03-Q02 | Keep | A distinct operational safeguard: test restoration in an isolated environment to avoid production overwrite and uncontrolled exposure of restored sensitive data. |
| CT-A09-M39-L03-Q03 | Keep | A useful applied RTO assessment. Unlike Module 32's definition question, this asks the learner to compare a measured eight-hour restoration against a six-hour target and identify the miss. |
| CT-A09-M39-L03-Q04 | Revise | The current restore-test record is a generic checklist and overlaps Module 32's restoration evidence. Make the item test accountable business-service acceptance: recorded validation results, unresolved exceptions and approval by the service owner before return to service. |

**Proposed rewrite — CT-A09-M39-L03-Q01**

A business restores its order-management application, but the application depends on a database, identity service and payment interface. The application starts, but staff cannot complete an order. What should the recovery team do?

A. Declare recovery complete because the application window opens  
B. Restore the remaining dependencies in the approved sequence, validate the end-to-end order process with the relevant owners and record any unresolved service limitations  
C. Disable authentication and payment controls so orders can be entered  
D. Ask staff to use personal accounts until the application appears stable

**Correct option:** B  
**Explanation:** Business-service recovery is more than starting the application process. Required dependencies and end-to-end workflows must be restored and validated, with business owners confirming whether the service is usable and any limitations documented.

**Proposed rewrite — CT-A09-M39-L03-Q04**

A recovery test restores a payroll service, but one employee group is missing and the service owner has not reviewed the results. What should the recovery team record before declaring the test successful?

A. Only the backup job's green status  
B. The name of the technician who started the restore  
C. The restore point and elapsed time, validation results, missing employee group, unresolved exceptions, corrective owner and the service owner's acceptance decision  
D. A statement that the service is successful because the login page loads

**Correct option:** C  
**Explanation:** Recovery acceptance needs evidence that the required business data and functions are present, the target was met, exceptions are understood and the accountable service owner has made the acceptance decision. A successful technical job alone is not sufficient.

### Lesson 4 — Responding to Ransomware and Data Loss

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L04-Q01 | Merge into CT-A08-M29-L05-Q02 | Do not restore normal operations while attacker access remains active; Module 29 owns the pre-recovery containment gate. |
| CT-A09-M39-L04-Q02 | Revise | Retain as a distinct ransomware exfiltration-scope competency. Rewrite to ask what evidence can indicate data theft and why encryption alone does not establish whether information was copied; avoid duplicating Module 38's public-folder exposure and notification-duty questions. |
| CT-A09-M39-L04-Q03 | Merge into CT-A08-M32-L04-Q02 | Checking that a candidate backup predates the incident and is safe to restore is already covered by Module 32's ransomware backup-selection canonical. |
| CT-A09-M39-L04-Q04 | Merge into CT-A08-M29-L05-Q02 | Safe ransomware restoration sequence maps to Module 29's pre-recovery gate and recovery sequencing item. |

### Lesson 5 — Developing a Business Recovery Plan

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L05-Q01 | Keep | Distinct business prioritisation competency: rank services by operational impact, dependencies and approved recovery objectives. |
| CT-A09-M39-L05-Q02 | Keep | Offline access to emergency instructions and contacts addresses the loss of normal cloud collaboration and communication systems. |
| CT-A09-M39-L05-Q03 | Keep | Useful Nigeria-relevant continuity scenario: controlled handling and reconciliation of paper POS records after the system returns. |
| CT-A09-M39-L05-Q04 | Keep | Plan maintenance should respond to exercises, incidents and changes in personnel, suppliers, systems and business priorities. |

### Lesson 6 — Assigning Business Recovery Responsibilities

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M39-L06-Q01 | Keep | Strong key-person dependency control: train a deputy with controlled, auditable recovery access rather than sharing an administrator password or granting everyone permanent privilege. |
| CT-A09-M39-L06-Q02 | Keep | Business service owners determine restoration priority with technical advice; technical teams should not make business-impact decisions in isolation. |
| CT-A09-M39-L06-Q03 | Keep | Controlled emergency access is a distinct continuity and privileged-access safeguard for situations where normal access paths fail. |
| CT-A09-M39-L06-Q04 | Keep | Clear return-to-service authority and a tested approval process address a specific recovery-governance gap. |

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| CT-A08-M32-L04-Q01 | CT-A09-M39-L01-Q01 | Synchronisation can replicate deletion/encryption; not automatically an independent backup. |
| CT-A08-M32-L04-Q04 | CT-A09-M39-L01-Q02 | RPO definition and data-loss window. |
| CT-A08-M32-L04-Q04 | CT-A09-M39-L01-Q03 | RTO definition and service restoration target. |
| CT-A08-M32-L04-Q03 | CT-A09-M39-L01-Q04 | A successful backup job does not establish restorability. |
| CT-A08-M32-L04-Q03 / Module 32 restoration-validation canonical | CT-A09-M39-L03-Q01 (source overlap; revised business-service variant retained) | General restore usability overlaps; rewrite to test business dependency sequencing and end-to-end service acceptance. |
| Module 29 recovery-gating canonical | CT-A09-M39-L04-Q01 | Do not restore while attacker access or persistence remains uncontrolled. |
| Module 38 data-exposure canonical | CT-A09-M39-L04-Q02 | Ransomware-related data theft and privacy escalation. |
| CT-A08-M32-L04-Q02 | CT-A09-M39-L04-Q03 | Validate a candidate restore point against the incident timeline. |
| Module 29 ransomware-recovery sequence canonical | CT-A09-M39-L04-Q04 | Containment, investigation and safe recovery sequence. |

The two revised questions retain their source IDs as the lineage for distinct business-service assessment copies; do not count the original generic competency twice. All merged source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 39 boundary |
|---|---|---|
| Module 29 — First Response to a Security Incident | Containment, ransomware response and safe recovery sequencing | Module 29 owns immediate incident-response and recovery gating. Module 39 owns backup architecture, protected copies and recovery capability. |
| Module 32 — Evidence, Reporting and Recovery | Synchronisation, RTO/RPO, backup testing, restore validation and recovery records | Module 32 owns general evidence/recovery fundamentals. Module 39 should focus on backup-system protection, business service dependencies, operational continuity and recovery governance. |
| Module 38 — Business Incident Response | Ransomware coordination, data exposure and privacy escalation | Module 38 owns business incident coordination and exposure assessment. Module 39 owns backup protection, clean recovery-point selection and continuity execution. |
| Module 21 — Lost, Stolen and Shared Devices | Device loss and endpoint risk | Module 21 owns missing-device response. Module 39 should focus on business data and service recovery rather than device tracking. |
| Module 37 — Business Payment Security | Payment controls and reconciliation | Module 37 owns preventive payment controls. Module 39's paper POS scenario is about maintaining and reconciling business records during a service outage, not approving or verifying a payment instruction. |

## 5. Technical accuracy and safety notes

1. **Synchronisation versus backup:** Synchronisation can propagate deletion, corruption or encryption. Version history and recycle-bin retention vary. Maintain separate protected recovery copies and test them.
2. **RPO and RTO:** RPO is the targeted maximum period of data loss measured in time; RTO is the target time to restore a service. Neither is a guarantee. Backup frequency, replication and recovery capability must support the business-approved objectives.
3. **Backup independence:** A backup account, network, administrator identity or storage service that shares the same compromise path as production may be vulnerable to the same attacker.
4. **Immutability:** Immutability can restrict alteration or deletion during a configured retention window. It does not prevent every attack, protect every configuration, guarantee availability or solve key loss.
5. **Separate administration:** Apply least privilege, separate backup administration from routine production administration where practical, use individual identities and monitor destructive or unusual retention actions.
6. **Encryption keys:** Protect backup encryption keys separately with documented, tested and restricted recovery procedures. Losing the key can make an otherwise intact backup unusable.
7. **Backup alerts:** Unexpected mass deletion, retention changes, disabled jobs, unusual privileged access or unexplained backup gaps should be investigated and escalated.
8. **Restore testing:** A successful job status does not prove that a business service can operate. Test completeness, dependencies, integrity, permissions, end-to-end workflows and realistic elapsed recovery time.
9. **Isolation:** Use an appropriately isolated test environment to avoid overwriting production, exposing sensitive restored data or reintroducing compromised systems.
10. **RTO testing:** Measure from the defined start point to a validated usable service, not merely until files have been copied. Record dependencies and delays.
11. **Ransomware recovery:** Follow the incident-response plan. Confirm containment, attacker persistence, compromise timeline and candidate restore-point integrity before restoration. Do not reconnect affected systems prematurely.
12. **Exfiltration:** Ransomware may involve data theft, but a ransom note alone does not prove exfiltration. Assess available evidence and refer privacy/legal questions to authorised personnel.
13. **Business continuity:** Prioritise services using business impact, dependencies, approved RTO/RPO and safety considerations. Document temporary/manual procedures and reconcile records when systems return.
14. **POS paper records:** If manual records are used during an outage, control their custody, sequence, access and reconciliation to reduce missing or duplicate transactions after restoration.
15. **Offline plans:** Emergency instructions and contact details should remain available through an authorised alternative if normal email, identity or cloud collaboration systems are unavailable. Offline access still requires appropriate physical and information security.
16. **Recovery authority:** Name accountable service owners, technical recovery leads, deputies and return-to-service approvers. Test emergency access and avoid shared passwords.
17. **Key-person resilience:** Deputies need training and appropriately scoped individual access; simply naming a deputy without validating their ability to act is insufficient.
18. **Nigeria-specific claims:** Provider features, retention capabilities, payment processes and legal retention/notification duties vary. Avoid universal claims or invented recovery guarantees.

No question requires specialist escalation for this editorial review. For regulated systems, safety-critical services, contractual recovery commitments or jurisdiction-specific retention and notification duties, the organisation should validate its targets and procedures with the appropriate technical, business and legal owners before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply two rewrites: L03-Q01 and L03-Q04.
- Consolidate the nine source items listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Backup Security, Business Continuity, Ransomware Recovery, Recovery Objectives, Data Resilience, Disaster Recovery, Privileged Access and Service Ownership.
- Use one primary domain per question for scoring; secondary tags must not double-count an item.
- Keep correct answers server-side; never expose correct option IDs in browser payloads.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 14 keep, 2 revise, 8 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 39 should own business backup resilience and recovery governance: protected backup administration, immutability limits, encryption-key availability, destructive-action monitoring, isolated restoration, measured RTO performance, business service dependency validation, offline continuity, manual POS record reconciliation, deputy capability and return-to-service authority. Generic synchronisation, RTO/RPO definitions, backup testing and ransomware recovery sequencing remain in their stronger existing modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 40 — Business Evidence and Improvement.
