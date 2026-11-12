# Module 20 Assessment Question Review — SIM and Mobile Security

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 20 — SIM and Mobile Security  
**Source:** `lib/academy/lesson-content/sim.ts`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 14 |
| Revise | 4 |
| Merge into canonical item | 6 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total source questions reviewed** | **24** |

Unlike Modules 18 and 19, all six Module 20 lessons and all 24 source questions are present. The module has a useful practical focus, but repeats a small number of concepts across lessons: OTP disclosure, SIM PIN limitations, loss of service, and prioritising the primary email account. Six items are therefore mapped into four canonical items rather than retained as separate assessment questions.

Merging here applies only to independent formal-assessment copies. The original Academy lesson questions must remain unchanged.

## 2. Question-by-question disposition

### Lesson 1 — Understanding SIM and Mobile Security

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L01-Q01 | Revise | Good concept, but the current definition-level question can better test dependency mapping and why one number creates a shared recovery risk. |
| CT-A06-M20-L01-Q02 | Keep — canonical OTP item | Clear, defensible rule against disclosing OTPs to unsolicited callers. Retain as the canonical general OTP-disclosure question for this module. |
| CT-A06-M20-L01-Q03 | Keep | Useful comparison of SMS dependence with passkeys/security keys. Avoid implying every service supports every alternative. |
| CT-A06-M20-L01-Q04 | Keep — canonical SIM PIN item | Accurate distinction between a local SIM PIN and operator-side SIM replacement/porting. Retain as the canonical SIM PIN limitation question. |

**Proposed rewrite — CT-A06-M20-L01-Q01**

A small-business owner uses one mobile number for bank alerts, email recovery and business messaging. Why should the owner list these linked services before choosing additional protections?

A. To identify which accounts may be affected if control of the number is lost and prioritise stronger, independent recovery methods  
B. To make every service use the same password  
C. To ensure that every account can be recovered only by SMS  
D. To transfer ownership of all linked accounts to the mobile operator

**Correct option:** A  
**Explanation:** A phone number can be a dependency for alerts, sign-in or recovery across several services. Mapping those dependencies helps prioritise accounts and reduce reliance on a single channel.

### Lesson 2 — How SIM Swapping Attacks Work

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L02-Q01 | Keep | Clear definition of SIM swapping as fraudulent transfer of a number to a SIM/eSIM controlled by an attacker. |
| CT-A06-M20-L02-Q02 | Keep | Important qualification that sudden loss of service is not proof of SIM swap. Retain as the canonical symptom-versus-proof question. |
| CT-A06-M20-L02-Q03 | Keep | Distinctly tests the attacker's objective: intercepting SMS codes and recovery messages. |
| CT-A06-M20-L02-Q04 | Keep | Appropriate post-confirmation response: work with the operator and separately secure affected accounts. |

### Lesson 3 — SIM Replacement and Number Porting

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L03-Q01 | Keep | Correctly distinguishes replacement within an operator from transfer of a number to another operator. The exact processes can vary. |
| CT-A06-M20-L03-Q02 | Merge into CT-A06-M20-L01-Q02 | Repeats the same OTP-disclosure rule already tested by the canonical general OTP item. Retain this source ID as merged provenance. |
| CT-A06-M20-L03-Q03 | Merge into CT-A06-M20-L01-Q04 | Repeats the SIM PIN limitation already tested by the canonical SIM PIN item. Retain provenance. |
| CT-A06-M20-L03-Q04 | Revise | Strong response to an unrequested port request, but it should explicitly test how to dispute a pending request without following a message link. |

**Proposed rewrite — CT-A06-M20-L03-Q04**

You receive an operator notification that a number-porting request is pending, but you did not request it. What should you do?

A. Open the message link and enter your identity details to cancel it  
B. Wait until your current SIM loses service  
C. Contact the operator through an independently verified channel, report the unauthorised request and ask what steps are available to stop or secure it  
D. Give your PUK to anyone who claims to be handling the request

**Correct option:** C  
**Explanation:** An unexpected port request should be checked promptly through the operator's trusted contact route. Do not use an unverified message link or disclose SIM credentials to an unsolicited contact.

### Lesson 4 — Protecting Accounts Linked to Your Phone Number

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L04-Q01 | Keep | Useful account-dependency inventory question. Complements revised L01-Q01 by testing what the inventory identifies. |
| CT-A06-M20-L04-Q02 | Merge into CT-A06-M20-L06-Q02? | The two items both identify primary email as a recovery hub. Use L04-Q02 as canonical because it is in the lesson specifically about linked accounts; merge L06-Q02 into this item. |
| CT-A06-M20-L04-Q03 | Revise | Good principle, but it currently tests generic authenticator setup. Make the question explicitly test safe transition away from SMS without creating a recovery lockout. |
| CT-A06-M20-L04-Q04 | Merge into CT-A06-M20-L01-Q04 | Repeats the SIM PIN versus operator-level safeguard distinction. Retain provenance. |

