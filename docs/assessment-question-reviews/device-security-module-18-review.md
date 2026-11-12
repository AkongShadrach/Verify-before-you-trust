# Module 18 Assessment Question Review — Protect Your Devices

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 18 — Protect Your Devices  
**Source file:** `lib/academy/lesson-content/devices.ts`  
**Review scope:** All Module 18 question records currently present in the registered Academy content source

## 1. Important source-content limitation

The curriculum defines six lessons for Module 18:

1. Understanding Device Security
2. Understanding Screen Locks and Device Authentication
3. Why Software and Security Updates Matter
4. Understanding Malware and Device Infection
5. Common Ways Devices Become Compromised
6. Building a Device Security Routine

However, the current registered Academy content contains only **one Module 18 lesson**, `CT-A06-M18-L01`, with four knowledge-check questions. The other five Module 18 lesson records and their expected 20 questions are not present in the currently registered content files.

The review below therefore covers **4 available questions, not 24**. It would be misleading to invent or mark the missing 20 as reviewed. This is a source-content completeness issue that should be addressed in the Academy lesson-content workstream before the full module assessment review can be closed.

The source lesson is currently marked `draft`. That status is separate from the formal assessment bank's review and publication lifecycle.

## 2. Review outcome for available questions

| Disposition | Count |
|---|---:|
| Keep | 2 |
| Revise | 2 |
| Merge | 0 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Available questions reviewed** | **4** |

These decisions apply only to the four source questions that exist today.

## 3. Question-by-question review

### CT-A06-M18-L01-Q01 — What device security means

**Decision: KEEP**

The question asks for the best description of device security. The correct answer appropriately describes a layered combination of settings, updates, applications and safe habits.

**Why it works**
- Establishes a useful foundational definition.
- Avoids suggesting that one antivirus application or one setting is sufficient.
- Fits the introductory lesson and does not duplicate a narrow technical control.

**Editorial note:** Retain the item in the independent formal bank. In a future assessment version, consider using a short scenario to test layered thinking, but no rewrite is necessary now.

### CT-A06-M18-L01-Q02 — Slow device symptoms

**Decision: KEEP**

The question asks what should be concluded when a phone becomes slow. The correct answer states that the symptom requires investigation but does not prove compromise.

**Why it works**
- Correctly avoids diagnosing malware from one nonspecific symptom.
- Encourages evidence-based troubleshooting rather than panic or an immediate factory reset.
- Supports a valuable distinction between a warning sign and proof of compromise.

**Technical note:** Slow performance can result from storage pressure, background processes, battery or hardware issues, software bugs, updates or malware. A single symptom is not sufficient to attribute cause.

### CT-A06-M18-L01-Q03 — Unknown APK sent as bank protection

**Decision: REVISE**

The current question's correct action—do not install an untrusted file and verify the message with the bank—is sound. However, its specific focus on an unknown APK and an unsolicited installation request belongs more directly in Module 19, Safe Applications and Permissions, which explicitly covers application distribution, malicious applications and sideloading.

**Proposed independent formal-bank rewrite**

A phone displays an unexpected warning claiming that the device is no longer secure. It urges you to disable built-in protection and install a “security cleaner” immediately. What is the safest response?

A. Disable the phone's protections so the cleaner can install  
B. Install it because the warning appeared on the device  
C. Do not follow the warning's instructions; check the device's security status through its built-in settings or a trusted support route  
D. Forward the warning to contacts so they can test it

**Correct option:** C

**Explanation:** A warning can be fabricated by a malicious page, advertisement or application. Do not disable protections or install software because an unverified prompt demands it. Check the device through its built-in security settings or a trusted support channel.

**Boundary:** Module 18 tests safe response to device-level security warnings. Module 19 owns application sourcing, permissions, sideloading and removal of suspicious applications.

### CT-A06-M18-L01-Q04 — Protecting the connected email account

**Decision: REVISE**

The current answer correctly notes that email is often used for account recovery and security notifications. The question is valid but overlaps substantially with Modules 03–06, which already cover password security, authentication, account recovery and sessions. A device-security assessment should test the device-specific consequence of leaving a recovery mailbox exposed on an accessible or shared device.

**Proposed independent formal-bank rewrite**

You lend your unlocked phone to someone so they can make a call. Your email inbox is open, and incoming notifications display account-reset codes. What is the best preventive change before lending the device again?

A. Leave the inbox open but reduce screen brightness  
B. Secure the device before handing it over, close sensitive sessions where appropriate and hide sensitive notification content on the lock screen  
C. Share the email password so the other person can close the messages  
D. Turn off all device updates

