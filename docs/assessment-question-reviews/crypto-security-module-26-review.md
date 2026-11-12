# Module 26 Assessment Question Review — Understand Blockchain Networks and RPCs

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 26 — Understand Blockchain Networks and RPCs  
**Source:** `lib/academy/lesson-content/networks-rpc.ts`  
**Question ID prefix:** `CT-A07-M26`  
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

All six lessons and all 24 question records were found. The module progresses from blockchain network fundamentals through mainnet/testnet, RPC basics, wallet-to-node communication, suspicious network configuration and transaction information verification.

Five questions are consolidated into existing canonical questions because they repeat competencies already covered in Module 25 or within the RPC lesson:
- An RPC configuration question that merely repeats that RPC setup must not require a recovery phrase.
- Two transaction-hash identification questions already represented in Module 25.
- A pending-transaction question that repeats the status-checking and duplicate-payment principle from Module 25.
- The exchange-crediting question that repeats Module 25's deposit-not-credited scenario.

Six questions are recommended for revision to improve the distinction between a missing wallet display and actual asset loss, testnet limitations, RPC data trust, transaction approvals, endpoint verification and evidence-preserving response to suspicious configuration.

All merges and revisions apply only to independent formal-assessment copies. The Academy source questions remain unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Blockchain Networks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L01-Q01 | Keep | Sound network definition: distributed participants maintain shared ledger/state under protocol rules. |
| CT-A07-M26-L01-Q02 | Revise | Correctly notes a token may be hidden because the wallet is on another network or does not display the token. Strengthen the response sequence so learners verify the actual network record before changing settings or assuming loss. |
| CT-A07-M26-L01-Q03 | Keep | Important distinction: similar address formats across networks do not mean the ledgers, balances or transaction histories are shared. |
| CT-A07-M26-L01-Q04 | Keep | Useful reminder to match the network and asset to the receiving destination. It is a foundational check rather than a duplicate of transaction-specific address verification. |

**Proposed rewrite — CT-A07-M26-L01-Q02**

A token balance no longer appears after you switch the network selected in your wallet. What is the safest first step?

A. Assume the assets have been permanently lost and pay a recovery agent  
B. Verify the original transaction and address on the correct network using a trusted explorer, then check whether the wallet supports and displays that asset on that network  
C. Enter your recovery phrase into a token-finder website  
D. Send another token transfer to make the balance reappear

**Correct option:** B  
**Explanation:** A wallet display is not the ledger itself. The asset may exist on another network or may not be displayed by the interface. Verify the original transaction and address on the correct network before taking further action. Never disclose recovery material to a token-finder service.

### Lesson 2 — Understanding Mainnet and Testnet

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L02-Q01 | Keep | Correctly identifies testnet as a separate environment for development/testing rather than live customer payments. |
| CT-A07-M26-L02-Q02 | Revise | Testnet faucet tokens are generally non-production assets, but the wording should avoid a universal statement that every test token has no possible market or exchange value. State that they are not intended to represent production funds and must not be treated as mainnet deposits. |
| CT-A07-M26-L02-Q03 | Keep | Good boundary: a testnet explorer record proves activity in that testnet, not a mainnet payment or production readiness. |
| CT-A07-M26-L02-Q04 | Keep | Good credential separation principle: use test accounts and keep production secrets out of test environments. |

**Proposed rewrite — CT-A07-M26-L02-Q02**

A developer receives tokens from a blockchain testnet faucet. How should those tokens be treated during a test?

A. As guaranteed customer deposits that can be withdrawn on mainnet  
B. As test-environment assets intended for development and experimentation, not as proof of a real-value mainnet payment  
C. As a replacement for production signing keys  
D. As evidence that the application has passed a security audit

**Correct option:** B  
**Explanation:** Faucet assets are intended for test-network use. Their presence does not establish a mainnet balance, customer payment or production readiness. Follow the relevant network's documentation and do not represent testnet activity as a real-value settlement.

