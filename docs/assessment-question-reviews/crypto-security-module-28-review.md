# Module 28 Assessment Question Review — Recognise Crypto-Specific Scams

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 28 — Recognise Crypto-Specific Scams  
**Source:** `lib/academy/lesson-content/crypto-scams.ts`  
**Question ID prefix:** `CT-A07-M28`  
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

All six lesson records and all 24 questions were found. This module covers crypto investment fraud, crypto phishing, recovery scams, fake wallet support, malicious wallet websites and transaction requests, and fraud response.

The largest quality issue is cross-module repetition. Modules 15 and 17 already teach impersonated support, independent contact, recovery scams and recovery guarantees; Module 23 covers HTTPS and website verification; Module 24 covers recovery phrase exposure; Modules 25 and 27 cover transaction evidence; and Module 26 covers wallet connections, signatures, token approvals and suspicious permissions. Repeating the same general rule does not create a new assessment competency.

Nine source questions are recommended for consolidation into stronger canonical items. Seven should be revised to make the crypto-specific threat or decision more explicit. Eight remain useful candidates.

All changes apply only to independent formal-assessment copies. Academy lesson content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Cryptocurrency Scams

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L01-Q01 | Revise | Guaranteed high returns and urgency are valid red flags, but this currently resembles Module 16's generic fake-opportunity question. Make the crypto-specific investment mechanism and withdrawal restriction the central evidence. |
| CT-A07-M28-L01-Q02 | Revise | Screenshots are weak evidence, but the question should test the difference between a displayed dashboard balance and an independently verifiable on-chain holding or completed withdrawal. |
| CT-A07-M28-L01-Q03 | Keep | A crypto request from a known person's account can still be a compromised-account or impersonation attempt. This is a relevant crypto payment context, not merely a generic message check. |
| CT-A07-M28-L01-Q04 | Merge into Module 26 canonical — CT-A07-M26-L04-Q03 | The list of connections, signatures and approvals repeats the distinction between wallet connection and later authorisations. Module 26's canonical approval item is more precise about permissions and review. |

**Proposed rewrite — CT-A07-M28-L01-Q01**

A crypto investment group claims that a trading bot produces a fixed 8% return every week. Members are told to deposit more before midnight to retain their account tier, but withdrawals are delayed until another deposit is made. What is the strongest warning sign?

A. The service explains that cryptocurrency prices can fluctuate  
B. The service combines a guaranteed fixed return and pressure to deposit more with withdrawal restrictions  
C. The service publishes general educational material about blockchain  
D. The service asks users to keep records of their own transactions

**Correct option:** B  
**Explanation:** A guaranteed return is not credible simply because a platform displays trading activity. Urgency, tier pressure and demands for additional deposits before withdrawal are serious fraud indicators. Do not send more funds to unlock an alleged balance; independently verify the operator and seek advice through trusted channels.

**Proposed rewrite — CT-A07-M28-L01-Q02**

A crypto platform dashboard shows a large profit, but the operator refuses to process a small withdrawal and says the displayed balance will become available after another deposit. What should you treat the dashboard as?

A. Proof that the funds are held in a wallet you control  
B. A visual claim that must be independently verified; it does not prove custody, ownership or that a withdrawal can be completed  
C. Proof that the platform is licensed  
D. Confirmation that the funds are recorded at the address you control

**Correct option:** B  
**Explanation:** A dashboard can be fabricated or controlled by the platform operator. It does not prove that assets exist on-chain at an address you control or that a withdrawal is possible. Do not pay an additional release or tax fee merely because the dashboard displays profits.

