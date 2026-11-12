# Module 35 Assessment Question Review — Business Access Management

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 35 — Business Access Management  
**Source:** `lib/academy/lesson-content/business-access-management.ts`  
**Question ID prefix:** `CT-A09-M35`  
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

All six lesson records and all 24 knowledge-check questions were present. The module's strongest material covers role-versus-permission distinctions, least-privilege implementation, temporary contractor access, inherited permissions, access reviews, device custody, employee role changes and documented access decisions.

The main overlap is with Module 34 (business account governance), Module 36 (employee onboarding/offboarding), Module 04 (authentication versus authorisation) and Module 06 (sessions and connected access). The formal assessment should retain the deeper access-management decisions while consolidating repeated definitions, device inventory and departure checks.

All recommendations apply only to independent formal-assessment copies. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Roles and Permissions

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L01-Q01 | Keep | Clear foundational distinction: a role groups job-related access while a permission authorises a specific action. |
| CT-A09-M35-L01-Q02 | Merge into CT-A02-M04-L01-Q01 | Authentication versus authorisation is already the canonical distinction in Module 04. Preserve this source ID as provenance rather than testing the same definition twice. |
| CT-A09-M35-L01-Q03 | Keep | Separation of payment preparation and approval is a useful business control. Its organisational role-design framing is distinct from transaction-verification questions. |
| CT-A09-M35-L01-Q04 | Revise | Correctly identifies inherited and direct grants, but it is a simple recall question. Use a realistic role/group conflict and ask the administrator to inspect effective access rather than trust the role label. |

**Proposed rewrite — CT-A09-M35-L01-Q04**

A school administrator assigns a teacher the limited “Class Editor” role. The teacher can nevertheless open payroll reports because the account also belongs to a broad “All Staff” group. What should the administrator do?

A. Leave the access unchanged because the displayed role is limited  
B. Change the teacher's password and assume the payroll access will disappear  
C. Inspect the user's effective permissions, including group membership and direct grants, then remove the unnecessary payroll access through the approved process  
D. Give every teacher the same payroll access so permissions are consistent

**Correct option:** C  
**Explanation:** A user's effective access may come from several sources, including roles, group membership, inherited permissions and direct grants. Review the actual permissions on the sensitive resource and remove access that is not justified by the person's duties.

### Lesson 2 — Understanding Principle of Least Privilege

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L02-Q01 | Keep | Accurate core definition of least privilege. |
| CT-A09-M35-L02-Q02 | Keep | Strong practical contractor example with named identity, narrow scope and defined expiry. |
| CT-A09-M35-L02-Q03 | Keep | Correctly tests just-in-time access as time-bounded elevation for an approved need. |
| CT-A09-M35-L02-Q04 | Revise | The limitation is important, but current distractors are weak. Test a realistic insider-risk situation and make clear that least privilege reduces impact without preventing all misuse. |

**Proposed rewrite — CT-A09-M35-L02-Q04**

A payroll officer has access only to the payroll records needed for their job. The officer's account is later compromised through a convincing phishing message. What does this incident demonstrate about least privilege?

A. Least privilege failed because it should prevent every account compromise  
B. Least privilege can limit the information and actions available to the compromised account, but authentication, monitoring and incident response are still necessary  
C. The organisation should give the officer administrator access to make recovery easier  
D. Access restrictions are unnecessary once employees complete security training

**Correct option:** B  
**Explanation:** Least privilege limits the potential scope and impact of misuse, but it does not prove that an account is trustworthy or prevent every attack. It must be combined with strong authentication, monitoring, reporting and incident response.

### Lesson 3 — Conducting Business Access Reviews

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L03-Q01 | Revise | The purpose is correct but generic. Test a reviewer's decision when permissions no longer match an employee's current duties. |
| CT-A09-M35-L03-Q02 | Revise | Correctly includes employees, contractors, privileged users and service accounts. Strengthen the item to test complete review scope, including non-human identities and third-party access. |
| CT-A09-M35-L03-Q03 | Merge into Module 36 offboarding completion canonical, CT-A09-M36-L05-Q04 | Removing a former employee's account and verifying that access is gone belongs in the dedicated employee offboarding lifecycle. Do not test the same departure check twice. |
| CT-A09-M35-L03-Q04 | Keep | Good focus on recording decisions, rationale and completed remediation for accountability and auditability. |

