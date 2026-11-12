# Module 34 Assessment Question Review — Business Account Protection

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 34 — Business Account Protection  
**Source:** `lib/academy/lesson-content/business-account-protection.ts`  
**Question ID prefix:** `CT-A09-M34`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 10 |
| Revise | 3 |
| Merge | 11 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 knowledge-check questions were present. The module covers business account inventory and ownership, privileged accounts, MFA, recovery routes, shared identities and account lifecycle management.

The main editorial issue is substantial repetition with already-reviewed Modules 04–06, 15 and 30. The formal bank should retain business-specific account governance and privileged-account decisions, but it should not repeatedly test generic MFA prompts, factor categories, backup-code storage, OTP disclosure or session/recovery checklists already represented by stronger canonical questions.

All recommendations apply only to independent formal-assessment copies. Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Business Account Security

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L01-Q01 | Keep | Named individual accounts support attribution and role-based access changes. This is a useful business-account foundation. |
| CT-A09-M34-L01-Q02 | Revise | Email as a recovery hub is important, but the current question is a simple recall item and overlaps Module 30. Reframe around identifying business dependencies and prioritising protection. |
| CT-A09-M34-L01-Q03 | Revise | Unique credentials, MFA and reviewed recovery are sound but generic. Test how a business prioritises safeguards for a high-impact account rather than repeating password/MFA basics. |
| CT-A09-M34-L01-Q04 | Merge into CT-A08-M30-L01-Q04 | Reviewing sessions, recovery settings, forwarding rules and connected applications after mailbox compromise is already covered by Module 30's stronger canonical persistence-review item. |

**Proposed rewrite — CT-A09-M34-L01-Q02**

A company's email account is used for supplier correspondence, customer orders and password resets for its cloud and accounting services. Why should the company treat this mailbox as a critical business account?

A. Email is automatically the most secure system in every organisation  
B. Access to the mailbox may expose business information and provide a route to reset or influence other important accounts  
C. Every service connected to email is automatically compromised whenever one message is received  
D. The mailbox needs no separate protection if the accounting system has a password

**Correct option:** B  
**Explanation:** Business email may contain sensitive records and support password recovery or supplier workflows. Its compromise can create a path to other services, but this does not mean every connected service is automatically compromised. Protect the mailbox and investigate dependent accounts based on evidence.

**Proposed rewrite — CT-A09-M34-L01-Q03**

A small organisation can strengthen only a few accounts immediately. Which account should normally receive the highest priority for stronger protection and recovery planning?

A. A temporary account used only to view public notices  
B. An unused account with no access to business systems  
C. A business email administrator account that can reset other users and access sensitive records  
D. A shared guest account restricted to a public information page

**Correct option:** C  
**Explanation:** Prioritise accounts according to privilege, information access, recovery dependencies and potential business impact. An account that can administer identities or reset access to other services can create organisation-wide consequences if compromised.

### Lesson 2 — Securing Business Administrator Accounts

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L02-Q01 | Keep | Correctly identifies the high impact of privileged-account compromise or misuse. |
| CT-A09-M34-L02-Q02 | Keep | Good separation of routine work from privileged administration. The distinction is important for reducing exposure of elevated credentials. |
| CT-A09-M34-L02-Q03 | Keep | Clear least-privilege scenario with a school platform. It tests a practical permission decision rather than a definition. |
| CT-A09-M34-L02-Q04 | Keep | Monitoring creation of administrator accounts and privilege changes is a distinct, high-value business security competency. |

### Lesson 3 — Understanding Business MFA

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L03-Q01 | Merge into CT-A02-M04-L01-Q02 | Password plus security key as two different factor categories is already the canonical factor-type question in Module 04. |
| CT-A09-M34-L03-Q02 | Merge into CT-A02-M04-L01-Q03 | Denying an unexpected authentication prompt and investigating through an official channel is already covered by Module 04's canonical item. |
| CT-A09-M34-L03-Q03 | Merge into Module 04 phishing-resistant authentication canonical | FIDO2 security keys and passkeys are already tested in Module 04. Retain one canonical question there rather than repeat the same method-selection fact in this business module. |
| CT-A09-M34-L03-Q04 | Merge into Module 05 recovery-method canonical | The principle that recovery routes can bypass ordinary authentication is covered in the secure-account-recovery module. Keep the business-specific recovery governance in Module 34's other items, not a repeated generic explanation. |

**Canonical reference for CT-A09-M34-L03-Q03:** Module 04's phishing-resistant authentication item(s), including `CT-A02-M04-L01-Q04`; retain only the strongest reviewed version in the formal bank.

