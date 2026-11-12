# Account Security — Module 05 Question Review: Secure Account Recovery

**Branch:** feature/pi-network-integration  
**Source:** Academy Module 05, six lessons, 24 knowledge-check questions  
**Purpose:** AI-led editorial review for independent formal-assessment copies. Original Academy content remains unchanged.

## Batch result

All 24 questions from the actual Module 05 source were screened together. The main repeated concept groups are:
- protecting a recovery email as a gateway to other accounts;
- secure storage of recovery/backup codes;
- refusing requests to disclose OTPs, recovery codes or reset links;
- suspected SIM replacement or number-transfer fraud;
- changing or replacing obsolete recovery details.

These repetitions are useful teaching reinforcement in lessons, but the formal assessment should test distinct decisions rather than repeat the same response. The decisions below apply to independent assessment copies only.

## 1. Recovery email as a gateway

**Canonical source:** CT-A02-M05-L01-Q01  
**Related source:** CT-A02-M05-L02-Q01

Keep one direct question on why a recovery inbox is security-critical. Rewrite the second to test how to investigate a compromised recovery mailbox.

**Rewritten assessment item — suspicious mailbox forwarding**

A staff member's primary email account is used to reset access to the organisation's cloud storage and finance portal. The staff member notices an unfamiliar forwarding rule in the mailbox. What should they do?

- Ignore it because the mailbox password has not changed.
- Treat it as possible unauthorised access, secure the mailbox through the genuine provider, remove unauthorised forwarding or access, review sessions and check dependent accounts for suspicious resets.
- Forward all security alerts to the unknown address to preserve evidence.
- Delete the mailbox immediately without checking dependent services.

**Correct answer:** Treat it as possible unauthorised access, secure the mailbox through the genuine provider, remove unauthorised forwarding or access, review sessions and check dependent accounts for suspicious resets.

The canonical item tests why recovery email matters; the rewrite tests a concrete sign of mailbox compromise and its downstream dependencies.

## 2. Backup and recovery-code storage

**Canonical source:** CT-A02-M05-L01-Q04  
**Related sources:** CT-A02-M05-L03-Q02; CT-A02-M05-L06-Q02

These three questions substantially repeat the same storage principle. Keep one direct question about secure, separate storage. Rewrite the others to test distinct stages: exposure response and availability during device loss.

**Rewritten assessment item — recovery-code exposure**

A user realises that a photograph containing unused recovery codes was automatically backed up to a cloud photo account that may have been accessed by someone else. What is the safest response?

- Assume the codes are safe because the original paper copy is still private.
- Share the photograph with support to ask whether it was viewed.
- Treat the codes as potentially exposed, replace or regenerate them through the genuine service where supported, and review account activity and sessions.
- Delete the photo but continue using the same codes without further checks.

**Correct answer:** Treat the codes as potentially exposed, replace or regenerate them through the genuine service where supported, and review account activity and sessions.

**Rewritten assessment item — recovery during device loss**

A user loses the only phone that contains an authenticator app. They have a separately stored set of backup codes. What should they do?

- Use a trusted replacement device to access the genuine provider's recovery process, then review active sessions and revoke access from the lost device where possible.
- Send the codes to a person online who offers account recovery.
- Publish the codes temporarily so they can be accessed from another device.
- Wait for the lost phone to reconnect before securing the account.

**Correct answer:** Use a trusted replacement device to access the genuine provider's recovery process, then review active sessions and revoke access from the lost device where possible.

## 3. Requests for OTPs, recovery codes and reset links

**Canonical source:** CT-A02-M05-L01-Q03  
**Related sources:** CT-A02-M05-L02-Q04; CT-A02-M05-L04-Q01; CT-A02-M05-L04-Q03

These items repeat the same broad warning against disclosing secrets to callers. Keep one general social-engineering item. Rewrite the other assessment copies to test separate situations: independent message verification, workplace identity verification and containment after a secret has already been disclosed.

**Rewritten assessment item — verify an unexpected recovery message**

