# Module 30 Assessment Question Review — Account and Device Compromise

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 30 — Account and Device Compromise  
**Source:** `lib/academy/lesson-content/account-device-compromise.ts`  
**Question ID prefix:** `CT-A08-M30`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 8 |
| Revise | 7 |
| Merge | 9 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six curriculum lesson records and all 24 source questions were found. The module progresses through account compromise mechanisms, unauthorised access indicators, compromised email/social-account response, lost-device response, recovery and post-recovery security.

The strongest content is the practical treatment of email as a recovery hub, forwarding rules and retained access, the distinction between inability to sign in and confirmed compromise, and the fact that changing a password alone may not remove all attacker access.

The main repetition is with Modules 05 and 06 (account recovery, sessions and connected applications), Module 21 (lost/stolen devices and IMEI), Module 27 (fake recovery and bypass services), and Module 29 (incident recognition and broad containment). Eight questions should be consolidated with stronger canonical material; seven need more contextual, operational wording.

All recommendations apply to independent formal-assessment copies only. Academy lesson content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Account Compromise

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L01-Q01 | Keep | Password reuse after another service is breached is a clear, foundational credential-stuffing pathway. |
| CT-A08-M30-L01-Q02 | Keep | Strong explanation of email as a recovery gateway. This is an important cross-account risk and should remain a direct competency. |
| CT-A08-M30-L01-Q03 | Keep | Useful safeguard against false positives: inability to sign in can result from outages, expired sessions or provider locks and does not alone prove compromise. |
| CT-A08-M30-L01-Q04 | Keep — canonical persistence review | Strong consolidated check of sessions, recovery details and connected applications. Related questions in Lessons 2 and 6 should map here rather than repeat the same checklist. |

### Lesson 2 — Identifying Unauthorised Account Access

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L02-Q01 | Keep | An unauthorised forwarding rule is a concrete persistence and data-exfiltration indicator. Keep distinct from a generic password-change question. |
| CT-A08-M30-L02-Q02 | Merge into Module 06 location-signal canonical | Approximate login location interpretation is already addressed by Module 06's stronger scenario that combines location, device, browser and time indicators. |
| CT-A08-M30-L02-Q03 | Merge into CT-A08-M30-L01-Q04 | This repeats the sessions, recovery methods, forwarding and connected-applications checklist. L01-Q04 is the cleaner canonical item. |
| CT-A08-M30-L02-Q04 | Revise | “Begin promptly” is correct but vague. Test the order: act on credible active compromise, use trusted controls, preserve relevant evidence where feasible and avoid waiting for perfect certainty. |

**Proposed rewrite — CT-A08-M30-L02-Q04**

A user has credible evidence that an attacker is still accessing their email account and changing recovery settings. What is the safest response?

A. Wait until every log has been collected before taking protective action  
B. Use a trusted device and the provider's official security controls to contain access promptly, while preserving relevant non-secret evidence where doing so does not delay urgent protection  
C. Ask the suspicious session to confirm its identity  
D. Post screenshots containing recovery codes in a public group

**Correct option:** B  
**Explanation:** Credible ongoing access requires prompt containment. Use trusted controls and preserve relevant evidence where practical, but do not let evidence collection delay action that prevents further harm. Never publish passwords, OTPs or recovery codes.

### Lesson 3 — Responding to a Compromised Email or Social Account

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L03-Q01 | Revise | “Use a trusted device” is sound but too general. The revised item should require official controls, password/recovery review and revocation of unauthorised persistence, without implying that a password change alone is sufficient. |
| CT-A08-M30-L03-Q02 | Merge into Module 29 incident-response canonical | Warning contacts through a separate channel after unauthorised messages is already covered in Module 29's general incident response. Keep the source ID as provenance. |
| CT-A08-M30-L03-Q03 | Revise | The linked-account consequence is important. Make the scenario distinguish a recovery hub from every service being automatically compromised; check dependent services for actual reset or access evidence. |
| CT-A08-M30-L03-Q04 | Keep | Clear and useful direction to use the provider's genuine recovery process when sign-in is no longer possible. |

**Proposed rewrite — CT-A08-M30-L03-Q01**

You can still access an email account after discovering an unfamiliar successful session and an unauthorised forwarding rule. Which response best addresses both immediate access and possible persistence?

A. Change the password and assume all other access routes disappear automatically  
B. Use a trusted device and official provider controls to secure the account, revoke unfamiliar sessions and grants, remove unauthorised forwarding, verify recovery methods and review related activity  
C. Delete the mailbox before checking its security settings  
D. Ask the unknown forwarding recipient to delete any messages already received

