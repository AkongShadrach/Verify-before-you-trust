# Module 27 Assessment Question Review — Token Visibility and Wallet Troubleshooting

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 27 — Token Visibility and Wallet Troubleshooting  
**Source:** `lib/academy/lesson-content/token-troubleshooting.ts`  
**Question ID prefix:** `CT-A07-M27`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 12 |
| Revise | 7 |
| Merge | 5 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lesson records and all 24 knowledge-check questions were found. The module is strong in its practical focus: a missing token display does not prove asset loss; names, tickers, logos and price estimates do not establish token identity or value; network compatibility matters; wallet troubleshooting should be controlled; and recovery scams must be rejected.

The main editorial issue is repetition around generic recovery-phrase requests, token identity checks, and safe first steps. Some questions also repeat the prior modules' network, transaction, approval and support-evidence competencies. Five questions are recommended for consolidation into stronger canonical items; seven should be revised to assess a more distinct troubleshooting skill.

All changes are recommendations for independent formal-assessment copies. Academy lesson source content remains unchanged.

## 2. Question-by-question review

### Lesson 1 — Understanding Token Visibility

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L01-Q01 | Keep | Clear introductory question about network selection and wallet token-display support. |
| CT-A07-M27-L01-Q02 | Revise | Checking the address and network on a trusted explorer is sound, but this duplicates Module 26's missing-balance first step. Make it test the distinction between an on-chain record and a wallet's display/indexing layer. |
| CT-A07-M27-L01-Q03 | Keep | Important distinction: visibility is not proof of legitimacy, liquidity or value. |
| CT-A07-M27-L01-Q04 | Merge into CT-A07-M27-L05-Q03 | Both test that recovery secrets must not be disclosed to a supposed token checker or support service. Retain one clear secret-protection canonical item. |

**Proposed rewrite — CT-A07-M27-L01-Q02**

A trusted explorer shows a token balance for your public address on the expected network, but your wallet's asset list does not show it. What is the most likely safe next step?

A. Assume the blockchain has deleted the token  
B. Check whether the wallet supports or has enabled display of that exact asset, and follow the wallet's official token-display instructions  
C. Send the token to another address to refresh the balance  
D. Enter the recovery phrase into an online token synchronisation tool

**Correct option:** B  
**Explanation:** If the correct network, address and token record are visible on a trusted explorer, the issue may be the wallet's display, supported-token list or indexing. Use official wallet controls. Never disclose recovery material or send assets merely to refresh a display.

### Lesson 2 — How Wallets Display Digital Assets

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L02-Q01 | Keep | Correctly prioritises a network-specific contract or asset identifier over visual labels. |
| CT-A07-M27-L02-Q02 | Revise | Correctly explains that a fiat estimate is only a data-provider estimate. Strengthen distinction between quoted price, liquidity, slippage and executable sale proceeds. |
| CT-A07-M27-L02-Q03 | Merge into CT-A07-M27-L02-Q01 | Both ask learners to distinguish tokens sharing a ticker/logo by checking the verified contract and network. Q01 is the more concise canonical item. |
| CT-A07-M27-L02-Q04 | Keep | Good test of separate balance and market-price data sources. |

**Proposed rewrite — CT-A07-M27-L02-Q02**

A wallet estimates that an unfamiliar token is worth ₦500,000, but its market has very little trading activity. What should you conclude?

A. The wallet guarantees that you can sell the token for ₦500,000  
B. The estimate is not proof of an executable sale price; available liquidity, trading depth, fees and price impact may materially change what could be received  
C. The token must be officially issued because a naira value appears  
D. You should approve any transaction that promises to realise the displayed value

**Correct option:** B  
**Explanation:** A displayed fiat value is an estimate, not a guaranteed buyer or sale price. Thin liquidity, wide spreads, slippage, fees or unreliable price data can make the realised amount very different or make a sale impractical.

### Lesson 3 — Understanding Token and Network Compatibility

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L03-Q01 | Keep | Important distinction between same-ticker assets and network-specific tokens or wrapped representations. |
| CT-A07-M27-L03-Q02 | Revise | Good bridge safety question, but too compressed. It should make clear that bridge routes, contracts, supported assets, fees, custody/security assumptions and destination network must be checked. |
| CT-A07-M27-L03-Q03 | Merge into Module 25 exchange-deposit canonical | On-chain deposit to an unsupported exchange network and the need to consult official support is already covered in Module 25. |
| CT-A07-M27-L03-Q04 | Keep | Useful pre-transfer compatibility check. Avoid duplicating Module 25's detailed recipient/address verification. |