### Lesson 2 — Recognising Crypto Phishing Attacks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L02-Q01 | Keep | Strong crypto-specific suspension alert scenario. Independent navigation to the wallet's official service is the right response to an unsolicited link. |
| CT-A07-M28-L02-Q02 | Merge into CT-A06-M22-L04-Q01 | HTTPS/TLS limitations in Module 23 resolve to Module 22's canonical TLS explanation; map directly to the final canonical rather than leaving an intermediate Module 23 reference. |
| CT-A07-M28-L02-Q03 | Revise | Phrase disclosure and unexplained signatures are dangerous, but these are different actions with different effects. Make the question test a crypto-specific deceptive signing request, such as a message signature that grants access or authorises an action, rather than treating every signature as equivalent to key disclosure. |
| CT-A07-M28-L02-Q04 | Keep | Independent verification of a wallet announcement is useful in the crypto ecosystem where fake upgrade, migration and suspension announcements are common. |

**Proposed rewrite — CT-A07-M28-L02-Q03**

A message says your wallet must be “re-verified” and links to a page that asks you to sign a message. The page does not clearly explain what the signature will authorise. What should you do?

A. Sign because a message signature can never have security consequences  
B. Pause and reject the unexplained request; verify the notice through independently reached official wallet channels and understand the exact message or typed-data content before signing anything  
C. Share your recovery phrase instead  
D. Sign first and ask support what it meant afterwards

**Correct option:** B  
**Explanation:** Wallet signatures are not all equivalent. Some sign-ins are designed to prove control of an address, while other message or typed-data signatures can authorise meaningful actions or be used in deceptive flows. Do not sign content you cannot understand or verify. A signature request is not a reason to disclose a recovery phrase.

### Lesson 3 — Understanding Cryptocurrency Recovery Scams

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L03-Q01 | Merge into Module 17 recovery-scam canonical — CT-A05-M17-L03-Q01 | Guaranteed recovery, upfront fee and recovery-phrase request repeat the established crypto recovery-scam canonical. |
| CT-A07-M28-L03-Q02 | Merge into Module 17 recovery/finality canonical — CT-A05-M17-L03-Q02 | A generic agent cannot reverse every confirmed blockchain transfer; this is already assessed in Module 17 and transaction-verification content. |
| CT-A07-M28-L03-Q03 | Merge into Module 27 evidence canonical — CT-A07-M27-L06-Q03 | The list of non-secret records to preserve repeats the existing evidence-minimisation and support-record item. |
| CT-A07-M28-L03-Q04 | Keep | Important distinction: tracing funds may show transaction flows, but does not automatically identify a real-world person, freeze assets or return them. This is a distinct analytical limitation. |

### Lesson 4 — Fake Wallet Support and Impersonation

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L04-Q01 | Merge into Module 15 support/OTP canonical | Refusing an OTP request from fake wallet support repeats the existing fake-support and credential-disclosure competency. |
| CT-A07-M28-L04-Q02 | Merge into Module 27 support-evidence canonical — CT-A07-M27-L06-Q03 | Public transaction hashes and redacted error details are already covered as safe support evidence. |
| CT-A07-M28-L04-Q03 | Revise | Logo/moderator impersonation is relevant, but the present generic wording overlaps Module 15. Use a crypto-community moderator scenario involving a fake migration or wallet-verification process. |
| CT-A07-M28-L04-Q04 | Keep | Independently finding wallet support remains useful in the crypto context. Preserve the distinction between a provider's official support route and a lookalike account that initiates a private conversation. |

**Proposed rewrite — CT-A07-M28-L04-Q03**

A person using the name and profile image of a cryptocurrency community moderator posts that all members must migrate their wallets through a private link before a deadline. The account is not listed in the project's independently verified moderator directory. What should you do?

A. Follow the link because the account uses the moderator's familiar profile image  
B. Pause, verify the announcement and moderator identity through independently reached official project channels, and do not connect or sign through the private link  
C. Send the moderator your recovery phrase so they can confirm your account  
D. Ask the account to send a screenshot of its moderator dashboard and then proceed

**Correct option:** B  
**Explanation:** Names, profile images and group roles can be copied or accounts compromised. A wallet migration announcement should be confirmed through independently reached official project channels. Do not connect a wallet or sign a transaction through an unverified private link.

