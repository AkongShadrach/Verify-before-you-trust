# General Learning Center Page 19 Audit — Protect Your Recovery Phrase

**Source page:** `protect-your-recovery-phrase` (Page 19)  
**Learning path:** Crypto  
**Source area:** Crypto & Digital Asset Security  
**Primary Academy destination:** Module 24 — Wallet Recovery and Recovery-Phrase Safety (`CT-A07-M24-L01` through `CT-A07-M24-L06`) in `lib/academy/lesson-content/wallet-recovery.ts`.

## Source objective

Teach learners that a wallet recovery phrase is a master secret that may restore control of digital assets; protect it during wallet setup, storage and support interactions; recognise phishing and impersonation; and respond safely to suspected exposure.

Knowledge article: `crypto-recovery-phrase`.

Nine source scenario slugs:
- `crypto-recovery`
- `fake-crypto-support`
- `crypto-sync-website-recovery`
- `crypto-airdrop-recovery-phrase`
- `crypto-troubleshooting-video`
- `crypto-balance-check-request`
- `crypto-cloud-recovery-phrase-storage`
- `crypto-fake-site-phrase-exposed-incident`
- `crypto-hardware-wallet-setup`

## Academy lesson-by-lesson comparison

The six M24 lessons are separate top-level records in `wallet-recovery.ts`. `WALLET_RECOVERY_LESSON_CONTENT` is exported, imported and included in the `getAcademyLessonContent` resolver chain in `lib/academy/index.ts`.

| Academy lesson | Verified coverage | Knowledge-check decision |
|---|---|---|
| M24 L01 — Wallet foundations | Wallet/key basics, custodial versus self-custody models, recovery phrase capabilities, safe wallet selection/setup, device protection and support impersonation. | Understand self-custody responsibility; do not send a phrase to a group helper; verify transaction details. |
| M24 L02 — Recovery phrase fundamentals | Phrase purpose and relation to keys/accounts, optional wallet passphrase, exposure routes, safe creation/recovery and balancing confidentiality with recoverability. | Reject a support agent's screenshot request; understand the optional passphrase; choose a recoverable but protected backup. |
| M24 L03 — Recovery-phrase theft and phishing | Theft methods, social engineering, suspicious websites/apps, dangerous requests, legitimate recovery boundaries and response after a suspected disclosure. | Reject a wallet-suspension threat demanding the phrase; distinguish legitimate local wallet restoration from an unsolicited web form; respond after disclosure. |
| M24 L04 — Safe backup and storage | Storage approaches, offline backup, access control, advanced methods and safe recovery-plan testing. | Understand screenshot/gallery exposure; balance confidentiality and recoverability; avoid arbitrary splitting of words. |
| M24 L05 — Fake support and recovery scams | Fake support channels, independent support verification, legitimate troubleshooting boundaries, dangerous requests beyond phrases and impersonation response. | Reject unsolicited private support; navigate to genuine support independently; refuse unfamiliar transaction approval. |
| M24 L06 — Responding to phrase exposure | Exposure assessment, controlled response, asset-transfer risks, evidence preservation, recovery limits and related-account protection. | Treat disclosed phrase as compromised even if funds have not moved; use a new wallet/phrase; preserve useful evidence; reject guaranteed-recovery offers demanding secrets or upfront fees. |

## Scenario relevance and regional use

The nine source scenarios cover setup and recovery, fake support, synchronisation/migration websites, airdrops, troubleshooting videos, balance-check requests, cloud storage, fake-site disclosure and hardware-wallet setup.

Academy examples directly include a new wallet on a replacement phone, a support agent asking for a screenshot, a fake migration notice, a phrase stored in a phone gallery, a fake administrator contacting a user, and a phrase entered into a fake migration form. These test the core decisions behind the source scenarios. This audit does not claim a one-to-one database mapping for each scenario slug; the scenario identifiers were read from the source curriculum, while the lesson records and their embedded scenarios/questions were inspected in the Academy content file.

## Essential security distinctions preserved

- A recovery phrase is not an ordinary password or a support diagnostic. Anyone who obtains it may be able to restore wallet control.
- A self-custody wallet's recovery phrase should not be disclosed to a support agent, administrator, group helper, website, video tutorial or balance-check service.
- Phrase entry may be part of a legitimate wallet's own recovery flow when the user deliberately opens and verifies the genuine wallet application. That is not permission to enter it into an unsolicited migration or synchronisation website.
- A screenshot or cloud-synchronised note can expose the phrase to other accounts, devices, backups or people with access.
- An optional wallet passphrase is distinct from the recovery phrase and is not universally supported; losing it may make the corresponding wallet inaccessible.
- If a phrase is exposed, assume the wallet is compromised even if no transaction is visible. Use a clean trusted device and a genuinely new wallet/phrase, then move remaining assets carefully where appropriate. Do not reuse the exposed phrase.
- Preserve relevant evidence, but never create further copies or disclose the secret while reporting the incident. Blockchain transfers may be irreversible; no recovery service can guarantee return of stolen assets.

## Editorial quality assessment

The six lessons divide the objective into distinct stages: wallet foundations, phrase mechanics, theft tactics, backup design, support impersonation and incident response. The four-question checks focus on consequential decisions.

The content is substantial and has some overlapping warnings about not sharing phrases and verifying support. A future concise-editing pass can consolidate repeated warnings while preserving the important distinctions around self-custody, optional passphrases, offline recoverability, legitimate wallet restoration, cloud exposure and post-disclosure response. No additional lesson is warranted.

## Disposition

**Existing Module 24 content covers the Page 19 objective; no new lesson or runtime change is required.** The six M24 records are explicitly exported and included in the Academy resolver. The audit confirms content-level coverage and resolver registration, not a live end-to-end learner preview of every scenario.

**General Learning Center detailed audits:** 19 of 24 completed; 5 remain.  
**Production impact:** None. Documentation only; no production database mutation or production deployment.