**Correct option:** B  
**Explanation:** A password change may not terminate all sessions, remove connected-app permissions or delete malicious forwarding rules. Use the provider's official controls to review each access route, secure recovery settings and investigate activity. Removing a rule does not prove that previously copied messages have been deleted.

**Proposed rewrite — CT-A08-M30-L03-Q03**

Your email account is used to reset passwords for a bank, a social-media account and a work portal. After the email account is compromised, what should you conclude about those other services?

A. Every linked service is definitely compromised  
B. The other services are automatically safe if their passwords differ  
C. The email compromise creates a risk to dependent accounts; check their security alerts, reset activity and sessions, then secure any account with evidence of exposure  
D. Delete all linked accounts immediately

**Correct option:** C  
**Explanation:** Access to a recovery mailbox may help an attacker reset other accounts, but it does not prove that every dependent service was accessed. Check each service's activity and recovery events, prioritise high-impact accounts and respond to evidence of exposure.

### Lesson 4 — Responding to a Lost or Compromised Device

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L04-Q01 | Revise | A lost phone may expose active sessions and authentication methods, but the current wording is generic and overlaps Module 21. Focus on how the device's role as an authentication and recovery hub changes account priorities. |
| CT-A08-M30-L04-Q02 | Merge into Module 21 lost-device response canonical | Using a trusted alternative device and verified provider channels to secure accounts after phone theft is already covered in Module 21. |
| CT-A08-M30-L04-Q03 | Merge into Module 21 IMEI canonical | IMEI is a device identifier, not a public live GPS tracking service; Module 21 already covers this misconception. |
| CT-A08-M30-L04-Q04 | Merge into Module 21 remote-erase decision canonical | Remote erase trade-offs involving evidence, backups and recovery are already covered in the dedicated lost-device module. |

**Proposed rewrite — CT-A08-M30-L04-Q01**

A stolen phone was used to receive sign-in codes and approve account recovery requests. The owner also has access to a separate trusted computer. Which risk should guide the response priority?

A. Only the retail value of the missing phone matters  
B. The phone may be a route into accounts and recovery channels, so prioritise securing high-impact accounts and the mobile-number/service relationship through verified provider routes  
C. The phone's IMEI will reveal its live location to anyone who searches online  
D. All accounts are automatically safe once the SIM is removed

**Correct option:** B  
**Explanation:** A phone can function as an authentication device and recovery channel, not just a container for local data. Prioritise accounts that can reset other services, use a trusted alternative device and contact the mobile operator or providers through verified channels. SIM removal or an IMEI number alone does not secure every account.

### Lesson 5 — Understanding Account Data Recovery

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L05-Q01 | Revise | Official provider recovery is correct but repeats Module 05. Strengthen by distinguishing legitimate recovery from bypass claims and asking the learner to verify the exact provider route independently. |
| CT-A08-M30-L05-Q02 | Keep | Important distinction: restoring account access does not reverse a fraudulent transfer. This prevents false expectations and belongs in a general account-recovery module. |
| CT-A08-M30-L05-Q03 | Merge into Module 05 recovery-readiness canonical | Current recovery methods and tested backups repeat Module 05's recovery-channel and backup-readiness content. |
| CT-A08-M30-L05-Q04 | Merge into Module 27 fake-recovery canonical | Unverified bypass services and promises to evade provider identity controls repeat the fake wallet/account recovery service warning already covered in Module 27. |

**Proposed rewrite — CT-A08-M30-L05-Q01**

You cannot sign in to an account after its recovery email and phone number appear to have been changed. A person on social media offers to bypass the provider's checks. What should you do?

A. Pay the person and send the old password  
B. Use the provider's independently verified official recovery process, report the unauthorised recovery changes and avoid anyone offering an unofficial bypass  
C. Give the person an OTP so they can prove their access  
D. Install a remote-access application at the person's request

**Correct option:** B  
**Explanation:** Use the genuine provider recovery route reached independently. Unofficial bypass services may steal money, credentials or identity documents and may undermine legitimate identity checks. Do not disclose passwords, OTPs or recovery codes.

### Lesson 6 — Securing Accounts After Recovery