### Lesson 4 — Managing Business Recovery Methods

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L04-Q01 | Merge into Module 05 recovery-contact canonical | An obsolete recovery phone number may route recovery codes to someone no longer authorised. This is already covered by Module 05's recovery-contact/change material. |
| CT-A09-M34-L04-Q02 | Merge into CT-A02-M05-L01-Q04 | Secure storage of backup codes is the canonical recovery-code storage competency in Module 05. |
| CT-A09-M34-L04-Q03 | Merge into CT-A05-M15-L03-Q04 | Refusing to disclose a password, OTP or recovery secret to a purported support agent is covered by Module 15's canonical fake-bank-support item. |
| CT-A09-M34-L04-Q04 | Merge into Module 05 recovery-contact canonical | Reviewing recovery contacts after staff or provider changes repeats the dedicated recovery-method governance content. |

### Lesson 5 — Risks of Shared Business Accounts

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L05-Q01 | Keep | Strong business-specific explanation of weak accountability when several people use one identity. |
| CT-A09-M34-L05-Q02 | Revise | Delegated social-media roles are a useful alternative to a shared login, but the current item is too obvious. Test how to preserve accountability and limit permissions when several people manage an organisational page. |
| CT-A09-M34-L05-Q03 | Merge into Module 06 session/access canonical | Removing delegated access and reviewing retained sessions after a volunteer leaves overlaps the established session and connected-application lifecycle controls. Preserve the source ID as provenance. |
| CT-A09-M34-L05-Q04 | Keep | Important exception-handling question. It recognises that legacy shared accounts may exist while requiring ownership, controlled storage, MFA where supported and regular review. |

**Proposed rewrite — CT-A09-M34-L05-Q02**

A community organisation has three volunteers who publish updates on its official social-media page. The platform supports individual user identities and delegated page roles. Which arrangement best balances accountability and continuity?

A. Give all volunteers the same password and ask them not to change it  
B. Use individual identities with only the page permissions each volunteer needs, and ensure an authorised owner can review and remove access  
C. Publish the password in the organisation's staff group so every volunteer can retrieve it  
D. Make every volunteer a full account administrator even if they only publish routine updates

**Correct option:** B  
**Explanation:** Individual identities make actions more attributable, while delegated roles limit each person's authority. An accountable page owner should review access and remove it when a volunteer's duties end.

### Lesson 6 — Creating and Maintaining Secure Business Accounts

| Source ID | Decision | Finding |
|---|---|---|
| CT-A09-M34-L06-Q01 | Keep | Good account-provisioning control: confirm business need, approval, owner and required role before creation. |
| CT-A09-M34-L06-Q02 | Keep | Relevant lifecycle principle: role changes can make existing permissions inappropriate. This should be cross-checked against Module 35's detailed access-review content during the next cross-module pass. |
| CT-A09-M34-L06-Q03 | Merge into CT-A08-M30-L01-Q04 | Sessions, API tokens, app passwords and delegated permissions may persist beyond a primary login. This is already covered by Module 30's consolidated persistence-review question. |
| CT-A09-M34-L06-Q04 | Keep | Good business continuity and offboarding consideration: transfer required records and ownership before removing access, while preserving audit records and closing all relevant access paths. |

## 3. Consolidation and provenance map

| Canonical assessment reference | Merged source ID | Reason |
|---|---|---|
| CT-A08-M30-L01-Q04 | CT-A09-M34-L01-Q04 | Post-compromise review of sessions, recovery settings, forwarding and connected applications. |
| CT-A02-M04-L01-Q02 | CT-A09-M34-L03-Q01 | Same two-factor-category distinction. |
| CT-A02-M04-L01-Q03 | CT-A09-M34-L03-Q02 | Same immediate response to an uninitiated MFA prompt. |
| Module 04 phishing-resistant authentication canonical, including CT-A02-M04-L01-Q04 | CT-A09-M34-L03-Q03 | Same passkey/security-key phishing-resistance competency. |
| Module 05 recovery-method canonical | CT-A09-M34-L03-Q04 | Recovery routes can restore access or replace factors; already covered in Module 05. |
| Module 05 recovery-contact canonical | CT-A09-M34-L04-Q01 | Obsolete phone/recovery contact may enable unauthorised recovery. |
| CT-A02-M05-L01-Q04 | CT-A09-M34-L04-Q02 | Backup-code storage is already canonical in Module 05. |
| CT-A05-M15-L03-Q04 | CT-A09-M34-L04-Q03 | Fake support must not receive OTPs, passwords or recovery secrets. |
| Module 05 recovery-contact canonical | CT-A09-M34-L04-Q04 | Periodic and event-driven review of recovery contacts is already covered. |
| Module 06 session/access canonical | CT-A09-M34-L05-Q03 | Volunteer offboarding and retained access overlap session and connected-access lifecycle controls. |
| CT-A08-M30-L01-Q04 | CT-A09-M34-L06-Q03 | Persistent sessions, tokens and connected access after a primary login is disabled. |