**Proposed rewrite — CT-A09-M35-L03-Q01**

During a quarterly access review, a manager discovers that an employee who moved from finance to marketing still has permission to export payroll records. What is the most appropriate review outcome?

A. Retain the access because the employee previously worked in finance  
B. Remove every account the employee uses, including access needed for current marketing duties  
C. Confirm the employee's current responsibilities with the manager and resource owner, remove the unjustified payroll permission, and record the decision and completed change  
D. Wait until the employee requests access to payroll again

**Correct option:** C  
**Explanation:** An access review compares effective permissions with current authorised duties. Unnecessary access should be removed through an approved process, while justified access for the new role is retained and the decision is documented.

**Proposed rewrite — CT-A09-M35-L03-Q02**

A company is reviewing access to its customer database and cloud administration platform. Which review scope is most complete?

A. Permanent employees only, because other identities are not part of the organisation  
B. Employees and contractors, plus privileged accounts, service identities and third-party/vendor access that can reach the systems  
C. Only users who signed in during the previous week  
D. Only accounts that have reported a security incident

**Correct option:** B  
**Explanation:** Access reviews must include human and non-human identities, privileged access, contractors and external integrations or providers. Dormant or infrequently used accounts can still retain powerful permissions and should not be ignored.

### Lesson 4 — Managing Business Device Assignments

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L04-Q01 | Merge into CT-A09-M36-L04-Q03 | Device identifier, assigned user and handover dates are already tested by Module 36's employee device handover record. Retain the source ID as provenance. |
| CT-A09-M35-L04-Q02 | Keep | Important distinction between physical return and actual removal of cloud sessions, cached credentials and business access. |
| CT-A09-M35-L04-Q03 | Revise | BYOD policy is a distinct competency, but the current answer is broad. Test how a policy balances business safeguards with personal-device privacy and control boundaries. |
| CT-A09-M35-L04-Q04 | Keep | Explains how custody records support incident scoping without claiming they replace technical logs or prove fault. |

**Proposed rewrite — CT-A09-M35-L04-Q03**

A small organisation permits employees to use personal phones to access work email and documents. Which BYOD policy approach is most appropriate?

A. Require employees to disclose personal passwords and permit unrestricted inspection of all private content  
B. Allow unrestricted access to company data without screen locks or account safeguards  
C. Define approved business access, minimum safeguards, separation of work data where supported, incident/loss reporting and the limits of any organisational management or removal action on personal information  
D. Assume that personal devices cannot create business security risks

**Correct option:** C  
**Explanation:** A BYOD policy should state what business data and services may be accessed, what safeguards are required, how work information is separated or protected where supported, and what the organisation may manage or remove. It should respect personal privacy and avoid claiming universal technical control over an employee's device.

### Lesson 5 — Managing Access When Employee Roles Change

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L05-Q01 | Keep | Tests the mover process: reassess access against new duties rather than retaining the former role's permissions. |
| CT-A09-M35-L05-Q02 | Keep | Useful temporary overlap scenario. A defined scope, accountable owner and expiry prevent handover access becoming permanent. |
| CT-A09-M35-L05-Q03 | Merge into CT-A09-M35-L06-Q02 | Both ask who should approve sensitive resource access. Retain the fuller item that includes the authorised manager and resource owner. |
| CT-A09-M35-L05-Q04 | Revise | The correct evidence concept is sound but generic. Test evidence of both approval and actual effective-permission change, rather than relying on HR title updates or verbal assurance. |

**Proposed rewrite — CT-A09-M35-L05-Q04**

An employee transfers from finance to procurement. The access request has been approved, but the employee reports that the old payroll export permission is still available. Which evidence best demonstrates that the mover change is complete?

