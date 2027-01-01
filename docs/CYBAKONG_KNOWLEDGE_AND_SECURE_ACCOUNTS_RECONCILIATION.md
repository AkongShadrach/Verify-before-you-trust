# CybaKong Knowledge & Secure Accounts Reconciliation
Date: 2027-01-01
Branch: feature/cybakong-ai-gateway

## Purpose
Record the initial read-only reconciliation of the VBYT Knowledge Center, Secure Your Account guides, and CybaKong Academy. This is an inventory and implementation plan, not an approval to copy every article or alter production content.

## Production Knowledge Center inventory
Read-only inspection of the VBYT production Supabase project:
- `public.knowledge_articles`: 109 rows.
- All 109 rows currently have `published = true`.
- 20 article records contain the word WhatsApp in title/content. This is a keyword count, not a count of dedicated WhatsApp lessons.
- 7 article records contain the terms hijack or takeover in title/content. The matching titles are broad: phishing messages, device security, MFA, authentication secrets, social engineering, active sessions/devices, and information-sharing. There is no dedicated WhatsApp account-hijacking article in the returned title/slug inventory.
- Content-length distribution:
  - 23 articles under 500 characters.
  - 46 articles from 500 to 2,999 characters.
  - 40 articles at least 3,000 characters.
- Article categories are not fully normalised (for example, Account Security, Account Recovery, Incident Response, Incident Response & Recovery, Device & Mobile Security, and Devices & Phone Security coexist).

Important: `published = true` is not a sufficient quality or migration approval signal. Very short records must be reviewed before Academy conversion or AI retrieval.

## Existing VBYT Secure Your Account feature
Repository inventory identifies 49 page files under `app/secure-accounts/` (including the directory page), representing 48 service-specific routes.

Coverage includes:
- Email: Google, Outlook, Yahoo, Proton.
- Messaging: WhatsApp, Telegram, Signal.
- Social: Facebook, Instagram, TikTok, X, LinkedIn.
- Device/platform: Apple, Samsung.
- Nigerian financial services and international payment services.
- Exchanges, crypto wallets, password managers and cloud storage.

The directory page includes some links for which a corresponding route file was not present in this branch inventory; reconcile those links separately before migrating.

WhatsApp guide sections currently include two-step verification, linked devices, group privacy, profile and Status privacy, app lock, passkeys where available, updates, suspicious contacts/messages, sensitive conversations and post-suspicion account review.

The Secure Your Account guides are practical service-specific checklists. They should be adapted into a native CybaKong feature, not flattened into generic reading-only articles.

## Existing VBYT knowledge articles useful for account protection
High-value starting points include:
- `account-recovery-explained` — 21,049 characters.
- `active-sessions-explained` — 10,985 characters.
- `connected-apps-explained` — 11,078 characters.
- `mfa-explained` — 20,500 characters.
- `password-security-explained` — 13,254 characters.
- `protect-otp-and-pins` — 19,400 characters.
- `account-compromise-explained` — 2,341 characters.
- `incident-first-response` — 26,524 characters; its opening explicitly mentions a WhatsApp account takeover.
- `device-security-explained` — 21,615 characters.
- `sim-mobile-security-explained` — 1,100 characters.

These are candidate source articles, not yet verified Academy imports. Content review, duplication detection, accuracy checks and lesson-content availability checks remain necessary.

## CybaKong Academy and lesson routing
The Academy curriculum defines 40 modules, grouped into nine learning paths, with six lesson slots per module (240 lesson slots).

Relevant existing module groups:
- Module 04: Strong Authentication and MFA.
- Module 05: Secure Account Recovery.
- Module 06: Account Sessions and Connected Applications.
- Module 14: Recognise Phishing Messages.
- Module 15: Impersonation and Fake Support.
- Module 18: Protect Your Devices.
- Module 20: SIM and Mobile Security.
- Module 21: Lost, Stolen and Shared Devices.
- Module 29–32: Incident Response & Recovery group (verify exact module titles/lesson-content coverage during detailed reconciliation).

The public lesson page already resolves the exact route shape:
`/cybakong/academy/[module-slug]/lessons/[lessonId]`

The AI Coach must link to this exact route using a validated Academy lesson record. It must never fabricate a lesson URL or fall back to the Academy home/module landing page when a precise lesson exists.

## Recommended product architecture
1. Keep VBYT Knowledge Center as the canonical source for approved source articles.
2. Keep CybaKong Academy as a native, structured learning experience with its own lesson IDs, module grouping, learning objectives, examples, checks and progress.
3. Add a native CybaKong Secure Your Accounts feature containing the adapted, service-specific checklists and verification steps.
4. Connect AI-03 Personal Cybersecurity Coach, AI-04 Learn with CybaKong and AI-05 Incident Response Guide to the same curated knowledge and lesson resolver.
5. Return structured lesson recommendations (lesson ID, module slug, title, relevance reason and exact URL) from a server-side resolver that validates availability and access. Do not let the model invent URLs.
6. Reuse VBYT source content by reference where possible; only create Academy-specific adaptations where learning structure or CybaKong UX requires it. Preserve original VBYT pages and routes.

## Immediate content gaps and quality work
- Create a dedicated WhatsApp account takeover/recovery lesson. Distinguish: still signed in; logged out / re-registration needed; suspected SIM swap or loss of number control; linked-device access; stolen phone/device; verification-code or two-step PIN exposure.
- Add a Nigerian mobile-network escalation checklist (contact carrier through independently verified official channels; ask about SIM replacement/porting/account changes; secure linked financial and email accounts).
- Audit the 23 very short published Knowledge Center records before exposing them as substantive AI knowledge or Academy lessons.
- Review the 46 medium-length records for completeness and the 40 long records for current accuracy and suitability.
- Reconcile all 48 Secure Your Account service routes against the directory links and CybaKong service support requirements.
- Reconcile all 240 Academy lesson slots against actual lesson content exports and publication/readiness state; curriculum labels alone do not prove a complete lesson exists.

## Safety and migration constraints
- This audit used read-only database queries. No production rows, schema, article content or VBYT pages were changed.
- Do not bulk-copy all 109 articles.
- Do not automatically expose business-only material to public CybaKong users.
- Review official-provider instructions and region-specific details before publishing account recovery steps; do not promise account restoration or claim direct account access.
- Preserve source attribution, review date, version and source slug on every adapted lesson.
- Production release remains separate from preview testing and requires explicit approval.
