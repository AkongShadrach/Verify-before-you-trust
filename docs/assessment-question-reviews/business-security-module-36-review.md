# Module 36 Assessment Question Review — Employee Onboarding and Offboarding

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 36 — Employee Onboarding and Offboarding  
**Source:** `lib/academy/lesson-content/employee-onboarding-offboarding.ts`  
**Question ID prefix:** `CT-A09-M36`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 7 |
| Revise | 6 |
| Merge | 11 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 knowledge-check questions were present. The module covers identity verification, account provisioning, authentication enrolment, employee orientation, role-based access, device handover, MFA, employee departure, business-record continuity and successor ownership.

The main overlap is with Modules 04 (authentication and MFA), 15 (fake support and OTP disclosure), 30 (post-compromise persistence), 34 (business account governance) and 35 (role permissions and device handover). Several items also repeat within this module, especially individual account purpose, business-record transfer and final offboarding checks. Consolidation should preserve the complete employee lifecycle without testing the same definition or checklist multiple times.

All recommendations apply to independent formal-assessment copies only. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Secure Employee Onboarding

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L01-Q01 | Keep | Appropriate control before provisioning: verify the person and obtain approved role-based access authorisation. |
| CT-A09-M36-L01-Q02 | Keep | Clear individual-account accountability principle. Retain this as the module's canonical item on why employees receive named identities. |
| CT-A09-M36-L01-Q03 | Revise | The approved secure-enrolment principle is correct but generic. Use a realistic first-day scenario to test identity verification, one-time setup and the employee creating their own authenticator without receiving a reusable password through an insecure channel. |
| CT-A09-M36-L01-Q04 | Keep | Useful onboarding orientation competency: employees need to know how to report suspicious messages, unexpected prompts and incidents from the start. |

**Proposed rewrite — CT-A09-M36-L01-Q03**

A new employee receives a message containing a temporary sign-in link and a reusable password, but the message came from an unfamiliar number. What should the employee and administrator do?

A. Use the link because it mentions the organisation's name  
B. Share the password with the manager to confirm it is genuine  
C. Verify the onboarding instruction through a known organisational channel, then complete first sign-in and authenticator enrolment through the approved identity service  
D. Forward the password to the whole team so someone can test it

**Correct option:** C  
**Explanation:** Initial access instructions must be verified through a trusted channel. The employee should establish their own authentication through the genuine identity service. Reusable credentials should not be distributed through unverified messages or group chats.

### Lesson 2 — Creating Employee Accounts

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L02-Q01 | Merge into CT-A09-M36-L01-Q02 | This repeats the principle that an individual account creates attributable identity and activity. Keep the clearer Lesson 1 item as the canonical source. |
| CT-A09-M36-L02-Q02 | Revise | Duplicate-account handling is important, but the current answer is broad. Test the need to identify ownership, existing permissions, retained sessions and records before deciding whether to reuse, reactivate or retire an identity. |
| CT-A09-M36-L02-Q03 | Merge into Module 35 role/permission canonical | Managed groups and role profiles applying permissions aligned to duties are already addressed in Module 35. Preserve this source ID as provenance. |
| CT-A09-M36-L02-Q04 | Revise | Named employee plus organisational owner is sound but generic. Test ownership for a contractor or temporary employee, including a sponsor and end date. |

**Proposed rewrite — CT-A09-M36-L02-Q02**

A returning contractor is due to start a new assignment. The identity system shows an older account with the same name, but its owner, permissions and current status are unclear. What is the safest next step?

A. Create another account with administrator access immediately  
B. Share the old account password with the contractor  
C. Verify the person's identity and contract, investigate the existing account's ownership and access, then follow the approved reuse, reactivation or retirement process before granting only the new assignment's required access  
D. Assume the old account is harmless because the previous contract ended

**Correct option:** C  
**Explanation:** Duplicate identities can leave orphaned access, conflicting permissions and incomplete audit trails. Confirm identity and business need, inspect the old account's status and retained access, and resolve it through the approved identity lifecycle before provisioning.

**Proposed rewrite — CT-A09-M36-L02-Q04**

A company hires a six-week contractor who needs access to one project workspace. Which account-ownership arrangement is most appropriate?

A. A shared account owned by the entire department  
B. A named contractor identity linked to an accountable internal sponsor, with the approved project scope and end date recorded  
C. An administrator account with no named owner  
D. The personal account of a former contractor

