# CybaKong Academy — Crypto and Wallet Safety Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center sources compared with existing Academy modules 24–28.  
**Status:** Initial content-level crosswalk.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | Finding |
|---|---|---|---|
| `crypto-recovery-phrase` — Crypto Wallet Recovery Phrases | Module 24 `protect-your-wallet-recovery-phrase`, `CT-A07-M24-L01`–`L06`; supporting M28 | **Covered / expand only where source adds detail** | Academy M24 already covers wallet recovery phrases, theft, secure storage, fake support and response to exposure. The source explains seed-phrase formats and why a recovery phrase is a master secret. Preserve its warning that examples must never be real usable phrases. |
| `crypto-transaction-verification` — Verify a Crypto Transaction | Module 25 `verify-crypto-transactions`, `CT-A07-M25-L01`–`L06`; supporting M26 | **Covered / map** | Academy M25 covers asset, address, amount, transaction, hash and confirmation verification. Source adds an explicit before-signing checklist: purpose, asset, recipient, address, network, amount, fees and final action. Compare each step and add any omitted transaction-approval or smart-contract permission detail. |
| `network-rpc-explained` — Networks & RPCs | Module 26 `understand-blockchain-networks-and-rpcs`, `CT-A07-M26-L01`–`L06` | **Covered / map; source is supporting material** | Academy M26 is a dedicated network/RPC module and includes network selection, RPC endpoints, chain identifiers and suspicious configuration. The source is a concise reference and should not become a duplicate module. |
| `token-visibility-explained` — Token Visibility | Module 27 `token-visibility-and-wallet-troubleshooting`, especially `CT-A07-M27-L01`–`L06` | **Covered / map** | Academy M27 already covers token visibility, network compatibility, wallet display, explorer verification and safe troubleshooting. Preserve the source's distinction between a token not being displayed and an asset actually being missing. |
| `wallet-troubleshooting-explained` — Crypto Wallet Troubleshooting | Module 27; supporting M24 and M26 | **Split/map** | Map wallet/account selection, token display and version issues to M27; recovery-phrase and fake-support warnings to M24; network/RPC configuration to M26. Avoid repeating the entire troubleshooting article in each lesson. |
| `wrong-wallet-address-explained` — Wrong Wallet Address | Module 25, especially `CT-A07-M25-L02`, `L03`, `L06`; supporting M28 | **Covered / map; targeted expansion if needed** | Academy transaction lessons already cover wallet addresses, clipboard/address manipulation, test transfers, amounts and suspicious transactions. Add the source's saved-address re-verification and wrong-network cautions only where missing. |

## Exact Academy destinations

### Module 24 — Protect Your Wallet Recovery Phrase

- `CT-A07-M24-L01` — Understanding Cryptocurrency Wallets
- `CT-A07-M24-L02` — Understanding Wallet Recovery Phrases
- `CT-A07-M24-L03` — How Recovery Phrase Theft Happens
- `CT-A07-M24-L04` — Secure Storage of Recovery Phrases
- `CT-A07-M24-L05` — Fake Wallet Support and Recovery Requests
- `CT-A07-M24-L06` — Responding to Recovery Phrase Exposure

### Module 25 — Verify Crypto Transactions

- `CT-A07-M25-L01` — Understanding Cryptocurrency Transactions
- `CT-A07-M25-L02` — Understanding Wallet Addresses
- `CT-A07-M25-L03` — Verifying Transaction Amounts
- `CT-A07-M25-L04` — How Blockchain Transaction Verification Works
- `CT-A07-M25-L05` — Understanding Transaction Hashes and Confirmations
- `CT-A07-M25-L06` — Responding to Incorrect or Suspicious Transactions

### Module 26 — Understand Blockchain Networks and RPCs

- `CT-A07-M26-L01` — Understanding Blockchain Networks
- `CT-A07-M26-L02` — Understanding Mainnet and Testnet
- `CT-A07-M26-L03` — What Is a Remote Procedure Call (RPC)?
- `CT-A07-M26-L04` — How Wallets Communicate With Blockchain Networks
- `CT-A07-M26-L05` — Recognising Suspicious Network Configuration
- `CT-A07-M26-L06` — Verifying Network and Transaction Information

### Module 27 — Token Visibility and Wallet Troubleshooting

- `CT-A07-M27-L01` — Understanding Token Visibility
- `CT-A07-M27-L02` — How Wallets Display Digital Assets
- `CT-A07-M27-L03` — Understanding Token and Network Compatibility
- `CT-A07-M27-L04` — Common Wallet Troubleshooting Problems
- `CT-A07-M27-L05` — Recognising Fake Wallet Recovery Solutions
- `CT-A07-M27-L06` — Troubleshooting Wallet Problems Safely

### Module 28 — Recognise Crypto-Specific Scams

- `CT-A07-M28-L01` — Understanding Cryptocurrency Scams
- `CT-A07-M28-L02` — Recognising Crypto Phishing Attacks
- `CT-A07-M28-L03` — Understanding Cryptocurrency Recovery Scams
- `CT-A07-M28-L04` — Fake Wallet Support and Impersonation
- `CT-A07-M28-L05` — Malicious Wallet Websites and Transaction Requests
- `CT-A07-M28-L06` — Responding to Cryptocurrency Fraud

## Quality checks

- Never show, invent or use a real recovery phrase in lesson examples; use clearly marked placeholders.
- Explain that wallet recovery models differ; do not assume every wallet uses the same phrase length or recovery process.
- Keep wallet address, token contract, network, RPC endpoint, transaction hash and smart-contract approval as distinct concepts.
- Teach learners to verify token contracts and network configuration through trusted official sources, not unsolicited chat links.
- Include clipboard manipulation/address poisoning and independent recipient confirmation in the transaction lessons.
- A small test transfer may reduce risk where practical, but must not be presented as a guarantee or as universally appropriate.
- Explain that successful on-chain confirmation does not prove that the intended recipient, asset or network was correct.
- Never direct learners to connect a wallet to an unknown “recovery” website or disclose a seed phrase/private key to support.

## Audit boundary

The current Academy crypto path already has dedicated modules for all six source topics. The recommended disposition is reuse, mapping and targeted enrichment—not six new lessons. Final completion requires paragraph-level comparison with the full source and exact lesson blocks/knowledge checks.
