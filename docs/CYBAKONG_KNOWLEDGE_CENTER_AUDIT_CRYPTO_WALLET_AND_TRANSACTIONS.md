# CybaKong Knowledge Center Audit — Crypto Wallet Recovery, Troubleshooting and Transaction Verification

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Six published records inspected from production `public.knowledge_articles` using read-only SQL.  
**Disposition:** All six are covered by existing Academy lessons; map only. No new lesson or runtime expansion is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `crypto-recovery-phrase` | M24 L02/L04/L05 | M24 L01/L03/L06; M28 L03/L04; M27 L05/L06 | Covered — map only |
| `wallet-troubleshooting-explained` | M27 L04/L06 | M27 L01/L02/L03; M26 L04/L06; M24 L05 | Covered — map only |
| `network-rpc-explained` | M26 L03/L05 | M26 L01/L04/L06; M27 L04 | Covered — map only |
| `token-visibility-explained` | M27 L01/L02 | M27 L03/L04/L06; M26 L06 | Covered — map only |
| `crypto-transaction-verification` | M25 L01–L06 | M26 L06; M27 L03; M28 L05 | Covered — map only |
| `wrong-wallet-address-explained` | M25 L02 | M25 L04/L06; M26 L06; M27 L03 | Covered — map only |

## Source-body comparison

### Crypto wallet recovery phrases — `crypto-recovery-phrase` (19,969 characters)

The source explains recovery phrases as master secrets, how they differ from passwords/private keys/public addresses, custodial versus self-custodial recovery expectations, safe creation and offline storage, exact order and backup integrity, fake support and recovery pages, unsafe wallet imports, exposure response, and the limits of recovery. It also distinguishes missing-token display problems from actual loss and warns against unsolicited RPC, connection and signature fixes.

M24 L02 directly covers the phrase's relationship to keys/accounts, exposure routes, safe creation/recovery, storage and exposure response. L04 covers backup approaches and safe recovery planning; L05 covers support impersonation and dangerous requests; L03/L06 cover theft attempts and controlled response. M27 L05/L06 and M28 L03/L04 reinforce recovery scams, wallet permissions and incident response. The source is much longer than the concise Academy learning sequence and repeats the central master-secret rule across many sections. The Academy already distributes its distinct objectives across the relevant lessons; wholesale copying would create significant repetition.

### Wallet troubleshooting — `wallet-troubleshooting-explained` (2,115 characters)

The source's sequence is to verify the intended wallet/account, selected network, blockchain record, token display and trusted application version before assuming theft or attempting recovery. It explicitly warns against disclosing recovery phrases, private keys or passwords to support.

M27 L04 directly teaches safe troubleshooting order, missing balances/tokens, pending or failed transactions, RPC/provider problems, application/device symptoms and when a technical issue may be a security incident. M27 L06 supplies the structured workflow, evidence and escalation controls. M27 L01/L02 cover token visibility and wallet-display evidence; M26 L04/L06 cover wallet communication and transaction verification; M24 L05 covers fake support. No separate troubleshooting objective is absent.

### Networks and RPCs — `network-rpc-explained` (2,089 characters)

The source explains network selection, RPC endpoints, trusted configuration sources, chain identifiers and the risk of unsolicited configuration links or instructions to connect/sign to restore missing funds.

M26 L03 directly covers RPC purpose, nodes versus providers, transaction broadcasting, endpoint trust/reliability, provider visibility and safe evaluation. M26 L05 covers configuration fields, chain-ID mismatches, endpoint operators, suspicious custom networks, validation and response to a bad configuration. M26 L01/L04/L06 provide network identity, wallet interaction and transaction context. M27 L04 includes RPC errors/provider outages in its safe troubleshooting classification. Existing coverage is specific and more complete than the reference source.

### Token visibility — `token-visibility-explained` (2,037 characters)

The source teaches that a missing token display does not prove the asset is missing; verify the address and network, inspect the relevant blockchain record, obtain token-contract details from a trusted source and use the wallet's legitimate token-management feature. It warns against unknown recovery sites and unexplained signatures.

M27 L01 directly covers token visibility, display versus ownership, custom token import, token metadata and balance records. M27 L02 covers wallet data sources, display differences, quantities, spam tokens and transaction history. M27 L03/L04/L06 add network compatibility, troubleshooting order and safe escalation. M26 L06 supports independent transaction verification. The source is fully mapped without another lesson.

### Crypto transaction verification — `crypto-transaction-verification` (12,123 characters)

The source covers transaction purpose and lifecycle, asset and amount, recipient/address, network, fees, destination type, contract interactions, approvals, swaps, final signing screen, address changes, transaction hashes, explorer evidence, test transfers, pressure and post-transaction response. It includes Nigerian/African peer-to-peer and messaging-group payment examples.

M25 L01–L06 collectively teach transaction lifecycle/status, address verification and poisoning, amount/decimal/fee review, explorer and hash evidence, confirmations/finality, and response to pending, failed, wrong-address, wrong-network or unauthorised transactions. M26 L06 reinforces full transaction verification and evidence; M27 L03 covers cross-network compatibility; M28 L05 covers wallet approvals/signatures. The Academy has distinct lessons for these decisions rather than one oversized transaction lesson. No material learning objective is missing.

### Wrong wallet address — `wrong-wallet-address-explained` (1,907 characters)

The source focuses on clipboard substitution, careful destination comparison, network compatibility, saved-address re-verification and small test transfers as an additional—not sufficient—control.

M25 L02 directly covers address formats, address validity versus identity, address poisoning, clipboard substitution, QR-code risks, unexpected address changes and response to address errors. M25 L04/L06 and M26 L06 provide explorer verification and incident response; M27 L03 adds destination/network compatibility. No new lesson is warranted.

## Academy content and assessment validation

- Reviewed all six M24 wallet-recovery lesson records: four knowledge-check questions per lesson (24 total).
- Reviewed all six M25 transaction lesson records: four questions per lesson (24 total).
- Reviewed all six M26 networks/RPC lesson records: four questions per lesson (24 total).
- Reviewed all six M27 token-troubleshooting lesson records: four questions per lesson (24 total).
- Confirmed the four content registries are exported/imported in `lib/academy/index.ts` and included in the Academy lesson resolver.
- Relevant lesson headings and structured content were checked against each source's distinct objectives. The 96 questions in the four primary modules were confirmed as present and uniquely identified within their lesson records.

## Editorial decision

All six sources are **covered — map only**. Preserve the curriculum's separation between master-secret protection (M24), network/RPC trust (M26), token display and troubleshooting (M27), and transaction/address verification (M25). These are related but different decisions. Combining them into one large crypto lesson would weaken clarity; duplicating source summaries would add repetition without improving learner outcomes.

**Result:** Six sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