### Lesson 5 — Malicious Wallet Websites and Transaction Requests

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L05-Q01 | Keep | Useful foundational explanation of token approvals as spending permissions granted to a spender/contract within the token's rules and allowance. |
| CT-A07-M28-L05-Q02 | Revise | Correctly warns about unexplained unlimited allowance. Improve the decision by asking the learner to verify the dApp, spender contract, token and scope, and reject if not required. |
| CT-A07-M28-L05-Q03 | Revise | Correctly separates connection, message signature, approval and transaction, but the distractors are weak and the phrasing should make the security consequence of each action clearer. |
| CT-A07-M28-L05-Q04 | Revise | Good warning that fake revoke tools can be malicious. Make clear that revoking an approval is itself an on-chain transaction that must be verified and may incur a network fee; do not suggest that a revoke site necessarily receives a new spending approval. |

**Proposed rewrite — CT-A07-M28-L05-Q02**

A token-claim website asks you to grant an unlimited allowance to a contract you do not recognise. What is the safest decision?

A. Approve it because the claim page displays a familiar token logo  
B. Reject the unexplained request, verify the dApp and spender contract independently, and only consider a permission scope that is necessary and understood  
C. Approve it and revoke later if anything goes wrong  
D. Enter your recovery phrase so the site can reduce the allowance

**Correct option:** B  
**Explanation:** An unlimited allowance may permit a spender to transfer tokens according to the token's approval rules. Verify the application and spender through trusted sources, inspect the token and permission scope, and reject an unexplained request. Do not rely on a promise that you can safely revoke later.

**Proposed rewrite — CT-A07-M28-L05-Q03**

A website asks you to connect your wallet, then separately asks you to sign a message and approve a token allowance. Which statement is correct?

A. Connecting the wallet automatically means both later requests are harmless  
B. The connection, message signature and token approval are distinct requests; inspect each one's purpose and exact content before deciding  
C. A message signature always transfers the wallet's full balance  
D. A token approval is only a read-only balance check

**Correct option:** B  
**Explanation:** Wallet connection, message signing and token approval are different operations. Their consequences depend on the request content and wallet/token implementation. Never assume that an earlier connection makes a later signature or approval safe.

**Proposed rewrite — CT-A07-M28-L05-Q04**

You discover that a token allowance may be broader than intended and search for a tool to revoke it. What should you verify before using the tool?

A. That it is linked from an unsolicited direct message  
B. That the tool and contract interaction are independently verified, the correct network and spender are selected, and the proposed revocation transaction is understood before signing  
C. That it asks for your recovery phrase to process the revocation  
D. That it promises to recover tokens already transferred by the spender

**Correct option:** B  
**Explanation:** Revocation is not a magic undo for tokens already transferred. A revoke operation normally changes an on-chain permission and may require a transaction fee. Use a trusted interface, verify the network and spender, inspect the transaction and never disclose wallet secrets.