A business owner receives a message claiming that a recovery email change is pending. The message includes a phone number and asks the owner to call immediately. What is the safest way to verify the alert?

- Call the number in the message because it is labelled as the security department.
- Reply with the account email address and ask the sender to confirm the change.
- Open the service independently through its genuine application or known website and check security notifications there.
- Forward the message and any recovery codes to the sender for confirmation.

**Correct answer:** Open the service independently through its genuine application or known website and check security notifications there.

**Rewritten assessment item — internal help-desk impersonation**

An employee receives a chat message from someone using the IT department's logo. The sender asks the employee to approve a recovery request and provide a one-time code. What should the employee do?

- Comply because the logo matches the organisation.
- Refuse, avoid approving an uninitiated request and verify the request through the organisation's established internal IT contact route.
- Send only the first part of the code.
- Ask the sender to confirm the employee's job title before complying.

**Correct answer:** Refuse, avoid approving an uninitiated request and verify the request through the organisation's established internal IT contact route.

**Rewritten assessment item — recovery secret already disclosed**

A user has already sent a recovery code to a suspicious caller. What should be prioritised?

- Wait to see whether the caller uses it.
- Delete the conversation and continue using the same recovery setup.
- Send another code to determine whether the first one worked.
- Access the genuine service through a trusted route, treat the code as compromised, replace affected recovery methods where possible, review sessions and report the incident.

**Correct answer:** Access the genuine service through a trusted route, treat the code as compromised, replace affected recovery methods where possible, review sessions and report the incident.

## 4. SIM replacement and phone-number takeover

**Canonical source:** CT-A02-M05-L02-Q02  
**Related source:** CT-A02-M05-L05-Q02

Keep one item about recognising a possible SIM replacement. Rewrite the second to test coordinated protection of services linked to the number.

**Rewritten assessment item — protect accounts after suspected SIM takeover**

A user's phone suddenly loses mobile service. The mobile operator confirms through a verified channel that a SIM replacement was processed without the user's authorisation. The number is also used for bank alerts and account recovery. What should the user do next?

- Treat the matter as only a network fault and wait for service to return.
- Use another trusted phone to work with the operator to restore control, contact affected financial providers through verified channels and review accounts that rely on the number.
- Share bank OTPs with anyone claiming to reverse the SIM change.
- Remove all account passwords from the phone's notes and take no further action.

**Correct answer:** Use another trusted phone to work with the operator to restore control, contact affected financial providers through verified channels and review accounts that rely on the number.

## 5. Changing old or obsolete recovery contacts

**Canonical source:** CT-A02-M05-L01-Q02  
**Related source:** CT-A02-M05-L02-Q03

These are close in concept. Keep one question on replacing a phone number safely. Rewrite the other to test the order of operations when the old number may soon be reassigned.

**Rewritten assessment item — prevent access through a recycled number**

A former employee's personal phone number is still listed as the recovery contact for a business account. The employee has left and the number may be reassigned. What is the safest action?

- Keep it registered because it was once associated with the business.
- Ask the former employee to receive future recovery codes indefinitely.
- Through the official account settings, establish and verify an authorised business-controlled recovery method, then remove the obsolete number and review account access.
- Delete all recovery methods at once and hope the account remains accessible.

**Correct answer:** Through the official account settings, establish and verify an authorised business-controlled recovery method, then remove the obsolete number and review account access.

## 6. Account recovery after compromise

**Sources:** CT-A02-M05-L05-Q01 and CT-A02-M05-L05-Q04

These are related but not duplicates if one tests securing the primary email after unauthorised recovery changes and the other tests post-recovery verification. Keep both with explicit objectives:
- secure the primary identity account and remove unauthorised recovery changes;
- verify that attacker persistence, unfamiliar sessions and recovery methods have been removed after access is restored.

**Rewritten assessment item — check for remaining attacker access**

A user has reset the password for a compromised email account and can sign in again. Which check is most important before considering the recovery complete?

