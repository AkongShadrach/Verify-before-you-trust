# Module 14 Assessment Question Review — Recognise Phishing Messages

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Source:** `lib/academy/lesson-content/recognise-phishing-messages.ts`  
**Module:** 14 — Recognise Phishing Messages  
**Source questions reviewed:** 24 across 6 lessons  
**Review type:** AI-led editorial and technical-content review; independent formal-assessment copy only

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 16 |
| Revise | 8 |
| Merge | 0 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All 24 source questions are present, each with four options and one indexed answer. Eight items are recommended for revision in the independent formal assessment bank. The main issue is not poor basic content; it is repeated assessment of supplier/payment-change verification, generic bank-blocking messages, shortened courier links, caller-ID impersonation and credential-entry response. Those competencies already appear in adjacent modules or are better assessed in the next impersonation module.

No Academy source question is changed by this review. The 16 “keep” items are suitable source candidates, not automatically approved or published formal assessment questions.

## 2. Scope and review method

Reviewed all four knowledge-check questions in each lesson:

1. Spot a Phishing Message
2. Recognise Suspicious Senders and Message Details
3. Suspicious Links: Verify the Destination Before Opening
4. Malicious Attachments and Unexpected Files
5. Phishing Through Email, SMS and Messaging Apps
6. Reporting and Safely Handling Suspicious Messages

Review criteria:
- technical accuracy and answer-key defensibility;
- clear, unambiguous question wording;
- plausible distractors that do not give away the answer by style alone;
- alignment with the lesson's intended competency;
- practical, context-rich decisions suitable for Nigerian and wider African learners;
- distinctiveness within Module 14 and across previously reviewed modules;
- correct boundary between recognising phishing and handling the broader incident after compromise.

## 3. Question-by-question disposition

### Lesson 1 — Spot a Phishing Message

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L01-Q01 | Revise | The bank-blocking/password/OTP warning is valid but closely repeats bank-blocking phishing content already assessed in Module 10. Use a different service and test the same independent-verification principle in a fresh context. |
| CT-A05-M14-L01-Q02 | Keep | Clear, accurate definition of phishing as deceptive impersonation and manipulation. |
| CT-A05-M14-L01-Q03 | Revise | Supplier bank-account change verification is already central to Modules 07 and 10. Replace it with a distinct targeted-phishing decision rather than another payment-change check. |
| CT-A05-M14-L01-Q04 | Keep | Strong, concise safety principle: do not circulate a live suspicious link when warning others. |

**Proposed formal-bank rewrite — CT-A05-M14-L01-Q01**

You receive an unexpected text claiming that your mobile-network account will be suspended today unless you confirm your identity through a supplied link. You are not expecting an account change. What should you do?

A. Open the link because the message includes the name of your network provider  
B. Reply with your date of birth to establish that the account belongs to you  
C. Open the provider's official app or independently locate its official contact channel and check whether any action is required  
D. Forward the link to another subscriber and ask them to confirm whether it works

**Correct option:** C  
**Explanation:** An unexpected suspension warning and supplied link are not proof of a genuine account problem. Check through a separately accessed provider channel and do not submit personal or authentication information through the message link.

**Proposed formal-bank rewrite — CT-A05-M14-L01-Q03**

A staff member receives an email that accurately mentions a recent internal project and asks them to download a “revised staff list” from an unfamiliar file-sharing page. What is the safest next step?

A. Open the page because the sender knows details about the project  
B. Verify the request with the supposed colleague through a known channel and use the organisation's approved file-sharing route  
C. Enter work credentials if the page displays the organisation's logo  
D. Forward the page to the entire team so everyone can inspect it

**Correct option:** B  
**Explanation:** Attackers can use public or previously exposed information to personalise phishing. Familiar project details do not authenticate the sender or file destination. Verify independently and use approved sharing systems.

**Why these are better:** The first avoids repeating a bank-blocking example already covered in Module 10. The second introduces targeted spear-phishing and demonstrates that accurate contextual details do not establish authenticity.

### Lesson 2 — Recognise Suspicious Senders and Message Details

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L02-Q01 | Keep | Good distinction between a display name and the actual sender address. |
| CT-A05-M14-L02-Q02 | Revise | Repeats the supplier bank-account-change scenario from L01-Q03 and Modules 07/10. Replace with a reply-to mismatch scenario that tests message-header scrutiny without retesting payment approval. |
| CT-A05-M14-L02-Q03 | Keep | Accurate and appropriately qualified description of SPF, DKIM and DMARC. |
| CT-A05-M14-L02-Q04 | Keep | Good account-compromise principle: a familiar messaging account can be taken over; verify urgent requests separately. |

**Proposed formal-bank rewrite — CT-A05-M14-L02-Q02**