### Lesson 6 — Responding to Cryptocurrency Fraud

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M28-L06-Q01 | Keep | Good immediate response to suspected malicious approval: stop signing, inspect the permission through trusted tools and preserve non-secret transaction details. |
| CT-A07-M28-L06-Q02 | Merge into Module 24 compromised-phrase canonical — CT-A07-M24-L03-Q04 | A disclosed recovery phrase means the wallet should be treated as compromised; the response is already covered by Module 24's canonical compromised-phrase item. |
| CT-A07-M28-L06-Q03 | Merge into Module 27 support-evidence canonical — CT-A07-M27-L06-Q03 | Repeats the same non-secret evidence list and should not consume a separate assessment slot. |
| CT-A07-M28-L06-Q04 | Keep | Correctly distinguishes reporting from guaranteed recovery. Reporting can support investigation and possible intervention but cannot promise return of funds. |

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 26 canonical — CT-A07-M26-L04-Q03 (connection versus approval; inspect permission) | CT-A07-M28-L01-Q04 | Generic list of wallet connections, signatures and approvals repeats the more precise approval/permission competency. |
| CT-A06-M22-L04-Q01 | CT-A07-M28-L02-Q02 | HTTPS protects transport but does not prove that a website or offer is legitimate. |
| Module 17 canonical — CT-A05-M17-L03-Q01 | CT-A07-M28-L03-Q01 | Guaranteed recovery, upfront payment and recovery-phrase request are the same recovery-scam pattern. |
| Module 17 canonical — CT-A05-M17-L03-Q02 | CT-A07-M28-L03-Q02 | Generic recovery agent cannot promise reversal of confirmed blockchain transfers. |
| Module 27 canonical — CT-A07-M27-L06-Q03 | CT-A07-M28-L03-Q03 | Preserve non-secret hashes, addresses, messages, dates and payment evidence. |
| Module 15 fake-support/OTP canonical | CT-A07-M28-L04-Q01 | Fake wallet support requesting OTP repeats credential-disclosure response. |
| Module 27 canonical — CT-A07-M27-L06-Q03 | CT-A07-M28-L04-Q02 | Safe support evidence is already represented by the non-secret diagnostic-record question. |
| Module 24 canonical — CT-A07-M24-L03-Q04 | CT-A07-M28-L06-Q02 | Exposed recovery phrase and compromised-wallet response are already assessed. |
| Module 27 canonical — CT-A07-M27-L06-Q03 | CT-A07-M28-L06-Q03 | Repeats evidence preservation and secret exclusion. |

All nine merged source IDs must remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 28 boundary |
|---|---|---|
| Module 15 — Impersonation and Fake Support | Fake support, OTP requests, official support channels | Module 15 owns general impersonation and support-channel verification; Module 28 uses crypto-specific wallet migration, token claim and wallet support lures. |
| Module 16 — Recognise Fake Opportunities | Guaranteed returns, fake investment offers and urgency | Module 16 owns general job, grant, charity and investment opportunity verification; Module 28 focuses on crypto yield schemes, fabricated dashboards and withdrawal-blocking tactics. |
| Module 17 — Specialised Social Engineering Scams | Crypto recovery fraud and specialist scams | Module 17 owns the general recovery-scam canonical; Module 28 owns the broader crypto fraud lifecycle and crypto-specific phishing/permission scenarios. |
| Module 23 — Website Verification and Safe Browsing | HTTPS, domain verification and suspicious links | Module 23 owns general website/domain verification; its HTTPS/TLS items resolve to Module 22's transport-security canonical. Module 28 applies the principles to wallet suspension, migration and crypto claim lures. |
| Module 24 — Protect Your Wallet Recovery Phrase | Secret disclosure and compromised wallet response | Module 24 owns recovery phrase custody and compromise response; Module 28 focuses on crypto scam narratives that attempt to obtain secrets. |
| Module 25 — Verify Crypto Transactions | Transaction tracing, evidence and irreversible transfers | Module 25 owns transaction verification; Module 28 owns scam recognition and response limits. |
| Module 26 — Understand Blockchain Networks and RPCs | Wallet connection, signatures, approvals and permissions | Module 26 owns the technical action/permission model; Module 28 applies it to malicious crypto websites and deceptive approval flows. |
| Module 27 — Token Visibility and Wallet Troubleshooting | Fake recovery services and evidence records | Module 27 owns safe troubleshooting and support records; Module 28 owns crypto scam patterns and fraud response. |

## 5. Technical accuracy and safety notes