| Source ID | Decision | Finding |
|---|---|---|
| CT-A08-M30-L06-Q01 | Revise | Password-only recovery is an important misconception, but it repeats the persistence checklist in L01-Q04. Make this item test the consequence of an incomplete recovery rather than repeat the list. |
| CT-A08-M30-L06-Q02 | Merge into CT-A08-M30-L01-Q04 | Same sessions, recovery methods, forwarding and connected-applications review. |
| CT-A08-M30-L06-Q03 | Revise | Official app distribution is sound but generic. Contextualise it as rebuilding access on a replacement device after compromise, including checking the publisher and avoiding copied links or unofficial packages. |
| CT-A08-M30-L06-Q04 | Keep | Good recovery-completion principle: validate access, remove persistence and monitor for recurrence rather than treating one successful login as proof of full recovery. |

**Proposed rewrite — CT-A08-M30-L06-Q01**

After changing the password on a compromised account, the owner continues to receive alerts about actions they did not perform. What is the most likely weakness in the recovery?

A. The new password is too long  
B. The response may have left another access route active, such as a session, recovery method, forwarding rule or connected application  
C. A successful password change proves the account is fully secure  
D. The account must be deleted immediately

**Correct option:** B  
**Explanation:** Password changes do not necessarily revoke every session, remove malicious forwarding or revoke delegated application access. Review the account's other access and recovery mechanisms using official controls and continue monitoring.

**Proposed rewrite — CT-A08-M30-L06-Q03**

After a phone is replaced following a security incident, the owner needs to reinstall the banking and email applications. Which approach is safest?

A. Install APK files shared by the first person offering technical help  
B. Use official app stores or the provider's independently verified distribution channel, check the publisher and avoid links from unsolicited messages  
C. Install modified applications that promise easier account recovery  
D. Reuse an old installation file from an unknown file-sharing group

**Correct option:** B  
**Explanation:** Replacement-device setup is a fresh opportunity to install compromised or counterfeit software. Use verified distribution channels and check the publisher. Do not trust an application solely because its name or icon resembles the genuine service.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 06 canonical sign-in location interpretation | CT-A08-M30-L02-Q02 | Approximate IP/location interpretation already assessed with multiple sign-in indicators. |
| CT-A08-M30-L01-Q04 — review sessions, recovery details and connected applications | CT-A08-M30-L02-Q03 | Repeats the same account-persistence checklist. |
| Module 29 incident-response contact-warning canonical | CT-A08-M30-L03-Q02 | Warning contacts through a separate trusted channel after unauthorised messages. |
| Module 21 lost-device response canonical | CT-A08-M30-L04-Q02 | Secure accounts and contact providers after phone theft through a trusted alternative device. |
| Module 21 IMEI limitation canonical | CT-A08-M30-L04-Q03 | IMEI is not public live GPS tracking. |
| Module 21 remote-erase trade-off canonical | CT-A08-M30-L04-Q04 | Evidence, backups and recovery implications of remote erase. |
| Module 05 recovery-readiness canonical | CT-A08-M30-L05-Q03 | Maintain current recovery methods and tested backups. |
| Module 27 fake-recovery/bypass-service canonical | CT-A08-M30-L05-Q04 | Unverified bypass services and recovery impersonation. |
| CT-A08-M30-L01-Q04 — account persistence review | CT-A08-M30-L06-Q02 | Same checklist repeated after recovery. |

All nine merged source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 30 boundary |
|---|---|---|
| Module 05 — Secure Account Recovery | Recovery email, recovery channels and backup readiness | Module 05 owns preventive recovery setup; Module 30 owns post-compromise account recovery and validation. |
| Module 06 — Account Sessions and Connected Applications | Sessions, location signals, forwarding and connected apps | Module 06 owns session and integration mechanics; Module 30 applies them to account compromise and recovery. |
| Module 18 — Protect Your Devices | Device security and safe application installation | Module 18 owns preventive device controls; Module 30 owns replacement-device security after a compromise. |
| Module 20 — SIM and Mobile Security | SIM takeover and mobile-number recovery | Module 20 owns SIM/number-transfer controls; Module 30 owns the resulting account-security priorities. |
| Module 21 — Lost, Stolen and Shared Devices | Lost-phone response, IMEI and remote erase | Module 21 owns detailed device-loss actions; Module 30 owns the cross-account consequences of device loss. |
| Module 27 — Token Visibility and Wallet Troubleshooting | Fake recovery services | Module 27 owns wallet troubleshooting and fake recovery services; Module 30 applies official recovery principles to accounts generally. |
| Module 29 — First Response to a Security Incident | Incident triage, evidence and warning contacts | Module 29 owns the general incident-response lifecycle; Module 30 owns account/device-specific containment and recovery. |
| Module 31 — Financial Incident Response | Financial account and transaction compromise | Module 31 owns detailed bank/payment response; Module 30 covers access to accounts and recovery channels. |

