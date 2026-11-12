# Module 23 Assessment Question Review — Website Verification and Safe Browsing

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 23 — Website Verification and Safe Browsing  
**Source:** `lib/academy/lesson-content/browsing.ts`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 11 |
| Revise | 6 |
| Merge | 7 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 questions were found. The module covers a valuable set of browsing skills, but its HTTPS/certificate content repeats several questions already reviewed in Module 22. It also repeats the bank-official-channel and website-permission decisions within this module.

The formal assessment bank should retain one canonical item for each repeated competency and preserve the seven merged source IDs as provenance. The six recommended revisions improve domain parsing, credential requests, scareware handling, urgency responses, compromised-password recovery and the safe-browsing routine.

Merges and rewrites apply only to independent formal-assessment copies. The Academy lesson source is not to be edited.

## 2. Question-by-question review

### Lesson 1 — Understanding Safe Browsing

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L01-Q01 | Keep — canonical | Good practical rule: reach a bank through a trusted bookmark or independently confirmed official address rather than an unsolicited login link. |
| CT-A06-M23-L01-Q02 | Merge into Module 22 canonical | The HTTPS/padlock limitation is already covered by Module 22's TLS and valid-certificate questions. Retain this source ID as provenance. |
| CT-A06-M23-L01-Q03 | Keep — canonical permission item | Appropriate least-permission decision for an unrelated delivery-status task. |
| CT-A06-M23-L01-Q04 | Keep | Correct explanation of private browsing: it limits selected local browser records but does not make a user anonymous or replace security controls. |

### Lesson 2 — Understanding Secure Website Connections

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L02-Q01 | Merge into Module 22 canonical | Repeats the basic TLS/HTTPS protection statement. Module 22 L04-Q01 is the retained canonical explanation. |
| CT-A06-M23-L02-Q02 | Merge into Module 22 canonical | The valid-certificate/false-investment-legitimacy scenario is substantially the same as Module 22 L04-Q02. Preserve this source ID as merged provenance. |
| CT-A06-M23-L02-Q03 | Merge into Module 22 canonical | Repeats the certificate-warning response already represented by Module 22 L04-Q04. |
| CT-A06-M23-L02-Q04 | Merge into Module 22 canonical | Repeats the general limitation of HTTPS already covered by Module 22 L04-Q01 and the retained TLS item. |

This lesson is the strongest cross-module duplication cluster. Do not retain four near-identical TLS/certificate questions simply because they occur in a separate Academy module. Module 23's assessment coverage should focus on the distinct website-inspection skills below.

### Lesson 3 — Verifying Website Addresses and Identity

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L03-Q01 | Merge into CT-A06-M23-L01-Q01 | Both ask how to reach a bank safely rather than follow an unsolicited link. L01-Q01 is the clearer canonical version. |
| CT-A06-M23-L03-Q02 | Revise | Useful domain-parsing skill, but the explanation should teach learners to identify the hostname/registrable domain carefully rather than assume that the last two labels always identify the owner. |
| CT-A06-M23-L03-Q03 | Revise | Good warning about sensitive banking credentials, but distinguish a request to disclose secrets to an unverified page from a legitimate transaction-specific authentication flow initiated by the customer. |
| CT-A06-M23-L03-Q04 | Keep | Strong point about URL-reputation limitations: results may be incomplete or delayed, and legitimate sites can later be compromised. |

**Proposed rewrite — CT-A06-M23-L03-Q02**

A message links to `https://bank.example.attacker.test/login`. Which domain should make you cautious when assessing whether this is the bank's genuine website?

A. bank  
B. example  
C. attacker.test  
D. login

**Correct option:** C  
**Explanation:** In this example, the hostname is `bank.example.attacker.test`, while the registrable domain is `attacker.test`. The words “bank” and “example” are only subdomain labels and do not establish that the site belongs to a bank. In real cases, public-suffix rules, internationalised domain names and the complete hostname must be considered; do not rely on a simple “last two words” shortcut.

**Proposed rewrite — CT-A06-M23-L03-Q03**