### Lesson 3 — What Is a Remote Procedure Call (RPC)?

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L03-Q01 | Keep | Correct expansion of RPC: Remote Procedure Call. |
| CT-A07-M26-L03-Q02 | Keep | Good functional description of an RPC endpoint as a communication route to a node or service for supported requests. |
| CT-A07-M26-L03-Q03 | Merge into CT-A07-M26-L05-Q03 | Both test that RPC configuration does not require a recovery phrase/private key. L05-Q03 is the clearer direct credential-boundary question. |
| CT-A07-M26-L03-Q04 | Revise | Cross-checking important data is sound, but clarify that two endpoints may share infrastructure or data sources. A second source improves confidence only when it is genuinely independent and trusted. |

**Proposed rewrite — CT-A07-M26-L03-Q04**

An application checks an important transaction detail using a second blockchain data provider. What makes this cross-check most useful?

A. The second provider uses the same endpoint and credentials as the first  
B. The second source is independently trusted and provides a separate way to compare the network record  
C. The second provider guarantees that no blockchain attack can occur  
D. The application accepts whichever response arrives first without checking differences

**Correct option:** B  
**Explanation:** Cross-checking is more useful when the sources are independently operated or otherwise provide meaningfully separate evidence. Two endpoints backed by the same upstream source may share the same error. Cross-checking reduces single-provider dependence but is not a guarantee of correctness.

### Lesson 4 — How Wallets Communicate With Blockchain Networks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L04-Q01 | Keep | Correct signing boundary: wallet or trusted signing device performs the private-key operation; an RPC provider should not receive the private key. |
| CT-A07-M26-L04-Q02 | Keep | Correct RPC role: provide network data and potentially relay signed transactions. |
| CT-A07-M26-L04-Q03 | Revise | Important token-approval distinction. Make the permission's possible scope and the need to inspect spender, token and allowance explicit. |
| CT-A07-M26-L04-Q04 | Merge into Module 25 hash-verification canonical | A transaction hash after submission is already covered by Module 25's canonical hash and explorer questions. |

**Proposed rewrite — CT-A07-M26-L04-Q03**

A decentralised application first asks you to connect your wallet, then requests permission for a smart contract to spend a token. What should you do?

A. Treat the approval as harmless because the wallet is already connected  
B. Review the token, spender/contract and requested allowance or permission scope, and approve only if the purpose and details are expected and understood  
C. Share your recovery phrase so the application can validate the approval  
D. Assume every approval is limited to one small payment

**Correct option:** B  
**Explanation:** Connecting a wallet and granting token approval are different actions. Some approvals may allow a contract to spend up to a specified amount or, depending on the token and approval type, a broader allowance. Inspect the spender and scope before signing.

### Lesson 5 — Recognising Suspicious Network Configuration

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L05-Q01 | Keep | Balanced: custom RPCs can be legitimate, but provider and configuration must be verified. |
| CT-A07-M26-L05-Q02 | Revise | Correct warning that matching chain ID is not enough. Add independent provider provenance, endpoint hostname and network-specific official configuration checks. |
| CT-A07-M26-L05-Q03 | Keep — canonical credential-boundary item | Clear statement that RPC setup must not require a recovery phrase or private key. |
| CT-A07-M26-L05-Q04 | Revise | Good safe response to a changed balance after custom RPC configuration. Add evidence preservation and distinguish an altered display from an actual asset movement. |

**Proposed rewrite — CT-A07-M26-L05-Q02**

A wallet network profile shows the expected chain ID, but the RPC hostname is not listed in the project's independently reached official documentation. What should you do?

A. Trust it because the chain ID matches  
B. Use it for a high-value transfer to see whether it works  
C. Pause financial activity and verify the endpoint hostname, provider and complete network configuration through authoritative independent sources  
D. Enter the recovery phrase so the wallet can validate the endpoint

**Correct option:** C  
**Explanation:** A chain ID is only one configuration field and does not authenticate the RPC operator or endpoint. Verify the full configuration through trusted documentation and do not use an unverified endpoint for financial activity.

**Proposed rewrite — CT-A07-M26-L05-Q04**

After adding an unfamiliar RPC endpoint, your wallet displays a different token balance. What is the safest response?