**Correct option:** B

**Explanation:** An accessible email session and visible recovery notifications can expose the route used to reset other accounts. Lock the device before lending it, avoid leaving sensitive sessions open and configure notification privacy. Do not share passwords or recovery codes.

**Boundary:** Module 18 tests physical device access and local exposure. Detailed password, MFA and account-recovery controls remain in Modules 03–06.

## 4. Cross-module boundaries

| Related module | Potential overlap | Module 18 boundary |
|---|---|---|
| Module 03 — Password Security | Passwords and credentials stored on devices | Keep password construction, reuse and manager use in Module 03. Module 18 tests local device access and exposure. |
| Module 04 — Strong Authentication | Screen lock and device authentication | Module 18 should cover device unlock controls and physical access. Module 04 remains the home for MFA, passkeys and authentication factors across services. |
| Module 05 — Secure Account Recovery | Email and recovery notifications | Module 18 tests device-local exposure of recovery channels; Module 05 owns recovery procedures and recovery-factor protection. |
| Module 06 — Account Sessions and Connected Applications | Active sessions on a device | Module 18 may identify the risk of an accessible device. Detailed session review, OAuth grants and revocation remain in Module 06. |
| Module 14 — Recognise Phishing Messages | Malicious prompts and urgent warnings | Module 14 owns message-based phishing recognition. Module 18 tests safe device-level response without assuming every warning is malware. |
| Module 17 — Specialised Social Engineering Scams | Fake remote support and malicious installation pressure | Module 17 owns the impersonation technique; Module 18 owns the baseline device-protection response. |
| Module 19 — Safe Applications and Permissions | Unknown APKs, application sources and permissions | Move the specific unknown-APK learning objective to Module 19; keep Module 18 focused on broad device security and safe device behaviour. |
| Module 20 — SIM and Mobile Security | Phone number and mobile-network risks | Keep SIM replacement, number porting and carrier protections in Module 20. |
| Module 21 — Lost Devices | Lost or stolen device response | Module 18 should cover preventive device security; Module 21 owns the response after a device is missing or stolen. |

## 5. Technical and editorial safeguards for the remaining five lessons

When the missing lesson content is created, the formal assessment questions should cover these distinct competencies without simply repeating the four available items:

- **Screen locks and device authentication:** strong, unique device unlock methods; biometric convenience and limitations; lock-screen notification privacy; failed-attempt and auto-lock settings; distinguish device unlock from account MFA.
- **Software and security updates:** supported operating systems; timely security updates; official update mechanisms; risks of unsupported devices; avoid implying that every update is risk-free or that updates alone prevent compromise.
- **Malware and device infection:** distinguish malware from ordinary performance problems; recognise suspicious behaviour without overdiagnosis; understand spyware, banking trojans and malicious configuration profiles at an appropriate learner level; safe isolation and reporting.
- **Common compromise routes:** malicious applications, phishing, unsafe downloads, exposed devices, insecure configurations and social engineering; avoid making any one symptom conclusive.
- **Device security routine:** backups, update checks, screen lock, app review, notification privacy, device-finding readiness and safe physical handling; distinguish preventive preparation from incident response after loss.

These are coverage recommendations, not a substitute for reviewing source questions that do not yet exist.

## 6. Formal assessment-bank implementation instructions

- Keep the four original Academy questions unchanged.
- Create independent formal-bank copies only.
- Apply the two proposed rewrites to Q03 and Q04 in the independent formal bank.
- Preserve source IDs and provenance for both revised items.
- Do not invent source IDs or create placeholder questions for the five missing lessons.
- Do not treat this partial review as full Module 18 approval.
- When the missing lesson content becomes available, review all new questions and compare them with Modules 03–06 and 14–21 before approving the module's full assessment set.
- Keep correct answers server-side; do not expose answer keys or correct option IDs to learners.
- Preserve immutable question/option snapshots for completed assessment attempts.

## 7. Final recommendation

**Available content:** 4 questions reviewed — 2 keep, 2 revise, 0 merge, 0 exclude, 0 specialist escalation.

**Module status:** Partial review only. Five of the six curriculum lessons are missing from the currently registered Academy content source, so 20 expected knowledge-check questions are not available for review.

The immediate priority is to complete or register the five missing lesson-content records. Once they exist, the remaining Module 18 assessment questions can be reviewed properly. The existing Academy source file has not been modified by this review.

**Next module:** Do not mark Module 18 complete until its missing source content is supplied. The next full module review should proceed only after the Module 18 content gap is resolved, or the user explicitly chooses to continue past it and return later.