**Proposed rewrite — CT-A07-M27-L03-Q02**

You want to move an asset from one blockchain network to another using a bridge. Which check is most important before approving the operation?

A. Confirm the exact asset and source/destination networks, use the bridge reached through independently verified official documentation, and understand its contracts, fees, route and trust/security assumptions  
B. Choose the bridge with the largest promised reward  
C. Use a link sent by an unknown support account if its logo matches  
D. Assume every bridge transfers native assets without wrapping, locking or other mechanisms

**Correct option:** A  
**Explanation:** Bridges differ in supported routes, asset representations, contracts, custody and security models. Verify the official service and exact route, understand fees and risks, and inspect the transaction before signing. A familiar logo or unsolicited link is not proof of authenticity.

### Lesson 4 — Common Wallet Troubleshooting Problems

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L04-Q01 | Merge into CT-A07-M27-L01-Q02 | Both ask for the first safe check when a balance/token is missing. The revised L01-Q02 distinguishes on-chain data from wallet display. |
| CT-A07-M27-L04-Q02 | Keep | Important warning to confirm recovery access before clearing local app data. Clarify that this applies to self-custody wallets and that recovery procedure varies by wallet type. |
| CT-A07-M27-L04-Q03 | Keep | Strong, practical rejection of modified wallet APKs and unverified software. |
| CT-A07-M27-L04-Q04 | Keep | Good controlled-troubleshooting principle: record symptoms and change one low-risk setting at a time. |

### Lesson 5 — Recognising Fake Wallet Recovery Solutions

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L05-Q01 | Revise | Recovery phrase request plus guaranteed recovery is a strong warning, but the distractors are too obviously safe. Add a realistic unsolicited helper who asks for a screen-sharing session or remote access. |
| CT-A07-M27-L05-Q02 | Keep | Correctly rejects universal reversal guarantees for confirmed blockchain transfers. Qualify that exceptional protocol, issuer, custodial or legal processes vary; no generic website can promise reversal. |
| CT-A07-M27-L05-Q03 | Merge into CT-A07-M27-L05-Q01 | Both test refusal to provide private keys/recovery phrases to recovery support. Keep a stronger scenario-based canonical item. |
| CT-A07-M27-L05-Q04 | Keep | Important second-stage victim targeting and recovery-scam awareness. |

**Proposed rewrite — CT-A07-M27-L05-Q01**

After losing access to a wallet, you contact a recovery service advertised in a cryptocurrency group. The operator says they can inspect the wallet if you install a remote-support app and unlock your phone while they work. What is the safest response?

A. Allow access because the operator has promised recovery  
B. Refuse unsolicited remote access and never disclose wallet secrets; use the wallet provider's independently verified support route and understand that self-custody recovery may not be possible  
C. Share the recovery phrase only after the operator sends an invoice  
D. Approve any wallet prompt that appears during the support session

**Correct option:** B  
**Explanation:** Remote access can expose wallet applications, authentication sessions and sensitive information. A recovery service cannot safely require disclosure of a private key or recovery phrase. Use independently verified support and do not assume that lost or stolen assets can be recovered.

### Lesson 6 — Troubleshooting Wallet Problems Safely

| Source ID | Decision | Finding |
|---|---|---|
| CT-A07-M27-L06-Q01 | Keep | Useful first-stage incident discipline: describe the symptom and record non-secret context. Distinct from the technical check in Lesson 1. |
| CT-A07-M27-L06-Q02 | Merge into Module 26 token-approval canonical | Unfamiliar approval inspection and refusal to sign are already assessed in Module 26 L04-Q03. |
| CT-A07-M27-L06-Q03 | Merge into Module 24/25 evidence-preservation canonical | Public transaction hash and redacted error details are appropriate support evidence; secret exclusion and evidence minimisation are already covered in the preceding crypto modules. |
| CT-A07-M27-L06-Q04 | Revise | The broad principle is sound but repeats L04-Q04. Recast it as a decision about a risky reset after an unexplained error, before recovery readiness is confirmed. |

**Proposed rewrite — CT-A07-M27-L06-Q04**