**Proposed rewrite — CT-A06-M20-L04-Q03**

You want to stop using SMS as the recovery method for an important account. What should you do before removing the existing phone-number method?

A. Remove it immediately, even if no alternative has been tested  
B. Set up and test a supported alternative authentication/recovery method, securely store any backup codes and confirm that you can still regain access  
C. Send the new authenticator setup key to a support caller  
D. Use the same recovery password on all your accounts

**Correct option:** B  
**Explanation:** A safe transition requires confirming that the replacement method works and that recovery is available. Removing the old method too early can lock the legitimate owner out.

### Lesson 5 — Recognising Suspicious Mobile Network Activity

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L05-Q01 | Keep | A combination of service loss and an operator notice about an unrequested SIM change is a stronger signal than service loss alone. |
| CT-A06-M20-L05-Q02 | Merge into CT-A06-M20-L01-Q02 | Repeats the unsolicited support caller OTP-disclosure rule. Retain provenance. |
| CT-A06-M20-L05-Q03 | Keep | Good evidence-timeline question. It is specific to correlating telecom events, account alerts and suspicious activity. |
| CT-A06-M20-L05-Q04 | Merge into CT-A06-M20-L02-Q02 | Repeats the same symptom-versus-proof lesson about sudden network loss. Retain provenance. |

### Lesson 6 — Responding to Suspected SIM Compromise

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M20-L06-Q01 | Keep | Appropriate immediate telecom response using another trusted phone and independently verified operator contact details. It addresses suspected compromise, not merely a pending port request. |
| CT-A06-M20-L06-Q02 | Merge into CT-A06-M20-L04-Q02 | Repeats the primary email recovery-hub concept. Retain provenance. |
| CT-A06-M20-L06-Q03 | Keep | Strong practical step: warn contacts through a separate channel when the affected number may be controlled by someone else. |
| CT-A06-M20-L06-Q04 | Revise | Good evidence concept, but the list can better distinguish original records from later summaries and prevent public disclosure of secrets. |

**Proposed rewrite — CT-A06-M20-L06-Q04**

After suspected SIM compromise, you are preparing information for the mobile operator and affected financial providers. Which evidence set is most useful and safest to preserve?

A. Original operator notifications, timestamps, case references and relevant transaction records, stored securely with passwords, OTPs and PINs excluded  
B. A public social-media post containing your full identity documents and account credentials  
C. Only a recollection of events written several weeks later  
D. Your SIM PIN and PUK sent to the person handling the complaint

**Correct option:** A  
**Explanation:** Original notifications and contemporaneous records help establish a timeline and support provider investigation. Keep authentication secrets and unnecessary identity information out of shared evidence.

## 3. Consolidation map and provenance

| Canonical assessment item | Source question retained | Source questions merged |
|---|---|---|
| General OTP disclosure to unsolicited callers | CT-A06-M20-L01-Q02 | CT-A06-M20-L03-Q02; CT-A06-M20-L05-Q02 |
| SIM PIN does not prevent operator-side SIM swap/porting | CT-A06-M20-L01-Q04 | CT-A06-M20-L03-Q03; CT-A06-M20-L04-Q04 |
| Sudden loss of service is not proof of SIM swap | CT-A06-M20-L02-Q02 | CT-A06-M20-L05-Q04 |
| Primary email is a recovery hub | CT-A06-M20-L04-Q02 | CT-A06-M20-L06-Q02 |

All merged source IDs must remain in the assessment-bank provenance map. Do not delete or modify their Academy source records. The formal bank should use one canonical item for each repeated competency unless a future specialist review establishes a materially different learning objective.

## 4. Cross-module boundaries

