# Module 33 Assessment Question Review — Business Security Foundations

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 33 — Business Security Foundations  
**Source:** `lib/academy/lesson-content/business-security-foundations.ts`  
**Question ID prefix:** `CT-A09-M33`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 11 |
| Revise | 8 |
| Merge | 5 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 Academy knowledge-check questions were present. The module establishes foundational business-security literacy: scope of protection, critical information, risk assessment, confidentiality/integrity/availability (CIA), organisational responsibilities and policy governance.

The source is coherent, but several items are too generic or overlap with already-reviewed payment-prevention, account-access and incident-response modules. The formal assessment should preserve the distinct business-governance and risk-management competencies while avoiding repeated supplier-payment, access-revocation and generic incident-reporting questions.

All recommendations apply to independent formal-assessment copies only. Academy lesson content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Security

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L01-Q01 | Keep | Good scope-setting definition. It correctly extends beyond office computers and websites to people, information, services, devices and operations. |
| CT-A09-M33-L01-Q02 | Keep | Important shared-responsibility principle. The explanation appropriately allows role-based accountability rather than implying that everyone has identical duties. |
| CT-A09-M33-L01-Q03 | Revise | Risk-based prioritisation is sound, but the answer is generic. Add a small-organisation scenario requiring prioritisation of essential services and proportionate safeguards. |
| CT-A09-M33-L01-Q04 | Keep | Useful operational scenario showing that a digital service outage can disrupt essential business activity even when there is no confirmed data theft. |

**Proposed rewrite — CT-A09-M33-L01-Q03**

A small school depends on an online result system, staff email and a shared finance spreadsheet, but has a limited security budget. What is the best starting point?

A. Buy the most expensive security product before identifying the risks  
B. Identify critical information and services, assess likely harm and dependencies, then prioritise affordable safeguards and recovery arrangements  
C. Protect only the office computers and ignore cloud accounts  
D. Give every staff member administrator access so work can continue during problems

**Correct option:** B  
**Explanation:** A proportionate, risk-based approach starts with the services and information the organisation depends on, the harm their compromise could cause and the controls that reduce the most important risks. Spending should follow an understanding of assets, dependencies and priorities.

### Lesson 2 — Identifying Critical Business Information

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L02-Q01 | Keep | Supplier bank details and customer records are realistic examples of sensitive and operationally important information. |
| CT-A09-M33-L02-Q02 | Revise | The purpose of classification is correct but the question is definition-only. Test how a classification label changes handling, access and sharing decisions. |
| CT-A09-M33-L02-Q03 | Revise | Mapping storage locations and dependencies is important, but strengthen it with a practical inventory scenario involving cloud, devices and third-party services. |
| CT-A09-M33-L02-Q04 | Merge into Module 06 access-governance canonical | Removing access when a person no longer needs it is already addressed in the stronger account sessions and connected-applications module. Retain the source ID as provenance. |

**Proposed rewrite — CT-A09-M33-L02-Q02**

A clinic labels patient records “Confidential” and public opening-hour notices “Public.” What should the labels guide staff to do?

A. Apply handling rules appropriate to sensitivity, including who may access records, where they may be stored and how they may be shared  
B. Give every employee access to both categories  
C. Publish confidential records if they are stored in the cloud  
D. Delete all information labelled confidential at the end of each day

**Correct option:** A  
**Explanation:** Classification is useful only when connected to practical handling rules. Sensitive records need appropriately restricted access, secure storage and controlled sharing; public information can follow less restrictive handling rules.

**Proposed rewrite — CT-A09-M33-L02-Q03**

A business stores customer records in a cloud application, downloads reports to staff laptops and sends selected files to an external payroll provider. What should its information inventory capture?

A. Only the name of the cloud application  
B. Only the number of laptops in the office  
C. The information types, responsible owners, storage and transfer locations, authorised access, external dependencies and relevant recovery arrangements  
D. Every employee's personal password

**Correct option:** C  
**Explanation:** Information may move across internal systems, endpoints and external providers. An inventory should identify what is held, where it flows, who is responsible, who can access it and which services are needed to protect and recover it. Never record passwords in the inventory.

### Lesson 3 — Understanding Business Cybersecurity Risks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L03-Q01 | Merge into Module 07 supplier-payment-change canonical | The single-person ability to change and approve supplier bank details is already tested in Module 07's stronger supplier-payment-control material. |
| CT-A09-M33-L03-Q02 | Keep | Clear definition of a threat as a potential source or event capable of causing harm. |
| CT-A09-M33-L03-Q03 | Revise | Likelihood and impact are correctly identified, but the question should test their use in prioritisation without implying precise prediction or a universal scoring formula. |
| CT-A09-M33-L03-Q04 | Merge into Module 07 supplier-payment-change canonical | Independent verification of changed supplier bank details repeats Module 07's established trusted-contact scenario. |

