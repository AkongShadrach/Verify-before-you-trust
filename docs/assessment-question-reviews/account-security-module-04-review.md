# Account Security — Module 04 Question Review: Strong Authentication

**Branch:** feature/pi-network-integration  
**Source:** Academy Module 04, six lessons, 24 knowledge-check questions  
**Purpose:** AI-led editorial review for independent formal-assessment copies. Academy source content remains unchanged.

## Batch result

- 24 questions screened from the actual Module 04 source file.
- All 24 source question records were present and structurally complete.
- Five repeated concept clusters identified: unexpected MFA prompts, accidental MFA approval, authenticator enrolment QR codes, OTP disclosure, and recovery-code protection.
- Several questions overlap conceptually with Module 03. The assessment bank should avoid testing the same basic principle repeatedly across adjacent modules.
- Rewrites below are proposed assessment-bank copies. Original Academy IDs remain provenance references.

## Consolidation and rewrite decisions

### 1. Unexpected MFA prompts

**Canonical source:** CT-A02-M04-L01-Q03  
**Related sources:** CT-A02-M04-L05-Q02; CT-A02-M04-L06-Q01

Retain one general item testing the immediate response to an uninitiated prompt. Rework the second to test repeated-prompt fatigue, and use the third to test what to do after denial and independent investigation. Do not use three near-identical questions that all ask only whether to deny.

**Rewritten assessment item — repeated approval pressure**

An employee receives several MFA push notifications within a few minutes while working offline and not attempting to sign in. A caller then says the requests will stop if the employee approves one. What is the safest response?

- Approve one request so the caller can cancel the remaining prompts.
- Deny the requests, stop engaging with the caller and report the repeated prompts through the organisation's verified security channel.
- Share the account password so support can identify the source.
- Turn off MFA permanently to prevent further notifications.

**Correct answer:** Deny the requests, stop engaging with the caller and report the repeated prompts through the organisation's verified security channel.

**Rewritten assessment item — follow-up after denying a prompt**

A user denies an unexpected MFA request. No successful login is visible, but the user is concerned that someone has obtained the password. What is the most appropriate next action?

- Assume the account is safe because the prompt was denied.
- Approve the next prompt to see whether it belongs to the same person.
- From a trusted device, independently access the genuine service, change the exposed password if compromise is suspected, and review account activity and recovery settings.
- Send the notification to the caller who claimed to be support.

**Correct answer:** From a trusted device, independently access the genuine service, change the exposed password if compromise is suspected, and review account activity and recovery settings.

The canonical item tests immediate denial; the first rewrite tests MFA fatigue and reporting; the second tests the follow-up investigation after denial. Keep the response proportionate: a denied prompt alone does not prove a successful compromise.

### 2. Accidental MFA approval

**Canonical source:** CT-A02-M04-L05-Q04  
**Related source:** CT-A02-M04-L06-Q04

These are substantially duplicative. Keep one strong post-approval containment item. Rewrite the other to test organisational escalation and preservation of relevant sign-in evidence rather than repeating the same list of account-security actions.

**Rewritten assessment item — organisational escalation**

A staff member accidentally approves an MFA request they did not initiate. The organisation's security team asks the staff member to report what happened. Which information is most useful to provide without delaying containment?

- The approximate time, account involved, notification details and any unfamiliar sign-in or recovery changes observed.
- Only the staff member's password and current OTP.
- A guess about the attacker's identity.
- A screenshot posted publicly so other users can identify the source.

**Correct answer:** The approximate time, account involved, notification details and any unfamiliar sign-in or recovery changes observed.

### 3. Authenticator enrolment QR codes

**Canonical source:** CT-A02-M04-L03-Q04  
**Related source:** CT-A02-M04-L04-Q04

Keep one question about the sensitivity of authenticator setup material. Rewrite the other to distinguish legitimate enrolment from a social-engineering attempt.

**Rewritten assessment item — verifying an enrolment request**

A staff member is told by an unexpected caller that their work account's MFA has expired. The caller sends a QR code and asks the staff member to scan it to restore access. What should the staff member do?

- Scan the code, then read the first generated code to the caller.
- Refuse the unexpected enrolment request and check the account's MFA settings using the organisation's known sign-in portal or IT contact.
- Forward the QR code to a personal messaging group for advice.
- Disable the existing authenticator before checking whether the request is genuine.

**Correct answer:** Refuse the unexpected enrolment request and check the account's MFA settings using the organisation's known sign-in portal or IT contact.

### 4. OTP and verification-code disclosure

**Canonical source:** CT-A02-M04-L02-Q02  
**Related source:** CT-A02-M04-L04-Q01