| Related module | Shared topic | Module 20 boundary |
|---|---|---|
| Module 04 — Strong Authentication | Passkeys, authenticator apps, security keys and SMS limitations | Module 20 tests why a phone number is a vulnerable dependency and how to reduce reliance on it. Detailed authentication-factor operation remains in Module 04. |
| Module 05 — Secure Account Recovery | Recovery channels, codes and account restoration | Module 20 owns telecom-number takeover and operator response. General account recovery remains in Module 05. |
| Module 11 — Protect Personal Information | Identity data used in impersonation | Module 20 may explain that exposed subscriber details assist SIM-swap attempts. Data minimisation and document protection remain in Module 11. |
| Module 12 — Identity Documents and Verification | Identity data and SIM registration | Module 20 covers operator subscription changes; Module 12 covers identity-document handling and verification requests. |
| Module 15 — Impersonation and Fake Support | Fake operator/support caller | Module 15 owns the impersonation method. Module 20 owns the telecom-specific consequences and operator safeguards. |
| Module 17 — Specialised Social Engineering Scams | OTP requests and social engineering | Module 17 covers the scam pattern. Module 20 covers the mobile-number takeover pathway and recovery dependencies. |
| Module 18 — Protect Your Devices | SIM PIN and device safeguards | Module 18 covers broad device protection. Module 20 explains the SIM PIN's narrow role and its inability to stop operator-side changes. |
| Module 21 — Lost, Stolen and Shared Devices | Missing phone and account exposure | Module 20 covers loss of control of the subscription/number; Module 21 covers missing or stolen hardware and shared-device exposure. |
| Module 30 — Account Device Compromise | Account takeover following a compromised recovery channel | Module 20 covers telecom compromise indicators and provider coordination; Module 30 owns broader account-compromise response. |

## 5. Technical accuracy and safety notes

1. **SIM replacement, SIM swap and porting:** Use precise terms. A SIM replacement generally moves an existing subscription to a new SIM/eSIM with the same operator. Number porting moves a number between operators. A fraudulent SIM swap can involve an unauthorised replacement or activation; operator terminology and procedures vary.
2. **SIM PIN:** It protects use of the physical SIM/eSIM profile in supported circumstances. It does not prevent an attacker from persuading an operator to make a network-side subscription change.
3. **PUK:** A PUK is a sensitive SIM-unblocking credential. Repeated incorrect PUK attempts can permanently block a SIM in some systems. Do not encourage users to guess or disclose it.
4. **Operator safeguards:** Account PINs, port-out locks, replacement alerts and additional verification are provider- and jurisdiction-dependent. Never claim that all Nigerian operators offer the same feature or that a safeguard is guaranteed.
5. **Network loss:** A sudden loss of service is a warning to investigate, not proof of SIM swap. Outages, coverage, device faults, damaged SIMs, billing restrictions and maintenance can cause similar symptoms.
6. **SMS authentication:** SMS is generally more exposed to phone-number takeover than phishing-resistant passkeys or hardware security keys. However, alternatives depend on service support and user recovery arrangements. Do not remove an existing recovery method before testing a safe replacement.
7. **Account dependency:** A mobile number may receive alerts or support sign-in/recovery, but it does not automatically grant access to every linked account.
8. **Response order:** Contact the operator promptly to secure the subscription, and separately contact banks, email providers and other critical services through official channels. Restoring the number does not automatically secure accounts.
9. **Evidence:** Preserve original alerts, timestamps, provider case references and relevant transaction records. Keep credentials, OTPs, SIM PINs and PUKs secret. Do not post identity documents or account details publicly.
10. **Contact warnings:** If the affected number may be controlled by an attacker, warn contacts through a different trusted channel and tell them to verify payment requests independently.
11. **No recovery guarantee:** Do not promise that an operator can reverse every change, that banks can reverse every transaction or that every compromised number can be restored immediately.

No current question requires specialist escalation. Any future item making a specific claim about Nigerian operator policy, number-porting procedure, legal obligations or guaranteed recovery should be checked against current authoritative provider/regulatory guidance before formal publication.

## 6. Formal assessment-bank implementation

- Keep all 24 Academy source questions unchanged.
- Create independent formal assessment copies.
- Apply the four proposed rewrites to L01-Q01, L03-Q04, L04-Q03 and L06-Q04.
- Consolidate the six merged source items into the four canonical items listed above, retaining every source ID in provenance.
- Keep primary domain as **Device and Mobile Security** (the module's assessment domain); optional secondary tags may include Account Security and Incident Response.
- Store stable option IDs and the correct answer server-side.
- Randomise question and option order while preserving answer mapping.
- Do not expose correct option IDs or answer keys in learner payloads.
- Require formal assessment review approval and publication as separate steps.
- Preserve immutable question/option snapshots for completed attempts.

## 7. Final recommendation

**Recommended disposition: 14 keep, 4 revise, 6 merge, 0 exclude, 0 specialist escalation.**

Module 20 has complete source coverage. Its strongest value is the distinction between SIM-level protection, operator-level subscription changes, phone-number dependencies and the separate recovery of linked accounts. Consolidating repeated OTP, SIM PIN, signal-loss and email-recovery questions will make the formal bank more efficient without losing the underlying learning objectives.

This review is an editorial recommendation. It does not approve or publish the formal assessment items, and it does not change Academy source content.

**Next module:** Module 21 — Lost, Stolen and Shared Devices.