**Proposed rewrite — CT-A09-M33-L03-Q03**

A small business identifies two risks. Risk A is unlikely but could stop payroll and customer services for several days. Risk B is common but would cause a short delay to a non-essential internal task. How should the business use likelihood and impact?

A. Treat the risks as identical because both are possible  
B. Consider both how plausible each event is and the consequences, then prioritise proportionate treatment based on business context and agreed criteria  
C. Ignore impact and select only the most frequent event  
D. Assume the less likely event can never happen

**Correct option:** B  
**Explanation:** Risk assessment considers both likelihood and impact to support prioritisation. Ratings are estimates informed by available evidence and assumptions, not exact predictions. A low-likelihood event may still deserve attention when its consequences are severe.

### Lesson 4 — Understanding the CIA Triad in Business Security

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L04-Q01 | Keep | Correct practical confidentiality example: unauthorised disclosure of a customer list. |
| CT-A09-M33-L04-Q02 | Keep | Correct integrity example: unauthorised alteration of payroll bank details. |
| CT-A09-M33-L04-Q03 | Keep | Correct availability example: restoring a deleted database so authorised staff can use it again. |
| CT-A09-M33-L04-Q04 | Revise | Correctly identifies all three CIA objectives, but the distractors are too easy. Improve the scenario and test that one incident can affect multiple objectives while restoration does not erase prior impacts. |

**Proposed rewrite — CT-A09-M33-L04-Q04**

A clinic discovers that an attacker copied patient files, altered appointment records and disrupted access to its booking system. The clinic later restores service from a clean backup. Which assessment is most accurate?

A. Only availability was affected because the system is now working  
B. Confidentiality, integrity and availability were all potentially affected; restoring service does not erase the earlier disclosure or unauthorised changes  
C. Only confidentiality was affected because the attacker copied files  
D. No security objective was affected if the clinic did not pay a ransom

**Correct option:** B  
**Explanation:** Unauthorised copying affects confidentiality, record alteration affects integrity and service disruption affects availability. Recovery may restore access and data, but it does not reverse an earlier disclosure or eliminate the need to investigate and address the incident.

### Lesson 5 — Establishing Business Security Responsibilities

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L05-Q01 | Keep | Appropriate leadership responsibility: set priorities, provide resources and oversee significant risk rather than personally perform every technical task. |
| CT-A09-M33-L05-Q02 | Merge into Module 07 payment-separation canonical | Separating payment preparation and approval is already covered by the dedicated payment-control module. |
| CT-A09-M33-L05-Q03 | Revise | Compensating controls for small organisations are important. Make the scenario require practical oversight without reverting to shared accounts or self-approval. |
| CT-A09-M33-L05-Q04 | Merge into Module 29 incident-reporting canonical | Prompt reporting through an approved channel and preservation of relevant information are already tested in the general incident-response module. |

**Proposed rewrite — CT-A09-M33-L05-Q03**

A small business has only two employees who handle finance. One prepares payments and the owner approves them, but the owner is sometimes unavailable. Which approach best maintains accountability without requiring a large finance department?

A. Let the finance employee approve their own high-value payments using a shared account  
B. Remove approval records so payments are faster  
C. Establish documented transaction limits, retain individual accounts and records, and require an independent owner or designated reviewer to check exceptions and higher-risk payments  
D. Give every staff member the same banking credentials

**Correct option:** C  
**Explanation:** Small organisations may not be able to separate every duty, but they can use compensating checks such as transaction limits, individual accounts, documented approvals and independent review of exceptions. Shared credentials and self-approval weaken accountability.

### Lesson 6 — Developing a Basic Business Security Policy

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M33-L06-Q01 | Keep | Clear statement of a policy's purpose: establish expectations, scope and responsibilities without pretending to replace technical controls. |
| CT-A09-M33-L06-Q02 | Keep | Useful distinction between policy requirements and the operational steps in a procedure. |
| CT-A09-M33-L06-Q03 | Keep | Correct governance principle: ownership and approval should sit with named roles that have organisational authority. |
| CT-A09-M33-L06-Q04 | Keep | Good review trigger: planned intervals and significant organisational, system, risk or incident changes. |

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 07 supplier-payment-change and independent-verification canonical | CT-A09-M33-L03-Q01 | One employee changing and approving supplier details is a payment-control failure already covered in Module 07. |
| Module 07 supplier-payment-change and independent-verification canonical | CT-A09-M33-L03-Q04 | Independent confirmation of changed supplier details repeats the dedicated payment-prevention scenario. |
| Module 06 access-governance canonical | CT-A09-M33-L02-Q04 | Removing access when responsibilities change is covered by account sessions and connected-application controls. |
| Module 07 payment-separation canonical | CT-A09-M33-L05-Q02 | Maker-checker separation for payments is already assessed in the payment-prevention module. |
| Module 29 incident-reporting canonical | CT-A09-M33-L05-Q04 | Generic employee reporting of suspected access and preserving information is covered by the incident-response module. |