A. The employee's new job title appears in the HR system  
B. The manager says the request was sent to IT  
C. The access record shows approval, and a system-level check confirms that the old payroll permission was removed while the required procurement access is active  
D. The employee promises not to open payroll records

**Correct option:** C  
**Explanation:** A role-change process is complete only when the authorised changes are applied and verified in the relevant systems. HR records and approval messages provide context, but they do not prove that effective permissions changed.

### Lesson 6 — Building an Effective Access Management Process

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A09-M35-L06-Q01 | Revise | The lifecycle sequence is correct but abstract. Use a real access request to test that approval precedes provisioning and that reviews and removal follow. |
| CT-A09-M35-L06-Q02 | Merge into CT-A09-M35-L05-Q03 | Both ask who validates sensitive access. Keep the more complete formulation: authorised manager confirms the duty and the resource owner approves access to the resource. |
| CT-A09-M35-L06-Q03 | Merge into Module 36 offboarding records canonical, CT-A09-M36-L05-Q03 | Business-record handling during departure is already covered in the employee offboarding module. Preserve the source ID as provenance. |
| CT-A09-M35-L06-Q04 | Merge into CT-A09-M36-L05-Q04 | The final check that a departing person's access has been removed is directly covered by Module 36's stronger offboarding completion question. |

**Proposed rewrite — CT-A09-M35-L06-Q01**

A department requests access to a new cloud application for three employees. Which sequence best protects the organisation while allowing the employees to begin work?

A. Create all accounts with administrator rights, then ask a manager to approve them later  
B. Confirm the business need and users, obtain manager and resource-owner approval, provision the minimum required roles, verify access, and schedule review and removal when the need ends  
C. Give the department one shared login and leave it active permanently  
D. Allow the application vendor to decide which employee records should receive access

**Correct option:** B  
**Explanation:** A controlled access lifecycle starts with a justified request and approval before provisioning. It then verifies the actual permissions, reviews them as responsibilities change and removes access when no longer authorised.

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| CT-A02-M04-L01-Q01 | CT-A09-M35-L01-Q02 | Authentication establishes identity; authorisation determines allowed actions. The same definition is already tested in Module 04. |
| CT-A09-M36-L05-Q04 | CT-A09-M35-L03-Q03 | Former employee access removal and verification belong in the dedicated offboarding completion flow. |
| CT-A09-M36-L04-Q03 | CT-A09-M35-L04-Q01 | Device identifier, assigned user and handover record are already covered by the onboarding/device handover question. |
| CT-A09-M35-L06-Q02 | CT-A09-M35-L05-Q03 | Both ask who should validate and approve sensitive access. Retain the more complete manager plus resource-owner decision. |
| CT-A09-M36-L05-Q03 | CT-A09-M35-L06-Q03 | Business record transfer and preservation during employee departure are covered in Module 36. |
| CT-A09-M36-L05-Q04 | CT-A09-M35-L06-Q04 | Final verification that access has been removed is covered by the dedicated offboarding completion question. |
| CT-A09-M36-L05-Q04 | CT-A09-M35-L03-Q03 | Former employee account revocation and verification are part of the same offboarding completion competency. |

Keep all source IDs as provenance. Do not delete or alter Academy questions. Where a canonical is from Module 36, it remains a proposed cross-module canonical and should be reconciled with the independent formal-bank copy when Module 36 receives its final review.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 35 boundary |
|---|---|---|
| Module 04 — Strong Authentication | Authentication versus authorisation | Module 04 owns the foundational identity/authentication concepts. Module 35 owns business roles and resource permissions. |
| Module 06 — Account Sessions and Connected Applications | Sessions, grants and retained access | Module 06 owns technical session and application-grant handling. Module 35 owns effective business permissions and access governance. |
| Module 07 — Verify Before You Pay | Approval separation and financial controls | Module 07 owns supplier/payment verification. Module 35 can retain general separation of duties as an access-design principle without duplicating payment verification scenarios. |
| Module 34 — Business Account Protection | Business account ownership, privileged identities and account lifecycle | Module 34 owns account governance. Module 35 owns detailed role, permission, effective-access and review decisions. |
| Module 36 — Employee Onboarding and Offboarding | Device handover, access approval, employee departure and records | Module 36 owns the employee lifecycle and device handover records. Module 35 owns access reviews and role changes while employment continues. |

