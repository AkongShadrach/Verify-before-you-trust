# Module 21 Assessment Question Review — Lost, Stolen and Shared Devices

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 21 — Lost, Stolen and Shared Devices  
**Source:** `lib/academy/lesson-content/lost-devices.ts`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 13 |
| Revise | 11 |
| Merge | 0 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six curriculum lessons and all 24 knowledge-check questions are present. The module provides useful coverage of missing-device response, shared/public devices, location and remote locking, account recovery after loss, IMEI misconceptions and safe restoration.

The main editorial opportunity is to make several items more operational and reduce overlap with Modules 06, 18, 20 and 30. No exact duplicate requires removal; the recommended rewrites distinguish device-loss decisions from general account-security or SIM-security rules.

## 2. Question-by-question review

### Lesson 1 — Understanding Lost and Stolen Device Risks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L01-Q01 | Revise | Correctly identifies active sessions and recovery channels, but can test why risk depends on lock, encryption, notification visibility and signed-in services rather than assuming every lost phone is compromised. |
| CT-A06-M21-L01-Q02 | Revise | Official finding/locking service is appropriate, but the question should make the safe sequence and trusted access device explicit. |
| CT-A06-M21-L01-Q03 | Keep | Good distinction between loss and confirmed access. Avoids assuming that theft proves data was accessed. |
| CT-A06-M21-L01-Q04 | Keep | Good evidence-preservation question with useful relevance to reporting and financial disputes. |

**Proposed rewrite — CT-A06-M21-L01-Q01**

A locked phone goes missing. It has device encryption enabled, but message previews are visible on the lock screen and several accounts remain signed in. Which assessment is most accurate?

A. Encryption guarantees that no information can be exposed  
B. The device is certainly compromised because it is missing  
C. The protections reduce some risks, but visible notifications and active sessions may still expose information; assess the accounts and device settings  
D. The phone's screen lock automatically signs out every application

**Correct option:** C  
**Explanation:** Risk depends on the device's configuration and the services signed in. Encryption and a screen lock are valuable safeguards but do not automatically hide lock-screen notifications or revoke account sessions.

**Proposed rewrite — CT-A06-M21-L01-Q02**

Your phone is missing and you can access your accounts from a trusted computer. What is the safest way to attempt to locate or secure it?

A. Use a link sent by an unknown person claiming to have tracking access  
B. Sign in to the manufacturer's official device-finding service using a trusted route, review the available status and use supported lock/report options  
C. Give your account password to a social-media recovery agent  
D. Publish your account recovery codes so someone can help

**Correct option:** B  
**Explanation:** Use the manufacturer's official service through an independently trusted route. Available location, lock and erase functions depend on prior setup, connectivity and device state.

### Lesson 2 — Protecting Accounts on Shared Devices

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L02-Q01 | Revise | Good public-computer hygiene, but it is too absolute about signing out and does not distinguish avoiding sensitive activity from safely ending a necessary session. |
| CT-A06-M21-L02-Q02 | Keep | Accurate private-browsing limitation; useful misconception correction. |
| CT-A06-M21-L02-Q03 | Keep | Good explanation of separate user profiles, without claiming they replace other safeguards. |
| CT-A06-M21-L02-Q04 | Revise | Correct remote session review, but overlaps Module 06. Frame the context as a session left on a shared/public computer and add immediate local sign-out as well as remote review. |

**Proposed rewrite — CT-A06-M21-L02-Q01**

You must briefly use a public computer to access a non-sensitive service. Which practice best reduces the chance of leaving access behind?

A. Save the password so the next visit is faster  
B. Use a private window and assume it hides activity from the network operator  
C. Avoid saving credentials, do not allow the browser to remember the session, sign out when finished and close the session  
D. Leave the account open for the next user

**Correct option:** C  
**Explanation:** Public computers are outside your control. Avoid saving credentials and make sure the service session is ended. Private browsing alone does not make activity invisible to the device or network administrator.

**Proposed rewrite — CT-A06-M21-L02-Q04**

You realise that you forgot to sign out of email on a shared computer after leaving the location. What should you do from your own trusted device?