**Correct option:** B  
**Explanation:** A contractor should have an attributable identity and a named internal sponsor responsible for the business relationship. Scope and end date make access reviewable and support timely removal when the assignment ends.

### Lesson 3 — Setting Up Employee MFA

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L03-Q01 | Merge into CT-A02-M04-L01-Q02 | Password plus registered security key as two different factor categories is already covered by Module 04's factor-type canonical. |
| CT-A09-M36-L03-Q02 | Merge into CT-A02-M04-L01-Q03 | Denying an unexpected MFA prompt and reporting it through an official route is already covered in Module 04. |
| CT-A09-M36-L03-Q03 | Merge into Module 04 phishing-resistant authentication canonical | Passkeys and hardware security keys are already assessed in Module 04. Keep the strongest reviewed version there rather than repeating the same method-selection fact. |
| CT-A09-M36-L03-Q04 | Merge into CT-A05-M15-L03-Q04 | Refusing to disclose a one-time code to a purported IT/support caller is already covered by Module 15's fake-support canonical. |

All four source IDs remain in provenance. Module 36 can still teach MFA enrolment operationally in its lesson content; the formal assessment does not need four repeated generic MFA questions.

### Lesson 4 — Assigning Access and Devices to Employees

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L04-Q01 | Merge into Module 35 least-privilege canonical | Assigning access according to approved duties and business need is already assessed in Module 35's least-privilege and role-design questions. |
| CT-A09-M36-L04-Q02 | Merge into Module 34 shared-account canonical | Avoiding generic shared employee logins and preserving accountability are already addressed in Module 34. |
| CT-A09-M36-L04-Q03 | Keep | Strong practical device handover record item. It is the canonical source for the device identifier, assigned user, issue date and condition; Module 35's duplicate inventory item should map here. |
| CT-A09-M36-L04-Q04 | Revise | Device baseline controls are important, but the current answer is broad. Test a device that was previously used by another employee and require a controlled preparation check before business access. |

**Proposed rewrite — CT-A09-M36-L04-Q04**

A laptop returned by a departing employee is being prepared for a new staff member. Which step should happen before the new employee uses it for business access?

A. Hand it over immediately because the previous employee returned the charger  
B. Confirm that the device has been processed under the approved reassignment procedure, including removal of the previous user's data and sessions as appropriate, required updates and security settings, and the new employee's authorised access  
C. Keep the previous employee's account active so files remain easy to find  
D. Disable security controls to avoid conflicts between users

**Correct option:** B  
**Explanation:** Physical return alone does not make a device ready for reassignment. Follow the organisation's device preparation and data-handling process, verify the prior user's access and data have been handled appropriately, apply the security baseline and configure only the new employee's approved access.

### Lesson 5 — Understanding Secure Employee Offboarding

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L05-Q01 | Merge into CT-A08-M30-L01-Q04 | The fact that disabling email may leave sessions, tokens and connected access is already covered by Module 30's consolidated persistence-review canonical. |
| CT-A09-M36-L05-Q02 | Revise | The timing principle is correct but overly absolute. Make the scenario distinguish planned departures, immediate risk-based suspension and authorised effective time, with coordination and documented authority. |
| CT-A09-M36-L05-Q03 | Keep | Important business-record continuity and retention competency. This is the canonical record-transfer item for the module; the duplicate in Lesson 6 should merge here. |
| CT-A09-M36-L05-Q04 | Keep | Strong final offboarding verification concept covering systems, asset records, completed actions and exceptions. This is the canonical completion check; the duplicate in Lesson 6 should merge here. |

**Proposed rewrite — CT-A09-M36-L05-Q02**

An employee's planned final working day is Friday, but HR informs IT on Wednesday that the departure date has been formally brought forward to Wednesday afternoon. What should the access team do?

A. Leave all access active until the original Friday date without checking the updated authorisation  
B. Disable every account immediately when any colleague mentions a possible departure  
C. Confirm the updated instruction through the authorised HR/management workflow, coordinate the effective removal time with the responsible owners, and document any approved transition or exception  
D. Wait until the next quarterly access review

**Correct option:** C  
**Explanation:** Access removal should follow an authorised and current departure instruction. The effective time may change, and urgent risk may justify earlier suspension under policy. Verify the instruction, coordinate required business continuity and record any approved exception rather than acting on an informal message or stale date.