## 5. Technical accuracy and safety notes

1. **Role versus permission:** A role groups permissions around a responsibility; a permission authorises an action on a resource. A role name alone does not reveal the user's complete effective access.
2. **Authentication versus authorisation:** Authentication establishes an identity; authorisation determines which resources and actions that identity may use. Keep the generic distinction in Module 04 and assess business permission design here.
3. **Effective permissions:** Access can arise from direct grants, nested groups, inherited folder permissions, role assignments, delegated access or connected applications. Inspect effective access at the resource, not only the profile's displayed role.
4. **Least privilege:** Grant the minimum access required for the authorised task and duration. Reassess when duties change. Least privilege reduces potential impact but does not prevent every compromise or misuse.
5. **Just-in-time access:** Temporary elevation should have a justified task, approver, narrow scope, defined duration and evidence of removal. Provider capabilities vary; do not promise automatic expiry unless configured and verified.
6. **Separation of duties:** Separate preparation, approval and execution for sensitive actions where practical. Avoid implying that every small organisation can implement the same degree of separation; document proportionate compensating checks where staffing is limited.
7. **Access review scope:** Include employees, contractors, privileged identities, service accounts, vendors and integrations. Dormant identities can still have active permissions.
8. **Access review evidence:** Record the reviewer, resource owner, decision, reason, date, remediation owner and verified completion. An approval request or HR title change alone does not prove that system permissions changed.
9. **Device custody:** An assignment register supports accountability and incident scoping but does not replace endpoint, identity-provider or application logs and does not prove who caused an incident.
10. **Physical return:** Receiving a laptop or phone does not necessarily terminate cloud sessions, revoke tokens or remove cached credentials. Verify access separately and prepare the device through an approved process before reassignment.
11. **BYOD:** Define permitted business access, minimum safeguards, work-data handling, reporting and privacy boundaries. Do not claim an organisation can inspect or erase all personal content. Technical separation and selective removal depend on the platform and management configuration.
12. **Mover process:** When a person changes roles, add justified access and remove old permissions that are no longer needed. A temporary overlap should have documented approval, narrow scope, an owner and an expiry.
13. **Approval accountability:** Managers validate the employee's duties; the relevant data or system owner determines whether access to that resource is justified. A requester should not approve their own sensitive access without independent control.
14. **Offboarding:** Employee departure and business-record transfer are handled in Module 36. Disabling one login may not remove every session, token or delegated grant; follow the provider's actual controls and verify completion.
15. **Provider variation:** Role inheritance, access expiry, device management, audit logs and selective wipe capabilities vary. Use “where supported” and test the actual configuration.

No question requires specialist escalation for this editorial review. BYOD monitoring, employee privacy and records-retention obligations should be checked against the organisation's actual policy, service configuration and applicable jurisdiction before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L01-Q04, L02-Q04, L03-Q01, L03-Q02, L04-Q03, L05-Q04 and L06-Q01.
- Consolidate the seven source items in the provenance map and retain all source IDs for traceability.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Role Design, Authorisation, Least Privilege, Access Review, Device Custody, BYOD, Mover Process, Separation of Duties and Access Governance.
- Assign one primary domain per question for scoring; secondary tags must not double-count an item.
- Keep answer keys server-side. Randomise questions and options while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 10 keep, 7 revise, 7 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 35 should assess the practical governance of roles, permissions, least privilege, effective access, review evidence, device custody, BYOD boundaries and mover access. Module 36 should own employee onboarding/offboarding, device handover and final departure checks. This division reduces repetition while preserving the full learning coverage across the business pathway.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 36 — Employee Onboarding and Offboarding.
