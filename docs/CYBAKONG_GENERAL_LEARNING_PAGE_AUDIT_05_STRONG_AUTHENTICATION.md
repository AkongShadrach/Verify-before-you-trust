# General Learning Center Page 05 — Build Strong Authentication

**Source slug:** `build-strong-authentication`  
**Academy destination:** Module 04 — Strong Authentication  
**Disposition:** Covered by existing Academy lessons. No new lesson is justified.

## Source objective

The page asks learners to combine a strong, unique password with multi-factor authentication where available, protect verification codes and avoid blindly approving sign-in requests. Its outcome is to identify the layers that should protect an important account.

## Academy comparison

The six existing M04 lesson records cover the objective as a connected learning sequence:

- **L01 — Authentication foundations:** what authentication proves, the difference between identification/authentication/authorisation, factor categories and the limits of password-only access.
- **L02 — MFA:** what multi-factor authentication means, how it changes an attacker's task, common methods and the limits of MFA.
- **L03 — Choosing authenticators:** SMS, authenticator applications, hardware security keys and passkeys, including their relative phishing resistance and recovery considerations.
- **L04 — Protecting authentication secrets:** OTPs, PINs, recovery codes, setup secrets and social-engineering attempts to obtain them.
- **L05 — MFA fatigue and approval scams:** repeated prompts, pressure tactics, number matching and refusing sign-ins the learner did not initiate.
- **L06 — Responding to unexpected prompts:** deny unexpected requests, investigate through the official service, review sessions and registered methods, contain suspected compromise and report safely.

The source's practical verification method—open the official service independently, review MFA settings and never treat a code or approval request as proof that a caller is genuine—is directly supported by this sequence.

The source's example scenario slugs, `whatsapp-code` and `bank-call-otp`, are aligned with the existing OTP and social-engineering learning objectives. They should reinforce the existing lessons, not become duplicate lesson records.

## Concision and learner-experience decision

The six lessons collectively cover the required skills, but several have extensive explanatory sections and are estimated at around 20–22 minutes. That is a reason for a focused editorial review, not a reason to add more material.

When the module is next edited:

1. Preserve the distinction between authentication factors; it is foundational.
2. Explain the practical differences between SMS, authenticator apps, passkeys and security keys without repeating the same MFA introduction in multiple lessons.
3. Keep one strong OTP/PIN disclosure scenario and one strong unexpected-approval scenario; avoid near-identical examples.
4. Combine repeated warnings about not sharing codes into a concise, memorable rule, while retaining context-specific exceptions and recovery guidance.
5. Keep the response sequence for unexpected prompts actionable and ordered.
6. Retain a short knowledge check that tests a real decision, not recall of several paragraphs.

Aim for a focused standard lesson of roughly 5–8 minutes where the subject permits. Complex practical response lessons may take longer. This is a guide, not a rigid cap. Do not remove essential safety distinctions merely to meet a time target.

## Native CybaKong routes

The general page links to general VBYT practice and assessment routes. Do not copy those routes into the separate CybaKong public app. Any future learner CTA must be checked against a real CybaKong-native route. No new route is required for this content reconciliation.

## Decision

**Covered; no new lesson and no runtime code change.** Keep the six existing M04 lesson IDs and their learning sequence. Schedule concise editorial refinement as a separate quality pass, based on repetition and learner value rather than a target word count.
