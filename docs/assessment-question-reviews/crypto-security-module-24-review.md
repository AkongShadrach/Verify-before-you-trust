# Module 24 Assessment Question Review — Protect Your Wallet Recovery Phrase

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 24 — Protect Your Wallet Recovery Phrase  
**Source:** `lib/academy/lesson-content/wallet-recovery.ts`  
**Question ID prefix:** `CT-A07-M24`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 14 |
| Revise | 6 |
| Merge | 4 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 questions were found. The module provides essential self-custody foundations, recovery phrase handling, theft methods, backup planning, support verification and response to exposure.

Four source questions are consolidated into stronger canonical items:
- Two fake-support questions asking for the phrase are consolidated into one canonical support-impersonation item.
- The “balance unchanged after phrase disclosure” question is consolidated into the canonical compromised-phrase response item.
- The guaranteed recovery/upfront-fee question is consolidated into the existing Module 17 recovery-scam item, preserving its source provenance.

Six questions are recommended for revision to improve technical precision around transaction signing, optional passphrases, offline backups, recoverability, safe restoration testing and replacement-wallet migration.

These decisions apply only to independent formal-assessment copies. All original Academy source questions must remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Cryptocurrency Wallets

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L01-Q01 | Keep | Accurate distinction: blockchain state records balances and transactions; wallet software manages or accesses keys and provides an interface. |
| CT-A07-M24-L01-Q02 | Keep | Correctly defines self-custody responsibility. Avoid implying that every wallet product or custody arrangement works identically. |
| CT-A07-M24-L01-Q03 | Keep | Strong warning that a recovery phrase can enable restoration of wallet control. The group-helper setting is useful and practical. |
| CT-A07-M24-L01-Q04 | Revise | Good transaction-checking principle, but make clear that the user must inspect the actual transaction or contract action shown for signing, not rely only on a friendly wallet summary. |

**Proposed rewrite — CT-A07-M24-L01-Q04**

Your wallet asks you to sign a transaction that you did not expect. Before approving anything, what should you do?

A. Approve it because the wallet application displayed it  
B. Check the network, destination, asset, amount and the actual permissions or contract action being authorised; reject it if you cannot understand or verify it  
C. Check only the sender's display name  
D. Share the signing request with an online helper and let them approve it

**Correct option:** B  
**Explanation:** A signature can authorise a transfer, token approval or other contract action. Inspect the transaction details and permissions shown by the wallet. Do not approve an unexplained request or give another person control of the signing process.

### Lesson 2 — Understanding Wallet Recovery Phrases

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L02-Q01 | Keep | Correctly describes a recovery phrase as sensitive material used by compatible software to derive wallet keys. |
| CT-A07-M24-L02-Q02 | Keep — canonical support-disclosure item | Clear rule: support staff should not request a recovery phrase or screenshot of it. |
| CT-A07-M24-L02-Q03 | Revise | The “25th word” shorthand can mislead learners into thinking every wallet uses this feature. Name the optional passphrase accurately and explain that supported implementations derive a different wallet. |
| CT-A07-M24-L02-Q04 | Revise | Offline backup is sound general guidance, but the answer should balance confidentiality, physical hazards, access continuity and the user's ability to recover. |

**Proposed rewrite — CT-A07-M24-L02-Q03**

Some wallet standards support an optional passphrase used together with a recovery phrase. Which statement is most accurate?

A. Every wallet requires exactly one extra word after the standard recovery phrase  
B. In supported designs, the optional passphrase changes the wallet keys derived from the recovery phrase; losing or mistyping it can make the intended wallet difficult or impossible to restore  
C. It is a public transaction reference that can safely be shared  
D. It replaces the need to keep the recovery phrase secret

**Correct option:** B  
**Explanation:** Some recovery standards support an additional passphrase, sometimes informally called a “25th word.” It is not universal and is not simply an extra word required by every wallet. The exact phrase and passphrase combination must be preserved accurately.

**Proposed rewrite — CT-A07-M24-L02-Q04**

You are choosing how to back up a self-custody recovery phrase. Which plan best balances security and the ability to recover later?

A. Save a screenshot in an account that automatically syncs to several devices  
B. Send the phrase to yourself in an email so it is easy to find  
C. Make a protected offline backup, keep it away from unauthorised access and physical hazards, and ensure you understand how the legitimate recovery process works  
D. Give a copy to several online group members in case you lose yours