A. Transfer the displayed balance immediately  
B. Assume the network has automatically moved your assets  
C. Stop signing transactions, record the endpoint and observed change, return to a verified network configuration and compare the address and data using a trusted independent source  
D. Delete all configuration and transaction evidence

**Correct option:** C  
**Explanation:** An RPC can affect the data a wallet displays without itself changing on-chain ownership. Stop risky activity, preserve evidence and compare the wallet address and relevant records using trusted sources before concluding that funds moved or disappeared.

### Lesson 6 — Verifying Network and Transaction Information

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M26-L06-Q01 | Merge into Module 25 hash canonical | A transaction hash identifies a transaction record; this is already covered in Module 25 L05-Q01. |
| CT-A07-M26-L06-Q02 | Keep | Valuable technical distinction: for contract-based token transfers, inspect the transfer event/decoded action to identify the actual recipient and amount rather than relying only on the top-level contract destination. |
| CT-A07-M26-L06-Q03 | Merge into Module 25 pending-status canonical | Pending is not final; this repeats the pending and duplicate-payment competency in Module 25 L06-Q01. |
| CT-A07-M26-L06-Q04 | Merge into Module 25 exchange-crediting canonical | On-chain confirmation and exchange crediting are separate; this is already covered by Module 25 L04-Q03. |

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| CT-A07-M26-L05-Q03 — RPC configuration must not request wallet secrets | CT-A07-M26-L03-Q03 | Both ask whether an RPC provider may request a recovery phrase/private key. |
| Module 25 canonical hash item — CT-A07-M25-L05-Q01 | CT-A07-M26-L04-Q04 | A submitted hash must be checked on the correct network; the hash-identification competency is already assessed. |
| Module 25 canonical hash item — CT-A07-M25-L05-Q01 | CT-A07-M26-L06-Q01 | Repeats what a transaction hash identifies. |
| Module 25 canonical pending-transfer item — CT-A07-M25-L06-Q01 | CT-A07-M26-L06-Q03 | Pending is not confirmed/final and does not justify automatic duplicate payment. |
| Module 25 canonical deposit-crediting item — CT-A07-M25-L04-Q03 | CT-A07-M26-L06-Q04 | Exchange crediting is distinct from on-chain confirmation and already covered. |

All five merged source IDs remain in formal-bank provenance. Do not delete or edit Academy source records.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 26 boundary |
|---|---|---|
| Module 24 — Protect Your Wallet Recovery Phrase | Recovery phrases, signing and key safety | Module 24 owns phrase custody and restoration; Module 26 owns node/RPC configuration and network communications. |
| Module 25 — Verify Crypto Transactions | Network identity, transaction hashes, confirmation and exchange credit | Module 25 owns payment verification; Module 26 owns network environment, RPC provider trust and wallet-node communication. |
| Module 27 — Token Visibility and Wallet Troubleshooting | Missing token balances and wallet display problems | Module 26 explains network and endpoint context; Module 27 owns user-facing token visibility and troubleshooting. |
| Module 28 — Crypto Asset and Wallet Security (confirm exact title) | Wallet permissions and asset protection | Module 26 tests how a dApp request and RPC fit into network communication; detailed wallet/asset safety belongs in the relevant later module. |
| Module 36 — Business Security Foundations | Test and production credential separation | Module 26 owns blockchain-specific testnet/mainnet and RPC distinctions; business modules own broader organisational environment controls. |

## 5. Technical accuracy and safety notes

