# General Learning Center Page 06 — Secure the Recovery Route

**Source slug:** `secure-account-recovery`  
**Academy destination:** Module 05 — Secure Account Recovery  
**Disposition:** Covered by existing Academy lessons. No new lesson is justified.

## Source objective

Learners should recognise that recovery email addresses, phone numbers and backup methods can provide an alternative route into an account. They should check that each method remains current, accessible and protected, remove obsolete or exposed methods safely, and use official channels when investigating unexpected recovery requests.

## Academy comparison

The six existing M05 lesson records provide broad coverage:

- **L01 — Recovery foundations:** what recovery routes are, why they can undermine passwords and MFA, account dependencies, safe setup and maintenance.
- **L02 — Recovery email and phone security:** protecting the mailbox and phone number, mobile-network controls, recycled/shared contact risks, safe changes and suspected compromise.
- **L03 — Backup methods and recovery codes:** generating, storing and using backup codes, trusted devices and security keys, plus lost or exposed backup methods.
- **L04 — Fake recovery requests:** social engineering, fake support, suspicious links, remote-access traps, independent verification and reporting after disclosure.
- **L05 — Recovery incident response:** prioritising containment, actions when still signed in versus locked out, SIM compromise, financial-account protection, evidence and confirming restored control.
- **L06 — Recovery planning:** account dependency mapping, protected recovery foundations, emergency contacts, first-response actions and periodic testing for families and teams.

The source's two scenarios—`account-recovery-scam` and `email-password-reset`—fit the existing fake-recovery and recovery-email objectives. They do not justify duplicate Academy lessons.

## Concision and learner-experience review

M05 is comprehensive, but the six lessons are each estimated at 22 minutes and contain approximately 26–29 content blocks. This is a clear candidate for a later editorial compression pass.

Do not simply delete safety details or split the material into more lessons. Instead:

1. Keep the six distinct skills, but remove repeated explanations of what recovery routes are after L01.
2. Consolidate repeated warnings about fake support, OTP disclosure and unexpected links; retain them where they change the learner's decision.
3. Keep the practical distinction between an account that is still accessible and one from which the learner is locked out.
4. Use one strong recovery-email dependency example and one fake-support scenario rather than several near-identical examples.
5. Keep the recovery-code storage rule and the caution not to remove an old recovery method before a valid replacement is confirmed.
6. Preserve Nigeria-relevant SIM/mobile-network and financial-account implications where they materially affect the response.
7. Finish each lesson with a short action and a focused decision-based knowledge check.

A standard lesson should aim for roughly 5–8 minutes where the subject permits. This is a guide, not a rigid cap; a complex incident-response skill may need more time. The objective is to remove repetition and low-value exposition while retaining every important decision.

## Native CybaKong routes

The source's `/secure-accounts/google#recovery-information` and general VBYT practice/assessment routes are not CybaKong-native routes. Do not copy them into the separate public app. Any future CTA must be verified against an existing CybaKong-native destination. No new route is required by this audit.

## Decision

**Covered; no new lesson and no runtime code change.** Retain the six M05 lesson IDs. Schedule M05 for a concise editorial pass, with special attention to duplicated explanations across its six lessons.