You open an unexpected “account upgrade” page that asks for your card PIN and one-time code before showing any details about the upgrade. What is the safest response?

A. Enter the details because the page displays the bank's logo  
B. Share the PIN only, then wait for a confirmation message  
C. Stop, do not disclose the secrets, and check the offer through the bank's independently reached official channel  
D. Send the code to the page's support chat to confirm your identity

**Correct option:** C  
**Explanation:** An unsolicited page must not be trusted with card PINs or authentication secrets. Verify the offer independently. If you later initiate a genuine transaction through the bank's official service, follow only the service's normal, clearly identified authentication flow.

### Lesson 4 — Browser Warnings and Permissions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L04-Q01 | Keep | A deceptive-site warning should not be bypassed because a message claims it is a mistake. The official-channel response is appropriate. |
| CT-A06-M23-L04-Q02 | Keep | Correctly identifies certificate expiry and hostname mismatch; explanation also notes device clock errors can affect validation. |
| CT-A06-M23-L04-Q03 | Revise | The scareware pop-up example is useful but should emphasise that the pop-up itself is not a reliable device diagnostic and that closing a tab may not always be possible through its visible controls. |
| CT-A06-M23-L04-Q04 | Merge into CT-A06-M23-L01-Q03 | Both test whether a website should receive a device permission unrelated to the task. Keep L01-Q03 as the canonical permission-minimisation item. |

**Proposed rewrite — CT-A06-M23-L04-Q03**

While browsing, a page suddenly claims that your phone is infected and displays a number to call. It also urges you to install a remote-support app. You did not request a security scan. What should you do?

A. Call the displayed number to confirm the warning  
B. Install the app but refuse to share your password  
C. Pay a small diagnostic fee before the warning spreads  
D. Do not call, pay or install anything from the alert; leave the page using trusted browser controls and use independently obtained device support if you have a genuine concern

**Correct option:** D  
**Explanation:** A web page cannot establish that a device is infected merely by displaying an alarming message. Do not follow its contact, payment or installation instructions. If the page obstructs normal navigation, use the browser or device's trusted close/force-close controls rather than interacting with the alert.

### Lesson 5 — Redirects, Links and Sensitive URLs

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L05-Q01 | Keep | Good nuance: redirects are not automatically malicious; inspect whether the transition is expected and whether the final destination is trustworthy. |
| CT-A06-M23-L05-Q02 | Keep | Important crypto safety rule: never disclose a wallet recovery phrase to claim a token or reward. |
| CT-A06-M23-L05-Q03 | Keep | Strong privacy/security point: a personalised reset or invitation URL may contain a bearer token or secret and should not be submitted to a public scanner. |
| CT-A06-M23-L05-Q04 | Keep | Good evidence-capture question that records the initial URL, redirect sequence, final destination and timestamps while excluding secrets. |

### Lesson 6 — Building a Safer Browsing Routine

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M23-L06-Q01 | Revise | “Stop first” is sound but too generic and overlaps the project's wider verification slogan. Ask learners to identify the concrete next check before interacting with a pressured request. |
| CT-A06-M23-L06-Q02 | Keep | Useful grant-form scenario. Independent confirmation is the correct action; do not infer legitimacy from a familiar logo. |
| CT-A06-M23-L06-Q03 | Revise | Correct initial response to credential exposure, but expand to unique-password reuse, MFA and recovery settings without implying that changing the password alone guarantees recovery. |
| CT-A06-M23-L06-Q04 | Revise | The mnemonic is useful, but “report” is not always required and “verify” should be operationally clear. Refine it into a repeatable decision sequence. |

**Proposed rewrite — CT-A06-M23-L06-Q01**

A page says your account will be closed in ten minutes unless you sign in through its link. Before doing anything, which check is most useful?

A. Check whether the page's branding looks professional  
B. Open the link in private browsing mode  
C. Reach the service independently through its known official app or address and check whether the same notice appears there  
D. Reply to the page and ask whether the deadline is genuine