- Confirm that no unfamiliar sessions, forwarding rules, recovery contacts or authentication methods remain, and review recent account activity.
- Assume the password reset automatically removed every attacker-controlled setting.
- Delete all security alerts to clear the account history.
- Reuse the exposed password on the other accounts linked to the email address.

**Correct answer:** Confirm that no unfamiliar sessions, forwarding rules, recovery contacts or authentication methods remain, and review recent account activity.

## 7. Crypto recovery phrase item: domain correction

**Source:** CT-A02-M05-L05-Q03

The item about a self-custody wallet recovery phrase being entered into a suspicious website is useful, but it is not primarily a general account-recovery question. Move its independent assessment copy to **Crypto and digital asset security** (or cross-tag it there), and keep its competency focused on the irreversible exposure of a wallet recovery phrase and safe migration to a new wallet. Do not count it toward the Account Security domain quota.

The core principle is sound: once a self-custody recovery phrase has been disclosed, it cannot be made secret again. A user should create a new wallet securely and move remaining assets where feasible, while avoiding any third-party recovery agent requesting the phrase.

## 8. Distinct questions to retain

The following test distinct and useful competencies:
- SIM replacement warning and mobile-network escalation: CT-A02-M05-L02-Q02.
- Generating recovery codes only through official account settings: CT-A02-M05-L03-Q01.
- Responding to suspected exposure of a recovery-code set: CT-A02-M05-L03-Q03 (use the revised exposure scenario above or keep this as the canonical version, not both).
- Protecting the account after a lost authenticator device: CT-A02-M05-L03-Q04 (use the revised device-loss scenario above or keep this as canonical, not both).
- Independent verification of a recovery message: CT-A02-M05-L04-Q02.
- SIM-related financial-account coordination: CT-A02-M05-L05-Q02 (use the rewritten coordinated response or retain the source version, not both).
- Primary email recovery-change response: CT-A02-M05-L05-Q01.
- Recovery dependency and single-point-of-failure planning: CT-A02-M05-L06-Q01.
- Business recovery ownership during staff departure: CT-A02-M05-L06-Q03.
- Tabletop testing of recovery plans: CT-A02-M05-L06-Q04.

## 9. Cross-module overlap and domain boundaries

- Module 04 already tests OTP secrecy, MFA prompts and recovery-code protection. Module 05 should focus on recovery dependencies, recovery contact ownership, safe reset procedures and post-recovery checks rather than repeating basic MFA warnings.
- Module 03 already covers password-manager and credential protection. Avoid using recovery questions to re-test generic password strength.
- SIM replacement and number-porting scenarios may be tagged to Device and Mobile Security, but when the item tests recovery dependency and account recovery coordination, Account Security can remain its primary domain.
- The self-custody wallet recovery phrase question should be classified under Crypto and Digital Asset Security, not Account Security.
- The question about the POS PIN shield in Module 04 should be reviewed separately for Financial and Payment Security placement.

## Technical and editorial cautions

- Do not imply that loss of mobile service alone proves SIM swapping. A combination of unexpected service loss and an unrequested SIM/number change is stronger evidence; users should verify with the operator.
- Do not advise removing an old recovery method before confirming a valid replacement, unless an active compromise requires immediate containment through the provider's official process.
- Do not assume every provider supports the same recovery-code replacement, session revocation or recovery-contact workflow. Phrase guidance as "where supported" where appropriate.
- Do not imply that a password reset always terminates attacker sessions, removes mailbox forwarding rules or resets every authenticator.
- A recovery phrase for a self-custody wallet is different from a conventional website password-reset code. Keep the crypto-specific terminology accurate.
- Preserve evidence and timestamps during incident response, but never delay urgent containment solely to collect screenshots.
- Distractors should be plausible and should test judgement, not rely on absurd or humorous options.

## Batch disposition

All 24 Module 05 questions have been screened for overlap, contextual improvement and domain fit. This is an AI-led editorial review, not formal publication approval. Independent assessment copies still need permanent IDs, stable option IDs, a primary domain, difficulty, competency, server-held answer key and immutable attempt snapshot. Only genuinely uncertain or specialist-dependent issues should be escalated for focused human review.