### Lesson 6 — Managing Access During Employee Departure

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M36-L06-Q01 | Keep | Distinct continuity issue: appointing an authorised successor before removing the only administrator prevents lockout while allowing the departing person's access to be removed. |
| CT-A09-M36-L06-Q02 | Revise | Organisation-controlled recovery is a sound principle but the question is too simple. Test transfer of service ownership and recovery control without retaining the departing employee's personal contact. |
| CT-A09-M36-L06-Q03 | Merge into CT-A09-M36-L05-Q03 | This repeats the business-record preservation and transfer question. Retain the clearer Lesson 5 item. |
| CT-A09-M36-L06-Q04 | Merge into CT-A09-M36-L05-Q04 | This repeats the final access-removal and successor-ownership checklist. Retain the fuller Lesson 5 completion check and include successor ownership in its implementation notes. |

**Proposed rewrite — CT-A09-M36-L06-Q02**

A departing employee is the only named recovery contact for the organisation's domain registrar and cloud billing account. What should the organisation do before the employee's access is removed?

A. Keep the employee's personal email as the permanent recovery address  
B. Transfer service ownership and recovery to an authorised organisation-controlled identity, verify the successor's access and recovery route, and then remove the departing employee's access  
C. Publish the recovery details so other staff can use them  
D. Disable the service to avoid changing its ownership

**Correct option:** B  
**Explanation:** Critical services need an accountable organisational owner and a tested recovery route. Transfer ownership through the provider's genuine process, verify that the successor can administer and recover the service, then remove the departing employee's access. Do not retain a former employee's personal contact as the organisation's permanent recovery mechanism.

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| CT-A09-M36-L01-Q02 | CT-A09-M36-L02-Q01 | Repeated explanation of why individual employee accounts support attribution and accountability. |
| CT-A02-M04-L01-Q02 | CT-A09-M36-L03-Q01 | Same authentication factor-category distinction. |
| CT-A02-M04-L01-Q03 | CT-A09-M36-L03-Q02 | Same response to an unexpected MFA push prompt. |
| Module 04 phishing-resistant authentication canonical | CT-A09-M36-L03-Q03 | Same passkey/security-key method-selection competency. |
| CT-A05-M15-L03-Q04 | CT-A09-M36-L03-Q04 | Same refusal to disclose OTP/MFA code to fake support. |
| Module 35 least-privilege/role canonical | CT-A09-M36-L04-Q01 | Assigning permissions based on approved duties is already assessed in Module 35. |
| Module 34 shared-account canonical | CT-A09-M36-L04-Q02 | Generic shared-login accountability is already assessed in Module 34. |
| CT-A09-M36-L04-Q03 | CT-A09-M35-L04-Q01 | Module 35's duplicate device-assignment register item maps to this more concrete handover record question. |
| CT-A08-M30-L01-Q04 | CT-A09-M36-L05-Q01 | Disabling email may leave sessions, tokens and connected access; Module 30 owns the persistence checklist. |
| CT-A09-M36-L05-Q03 | CT-A09-M36-L06-Q03 | Duplicate business-record preservation/transfer question within Module 36. |
| CT-A09-M36-L05-Q04 | CT-A09-M36-L06-Q04 | Duplicate final verification that access is removed and successor ownership is in place. |

All merged source IDs remain in provenance. Do not delete or modify Academy source questions. Where a canonical is described by competency rather than a single exact ID, use the strongest already-reviewed item from the named module and record all source IDs. Do not invent canonical IDs.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 36 boundary |
|---|---|---|
| Module 04 — Strong Authentication | Factor types, MFA prompts and phishing-resistant methods | Module 04 owns generic authentication-method knowledge; Module 36 owns the employee onboarding workflow for initial enrolment. |
| Module 05 — Secure Account Recovery | Recovery methods and backup codes | Module 05 owns recovery mechanics; Module 36 owns organisational transfer of recovery ownership during employee departure. |
| Module 15 — Impersonation and Fake Support | OTP disclosure to fake support | Module 15 owns impersonation scenarios; Module 36 teaches employees to use the approved internal reporting and support route. |
| Module 30 — Account and Device Compromise | Sessions, tokens, connected access and persistence | Module 30 owns the technical post-compromise persistence checklist; Module 36 owns the authorised employee departure process and verifies its completion. |
| Module 34 — Business Account Protection | Account ownership, shared identities and recovery contacts | Module 34 owns business account governance; Module 36 applies those principles during onboarding and offboarding. |
| Module 35 — Business Access Management | Role permissions, least privilege, device assignment and access reviews | Module 35 owns detailed access design and reviews; Module 36 applies approved roles and handles device custody and employee transitions. |