**Correct option:** C  
**Explanation:** Independent navigation avoids relying on the pressured link. Check the account notice through the genuine service before deciding whether action is needed.

**Proposed rewrite — CT-A06-M23-L06-Q03**

You entered a password on a website that you now believe was an imitation. You also used that password on another account. What should you prioritise?

A. Close the browser and continue using both accounts  
B. From a trusted device and genuine service, change the exposed password anywhere it was reused, secure recovery methods, review sessions and enable appropriate MFA  
C. Send the password to the website's support contact and request deletion  
D. Wait until a failed-login alert arrives before acting

**Correct option:** B  
**Explanation:** Treat the password as exposed and protect every account where it was reused. Review recovery details and active sessions, and use appropriate MFA. Do not assume that closing the page or requesting deletion removes a captured credential.

**Proposed rewrite — CT-A06-M23-L06-Q04**

You receive an unexpected link asking you to sign in or submit personal information. Which sequence is the safest practical routine?

A. Open, Trust, Enter, Pay, Share  
B. Search, Click, Install, Approve, Forward  
C. Reply, Confirm, Enter, Save, Ignore  
D. Pause, inspect the destination and request, verify independently, then proceed only if the purpose and source are confirmed; report suspicious activity through an appropriate channel

**Correct option:** D  
**Explanation:** The routine separates inspection from independent verification and makes proceeding conditional on the request being legitimate. Reporting is appropriate when a suspicious message or site needs to be shared with the responsible provider or security team.

## 3. Consolidation and provenance map

| Canonical item | Source IDs consolidated |
|---|---|
| Module 22 L04-Q01 — what TLS/HTTPS protects | CT-A06-M23-L01-Q02; CT-A06-M23-L02-Q01; CT-A06-M23-L02-Q04 |
| Module 22 L04-Q02 — valid certificate does not prove investment legitimacy | CT-A06-M23-L02-Q02 |
| Module 22 L04-Q04 — response to a certificate warning | CT-A06-M23-L02-Q03 |
| CT-A06-M23-L01-Q01 — reach a bank through an independently confirmed route | CT-A06-M23-L03-Q01 |
| CT-A06-M23-L01-Q03 — deny permissions unrelated to the task | CT-A06-M23-L04-Q04 |

There are **seven merged source records**: L01-Q02, L02-Q01, L02-Q02, L02-Q03, L02-Q04, L03-Q01 and L04-Q04. The merged records remain in the provenance map but should not be published as separate near-duplicate questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 23 boundary |
|---|---|---|
| Module 12 — Identity Documents and Verification | Verify grant/application forms and requests for identity information | Module 23 focuses on browser destinations and web forms; Module 12 owns identity-document handling and identity verification. |
| Module 13 — Privacy, Permissions and Digital Exposure | Website permissions and data exposure | Module 23 covers a permission prompt in a browsing task; Module 13 owns broader privacy settings, app permissions and digital exposure. |
| Module 14 — Recognise Phishing Messages | Fake login links and credential harvesting | Module 14 owns message-based phishing signals; Module 23 owns browser-side domain, redirect and destination inspection. |
| Module 15 — Impersonation and Fake Support | Fake support and account warnings | Module 15 owns impersonation tactics; Module 23 owns the deceptive page/pop-up encountered while browsing. |
| Module 16 — Recognise Fake Opportunities | Fake grants and investment claims | Module 16 owns opportunity legitimacy and authorisation; Module 23 teaches how to inspect the web destination and avoid trusting copied branding. |
| Module 17 — Specialised Social Engineering Scams | Remote-support manipulation and recovery-phrase theft | Module 17 owns the scam technique; Module 23 owns the browser link/page and safe-navigation decision. |
| Module 22 — Network and Internet Safety | HTTPS, TLS, VPNs and certificate warnings | Module 22 owns network transport and connection protections; Module 23 owns website identity, hostname parsing, redirects and browser behaviour. |
| Module 28 — Wallet Recovery | Recovery phrase protection | Module 28 owns wallet recovery procedures; Module 23 tests recognising a fake web claim page that requests the phrase. |

