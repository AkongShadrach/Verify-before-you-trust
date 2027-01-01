# General Learning Center Page 20 Audit — Verify a Crypto Transaction

**Source page:** `verify-a-crypto-transaction` (Page 20)  
**Learning path:** Crypto  
**Source area:** Crypto & Digital Asset Security  
**Knowledge article:** `crypto-transaction-verification` — Verify a Crypto Transaction  
**Primary Academy destination:** Module 25 — Verify Crypto Transactions (`CT-A07-M25-L01` through `CT-A07-M25-L06`) in `lib/academy/lesson-content/transactions.ts`.  
**Supporting destination:** Module 26 — Understand Blockchain Networks and RPCs (`CT-A07-M26-L01` through `L06`) in `lib/academy/lesson-content/networks-rpc.ts`.

## Source objective

Teach learners to pause before an irreversible crypto transaction and verify the purpose/action, destination address, exact asset, amount, network and fees. When details arrive through a message or a changed payment instruction, independently confirm them before signing. After broadcast, distinguish a transaction claim from network evidence and receiving-service credit.

The source page lists 20 practice scenario slugs:
- `crypto-address-check`
- `wrong-wallet-address`
- `crypto-network`
- `wrong-network-crypto`
- `token-approval-request`
- `wallet-contract`
- `crypto-phishing`
- `crypto-wrong-amount`
- `crypto-gas-unlock-scam`
- `crypto-swap-output-mismatch`
- `crypto-payment-screenshot`
- `crypto-recipient-not-received`
- `crypto-final-confirmation`
- `crypto-contract-signature`
- `crypto-fee-total-effect`
- `crypto-last-minute-network-change`
- `crypto-address-confirmation`
- `crypto-token-network-mismatch`
- `crypto-small-test-transfer`
- `crypto-duplicate-transfer`

These are recorded as source curriculum practice references. This audit maps their learning objectives to the Academy curriculum; it does not claim that every slug was individually verified as a published simulation database row.

## Academy resolver and lesson comparison

The six M25 records are separate top-level entries in `TRANSACTION_LESSON_CONTENT`. The registry is exported and imported in `lib/academy/index.ts`, and `TRANSACTION_LESSON_CONTENT` is included in the `getAcademyLessonContent` lookup chain. Each inspected record contains four knowledge-check questions (24 total).

| Academy lesson | Verified coverage | Knowledge-check decision |
|---|---|---|
| M25 L01 — Understanding Cryptocurrency Transactions | Transaction purpose and lifecycle; native assets, tokens and contract interactions; recipient, asset, amount, network, fees and status; signing; transaction approval and unlimited allowance warning; network verification and receiving-side confirmation. | Distinguish a network transaction from a screenshot; verify a hash and payment details independently; understand that signing authorises the displayed action, not the counterparty's honesty. |
| M25 L02 — Understanding Wallet Addresses | Address formats and network context; address validity versus beneficiary identity; address poisoning; clipboard substitution; QR-code destination checks; independently verified changes; memo/tag and purpose fields; small test-transfer caveats. | Do not trust a valid-looking address, copied transaction-history entry or QR code without checking the complete destination and network. |
| M25 L03 — Verifying Transaction Amounts | Exact token identity and contract identifier; native asset versus token; decimal precision and base units; recipient amount versus network fee; fiat estimates; review of transaction summary and discrepancies. | Verify token identity beyond ticker, understand token units, reject a network mismatch and distinguish fee from transfer amount. |
| M25 L04 — How Blockchain Transaction Verification Works | Correct network and explorer selection; hash and transaction fields; sender/recipient, token contract, amount, fee, logs/events, block/time; confirmations and finality; application-level credit; explorer scams. | No universal confirmation count; a network record does not guarantee immediate exchange credit; match the exact hash, network, recipient, asset, amount and status. |
| M25 L05 — Understanding Transaction Hashes and Confirmations | Hash purpose and limits; correct explorer/network; status and inclusion; what a hash does not prove; unrelated or misleading hashes; replacement/reorganisation context; evidence preservation. | A genuine hash may describe an unrelated payment; verify the complete transaction and reject any site asking for a recovery phrase to inspect a public hash. |
| M25 L06 — Responding to Incorrect or Suspicious Transactions | Pending, failed, wrong-address, wrong-network, unsupported-token, unexpected-fee and unauthorised-approval cases; stop further loss; avoid duplicate transfers; recovery limits; official support and evidence preservation. | Investigate the original transfer before paying again; understand wrong-address irreversibility; secure remaining assets after phrase exposure; reject upfront-fee recovery scams and secret requests. |