A. Change your wallpaper  
B. Review the email account's active sessions, revoke the shared-computer session if the service supports it, and change credentials if exposure is suspected  
C. Assume closing the browser remotely happens automatically  
D. Send your password to the computer owner

**Correct option:** B  
**Explanation:** A forgotten session may remain active after you leave. Use the provider's security controls to revoke it. If the password may have been exposed or saved, change it from a trusted device and review recovery settings.

### Lesson 3 — Understanding Device Location and Remote Locking

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L03-Q01 | Keep | Correctly explains why a finding service may display a last-known rather than current location. |
| CT-A06-M21-L03-Q02 | Revise | Correct source recommendation, but overlaps L01-Q02. Distinguish the manufacturer's service from third-party tracking offers and fake recovery portals. |
| CT-A06-M21-L03-Q03 | Keep | Strong personal-safety question: a map pin is approximate and should not trigger confrontation or unsafe entry. |
| CT-A06-M21-L03-Q04 | Revise | Important decision about remote erase, but should explicitly balance data protection, backup availability and evidence preservation without delaying urgent containment in every case. |

**Proposed rewrite — CT-A06-M21-L03-Q02**

A website advertises that it can locate any lost phone using only its phone number or IMEI, and asks for an upfront fee and your email password. What is the safest response?

A. Pay because the site displays a map  
B. Provide the password but not the OTP  
C. Avoid the service; use the device manufacturer's official finding service and report through legitimate operator or law-enforcement channels as appropriate  
D. Enter your banking PIN to confirm ownership

**Correct option:** C  
**Explanation:** A phone number or IMEI is not a public live-location credential. Unverified tracking services may be scams or data-harvesting attempts. Use official device and provider channels.

**Proposed rewrite — CT-A06-M21-L03-Q04**

You are considering remotely erasing a missing phone. Which factor should you assess before issuing the erase command, when circumstances allow?

A. Whether the phone's wallpaper can be restored  
B. Whether important data is backed up and whether any relevant evidence needs to be preserved, while prioritising protection of exposed accounts and personal data  
C. Whether the erase command will change the IMEI  
D. Whether the person who found the phone has approved the action

**Correct option:** B  
**Explanation:** Remote erasure may protect personal information but can remove local evidence and affect recovery of unbacked data. Consider backups and reporting needs, while taking timely steps to secure exposed accounts. If the risk to sensitive information is urgent, do not delay necessary containment solely to preserve the device.

### Lesson 4 — Securing Your Accounts After Device Loss

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L04-Q01 | Keep | Primary email as a recovery hub is a useful account-prioritisation concept. Module 20 also covers this, but here it is applied to device-loss recovery. |
| CT-A06-M21-L04-Q02 | Revise | Correct session-revocation concept but overlaps Module 06. Make the lost-device context and service limitations clearer. |
| CT-A06-M21-L04-Q03 | Keep | Clear financial incident action: promptly contact bank through a verified channel and preserve transaction details. |
| CT-A06-M21-L04-Q04 | Revise | Strong recovery principle, but can distinguish replacement hardware from closing the lost device's access and recovery paths. |

**Proposed rewrite — CT-A06-M21-L04-Q02**

After your phone is stolen, you use a trusted computer to select “sign out of all devices” for an important account. What should you understand about this action?

A. It physically locates and disables the stolen phone  
B. It can invalidate supported sessions, but you should check the provider's confirmation and review other accounts and recovery methods separately  
C. It guarantees that no information was copied before sign-out  
D. It cancels the mobile subscription automatically

**Correct option:** B  
**Explanation:** Session revocation can stop continued access through supported sessions, but it cannot undo information already viewed or copied and does not secure every other service or the mobile subscription.

**Proposed rewrite — CT-A06-M21-L04-Q04**

You buy a replacement phone after the old one is stolen. Which action is still necessary before treating your digital access as secure?

A. Restore all applications and assume the old phone has lost access  
B. Use the same PIN on the new phone and every account  
C. Secure the relevant accounts, revoke old device sessions or trusted-device access where supported, and review recovery methods and the mobile subscription  
D. Delete the purchase receipt