1. **Investment claims:** Fixed or guaranteed high returns, urgency, tier pressure and withdrawal conditions are serious warning signs. Avoid asserting that every crypto investment or yield product is automatically fraudulent. Ask learners to verify operator identity, product mechanics, risks and withdrawal terms independently.
2. **Fake dashboards:** A displayed balance or profit is not proof of custody, ownership, liquidity or withdrawal capability. Do not imply that every dashboard can be checked on-chain; custodial platforms may maintain internal account ledgers.
3. **Known accounts:** A familiar contact account can be compromised. Verify unusual requests through a separate trusted route before sending funds or signing.
4. **Wallet suspension phishing:** Do not use unsolicited links. Independently navigate to the wallet/provider's official service and check current notices.
5. **HTTPS:** HTTPS protects a connection and authenticates a domain certificate within the TLS model; it does not prove that the operator, business, token or request is legitimate.
6. **Message signatures:** Wallet message signatures vary. Some are authentication challenges; others, especially structured typed-data signatures, may authorise meaningful actions. Do not claim every signature transfers funds or that every signature is harmless. Inspect exact content and domain/context.
7. **Recovery scams:** Guaranteed recovery, advance-fee demands, recovery phrase/private-key requests and unsolicited wallet connections are major warning signs. No generic agent can guarantee reversal of every confirmed transaction.
8. **Tracing:** On-chain tracing can identify transaction paths and clusters but does not automatically establish the real-world identity or legal control of an address, freeze assets or return funds.
9. **Evidence:** Preserve public transaction hashes, public addresses where relevant, domain names, messages, dates, payment receipts and non-secret diagnostic details. Do not include private keys, recovery phrases, passwords or OTPs in reports.
10. **Support OTPs:** Legitimate support should not ask a user to disclose an OTP or authentication code. If a code is unexpectedly received, do not share it; secure the associated account through official channels.
11. **Moderator identity:** Community roles, profile images, badges and familiar usernames can be copied or accounts compromised. Verify important announcements through independently reached official channels.
12. **Token approval:** An approval grants a spender authority under the token's rules and allowance. The exact scope and effect depend on the token implementation and approval method. Do not describe every approval as unlimited or every contract interaction as malicious.
13. **Wallet connection:** A connection, message signature, token approval and on-chain transaction are distinct. Their security consequences depend on what is requested and signed.
14. **Unlimited allowances:** A broad allowance can create exposure if the spender is malicious or compromised. Avoid claiming that every unlimited allowance is automatically exploitable or that revocation can recover assets already transferred.
15. **Revocation:** Revoking an allowance generally requires an on-chain transaction and may incur a network fee. Verify the tool, network, token and spender. Revocation is not a reversal of past transfers.
16. **Compromised phrase:** If a recovery phrase is exposed, treat the wallet as compromised. The safe response depends on wallet/network/asset type; use trusted guidance and a secure new wallet with new recovery material where appropriate. Do not promise successful recovery.
17. **Reporting:** Reporting supports documentation and may enable investigation or intervention. It does not guarantee asset recovery or a specific enforcement outcome.
18. **Jurisdiction:** Avoid definitive claims about licensing, law enforcement powers or guaranteed freezing/recovery without current jurisdiction-specific legal review.

No question currently requires specialist escalation for this editorial review. Exact token approval semantics, wallet signature formats, bridge mechanisms, investment regulation and current reporting channels must be checked against the named chain, wallet, provider and jurisdiction before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source questions unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L01-Q01, L01-Q02, L02-Q03, L04-Q03, L05-Q02, L05-Q03 and L05-Q04.
- Consolidate the nine source questions in the provenance map; do not publish duplicate items for the same competency.
- Retain every merged source ID as provenance.
- Primary domain: **Crypto and Digital Asset Security**. Optional secondary tags: Scam Prevention, Wallet Security, Social Engineering, Transaction Authorisation, Incident Response and Evidence Preservation.
- Keep correct-answer keys server-side; never send answer IDs/keys to browser payloads.
- Randomise questions and options while preserving stable option mappings and immutable historical attempt snapshots.
- Require independent formal-bank review and publication. Academy content status does not approve these formal assessment copies.

## 7. Final recommendation

**Disposition: 8 keep, 7 revise, 9 merge, 0 exclude and 0 specialist escalation (24 total).**

Module 28 should retain a distinct crypto-fraud identity: investment dashboards and withdrawal traps, wallet suspension and migration phishing, crypto community impersonation, malicious token claims and deceptive wallet permissions. Generic HTTPS, recovery-phrase disclosure, OTP, transaction evidence and recovery-guarantee questions should be consolidated with the stronger existing canonical questions in earlier modules.

This is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 29 — First Response to a Security Incident.