## Supporting module boundary

Module 26 reinforces the network-specific parts without requiring a duplicate transaction lesson:
- M26 L01 explains separate blockchain networks, native assets, tokens and network identity.
- M26 L02 distinguishes mainnet from testnet and prevents testnet activity being mistaken for real payment.
- M26 L03 covers RPC endpoints and suspicious network instructions.
- M26 L04 explains wallet/RPC communication, signing and token approvals.
- M26 L05 covers chain IDs, RPC validation and suspicious configuration.
- M26 L06 provides a further transaction-verification workflow, including token transfers, recipient checks, confirmation/finality and evidence.

M25 should remain the practical pre-send and transaction-response destination; M26 supplies deeper network/RPC context. Avoid repeating all M26 configuration detail inside every M25 lesson.

## Coverage findings and safety details

- The source's essential pre-send fields are present across M25 L01–L03: purpose/action, recipient, full address, exact asset, amount, selected network, fees and the action being signed.
- Signing and contract-risk coverage is explicit: M25 L01 explains that signing authorises the transaction data and warns against unfamiliar messages, unlimited token allowances, unexpected networks and unclear contract interactions.
- Address integrity is treated beyond simple format checking: M25 L02 covers poisoning, clipboard substitution, QR-code risks and changed supplier destinations. It advises comparing the complete address from a trusted record and confirming changes through a separate channel.
- Amount checks include token contract identity, decimals, recipient quantity, fee and total cost. A familiar ticker or fiat estimate is not sufficient.
- Post-send verification distinguishes pending, included/confirmed, finalised, failed, dropped/replaced and application-level credit. It avoids asserting one confirmation count applies to all networks.
- Incident response discourages duplicate transfers, recovery-phrase disclosure, remote access and guaranteed-recovery claims. A small test transfer is presented as an optional risk-reduction measure only after full destination verification, not as a substitute for it.
- Regional context appears in the Academy scenario of an Abuja small-business owner paying a supplier and the Calabar electronics seller facing a screenshot-based crypto payment claim. Preserve such realistic Nigerian business examples.

## Disposition

**Covered by existing Academy lessons; no new lesson and no runtime code change.**

The source objective is comprehensively represented by M25, with M26 providing deeper network/RPC support. No gap justifies adding another lesson. The six M25 records are estimated at 22–24 minutes each and contain extensive multi-section material. A later editorial pass should consolidate repeated lifecycle, explorer and generic warning explanations while preserving the distinct decisions, safety checks, practical exercises and knowledge checks. The 5–8 minute target is an editorial guide, not a reason to remove essential detail.

The internal `contentStatus` values do not determine learner availability; the existing Academy lessons are already live and active. This audit makes no learner-access or publication-status change.

## Verification scope and limitations

Inspected the source curriculum block in `lib/learning-curriculum.ts`, the 109-article Knowledge Center inventory and crypto crosswalk, all six M25 records, all six supporting M26 records, and the Academy resolver/export/import chain. Knowledge-check prompts and lesson scenarios were compared at source-code level. This was not an end-to-end learner UI test, a blockchain transaction test, or a live simulation database audit.

- Branch: `feature/cybakong-ai-gateway`
- No production database mutation.
- No production deployment.