All five merged source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 33 boundary |
|---|---|---|
| Module 06 — Account Sessions and Connected Applications | Removing access when roles or needs change | Module 06 owns session, grant and connected-application mechanics; Module 33 owns the business governance principle of assigning and reviewing access. |
| Module 07 — Verify Before You Pay | Supplier payment changes, maker-checker and independent verification | Module 07 owns the detailed payment-control scenarios; Module 33 introduces risk and responsibility concepts without duplicating those scenarios. |
| Module 29 — First Response to a Security Incident | Employee reporting and escalation | Module 29 owns the general incident-response sequence; Module 33 defines the organisational responsibility to report through approved routes. |
| Module 32 — Evidence, Reporting and Recovery | CIA concepts, evidence, recovery and corrective actions | Module 32 owns the detailed evidence and recovery lifecycle; Module 33 introduces CIA and organisational foundations. |
| Module 34 — Business Account Protection | Administrator accounts, MFA and recovery methods | Module 33 defines policy and accountability; Module 34 should own the detailed account controls. |
| Modules 35–40 — Business security specialisms | Business-specific controls, incidents, payments, backups and improvement | Module 33 establishes foundational governance and risk concepts; later modules should apply these concepts to specific operational areas. |

## 5. Technical accuracy and safety notes

1. **Business security scope:** Protects people, information, services, devices, processes, suppliers and operations. It is not limited to an IT department or office network.
2. **Shared responsibility:** Security duties are distributed according to role and authority. Shared responsibility does not mean unclear ownership; named owners and escalation paths remain necessary.
3. **Risk-based prioritisation:** Identify critical assets and services, threats, vulnerabilities, likelihood, impact and dependencies. Prioritisation is contextual and does not produce exact predictions.
4. **Critical information:** Customer records, employee information, supplier details, payroll, financial records, credentials and operational data can have confidentiality, integrity or availability consequences.
5. **Information classification:** Labels must map to practical handling requirements, including access, storage, transmission, retention and disposal. A label alone is not a control.
6. **Information inventory:** Include owners, systems, storage locations, data flows, third-party providers, access groups, business dependencies and recovery requirements. Avoid collecting secrets such as passwords.
7. **Threat and risk:** A threat is a potential source or event capable of causing harm. Risk assessment considers likelihood and impact in the context of vulnerabilities, exposure and existing controls.
8. **CIA triad:** Confidentiality concerns unauthorised disclosure; integrity concerns unauthorised or improper alteration; availability concerns reliable access when needed. One incident can affect more than one objective.
9. **Recovery limitation:** Restoring availability does not undo a confidentiality breach or automatically prove data integrity. Validate restored records and investigate earlier exposure or changes.
10. **Separation of duties:** Separating preparation, approval and reconciliation reduces opportunities for error or abuse. Where staffing makes full separation impractical, use documented compensating controls and independent review.
11. **Leadership accountability:** Leadership sets priorities, approves policy, provides resources and oversees significant risk. Technical teams implement controls within assigned authority; leadership should not delegate away accountability.
12. **Policy versus procedure:** A policy states requirements and expectations; procedures describe how to carry out tasks. Both need ownership, communication and review.
13. **Small-organisation proportionality:** Controls should be appropriate to the organisation's size, resources, risk and legal obligations. Limited staffing is not a justification for shared credentials or undocumented approvals.
14. **Nigeria/Africa context:** Small schools, clinics, retailers and community organisations may depend on cloud services, mobile-money/banking channels, POS devices and external service providers. Specific legal, privacy and sector requirements should be verified for the organisation's jurisdiction before publication.

No question currently requires specialist escalation for this editorial review. Sector-specific legal duties, privacy obligations and regulatory requirements should be validated against current official sources before publication; this module should not imply that one generic policy satisfies every legal obligation.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply eight rewrites: L01-Q03, L02-Q02, L02-Q03, L03-Q03, L04-Q04, L05-Q03 and the additional scenario-focused revisions recorded above. **Editorial implementation count: seven rewritten items** (the list comprises seven IDs).
- Consolidate the five source questions listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Governance, Risk Management, Information Classification, CIA Triad, Business Continuity, Access Governance and Payment Controls.
- Keep one primary domain per question for scoring; secondary tags must not double-count the item.
- Keep answer keys server-side; never send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy lesson status does not imply formal assessment approval.

## 7. Final recommendation

**Disposition: 11 keep, 8 revise, 5 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 33 should establish the business-security foundations: the scope of protection, critical information and dependencies, proportionate risk assessment, CIA impacts, role-based accountability and policy governance. Detailed supplier-payment controls, access revocation and incident-reporting procedures should remain in their specialist modules. Later business modules should build on these foundations with operational controls rather than repeating the same introductory definitions.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 34 — Business Account Protection.