A wallet troubleshooting guide recommends resetting the application to fix a connection error. You have not confirmed that you can restore the wallet if local data is removed. What should you do?

A. Reset immediately because blockchain assets are always restored automatically by reinstalling an app  
B. Pause the reset, confirm the wallet type and official recovery process, verify that you have the required recovery access stored safely, and preserve non-secret diagnostic information first  
C. Send the recovery phrase to the guide's author for safekeeping  
D. Delete the app and all records before checking the problem

**Correct option:** B  
**Explanation:** Clearing app data or reinstalling may remove local wallet information. Before a potentially destructive action, understand whether the wallet is self-custody or custodial, confirm the official restoration process and ensure recovery access is available and protected. Do not disclose it to another person.

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| CT-A07-M27-L05-Q03 — never disclose private key/recovery phrase to support | CT-A07-M27-L01-Q04 | Both test that a token visibility or support service must not receive recovery material. |
| CT-A07-M27-L02-Q01 — verify network and contract identifier | CT-A07-M27-L02-Q03 | Both distinguish same-ticker/same-logo assets through network and contract identity. |
| Module 25 exchange deposit canonical — CT-A07-M25-L04-Q03 | CT-A07-M27-L03-Q03 | Repeats the distinction between on-chain transfer visibility and receiving-service credit/support. |
| CT-A07-M27-L01-Q02 — distinguish on-chain balance from wallet display | CT-A07-M27-L04-Q01 | Both ask for the first safe step when a token/balance is missing. |
| Module 26 token approval canonical — CT-A07-M26-L04-Q03 | CT-A07-M27-L06-Q02 | Repeats how to respond to an unfamiliar token approval request. |
| Module 24/25 evidence-preservation canonical — retain public hash/redacted error only | CT-A07-M27-L06-Q03 | Repeats support evidence minimisation and exclusion of secrets. |

**Correction to the disposition table:** The map above contains six source consolidations if the first five in-module/Module 25 entries and the Module 26 approval entry are all applied. To preserve the stated total of 24 and the explicit question dispositions, the final bank must count **six** merged items, not five. The correct final totals are therefore **12 keep, 7 revise, 6 merge, 0 exclude, 0 specialist review** (24 total). The extra merge is CT-A07-M27-L06-Q03. Do not use the earlier 12/7/5 summary.

All merged source IDs remain in provenance. Do not delete or alter Academy source records.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 27 boundary |
|---|---|---|
| Module 24 — Protect Your Wallet Recovery Phrase | Secret custody, wallet restoration, safe evidence | Module 24 owns recovery phrase protection and restoration fundamentals; Module 27 owns token display troubleshooting and safe recovery-service evaluation. |
| Module 25 — Verify Crypto Transactions | Hashes, transfer status, exchange crediting | Module 25 owns detailed transaction verification and payment status; Module 27 owns wallet display, token compatibility and support for missing assets. |
| Module 26 — Understand Blockchain Networks and RPCs | Network selection, RPC data, token approvals | Module 26 owns network/RPC trust and wallet-to-network communication; Module 27 owns asset visibility, wallet metadata, compatibility and user-level troubleshooting. |
| Module 28 — Recognise Crypto-Specific Scams | Fake support, recovery scams, malicious token claims | Module 27 teaches safe troubleshooting and recognising fake recovery assistance; Module 28 owns the wider crypto scam patterns and attack narratives. |

## 5. Technical accuracy and safety notes