An email appears to come from a colleague you regularly work with. The visible sender address looks familiar, but the reply address shown by your email client is an unrelated external domain. The message asks you to send a confidential staff document. What should you do?

A. Reply immediately because the visible sender address looks familiar  
B. Send a blank copy first to see whether the external address responds  
C. Treat the request as unverified, avoid replying or attaching the document, and confirm with the colleague through a known separate channel  
D. Trust the message because it arrived in an existing email conversation

**Correct option:** C  
**Explanation:** A different reply-to destination can redirect responses or information to an address not controlled by the expected sender. Verify the request independently and do not send confidential material until its legitimacy and authorisation are confirmed.

**Why this is better:** It tests a distinct message-detail signal and reinforces that even a familiar-looking email conversation can be misleading.

### Lesson 3 — Suspicious Links: Verify the Destination Before Opening

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L03-Q01 | Keep | Strong technical question about identifying the registrable domain in a deceptive hostname. |
| CT-A05-M14-L03-Q02 | Keep | Essential distinction between encrypted transport and trustworthy website identity. |
| CT-A05-M14-L03-Q03 | Revise | The shortened courier/delivery-fee link repeats marketplace and courier-fee phishing contexts from Module 10. Replace with QR-code phishing while retaining destination-verification competence. |
| CT-A05-M14-L03-Q04 | Keep | Important privacy/security point: private reset or invitation tokens should not be submitted to public scanners. |

**Proposed formal-bank rewrite — CT-A05-M14-L03-Q03**

A poster at a public event displays a QR code labelled “Register for your certificate.” After scanning it, your phone opens a sign-in page asking for your email password. You were not told that registration required your email account. What is the safest action?

A. Enter the password because the QR code is printed on an official-looking poster  
B. Do not enter credentials; close the page and verify the registration process through the event organiser's independently located official channel  
C. Enter the password only if the page uses HTTPS  
D. Share the QR code with friends so they can test whether it is genuine

**Correct option:** B  
**Explanation:** A QR code can conceal a destination just like a shortened link. An official-looking poster and HTTPS do not prove that the destination is legitimate. Verify the registration process through a trusted channel before entering credentials.

**Why this is better:** It adds QR-code phishing (“quishing”) without repeating the courier-fee scenario. It also reinforces the distinction between HTTPS and authentic service identity.

### Lesson 4 — Malicious Attachments and Unexpected Files

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L04-Q01 | Keep | Strong file-extension and security-control warning; correctly identifies the executable suffix and the request to disable protection. |
| CT-A05-M14-L04-Q02 | Keep | Accurate explanation that macros can execute instructions and retrieve malicious payloads. |
| CT-A05-M14-L04-Q03 | Keep | Correctly explains that archive passwords do not authenticate a sender or prove contents are safe. |
| CT-A05-M14-L04-Q04 | Keep | Appropriate immediate response after running a suspicious attachment: stop further interaction and promptly contact the organisation's security team through a trusted channel. |

**Editorial note:** Q01–Q03 form a useful progression: inspect file type and sender context, do not enable risky active content, and do not mistake archive protection for safety. Q04 tests the first reporting action after accidental execution. More detailed containment, forensic preservation and recovery steps belong in the incident-response curriculum rather than being overloaded into this phishing-recognition lesson.

No rewrite is required for this lesson.

### Lesson 5 — Phishing Through Email, SMS and Messaging Apps

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L05-Q01 | Revise | Payroll bank-detail change is another payment-destination change scenario, overlapping Modules 07 and 10. Replace with a fake HR document/login lure. |
| CT-A05-M14-L05-Q02 | Keep | Good OTP secrecy and messaging-account verification question. Detailed account takeover recovery remains in account-security content. |
| CT-A05-M14-L05-Q03 | Revise | Caller-ID spoofing and fake bank support fit more directly in Module 15 — Impersonation and Fake Support. Replace with a sender-ID/SMS claim verification decision. |
| CT-A05-M14-L05-Q04 | Keep | Useful community-safety question: warn others without forwarding an active investment link. |

**Proposed formal-bank rewrite — CT-A05-M14-L05-Q01**

An employee receives an email claiming to be from HR. It says a new staff policy must be acknowledged immediately and provides a link to a page requesting the employee's work email password. What is the safest response?

A. Enter the password because HR already holds employee records  
B. Use the link but enter a slightly different password as a test  
C. Do not enter credentials; check the policy through the organisation's known HR portal or verify the request with HR using a trusted channel  
D. Forward the email to colleagues and ask them to try signing in

**Correct option:** C  
**Explanation:** A request to enter a work password through an unexpected message link is suspicious. Verify the policy through an established HR system or trusted contact route rather than the supplied destination.

**Proposed formal-bank rewrite — CT-A05-M14-L05-Q03**

An SMS appears in the same conversation thread as previous messages from a delivery company and says a parcel is being held until you pay an unexpected fee. What is the safest way to verify it?