**Correct option:** C  
**Explanation:** Replacing hardware does not automatically revoke old sessions, cancel a stolen SIM or secure account recovery. Review each relevant access path separately.

### Lesson 5 — Understanding IMEI and Device Identification

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L05-Q01 | Keep | Correctly identifies IMEI as a mobile equipment identifier. |
| CT-A06-M21-L05-Q02 | Keep | Important correction: IMEI alone does not provide a member of the public with live GPS tracking. |
| CT-A06-M21-L05-Q03 | Keep | Useful distinction between subscriber phone number and equipment identifier. |
| CT-A06-M21-L05-Q04 | Keep | Good anti-scam question about paid IMEI tracking claims and official reporting channels. |

### Lesson 6 — Recovering and Replacing a Compromised Device

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M21-L06-Q01 | Revise | Good cautious response to a recovered device with suspicious app/session evidence, but needs a clearer distinction between ordinary user action and managed-device/security-team handling. |
| CT-A06-M21-L06-Q02 | Keep | Correctly warns that a backup can restore unwanted apps/settings; avoids the false claim that all backups contain malware. |
| CT-A06-M21-L06-Q03 | Revise | Correctly advises reviewing old sessions, but overlaps Module 06 and L04-Q02. Keep only if the question tests the separate trusted-device registration lifecycle; otherwise consolidate with L04-Q02. |
| CT-A06-M21-L06-Q04 | Keep | Good broad recovery objective: restore trust across device, accounts, sessions, backups and settings. |

**Proposed rewrite — CT-A06-M21-L06-Q01**

A stolen work phone is recovered. It contains an unfamiliar application and the organisation has received an unusual account-session alert. What should the employee do?

A. Reconnect it immediately to all work systems  
B. Follow the organisation's incident process, preserve relevant observations and let authorised IT/security staff assess the device before it is trusted again  
C. Delete the application and conceal the incident  
D. Give the device to an unknown repairer to bypass its controls

**Correct option:** B  
**Explanation:** A recovered device may still be compromised or contain evidence. The authorised team should assess it and decide whether to isolate, examine, reset or re-enrol it.

**Proposed rewrite — CT-A06-M21-L06-Q03**

After replacing a stolen phone, your email provider still lists the old handset as a trusted device. What should you do?

A. Leave it listed because the replacement phone is now active  
B. Share the account password with the phone seller  
C. Remove the old trusted-device entry through the provider's official security settings, and check whether other services maintain separate trusted-device lists  
D. Delete the new phone's screen lock

**Correct option:** C  
**Explanation:** Trusted-device registrations can be separate from ordinary active sessions. Remove devices that are no longer under your control through the provider's official settings, then check other important accounts.

## 3. Cross-module boundaries

| Related module | Shared subject | Module 21 boundary |
|---|---|---|
| Module 06 — Account Sessions and Connected Applications | Session review, token revocation and trusted access | Module 21 tests these controls in the specific context of a missing/shared device. Detailed session and OAuth lifecycle remains in Module 06. |
| Module 18 — Protect Your Devices | Screen locks, encryption, notification privacy and device routines | Module 18 owns prevention. Module 21 owns response when a device is lost, stolen, shared or replaced. |
| Module 20 — SIM and Mobile Security | Number takeover, SIM replacement and phone-linked recovery | Module 20 owns telecom subscription compromise. Module 21 covers the missing handset and its local data/access. |
| Module 11 — Protect Personal Information | Exposure of identity documents and private files | Module 21 covers protecting data on a missing/shared device; Module 11 owns document handling and data minimisation. |
| Module 12 — Identity Documents and Verification | Identity-document copies and misuse | Keep identity-document verification in Module 12; Module 21 covers device access and evidence after loss. |
| Module 17 — Specialised Social Engineering Scams | Fake recovery agents and remote support | Module 17 owns the impersonation scam. Module 21 tests use of official device-finding services and refusal of fake tracking offers. |
| Module 30 — Account Device Compromise | Investigation, containment and trusted-device re-enrolment | Module 21 owns consumer lost-device recovery; Module 30 owns broader account/device compromise analysis. |
| Module 31 — Financial Incident Response | Unauthorised transaction response | Module 21 identifies the immediate bank-contact step after a lost-device incident; Module 31 owns broader financial incident handling. |

