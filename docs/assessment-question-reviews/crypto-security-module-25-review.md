# Module 25 Assessment Question Review — Verify Crypto Transactions

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 25 — Verify Crypto Transactions  
**Source:** `lib/academy/lesson-content/transactions.ts`  
**Question ID prefix:** `CT-A07-M25`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 13 |
| Revise | 6 |
| Merge | 5 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lessons and all 24 question records were found. The module provides a strong transaction-verification progression: transaction lifecycle, address checking, asset and amount validation, explorer use, hashes/confirmations and suspicious-transfer response.

Five source questions are consolidated into existing canonical items because they repeat competencies already covered in Modules 17 and 24 or within this module:
- Signing a transaction is consolidated into Module 24's stronger signing-and-permissions item.
- Confirmation/finality is represented by one canonical question rather than two near-identical formulations.
- The “genuine hash but wrong recipient/amount” scenario is retained as the stronger canonical mismatch question; the broader explorer-record matching checklist is mapped as merged provenance.
- A compromised recovery phrase response is consolidated into Module 24's canonical response.
- A recovery-agent upfront-fee and phrase request is consolidated into the existing recovery-scam item in Module 17.

Six questions are recommended for revision to improve address validation, beneficiary confirmation, token identity, base-unit arithmetic, explorer confirmation and avoiding duplicate transfers.

These decisions apply only to independent formal-assessment copies. The Academy source remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Cryptocurrency Transactions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L01-Q01 | Keep | Correct definition: a transaction is an instruction processed under network protocol rules, not a screenshot or payment claim. |
| CT-A07-M25-L01-Q02 | Keep | Good merchant scenario. Independently verify the hash, network, recipient, asset and amount before releasing goods. |
| CT-A07-M25-L01-Q03 | Merge into Module 24 signing canonical | Both modules test that signing authorises a transaction/action and does not prove the counterparty is safe. Module 24 L01-Q04 has the more detailed permissions-and-action check. |
| CT-A07-M25-L01-Q04 | Keep | Useful distinction between intent, broadcast, inclusion and finality/application receipt. Keep the wording network-neutral. |

### Lesson 2 — Understanding Wallet Addresses

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L02-Q01 | Revise | A valid-looking format does not prove ownership, but address validity is also network/asset-specific. Ask learners to distinguish format checks from independent beneficiary confirmation. |
| CT-A07-M25-L02-Q02 | Keep | Accurate address-poisoning explanation: a lookalike address is planted in history to exploit careless copying. |
| CT-A07-M25-L02-Q03 | Revise | Strong supplier-change scenario. Make the independent confirmation route and complete destination verification explicit without assuming a single universal channel. |
| CT-A07-M25-L02-Q04 | Keep | Correct QR-payment check. The wallet-populated address, network and payment details must be inspected before signing. |

**Proposed rewrite — CT-A07-M25-L02-Q01**

A wallet accepts an address because it matches the expected character format. What does that check tell you?

A. The address definitely belongs to the person you intend to pay  
B. The address is guaranteed to receive every token  
C. The address appears to satisfy a format check, but you still need to verify the network, asset compatibility and intended recipient  
D. A transfer to the address can be reversed

**Correct option:** C  
**Explanation:** Format validation can detect some malformed addresses; it does not establish ownership or beneficiary identity. Verify the full destination through a trusted independent channel and confirm that it supports the intended network and asset.

**Proposed rewrite — CT-A07-M25-L02-Q03**

A supplier messages that its cryptocurrency payment address has changed just before an invoice deadline. What should you do before sending funds?

A. Copy the new address directly from the message and pay  
B. Confirm the change using a previously verified contact route, then compare the complete address and network against the confirmed instruction  
C. Select a similar address from your recent transaction history  
D. Ask the sender to provide a screenshot of a previous payment

**Correct option:** B  
**Explanation:** A last-minute destination change can result from impersonation or compromised communications. Independently confirm the change using a trusted contact route and verify the full destination and network before signing.