A. Trust it because it appears in the existing message thread  
B. Use the tracking details from your original order and check directly through the courier's independently accessed official app or website  
C. Reply with your card number and ask the sender to confirm the parcel  
D. Open the payment link because the sender name is familiar

**Correct option:** B  
**Explanation:** Sender names and message threads are not sufficient proof that a new message is genuine. Check the parcel using an order or tracking reference from a trusted source and navigate to the courier independently.

**Why these are better:** The first removes another bank-detail-change example and tests credential-harvesting through a fake HR workflow. The second tests the limits of familiar SMS sender labels and threads without duplicating the caller-ID spoofing content reserved for Module 15.

### Lesson 6 — Reporting and Safely Handling Suspicious Messages

| Source ID | Decision | Editorial finding |
|---|---|---|
| CT-A05-M14-L06-Q01 | Keep | Strong reporting workflow: preserve the original message and submit it through the approved channel rather than forwarding a live link widely. |
| CT-A05-M14-L06-Q02 | Revise | Entering a password on a suspicious page and changing it overlaps credential-exposure scenarios already covered in Module 10 and password/account-security content. Reframe around the information needed for a useful phishing report. |
| CT-A05-M14-L06-Q03 | Keep | Good warning about not circulating clickable recruitment links or exposing identity-document screenshots. |
| CT-A05-M14-L06-Q04 | Keep | Correctly avoids assuming that inbox removal resolves the wider incident. |

**Proposed formal-bank rewrite — CT-A05-M14-L06-Q02**

You are reporting a suspicious email to your organisation's security team. Which information is most useful to include, provided it can be shared safely through the approved reporting channel?

A. Only your opinion that the sender looks dishonest  
B. A publicly posted copy of the message with all recipients tagged  
C. The original message or approved report attachment, when available, along with the time received, sender details and a brief description of any action taken  
D. Your password and one-time code so the security team can reproduce the incident

**Correct option:** C  
**Explanation:** The original message and relevant context help responders inspect sender information, timing, links and attachments. Never include passwords or one-time codes. Use the organisation's approved reporting process and avoid exposing the message to additional recipients.

**Why this is better:** It makes the lesson's reporting objective explicit and distinct from the separate incident-response steps for a compromised account.

## 4. Cross-module overlap and boundaries

| Related module | Overlap risk | Module 14 boundary |
|---|---|---|
| Module 03 — Password Security | Password exposure, reused credentials and credential hygiene | Module 14 teaches how phishing attempts solicit credentials and how to report them. Detailed password changes and credential-stuffing prevention remain in Module 03. |
| Module 05 — Secure Account Recovery | OTP disclosure, unexpected codes and recovery access | Module 14 can identify OTP requests as suspicious. Recovery and account-restoration procedures belong in Module 05. |
| Module 07 — Verify Before You Pay | Supplier and beneficiary verification | Avoid using another supplier bank-change scenario as a phishing question. Module 14 should assess deceptive message mechanics, not payment approval controls. |
| Module 08 — Payment Confirmation and Evidence | Reporting and preserving records | Module 14 tests safe phishing reporting. Transaction evidence, settlement and financial dispute handling remain in Module 08. |
| Module 10 — Banking, Transfer and Marketplace Scams | Bank-blocking phishing, courier fees, fake support links, supplier changes, credential-entry scenarios | Avoid repeating the same scam outcome. Module 14 should deepen sender inspection, domain parsing, QR phishing, attachments, message-channel differences and reporting. |
| Module 12 — Identity Documents and Verification | HTTPS, suspicious links and identity-document exposure | Module 14 tests the destination and message as a phishing vector; identity-document handling and verification remain in Module 12. |
| Module 13 — Privacy, Permissions and Digital Exposure | Public details used for targeted deception; privacy of URLs and personal data | Module 14 may explain that exposed context makes phishing persuasive, but should not repeat general footprint and privacy-setting questions. |
| Module 15 — Impersonation and Fake Support | Caller-ID spoofing, fake bank/support representatives, trusted-person impersonation | Keep Module 14 focused on suspicious communications and technical/message indicators. Reserve detailed live representative verification and fake-support handling for Module 15. |

### Within-module similarity findings

- **L01-Q01 and L01-Q02:** The first is a scenario response; the second is a definition. They are distinct after the scenario is changed from a bank-blocking message.
- **L01-Q03 and L02-Q02:** Both originally test supplier/payment-change verification. L01-Q03 is rewritten as targeted file-sharing spear-phishing; L02-Q02 tests reply-to mismatch and confidential-document handling.
- **L02-Q01 and L02-Q02:** Both inspect sender details, but one tests a misleading display name/domain and the other tests an unexpected reply destination. Keep the distinction clear in the final bank.
- **L03-Q01 and L03-Q02:** Domain ownership and HTTPS transport encryption are complementary, not duplicates.
- **L03-Q03 and L03-Q04:** QR-code destination deception and bearer-token exposure to public scanners are distinct link-safety competencies.
- **L04-Q01, Q02 and Q03:** File extension, active content and archive-password misconceptions are separate attachment risks.
- **L05-Q02 and Q03:** OTP secrecy and sender-label/thread verification test different messaging risks.
- **L06-Q01, Q02 and Q04:** Safe submission of the original message, useful report contents and understanding the limits of message removal form a coherent reporting sequence.