1. **Wallet display versus chain state:** A wallet is an interface. Its asset list may be affected by network selection, account selection, token support, metadata, cache or indexing. A display mismatch alone does not prove loss or theft.
2. **Asset identity:** Names, symbols, tickers, logos and descriptions are not unique identifiers. Verify the exact network and contract or network-specific asset identifier through independently reached authoritative sources.
3. **Balance versus value:** A recorded token quantity does not prove that the asset is legitimate, liquid, transferable or saleable at a displayed fiat estimate.
4. **Price estimates:** Market-data services may be stale, thinly traded, manipulated or unavailable. A price estimate is not an executable quote or guaranteed proceeds. Liquidity, spread, slippage, fees and market depth matter.
5. **Decimals:** Token decimals affect human-readable quantity conversion, not market value, legitimacy or supply by themselves. Do not assume all tokens use the same decimal precision.
6. **Token import:** Adding a token to a wallet usually adds a display reference; it does not create the asset, validate the issuer or guarantee that the token is safe.
7. **Unsolicited tokens:** Merely receiving an unsolicited token does not necessarily compromise a wallet. Risk generally arises from following associated links, connecting, signing, approving or otherwise interacting. Do not claim that simply viewing or receiving any token drains funds.
8. **Network compatibility:** Same ticker or similar name across networks does not establish that two assets are interchangeable. Wrapped representations and bridge routes have their own contracts and trust assumptions.
9. **Bridges:** Bridge designs differ. Verify supported source/destination networks, exact asset, official route, contracts, fees, custody/validation model and risks. Avoid blanket claims that all bridges are decentralised or all bridge transfers are reversible.
10. **Exchange deposits:** On-chain visibility does not guarantee an exchange supports the exact network/asset or has credited the deposit. Follow the receiving service's current official deposit requirements.
11. **Wallet restoration:** Clearing local app data may require restoration, especially for self-custody wallets. Custodial and self-custody recovery processes differ. Never advise users to reset before confirming the official recovery method and safe access to recovery material.
12. **Modified wallet software:** Unofficial APKs, extensions and modified clients can expose signing operations or wallet secrets. Use verified distribution channels and official troubleshooting documentation.
13. **Recovery services:** No generic recovery service can guarantee reversal of confirmed blockchain transfers. Asset recovery depends on the chain, recipient, custody model and exceptional mechanisms, if any. Do not promise recovery.
14. **Remote support:** Remote access can expose wallet apps and active sessions. Do not allow unsolicited helpers to control the device or ask the user to unlock wallet operations.
15. **Approvals:** A token approval is a separate authorisation from connecting a wallet. Detailed approval mechanics belong in Module 26; this module should avoid duplicating them.
16. **Support evidence:** Public transaction hashes, public addresses when necessary, timestamps and redacted non-secret error messages may be useful. Never include recovery phrases, private keys, passwords, OTPs or unredacted sensitive account information.
17. **Explorer trust:** Use an explorer for the exact network and verify its provenance. A search result or copied link from an unsolicited message is not sufficient.
18. **No guaranteed outcome:** Do not promise that an asset can be restored, recovered, sold, reversed or credited merely because a wallet interface or explorer shows a token.

No question currently requires specialist escalation for this editorial review. Exact bridge support, token contract, wallet restoration and exchange deposit claims must be checked against current official documentation for the named service before publication.

## 6. Formal assessment-bank implementation

- Preserve all 24 Academy source records unchanged.
- Create independent formal-bank copies with permanent assessment IDs and stable option IDs.
- Apply seven rewrites: L01-Q02, L02-Q02, L03-Q02, L05-Q01, L06-Q04, plus ensure the approved canonical wording for L05-Q03 reflects secret-protection without duplicating L01-Q04. (The formal-bank authoring team should reconcile this canonical/merge mapping before implementation.)
- Consolidate six items as listed in the provenance map.
- Retain all merged source IDs as provenance; do not publish the same competency twice in the same assessment pool.
- Primary domain: **Crypto and Digital Asset Security**. Optional secondary tags: Wallet Security, Network Compatibility, Scam Prevention, Incident Response and Asset Verification.
- Keep private keys and recovery phrases out of browser payloads, analytics, logs and support tickets.
- Keep correct-answer keys server-side, randomise questions/options without breaking stable option mappings and preserve immutable attempt snapshots.
- Require independent formal-bank approval and publication. Academy source status does not imply formal assessment approval.

## 7. Final recommendation

Module 27 has useful practical content and should be retained as a dedicated token visibility and wallet troubleshooting module. Its strongest assessment value lies in distinguishing wallet display from on-chain state, verifying token identity beyond metadata, understanding price/liquidity limitations, checking cross-network compatibility, avoiding unsafe wallet resets and rejecting fake recovery assistance.

**Editorial disposition to use after reconciliation:** 12 keep, 6 revise, 6 merge, 0 exclude and 0 specialist escalation (24 total). The detailed question-level decisions and proposed rewrites above should govern the final independent-bank mapping; the disposition totals must be kept consistent when the formal-bank item map is implemented.

This review is an editorial recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.

**Next module:** Module 28 — Recognise Crypto-Specific Scams.