### Lesson 3 — Verifying Transaction Amounts

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L03-Q01 | Revise | Correct point about ticker collisions. Strengthen it by asking for the trusted token identifier/contract and correct network, not merely a name or symbol. |
| CT-A07-M25-L03-Q02 | Keep | Correct decimal conversion: six decimal places means 10^6 base units per whole token. |
| CT-A07-M25-L03-Q03 | Keep | Good network/asset mismatch decision. A matching ticker does not make a transfer on the wrong network safe. |
| CT-A07-M25-L03-Q04 | Keep | Correct distinction between recipient amount and network fee. Fee asset/calculation depends on the network and transaction. |

**Proposed rewrite — CT-A07-M25-L03-Q01**

You see two tokens with the same ticker symbol on a blockchain explorer. Which detail is most useful for distinguishing the intended token?

A. The token logo alone  
B. The token's trusted contract or asset identifier on the correct network, checked against an authoritative source  
C. The highest displayed market price  
D. The number of social-media followers of the token project

**Correct option:** B  
**Explanation:** Tickers, names and logos can be copied or reused. Verify the asset identifier or contract address on the intended network against a trusted project or network source. The correct identifier format depends on the chain and asset standard.

### Lesson 4 — How Blockchain Transaction Verification Works

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L04-Q01 | Keep | Accurate definition of an explorer as an interface for inspecting blockchain data, not the blockchain itself. |
| CT-A07-M25-L04-Q02 | Merge into CT-A07-M25-L05-Q03 | Both ask why confirmation counts/finality differ by network and receiving service. L05-Q03 gives the fuller distinction between network finality and service deposit thresholds. |
| CT-A07-M25-L04-Q03 | Revise | Correctly warns against resending a deposit immediately, but make the learner inspect the original hash and exact deposit network/memo/tag requirements before contacting support. |
| CT-A07-M25-L04-Q04 | Merge into CT-A07-M25-L05-Q02 | Both require matching a transaction record to the intended payment. L05-Q02 is the more contextual merchant mismatch scenario and should be canonical. |

**Proposed rewrite — CT-A07-M25-L04-Q03**

An exchange has not credited your deposit, although you can see a transaction on an explorer. What should you check before making another transfer?

A. The exchange's official deposit instructions for the exact network, required confirmations and any memo/tag or other destination details, then the original transaction status  
B. Whether another user in a group chat says the deposit is delayed  
C. Whether you can send the same amount again immediately  
D. Whether the exchange will accept your recovery phrase to locate the deposit

**Correct option:** A  
**Explanation:** First identify the original transaction and compare it with the receiving service's official requirements. Some assets or networks require a memo, tag or other identifier in addition to the address. Do not resend until the first transfer has been understood.

### Lesson 5 — Understanding Transaction Hashes and Confirmations

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L05-Q01 | Keep | Correct role of a transaction hash: identifies a transaction record but does not prove real-world identity or recipient receipt. |
| CT-A07-M25-L05-Q02 | Keep — canonical mismatch item | Strong merchant scenario: a real hash is not sufficient if recipient, asset or amount differs from the intended payment. |
| CT-A07-M25-L05-Q03 | Keep — canonical confirmation/finality item | Retain as canonical: network confirmation and finality rules differ, and exchanges/services may apply their own thresholds. |
| CT-A07-M25-L05-Q04 | Keep | Good security boundary: transaction lookup does not require a recovery phrase or private key. |

### Lesson 6 — Responding to Incorrect or Suspicious Transactions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M25-L06-Q01 | Revise | Good warning against duplicate payments. Improve by including pending/replacement transaction states and confirming the first transaction on the correct network before acting. |
| CT-A07-M25-L06-Q02 | Keep | Accurate caution: confirmed transfers to wrong addresses are generally difficult or impossible to reverse; a custodian may investigate but cannot guarantee recovery. |
| CT-A07-M25-L06-Q03 | Merge into Module 24 canonical response | This repeats the exposed recovery phrase response already covered in Module 24 L03-Q04. Keep the source ID as provenance and keep the transaction module focused on transaction-specific incident handling. |
| CT-A07-M25-L06-Q04 | Merge into Module 17 canonical recovery-scam item | Upfront-fee recovery and phrase disclosure repeat the recovery scam already covered by Module 17 and referenced in Module 24. Preserve provenance; do not publish a third copy. |