No merge or exclusion is recommended.

## 5. Technical and editorial accuracy notes

1. **Phishing definition:** Phishing can arrive by email, SMS, messaging applications, social platforms, voice or other communication channels. Do not limit it to email.
2. **Sender display names:** Display names are not authentication. Full sender addresses and reply-to destinations provide useful signals but can also be misleading; a familiar address can be compromised.
3. **SPF, DKIM and DMARC:** These mechanisms help receiving systems assess aspects of domain authorisation, message integrity and alignment/policy. They do not prove that a message's content is safe, that the named human approved it, or that a legitimate account has not been compromised.
4. **Domain parsing:** Teach learners to identify the registrable domain carefully. In `secure-bank.example.attacker.net`, the controlling domain is `attacker.net`; words to its left do not make it an official bank domain. Real domain parsing should account for public suffixes, not simply count labels.
5. **HTTPS:** HTTPS encrypts the connection to the named host and supports authentication of that host. It does not establish that the host is the intended bank, courier, employer or service.
6. **Shortened links and QR codes:** Both can conceal the destination. Verify through an independently accessed official service rather than relying on a logo, sender label or message context.
7. **Private URLs:** Password-reset, invitation and sign-in links can contain bearer tokens or personal identifiers. Do not submit them to public scanners or share them in open groups. Use approved private analysis processes.
8. **File extensions:** A filename can contain misleading multiple suffixes. The final extension and actual file type matter; renaming a file does not make it safe.
9. **Macros and archives:** Macros and password-protected archives are not automatically malicious, but neither should be treated as trustworthy merely because a document looks ordinary or an archive has a password. Follow organisational policy and approved scanning/handling procedures.
10. **Accidental execution:** Report promptly through a trusted security channel. Do not prescribe a universal device-isolation action without regard to organisational procedures; responders should direct containment.
11. **SMS sender identity:** Sender names, threads and displayed numbers are not sufficient proof of authenticity. Some legitimate services use branded sender IDs, but these can be abused or spoofed depending on the messaging ecosystem.
12. **Caller ID:** Caller-ID spoofing is real, but detailed fake-support/caller verification belongs in Module 15. Avoid teaching learners that a displayed number alone authenticates a caller.
13. **Evidence and reporting:** Preserve the original message and relevant context using the approved method. Do not forward clickable malicious links widely or expose other recipients' personal information.
14. **Credential disclosure:** If credentials were entered, the learner should use the genuine service through a trusted route and follow the relevant account-security/incident procedure. Do not enter or send passwords or one-time codes into a report.
15. **Regional examples:** Keep examples adaptable to Nigerian banks, mobile networks, delivery providers, schools, employers and messaging platforms without inventing provider-specific policies or claiming that every provider uses identical controls.

No current item requires specialist escalation. This assessment does not validate a specific provider's current anti-phishing process or substitute for a technical review if future material makes provider-specific claims.

## 6. Formal assessment-bank implementation instructions

- Preserve the original Academy question and source ID.
- Create an independent formal assessment copy with its own permanent question ID and source references.
- Implement the eight proposed rewrites only in the formal assessment copy; do not edit Academy lesson content.
- Convert source answer indices to stable option IDs when authoring/importing.
- Keep correct answer keys server-side; do not expose answer keys or correct option IDs in learner-facing payloads.
- Randomise option order only while preserving the correct mapping.
- Record review disposition, revision/version, reviewer and timestamp.
- Require independent formal-bank approval before publication. Academy lesson status must not auto-approve assessment content.
- Preserve immutable question and option snapshots for completed historical attempts.
- Keep assessment attempts and scores separate from Academy lesson progress and practical simulations.

## 7. Final recommendation

Module 14 contains a strong foundation: phishing definition, sender inspection, domain parsing, HTTPS limitations, email authentication, attachment safety, messaging-channel risks and safe reporting. The eight revisions reduce repetition with Modules 07 and 10, strengthen QR-code and targeted phishing coverage, and keep caller-ID/fake-support depth for Module 15.

**Recommended disposition: 16 keep, 8 revise, 0 merge, 0 exclude, 0 specialist escalation.** The eight rewrites should be implemented only in the independent formal assessment bank. The Academy source file remains unchanged.

**Next module:** Module 15 — Impersonation and Fake Support.