## 5. Technical accuracy and safety notes

1. **Credential stuffing:** Attackers may test exposed username/password combinations against other services. Password reuse increases risk; a breach of one service does not automatically mean every other account is compromised.
2. **Email as a recovery hub:** An email account can receive password-reset links and security alerts for other services. Compromise creates downstream risk, but dependent accounts must be assessed individually.
3. **Inability to sign in:** It may result from service outages, expired sessions, account locks, forgotten credentials or compromise. Verify provider notices and account activity before making a conclusion.
4. **Persistence:** Attackers may retain access through sessions, recovery methods, forwarding rules, delegated permissions, connected applications or device sessions. A password change alone may not remove all persistence.
5. **Forwarding rules:** Unauthorised rules can expose incoming messages. Removing a rule stops future forwarding through that rule but does not prove previously copied messages were deleted.
6. **Sign-in location:** IP-derived location is approximate and can be affected by mobile carrier routing, VPNs, proxies and provider data. Correlate it with device, browser, time and account activity.
7. **Containment timing:** Act promptly when compromise is credible and ongoing. Preserve relevant evidence where feasible, but do not delay urgent protective actions merely to collect every possible log.
8. **Account recovery:** Use provider-controlled, documented recovery procedures reached through independently verified routes. Avoid bypass agents, unsolicited helpers and requests for OTPs or recovery secrets.
9. **Dependent accounts:** An email recovery hub can expose other accounts to reset attempts. Check actual reset alerts, sessions and suspicious activity; do not claim every linked service is automatically compromised.
10. **Lost devices:** A phone may contain active sessions, authentication apps, email access and recovery channels. Prioritise high-impact accounts and the mobile operator relationship using verified channels.
11. **IMEI:** IMEI is a device identifier used in supported operator or law-enforcement processes. It is not a public live GPS tracking tool. Tracking capabilities and blocking processes vary by country and provider.
12. **Remote erase:** It may remove local data but can affect evidence and local recovery options. Consider backups, device state, safety and incident-response guidance before using it. Do not delay urgent protection where the risk requires action.
13. **Recovery versus transaction reversal:** Restoring an account does not reverse a completed bank or blockchain transfer. Financial recovery is a separate process and is never guaranteed.
14. **Backups and recovery methods:** Keep current, tested recovery methods and protected backups. Test restoration safely without exposing recovery codes or secrets.
15. **Replacement applications:** Use official app stores or provider-verified distribution channels. Check the publisher; avoid modified APKs, unsolicited installation links and unknown file-sharing sources.
16. **Recovery completion:** Validate access, review and remove unauthorised persistence, confirm recovery details and monitor for recurrence. A successful login alone does not prove full recovery.
17. **Privacy and evidence:** Share only necessary, non-secret information with legitimate support or authorised responders. Never disclose passwords, OTPs, private keys or recovery phrases.
18. **Nigeria/Africa context:** Mobile operators, banks and platforms have different procedures for SIM replacement, account recovery, device blocking and fraud reports. Exact contact routes and deadlines must be verified against current official provider information before publication.

No question currently requires specialist escalation for this editorial review. Exact provider recovery procedures, mobile operator actions, remote erase consequences and jurisdiction-specific reporting routes must be validated against current official documentation before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L02-Q04, L03-Q01, L03-Q03, L04-Q01, L05-Q01, L06-Q01 and L06-Q03.
- Consolidate the nine source questions listed in the provenance map; retain every source ID as provenance.
- Primary domain: **Incident Response and Recovery**. Optional secondary tags: Account Security, Device Security, Identity Protection, Mobile Security, Evidence Preservation and Business Security.
- Keep one primary domain per question for scoring; secondary tags must not double-count the item.
- Keep answer keys server-side; never send correct option IDs to the browser.
- Randomise question and option order while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy content status does not imply formal assessment approval.

## 7. Final recommendation

**Disposition: 8 keep, 7 revise, 9 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 30 should focus on the account/device compromise lifecycle: how access is gained, how to distinguish compromise from ordinary access failure, how attackers maintain persistence, how to contain compromised email and social accounts, how device loss affects account recovery, and how to validate a completed recovery. Repeated device-loss mechanics and generic recovery advice should remain in their stronger specialist modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 31 — Financial Incident Response.