**Proposed rewrite — CT-A07-M25-L06-Q01**

A transfer remains pending on the correct network, and the sender suggests creating another payment to the same address. What is the safest first step?

A. Make the second payment immediately  
B. Delete the first transaction from your wallet history  
C. Inspect the original transaction and its current network status, and check whether the wallet or network has a pending/replacement process before taking further action  
D. Share your private key with the recipient to speed up confirmation

**Correct option:** C  
**Explanation:** A pending transaction may still be processed or may have a network-specific replacement path. Verify the original status and use the wallet's documented process. A second independent payment can create a duplicate transfer.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| Module 24 L01-Q04 — inspect actual signing action and permissions | CT-A07-M25-L01-Q03 | Both test that signing authorises a transaction/action and is not a trust certificate. |
| CT-A07-M25-L05-Q03 — network confirmation and finality requirements | CT-A07-M25-L04-Q02 | Both test network-specific confirmation/finality differences and receiving-service thresholds. |
| CT-A07-M25-L05-Q02 — compare actual transaction against intended recipient/asset/amount | CT-A07-M25-L04-Q04 | Both ask which transaction fields must match; L05-Q02 is a concrete mismatch scenario. |
| Module 24 L03-Q04 — response after recovery phrase exposure | CT-A07-M25-L06-Q03 | Wallet phrase compromise belongs to the recovery-phrase competency, not general transaction verification. |
| Module 17 recovery-scam canonical — CT-A05-M17-L03-Q01 | CT-A07-M25-L06-Q04 | Recovery promises, upfront fees and requests for wallet secrets repeat the established recovery scam scenario. |

All five merged source IDs must remain in the formal-bank provenance map. Do not delete or edit the original Academy records.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 25 boundary |
|---|---|---|
| Module 08 — Payment Confirmation and Evidence | Screenshots, references and actual payment receipt | Module 08 covers conventional payment evidence and settlement. Module 25 verifies blockchain transaction records, networks, addresses and on-chain status. |
| Module 09 — POS Transaction Safety in Nigeria | Amount mismatch and duplicate payment handling | Module 09 owns POS reversals and terminal receipts; Module 25 owns blockchain transaction states and network-specific replacement behaviour. |
| Module 10 — Banking, Transfer and Marketplace Scams | Payment destination changes and false payment claims | Module 10 owns bank/marketplace transfer scams; Module 25 owns crypto address poisoning, token identity and on-chain verification. |
| Module 17 — Specialised Social Engineering Scams | Fake recovery services and post-loss exploitation | Module 17 owns social-engineering recovery scams; Module 25 should not repeat the same generic recovery-fee question. |
| Module 23 — Website Verification and Safe Browsing | Fake web pages and suspicious claim portals | Module 23 owns destination inspection; Module 25 owns transaction and asset verification after a wallet action is proposed. |
| Module 24 — Protect Your Wallet Recovery Phrase | Signing and recovery phrase exposure | Module 24 owns phrase protection and wallet restoration. Module 25 focuses on transaction details, addresses, asset identity and network confirmation. |
| Module 26 — Blockchain Networks and RPCs | Network selection and RPC configuration | Module 25 teaches verifying that a transaction uses the intended network; Module 26 owns network types, RPC endpoints and wallet configuration. |

## 5. Technical accuracy and safety notes