**Correct option:** C  
**Explanation:** A backup must remain confidential and physically recoverable. Consider secure storage, environmental risks, authorised access and a recovery plan you can actually follow. Online copies and broad sharing create additional exposure.

### Lesson 3 — How Recovery Phrase Theft Happens

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L03-Q01 | Merge into CT-A07-M24-L02-Q02 | Both test a fake support contact asking the learner to disclose the recovery phrase. Retain this source ID as provenance. |
| CT-A07-M24-L03-Q02 | Keep | Strong urgency/manipulation example involving a migration threat. It teaches independent verification and non-disclosure. |
| CT-A07-M24-L03-Q03 | Keep | Important nuance: entering a phrase may be expected during deliberate restoration inside genuine wallet software. It should not imply that every in-app prompt is automatically safe. |
| CT-A07-M24-L03-Q04 | Keep — canonical compromised-phrase response | Correctly teaches that disclosure cannot be undone by clearing history or closing the page. Retain as the canonical immediate response question. |

### Lesson 4 — Secure Storage of Recovery Phrases

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L04-Q01 | Keep | Good explanation of screenshot/cloud-sync exposure. |
| CT-A07-M24-L04-Q02 | Revise | The confidentiality/recoverability principle is correct but abstract. Use a realistic storage decision to test application. |
| CT-A07-M24-L04-Q03 | Revise | A controlled restoration check can be useful, but the question must not encourage exposing the phrase to a web checker or casually restoring over an existing wallet. |
| CT-A07-M24-L04-Q04 | Keep | Correct warning against improvised splitting. Avoid implying that all splitting schemes are invalid; use only documented, compatible schemes understood by the owner. |

**Proposed rewrite — CT-A07-M24-L04-Q02**

A person stores a recovery backup in a locked place but has never checked whether they can access it or remember the additional passphrase they chose. What is the main weakness in this plan?

A. A secure backup should always be shared with support  
B. Confidentiality alone is not enough; the owner also needs a safe, understood and workable recovery process  
C. The recovery phrase should be posted publicly to make it easier to find  
D. The wallet provider can always reconstruct a missing phrase

**Correct option:** B  
**Explanation:** A backup must be protected from unauthorised access and remain usable by its legitimate owner. If an optional passphrase or recovery procedure is forgotten, the backup may not restore the intended wallet.

**Proposed rewrite — CT-A07-M24-L04-Q03**

You want to check that your recovery backup is usable. Which approach is safest?

A. Paste the phrase into a website that claims to test recovery phrases  
B. Send it to a wallet-support account for confirmation  
C. Follow the wallet provider's documented recovery guidance using genuine software in a controlled process, without exposing the phrase to third parties or overwriting the only accessible wallet  
D. Upload it to a public cloud document and ask friends to test it

**Correct option:** C  
**Explanation:** Recovery testing should use authentic wallet software and a carefully planned process. Never use public phrase checkers or disclose the backup to another person. Understand the wallet's recovery behaviour before attempting a test that could affect existing access.

### Lesson 5 — Fake Wallet Support and Recovery Requests

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L05-Q01 | Merge into CT-A07-M24-L02-Q02 | This unsolicited direct-message support request repeats the recovery-phrase disclosure competency already covered by the canonical support question. |
| CT-A07-M24-L05-Q02 | Keep | Good independent-navigation method for reaching genuine wallet support. |
| CT-A07-M24-L05-Q03 | Keep | Correctly distinguishes a public transaction hash from private keys, recovery phrases and passwords. The explanation appropriately notes that public information may still reveal activity. |
| CT-A07-M24-L05-Q04 | Keep | Strong signing-safety item: do not approve an unexplained transaction merely because a support agent requests it. |

### Lesson 6 — Responding to Recovery Phrase Exposure

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M24-L06-Q01 | Merge into CT-A07-M24-L03-Q04 | Both test the same critical point: phrase disclosure is compromise even if the balance has not yet changed. Preserve this source ID as provenance. |
| CT-A07-M24-L06-Q02 | Revise | The new-wallet principle is correct for an exposed self-custody phrase, but the question should include new recovery material, address/network verification and careful transfer of remaining assets. |
| CT-A07-M24-L06-Q03 | Keep | Good evidence-preservation question that excludes private keys and recovery secrets. |
| CT-A07-M24-L06-Q04 | Merge into Module 17 canonical recovery-scam item | The guaranteed recovery/upfront-fee request overlaps the specialist recovery-scam scenario already reviewed in Module 17. Retain the source ID as provenance rather than publishing a second generic recovery-fee question. |