For references described by competency rather than a single exact ID, use the strongest already-reviewed canonical question from the cited module and record all source IDs. Do not invent a new canonical ID or duplicate a canonical question merely to preserve the 24-item lesson count.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 34 boundary |
|---|---|---|
| Module 03 — Password Security | Unique credentials and password reuse | Module 03 owns password construction, reuse and password-manager fundamentals; Module 34 should focus on business account ownership and prioritisation. |
| Module 04 — Strong Authentication | Factor categories, MFA prompts and phishing-resistant methods | Module 04 owns generic authentication-method knowledge; Module 34 should assess business deployment, ownership and privileged-account protection. |
| Module 05 — Secure Account Recovery | Backup codes, recovery contacts and recovery secrets | Module 05 owns recovery mechanics; Module 34 owns organisational custody, approval and continuity of business recovery. |
| Module 06 — Account Sessions and Connected Applications | Sessions, delegated grants and retained access | Module 06 owns session and application-grant mechanics; Module 34 should focus on business account lifecycle and accountability. |
| Module 15 — Impersonation and Fake Support | OTP and recovery-secret disclosure | Module 15 owns impersonation and fake-support scenarios. |
| Module 30 — Account and Device Compromise | Post-compromise persistence and account review | Module 30 owns the consolidated response checklist; Module 34 should focus on preventive governance and secure provisioning. |
| Module 35 — Business Access Management | Roles, permissions, least privilege and access reviews | Module 35 owns detailed role/permission design and access-review workflows. Module 34 introduces account-level controls and should not repeat those details. |

## 5. Technical accuracy and safety notes

1. **Business account inventory:** Include user, privileged, service, shared/legacy and external-provider accounts. Record purpose, owner, system, privilege, recovery route, dependencies, review date and status. Do not store passwords or OTPs in the inventory.
2. **Named identities:** Use individual identities wherever the platform supports them. Named accounts improve attribution but do not, by themselves, prevent phishing or prove that every action was authorised.
3. **Business email:** Email may contain sensitive records and serve as a recovery channel for other services. Its compromise can enable further attacks, but do not assume every linked service is automatically compromised; investigate actual dependencies and evidence.
4. **Privileged accounts:** Limit administrator membership, use separate standard and privileged identities where practical, protect privileged authentication, monitor high-impact changes and review emergency access.
5. **Least privilege:** Grant only the permissions needed for current duties. A staff member who manages classes or publishes updates should not automatically receive global administrator access.
6. **MFA factor categories:** A password is a knowledge factor; a registered security key is a possession factor. Two passwords or a password and PIN do not create independent MFA.
7. **Phishing resistance:** Passkeys and FIDO2 security keys are designed to resist credential phishing when correctly implemented and supported by the service. Do not imply that every MFA method has equal resistance.
8. **Unexpected prompts:** Deny a prompt that the user did not initiate and report it through a verified route. A prompt is a warning signal, not conclusive proof that access succeeded.
9. **Recovery routes:** Recovery email, phone numbers, backup codes and administrator-assisted recovery can restore access or replace authenticators. Protect them as sensitive access mechanisms and assign organisational custodians.
10. **Backup codes:** Store in an access-controlled secure location, restrict custodians and rotate or replace exposed codes through the genuine service where supported.
11. **Support verification:** Legitimate support should use approved identity-verification procedures, not request passwords, OTPs or full recovery secrets.
12. **Shared accounts:** Individual accounts with delegated roles are preferred. Where a legacy shared identity cannot yet be removed, document an owner and business reason, restrict access, protect credential retrieval, monitor use and plan replacement.
13. **Offboarding:** Disabling a primary login may not revoke every session, token, app password or delegated grant. Remove access through each relevant provider control and verify completion.
14. **Business continuity:** Before closing an employee's account, transfer required business records, domain/subscription ownership and operational responsibilities under an approved process. Preserve required audit records; do not delete logs to simplify offboarding.
15. **Provider variation:** MFA, recovery, session and delegated-access controls vary by service. Questions should say “where supported” or “where available” rather than promise a universal control.

No question requires specialist escalation for this editorial review. Provider-specific configuration and any legal retention or privacy duties should be checked against the actual service and applicable jurisdiction before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply three rewrites: L01-Q02, L01-Q03 and L05-Q02.
- Consolidate the 11 source items in the provenance map; retain every source ID as provenance.
- Primary domain: **Business and Organisational Security**. Optional secondary tags: Account Governance, Privileged Access, MFA Governance, Recovery Management, Shared Accounts, Offboarding and Identity Lifecycle.
- Keep one primary domain per question for scoring. Secondary tags must not double-count an item.
- Keep answer keys server-side; do not send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank approval and publication. Academy lesson status does not imply assessment approval.

## 7. Final recommendation

**Disposition: 10 keep, 3 revise, 11 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 34 should test business account ownership, administrator risk, least-privilege decisions, privileged activity monitoring, shared-account accountability and safe account lifecycle management. Generic MFA and recovery mechanics belong in their stronger existing canonical modules. Module 35 should take the deeper role, permission and access-review material without repeating Module 34's account-level governance.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 35 — Business Access Management.