1. **On-chain state:** In a self-custody blockchain system, balances and transaction state are generally derived from blockchain records. A wallet is an interface and key-management/signing tool, not a bank account that stores the assets as files on a phone.
2. **Transaction lifecycle:** Distinguish a user intending/signing a transaction, wallet broadcast, network propagation, inclusion in a block, confirmations/finality and any receiving-service credit. These stages are not interchangeable.
3. **Address format:** A format-valid address does not establish ownership or beneficiary identity. Validation is network- and asset-specific.
4. **Address poisoning:** Attackers may create lookalike addresses and seed them into history. Teach users to verify the full destination from a trusted source, not copy a familiar-looking recent address.
5. **Address change:** Confirm a changed beneficiary through an independent, previously verified channel. Do not use contact details contained only in the change request.
6. **QR payments:** A QR code can encode an attacker-controlled destination. Inspect the wallet's actual populated address, network, asset and amount before signing.
7. **Token identity:** Ticker symbols, names and logos are not unique identifiers. Verify the appropriate contract/asset identifier on the correct chain through an authoritative source.
8. **Decimals/base units:** Decimal conversion is asset-specific. The example of six decimal places equals 10^6 base units is correct for that stated example; do not generalise one decimal count to all tokens.
9. **Network fee:** A network fee is distinct from the amount delivered to the recipient. Fee asset and calculation depend on network design and transaction type.
10. **Explorers:** An explorer is an interface to inspect network data. Verify that it is the correct explorer for the intended network and that the displayed transaction matches the full hash.
11. **Confirmations/finality:** Networks have different consensus and finality models. A confirmation count is not a universal guarantee. Receiving services may apply their own thresholds and processing windows.
12. **Memo/tag/destination identifiers:** Some networks and custodial deposit services require a memo, destination tag or other identifier in addition to the address. Check the service's official instructions before transferring.
13. **Transaction hashes:** A hash locates a transaction record but does not prove who controls an address or that the intended beneficiary received the intended asset and amount.
14. **Wrong-address transfers:** Confirmed public-chain transfers are generally not reversible by the sender. A custodian may sometimes investigate if it controls the destination, but recovery is not guaranteed.
15. **Pending/replacement:** Transaction replacement, cancellation and fee-bumping mechanisms vary by chain, wallet and transaction type. Do not instruct learners to make a second payment without first checking the original.
16. **Phrase compromise:** If a recovery phrase is exposed, the wallet key material must be treated as compromised. Revoking a token approval alone does not protect an exposed signing key.
17. **Recovery scams:** Do not disclose recovery phrases/private keys, pay upfront recovery fees or grant remote access to a supposed recovery agent.
18. **Evidence:** Preserve the transaction hash, public addresses, network, timestamps, screenshots and communications where appropriate. Do not include recovery phrases, private keys, wallet passwords or authentication codes.
19. **No guaranteed recovery:** Do not promise that an exchange, explorer, law-enforcement report or recovery service can reverse or retrieve a blockchain transfer.
20. **Chain-specific claims:** Any precise confirmation threshold, fee rule, token identifier format, memo/tag requirement or replacement process must be checked against current official documentation for the named network and receiving service.

No question currently requires specialist escalation for this editorial review. Chain-specific procedures should be checked against the current network, wallet and receiving-service documentation before formal publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source records unchanged.
- Create independent formal-bank copies with permanent question IDs and stable option IDs.
- Apply the six proposed rewrites to L02-Q01, L02-Q03, L03-Q01, L04-Q03, L06-Q01 and any question-level implementation copy approved for those IDs.
- Consolidate L01-Q03 into the Module 24 signing canonical; L04-Q02 into L05-Q03; L04-Q04 into L05-Q02; L06-Q03 into Module 24's compromised-phrase canonical; and L06-Q04 into Module 17's recovery-scam canonical.
- Keep all merged source IDs in provenance and do not publish duplicate questions.
- Use **Crypto and Digital Asset Security** as the primary domain; optional secondary tags may include Transaction Security, Scam Detection and Incident Response.
- Keep correct-answer mappings server-side and never expose private key or recovery phrase fields in browser payloads, logs or analytics.
- Randomise question and option order without breaking stable answer mapping.
- Require independent formal-bank approval and publication. Academy source status does not imply formal assessment approval.
- Preserve immutable question/option snapshots for completed attempts.

## 7. Final recommendation

**Recommended disposition: 13 keep, 6 revise, 5 merge, 0 exclude and 0 specialist escalation.**

Module 25 provides a useful foundation for verifying crypto payments. Its strongest distinctions are full-address validation, token identity, amount/base-unit checks, network and memo/tag requirements, transaction hashes, confirmation/finality and avoiding duplicate transfers. Consolidation removes repeated signing, confirmation, recovery-phrase and recovery-scam questions while preserving source traceability.

This review is an editorial recommendation only. It does not approve or publish the formal assessment items and does not modify Academy source content.

**Next module:** Module 26 — verify the exact curriculum title and registered source before review.