## 5. Technical accuracy and safety notes

1. **HTTPS/TLS:** TLS protects communication in transit and helps authenticate the server for the requested domain, subject to certificate validation. It does not prove the operator is honest, licensed or safe.
2. **Certificate warnings:** Expired certificates, hostname mismatch and local clock errors can cause validation problems. Users should not bypass unexpected warnings on sensitive services.
3. **Domain parsing:** Teach learners to inspect the complete hostname and identify the registrable domain using public-suffix-aware rules. Avoid teaching “the last two words are the domain” as a universal rule.
4. **Internationalised domains:** Lookalike characters and internationalised domain names can make deceptive hostnames difficult to recognise. Avoid implying that visual inspection alone is conclusive.
5. **Search and sponsored results:** A sponsored result or prominent search placement is not proof of official status. Independent navigation should use a known official app, bookmark or independently confirmed address.
6. **URL reputation:** Reputation tools provide supporting signals, not guarantees. New, changed or compromised pages may not yet be flagged.
7. **Private browsing:** It mainly limits selected local browser history/cookie retention. It does not make users anonymous to websites, employers, schools, ISPs or network operators.
8. **Website permissions:** Camera, microphone, location and notification access should be granted only when expected, necessary and appropriate for a task on a trusted site. Permission prompts are not proof of legitimacy.
9. **Redirects:** Redirects may be legitimate in sign-in, payment and content-delivery flows. Assess the context and final destination; do not teach that every redirect is malicious.
10. **Sensitive URLs:** Password-reset, invitation and signed URLs may function as bearer credentials. Do not submit them to public scanners or paste them into public forums.
11. **Evidence capture:** Preserve URLs, redirect sequence, timestamps and relevant screenshots where safe. Remove or protect credentials, session tokens, recovery phrases and personal information.
12. **Wallet recovery phrases:** Never enter a recovery phrase into a claim page, support chat, public scanner or unsolicited form. Anyone obtaining it may gain control of the wallet.
13. **Credential exposure:** Change exposed and reused passwords through genuine services, review active sessions and recovery settings, and enable appropriate MFA. Do not promise that these steps guarantee account recovery.
14. **Scareware:** A browser alert cannot establish device infection merely by displaying a warning. Do not call numbers, pay fees or install remote-access tools supplied by the alert.
15. **Grant and investment claims:** A genuine-looking page, HTTPS connection or familiar logo does not establish that a programme exists or that an operator is authorised. Verify the organisation and the specific offer separately.
16. **Reporting:** Preserve evidence and report suspicious sites through the relevant provider, organisation or authorised security team. Do not encourage learners to investigate infrastructure without permission.

No question currently requires specialist escalation. If future rewrites make specific claims about a named bank, regulator, scholarship programme, browser vendor or wallet provider, verify those claims against current official documentation before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source records unchanged.
- Create independent formal-bank copies with stable question and option IDs.
- Consolidate the seven source records identified in the provenance map into the canonical questions; do not publish them as separate near-duplicates.
- Apply the six proposed rewrites to L03-Q02, L03-Q03, L04-Q03, L06-Q01, L06-Q03 and L06-Q04.
- Keep domain parsing, redirect analysis, sensitive URL handling, wallet-phrase protection and safe-browsing decisions as distinct competencies.
- Use **Website Verification and Safe Browsing** as the primary domain; optional secondary tags may include Privacy, Identity Protection, Scam Detection and Crypto Security.
- Keep correct-option mappings server-side, randomise options while preserving answer mapping, and never expose answer keys in browser payloads.
- Require independent formal-bank approval and publication. Academy source status does not imply formal assessment approval.
- Preserve immutable question/option snapshots for completed attempts.

## 7. Final recommendation

**Recommended disposition: 11 keep, 6 revise, 7 merge, 0 exclude and 0 specialist escalation.**

This review is an editorial recommendation only. It does not approve or publish the formal assessment items and does not modify Academy source content.

**Next module:** Module 24 — verify the exact curriculum title before the next review.