1. **Distributed ledger:** A blockchain network uses participating nodes and protocol/consensus rules to maintain shared state. Avoid oversimplifying all networks as identical architectures.
2. **Wallet balances:** A wallet interface displays data obtained from a network or provider. A missing display can result from wrong network selection, unsupported token display, stale data or an actual transaction issue. Verify the address and network record before concluding funds are lost.
3. **Network separation:** Similar or identical address formats across networks do not make balances, contract state or transaction histories interchangeable.
4. **Mainnet/testnet:** Testnets are separate development environments. Testnet tokens should not be represented as mainnet funds or production customer settlement.
5. **Faucets:** Faucet assets are intended for testing. Do not make a universal claim about all possible market treatment; focus on the fact that testnet activity is not proof of a production payment.
6. **RPC definition:** RPC means Remote Procedure Call. An endpoint provides an interface for supported requests to a node or service; it is not itself the blockchain.
7. **RPC trust:** The endpoint operator may observe requests and provide data. A malicious, misconfigured or stale endpoint can mislead a wallet's display or application logic. Avoid claiming that every RPC provider can steal funds simply by being configured.
8. **Private keys:** A properly designed RPC configuration does not require a recovery phrase or private key. Private-key signing should occur within the wallet or trusted signing device. The signed transaction may then be broadcast through an RPC service.
9. **Provider independence:** Two RPC endpoints may rely on the same infrastructure/upstream data. Cross-checking only improves assurance when sources are meaningfully independent and trusted.
10. **Chain ID:** A matching chain ID does not authenticate the provider or prove the RPC hostname is genuine. Verify the complete configuration from authoritative documentation.
11. **Network configuration:** Chain ID, network name, native currency metadata, RPC URL and explorer URL should be checked together. Do not treat a familiar display name as proof.
12. **Token approval:** Wallet connection is not the same as signing an approval. Check the token, spender contract and allowance/scope; avoid blanket statements that every approval is unlimited or harmless.
13. **Transaction submission:** A returned hash or RPC acknowledgement does not by itself prove confirmation, finality or application-level credit. Module 25 owns the detailed transaction verification workflow.
14. **Contract token transfer:** The top-level transaction destination may be a token contract; the actual transfer recipient and amount may be represented in logs/events or decoded contract data.
15. **Pending transactions:** Pending status is network- and wallet-specific. Replacement/cancellation options vary; do not instruct learners to resend blindly.
16. **Evidence preservation:** When an endpoint appears suspicious, record its configuration and relevant timestamps safely. Never include private keys, recovery phrases or authentication secrets.
17. **No phrase entry:** Never enter recovery material to configure an RPC, add a network, inspect a transaction or display a token balance.
18. **No recovery guarantee:** A wallet display mismatch does not prove theft, and an RPC change does not automatically move on-chain assets. Verify through trusted independent evidence.

No question currently requires specialist escalation for this editorial review. Any exact chain-specific RPC URL, chain ID, testnet faucet, explorer, fee model or approval interface must be checked against current official documentation for that network and wallet before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source records unchanged.
- Create independent formal-bank copies with permanent question IDs and stable option IDs.
- Apply the six proposed rewrites to L01-Q02, L02-Q02, L03-Q04, L04-Q03, L05-Q02 and L05-Q04.
- Consolidate L03-Q03 into L05-Q03; L04-Q04 and L06-Q01 into Module 25's transaction-hash canonical; L06-Q03 into Module 25's pending-transfer canonical; L06-Q04 into Module 25's exchange-crediting canonical.
- Keep all merged source IDs as provenance and do not publish duplicate questions.
- Use **Crypto and Digital Asset Security** as the primary domain; optional secondary tags may include Network Security, Transaction Security, Wallet Security and Incident Response.
- Keep private keys and recovery phrases out of browser payloads, analytics, logs and RPC requests.
- Keep answer keys server-side, randomise questions/options without breaking stable mappings and preserve immutable attempt snapshots.
- Require independent formal-bank approval and publication. Academy source status does not imply formal assessment approval.

## 7. Final recommendation

**Recommended disposition: 13 keep, 6 revise, 5 merge, 0 exclude and 0 specialist escalation.**

Module 26 provides the technical foundation for understanding how wallets communicate with blockchain networks. Its distinct assessment value is network separation, testnet/mainnet boundaries, RPC provider trust, signer isolation, token approvals and safe response to suspicious configuration. Consolidation avoids repeating the transaction hash, pending status and exchange-crediting questions already covered in Module 25.

This review is an editorial recommendation only. It does not approve or publish the formal assessment items and does not modify Academy source content.

**Next module:** Module 27 — verify the exact curriculum title and registered source before review.