## 4. Technical accuracy and safety notes

1. **Loss is not proof of access:** A missing phone may be locked, encrypted and inaccessible. Assess its configuration and available evidence; do not claim that loss alone proves compromise.
2. **Official finding services:** Use the device manufacturer's official account/service, reached independently. Location and remote actions depend on setup, connectivity, power, account access and platform support.
3. **Location precision:** A displayed location may be approximate, delayed or last known. Do not encourage users to confront a suspected thief or enter private property. Personal safety and official reporting take priority.
4. **Remote lock versus erase:** These are different actions. Remote erase may remove local evidence and unbacked data; it does not guarantee recovery or prove that data was not copied. Urgent containment may take priority over evidence preservation.
5. **Public/shared computers:** Private browsing does not hide activity from the device administrator, network operator or websites. Avoid saving credentials, end sessions, and use remote revocation if a session is left behind.
6. **Separate profiles:** Profiles can reduce accidental cross-user access but do not replace encryption, screen locks, updates or administrator controls.
7. **Session revocation:** Service behaviour varies. Revocation can end supported sessions or tokens but cannot undo data already viewed or copied, and may not cancel a mobile subscription or all third-party access.
8. **Primary email:** It often serves as a recovery hub, but not every service uses email in the same way. Secure it early without suggesting it alone resolves every account risk.
9. **IMEI:** IMEI identifies cellular equipment; it is not a public GPS tracker or password. An ordinary user cannot reliably obtain live location merely by entering an IMEI into an arbitrary website. Operator/law-enforcement capabilities and legal processes vary.
10. **IMEI sharing:** Share it only through appropriate operator, manufacturer, insurer or official reporting channels when needed. Avoid posting it publicly or paying unverified tracking services.
11. **Backups:** A backup may restore data and settings, and potentially unwanted applications or configurations. Do not claim that every backup is infected. Use a backup trusted for the relevant time and circumstances.
12. **Recovered managed devices:** Work devices should be handled through the organisation's incident process. Do not reconnect a potentially compromised device to production systems before authorised assessment.
13. **Financial activity:** Report unauthorised transactions promptly through verified bank channels. Do not promise reversal or recovery.
14. **Evidence:** Preserve relevant alerts, timestamps, transaction details, serial/IMEI records and provider case references. Keep credentials and authentication secrets out of evidence submissions.
15. **Replacement does not equal recovery:** A new handset does not automatically terminate old sessions, remove trusted-device registrations, revoke app grants or secure the phone number.

No current question requires specialist escalation. Any question making a specific claim about IMEI tracing, carrier blacklisting, law-enforcement location access, remote erase behaviour or device-forensic recovery should be validated against current provider/platform documentation before formal publication.

## 5. Formal assessment-bank implementation

- Keep all 24 Academy source questions unchanged.
- Create independent formal assessment copies.
- Apply the 11 proposed rewrites to the corresponding assessment copies only.
- No merge or exclusion is required at this stage.
- Keep the primary domain as **Device and Mobile Security**; optional secondary tags may include Account Security, Privacy and Incident Response.
- Preserve source IDs, lesson IDs and source versions for provenance.
- Use stable option IDs and keep correct-answer mappings server-side.
- Randomise question and option order without exposing answer keys.
- Require formal-bank approval and publication as separate lifecycle steps.
- Preserve immutable question/option snapshots for completed attempts.

## 6. Final recommendation

**Recommended disposition: 14 keep, 10 revise, 0 merge, 0 exclude, 0 specialist escalation.**

Module 21 has complete source coverage and provides useful, practical lost-device and shared-device guidance. The proposed revisions strengthen real-world response, clarify the limitations of remote services and IMEI lookup, and reduce overlap with account-session and SIM-security modules.

This review is an editorial recommendation only. It does not approve or publish formal assessment items, and it does not modify the Academy source content.

**Next module:** Module 22 — Network and Internet Safety.