## 5. Technical accuracy and safety notes

1. **Identity verification:** Confirm the individual and engagement through the organisation's approved, proportionate process before creating accounts or granting access. Verify unusual changes through a previously known channel.
2. **Account ownership:** Give each employee an individual identity where supported. Maintain an accountable organisational owner for critical services, shared/legacy identities and service accounts.
3. **Duplicate identities:** Investigate ownership, status, access, sessions, audit records and dependencies before reusing, reactivating or retiring an old account. Do not create duplicates as a shortcut.
4. **Role provisioning:** Managers establish the business need; relevant system/data owners approve access to their resources. Apply least privilege and record exceptions, owners and expiry/review points.
5. **Initial authentication:** Employees should complete enrolment through the genuine organisational identity service. Do not distribute reusable passwords or OTPs through ordinary group chat or unverified messages.
6. **MFA:** A password is a knowledge factor; a registered security key is a possession factor. Passkeys/security keys can provide phishing-resistant authentication when correctly implemented and supported. Provider implementations vary.
7. **Unexpected prompts and support:** Deny an authentication request the employee did not initiate and report it through a verified route. Never disclose one-time codes, passwords or recovery secrets to a caller.
8. **Employee orientation:** Cover acceptable use, data handling, phishing/reporting, approved applications, device care, access responsibilities and escalation routes. A signed acknowledgement alone does not prove understanding.
9. **Device custody:** Record asset identifier, assigned user, issue/return dates, condition and accountable owner. Do not collect personal passwords, private messages or unnecessary personal data in an asset register.
10. **Device reassignment:** Physical return does not automatically remove cloud sessions, cached credentials or stored data. Process the device through approved data-handling, reset/redeployment and security-baseline steps before reassignment.
11. **Offboarding authority:** Use an authorised, current HR/management instruction and effective time. Earlier suspension may be necessary for urgent security or safety reasons, but should follow authorised policy and be documented.
12. **Access removal:** Disabling email alone may not revoke sessions, API tokens, app passwords, delegated access or separate vendor accounts. Verify each relevant service using its actual controls.
13. **Business records:** Preserve and transfer records under authorised continuity, retention, privacy and legal procedures. Do not send all business records to a personal email or delete them automatically on departure.
14. **Successor ownership:** Before removing the only administrator, transfer ownership and recovery to an authorised successor and verify that the successor can administer the service. Do not leave a former employee's personal contact as the permanent recovery route.
15. **Completion evidence:** Verify identities, sessions, tokens, external services, devices, records and exceptions. Document actions and outstanding exceptions; do not rely only on verbal assurance or physical asset return.
16. **Contractors and temporary staff:** Use named identities, an accountable internal sponsor, defined scope and end dates. Review extensions and remove access when the approved engagement ends.
17. **Jurisdictional obligations:** Employment records, privacy, retention and device monitoring requirements depend on the organisation and applicable law. Avoid making universal legal claims in assessment explanations.

No question requires specialist escalation for this editorial review. Employment, privacy, monitoring and retention obligations should be checked against the organisation's actual policy and applicable jurisdiction before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply six rewrites: L01-Q03, L02-Q02, L02-Q04, L04-Q04, L05-Q02 and L06-Q02.
- Consolidate the 11 source items listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Employee Lifecycle, Identity Provisioning, Account Ownership, MFA Enrolment, Device Custody, Contractor Access, Offboarding, Business Continuity and Recovery Ownership.
- Use one primary domain per question for scoring; secondary tags must not double-count an item.
- Keep answer keys server-side; never expose correct option IDs in browser payloads.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 7 keep, 6 revise, 11 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 36 should own the employee lifecycle: identity verification and provisioning, onboarding orientation, device handover, authorised departure timing, business-record continuity, successor ownership and verified offboarding completion. Generic MFA mechanics belong in Module 04, role and least-privilege design in Module 35, and technical persistence checks in Module 30. This division reduces repetition without losing the operational controls required for a secure employee transition.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 37 — Business Payment Security.