**Proposed rewrite — CT-A07-M24-L06-Q02**

You have confirmed that your self-custody recovery phrase was disclosed to an untrusted website. You still control the wallet and some assets remain. Which response is safest?

A. Restore the same wallet with the exposed phrase on another device and continue using it  
B. Create a new wallet with newly generated recovery material using trusted software, verify the new receiving address and network, then carefully move remaining assets if feasible  
C. Give the old phrase to a recovery agent to move the funds for you  
D. Wait for an unauthorised transaction before taking action

**Correct option:** B  
**Explanation:** Once a recovery phrase is exposed, it cannot be made secret again. A new wallet with newly generated recovery material removes reliance on the exposed phrase. Verify the destination and network carefully before moving remaining assets. Network fees, token standards, smart-contract permissions and chain-specific details may affect the safe migration process.

## 3. Consolidation and provenance map

| Canonical formal-bank item | Merged source ID | Reason |
|---|---|---|
| CT-A07-M24-L02-Q02 — refuse support requests for recovery phrases | CT-A07-M24-L03-Q01 | Both ask whether a support/helper contact may receive the phrase. |
| CT-A07-M24-L02-Q02 — refuse support requests for recovery phrases | CT-A07-M24-L05-Q01 | Unsolicited direct-message support asks for the same wallet secret. |
| CT-A07-M24-L03-Q04 — response after phrase disclosure | CT-A07-M24-L06-Q01 | Both establish that disclosure is compromise even if no funds have moved. |
| Module 17 canonical recovery-scam item — CT-A05-M17-L03-Q01 | CT-A07-M24-L06-Q04 | Both test recovery promises and advance-fee exploitation after a theft. |

Keep all four merged source IDs in the independent formal-bank provenance map. Do not delete or edit the Academy records. For cross-module provenance, the Module 17 canonical item remains owned by the Module 17 review; the Module 24 assessment bank should reference that canonical item rather than create a second published question.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 24 boundary |
|---|---|---|
| Module 05 — Secure Account Recovery | Secret disclosure, recovery planning and post-disclosure action | Module 05 owns conventional account recovery and recovery codes. Module 24 owns blockchain wallet recovery phrases and key derivation. |
| Module 15 — Impersonation and Fake Support | Fake support contacts asking for secrets | Module 15 owns general impersonation patterns. Module 24 tests the specific consequence of exposing wallet recovery material. |
| Module 17 — Specialised Social Engineering Scams | Fake crypto recovery agents and post-theft targeting | Module 17 owns recovery-scam manipulation and impersonation. Module 24 owns wallet key control, phrase storage and safe migration. |
| Module 22 — Network and Internet Safety | Public Wi-Fi and network exposure | Module 22 owns network protections; Module 24 owns custody and recovery-secret controls regardless of connection type. |
| Module 23 — Website Verification and Safe Browsing | Fake claim pages and suspicious links requesting recovery phrases | Module 23 owns safe navigation and destination inspection. Module 24 owns the wallet-specific impact and response after phrase disclosure. |
| Module 25 onward — Crypto and Digital Asset Security | Transactions, approvals, networks, wallets and asset movement | Module 24 focuses on recovery phrase and wallet restoration. Transaction mechanics, token approvals, RPC/network configuration and asset-specific workflows belong in their dedicated modules. |
| Module 28 — Wallet Recovery | Recovery and wallet restoration | Module 24 establishes phrase protection and initial compromise response; Module 28 should own any deeper recovery workflow only where it adds a distinct competency. |

## 5. Technical accuracy and safety notes