Keep the canonical question focused on refusing to disclose an OTP to a caller. Rewrite the second to test an unsolicited password-reset flow, without suggesting that every unexpected code proves account access has already occurred.

**Rewritten assessment item — unsolicited reset code**

A person receives a password-reset code they did not request. No one has contacted them yet. What should they do?

- Share the code with the first person who claims to be from the provider.
- Enter it into a cancellation link received in another message.
- Keep the code private, avoid using links in unexpected messages, and check account security through the provider's genuine app or website.
- Post the code in a community group to ask whether it is genuine.

**Correct answer:** Keep the code private, avoid using links in unexpected messages, and check account security through the provider's genuine app or website.

### 5. Recovery codes

**Canonical source:** CT-A02-M04-L02-Q04  
**Related source:** CT-A02-M04-L04-Q02

These ask essentially the same thing. Retain one direct item about why recovery codes are sensitive. Rework the other to test secure storage and recovery planning.

**Rewritten assessment item — recovery planning**

A user prints the recovery codes for an important account. Which storage approach best reduces the chance that the codes will be exposed with the device they are intended to recover?

- Keep the only copy as a photo in the same phone's gallery.
- Send the codes to a group chat for safekeeping.
- Store them in a protected location separate from the device, with access limited to the account holder or authorised custodian.
- Write them on the outside of the phone case.

**Correct answer:** Store them in a protected location separate from the device, with access limited to the account holder or authorised custodian.

## Questions to retain as distinct competencies

The following concepts are meaningfully different and should not be merged merely because they concern MFA:

- Identification, authentication and authorisation: CT-A02-M04-L01-Q01.
- Independent factor categories: CT-A02-M04-L01-Q02 and CT-A02-M04-L02-Q01 overlap closely. Keep one foundational factor-definition item; rewrite the other to ask the learner to diagnose a proposed sign-in design, or merge if Module 03 already adequately covers the same objective.
- Phishing-resistant authentication: CT-A02-M04-L01-Q04 and CT-A02-M04-L02-Q03 overlap. Keep one direct item and rewrite the other to test choosing a method for a high-impact account, while explaining that availability and implementation matter.
- SMS limitations: CT-A02-M04-L03-Q01 is a distinct method-specific limitation.
- Authenticator setup secret: CT-A02-M04-L03-Q02 is distinct from the social-engineering QR-code scenario after the duplicate pair is consolidated.
- PIN privacy at a POS terminal: CT-A02-M04-L04-Q03 is a practical physical-security competency; retain it but consider whether it belongs more naturally in the financial/payment domain.
- MFA number matching: CT-A02-M04-L05-Q03 is distinct. Ensure wording does not imply it guarantees legitimacy or user location.
- Evidence of possible successful compromise: CT-A02-M04-L06-Q02 is distinct from a denied prompt; retain it.
- Independent support verification: CT-A02-M04-L06-Q03 is distinct from the OTP disclosure item if focused on caller identity verification rather than code handling.

## Cross-module overlap with Module 03

Module 03 already contains questions on independent authentication factors and password-related account protection. Avoid allocating several nearly identical foundational MFA questions to the formal examination. Module 04 should contribute stronger coverage of:
- MFA enrolment and authenticator lifecycle;
- phishing resistance and method limitations;
- push fatigue and number matching;
- secure recovery;
- response to unexpected prompts and accidental approval;
- account-level investigation and escalation.

## Technical and editorial cautions

- Avoid describing all passkeys and hardware keys as identical in deployment. Their phishing resistance depends on correctly implemented, origin-bound authentication and service support.
- A passkey may be synchronised or device-bound depending on the ecosystem; do not imply that every passkey is stored only on one device.
- SMS codes are weaker than phishing-resistant methods but are not automatically intercepted. Explain realistic exposure paths such as SIM swap, compromised messaging access and social engineering.
- Number matching reduces blind approval but does not prove that a request is legitimate. The user must still initiate and recognise the sign-in.
- An unexpected denied prompt is a warning signal, not proof that an attacker successfully accessed the account.
- Recovery codes and authenticator enrolment secrets are sensitive credentials. Never ask users to disclose them to support staff or callers.
- Keep the POS PIN-shielding question only if the assessment blueprint deliberately tests physical payment-terminal security in this domain; otherwise reclassify it to financial/payment security.

## Batch disposition

This is an AI-led editorial and duplication review of all 24 Module 04 source questions. It is not a formal publication approval. The revised copies must receive independent assessment IDs, stable option IDs, domain and competency metadata, difficulty, server-held answer keys and immutable attempt snapshots during bank preparation. Escalate any answer-key or technical claim that cannot be confidently validated.