1. **Wallet model:** In most self-custody blockchain systems, balances and transaction state are recorded on-chain. Wallet software manages keys or interfaces with key material; the assets are not simply files stored inside the phone.
2. **Custody distinction:** Self-custody means the user controls the signing authority or recovery material. Custodial services may operate differently; do not apply self-custody assumptions to every exchange account.
3. **Recovery phrase sensitivity:** A valid phrase may enable restoration of wallet keys in compatible software. Treat it like a high-impact secret. Never send it to support, moderators, investigators, group helpers or recovery agents.
4. **Optional passphrase:** Some wallet standards and implementations support an additional passphrase. It is not universal. It can derive a different wallet, and a wrong or forgotten passphrase can lead to a different wallet or inability to access the intended one.
5. **Wallet restoration:** Entering a phrase may be necessary during a deliberate restoration using authentic wallet software. Do not teach that a phrase should never be entered under any circumstances; teach that it must only be used in a genuine, user-initiated recovery process the owner understands.
6. **Backups:** Offline storage can reduce exposure to cloud compromise and remote theft, but physical theft, fire, water damage, access loss and unsafe duplication still matter. Do not promise that one material or storage method is universally safest.
7. **Splitting:** Improvised splitting can lose ordering or critical words and create false confidence. Some documented threshold schemes exist; recommend only a compatible, understood and tested scheme rather than blanket claims that all splitting is unsafe.
8. **Transaction signing:** A signature may authorise a transfer, token allowance, contract interaction or other action. The learner should inspect the actual action and permissions, not just the displayed amount or token logo.
9. **Phrase exposure:** Once disclosed, a phrase cannot be made secret again. An unchanged balance does not establish safety; an attacker may restore the wallet later.
10. **New wallet response:** A new wallet must use newly generated recovery material. Restoring with the compromised phrase does not solve the exposure. Verify address and network before moving remaining assets.
11. **Asset migration:** Moving assets may require network fees and careful handling of tokens, NFTs, staking, smart-contract permissions and chain-specific features. Avoid claiming that every asset can be moved in one step or that recovery is guaranteed.
12. **Transaction hashes:** A transaction hash and public address are not private keys or recovery phrases, but they can reveal financial activity and should be shared only when necessary.
13. **Recovery scams:** No person or service should receive a recovery phrase or private key to retrieve assets. Avoid guarantees that stolen assets can be recovered; do not encourage upfront payments or remote-access sessions.
14. **Evidence:** Preserve relevant messages, URLs, timestamps, public addresses and transaction hashes. Never include recovery phrases, private keys, wallet passwords or authentication codes in reports.
15. **Passphrase storage:** If an optional passphrase is used, its loss may make the intended wallet unrecoverable even when the standard recovery phrase is correct. Explain this limitation clearly before a learner adopts the feature.

No question currently requires specialist escalation for this editorial review. However, any implementation-specific advice about a named wallet, derivation standard, hardware signer, chain, token approval or recovery tool should be checked against current official technical documentation before publication. The formal bank should not prescribe a single migration sequence for every wallet and chain.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source records unchanged.
- Create independent formal-bank copies with permanent question IDs and stable option IDs.
- Apply the six proposed rewrites to L01-Q04, L02-Q03, L02-Q04, L04-Q02, L04-Q03 and L06-Q02.
- Consolidate L03-Q01 and L05-Q01 into L02-Q02; consolidate L06-Q01 into L03-Q04; map L06-Q04 to the existing Module 17 recovery-scam canonical item.
- Retain every merged source ID as provenance; do not publish duplicate questions.
- Classify the primary domain as **Crypto and Digital Asset Security**. Optional secondary tags may include Account Security, Scam Detection, Incident Response and Transaction Security.
- Keep correct-answer mappings server-side. Randomise question and option order without breaking stable answer mappings.
- Never send recovery phrases, private keys or correct-answer data to browser payloads or analytics events.
- Require independent formal-bank approval and publication. Academy source status does not imply formal assessment approval.
- Preserve immutable question and option snapshots for completed attempts.
- If the learner reports phrase exposure in a practical workflow, give safety-first guidance and avoid collecting the phrase itself.

## 7. Final recommendation

**Recommended disposition: 14 keep, 6 revise, 4 merge, 0 exclude and 0 specialist escalation.**

Module 24 is essential to the crypto pathway. The strongest retained questions cover custody responsibility, phrase confidentiality, deliberate restoration, safe backup, signing decisions, public evidence and response after exposure. The recommended consolidations reduce repetition with Modules 17 and 23 while retaining source traceability.

This review is an editorial recommendation only. It does not approve or publish the formal assessment items and does not modify Academy source content.

**Next module:** Module 25 — verify the exact curriculum title and registered content source before review.
