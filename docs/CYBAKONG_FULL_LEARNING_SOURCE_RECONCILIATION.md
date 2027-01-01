# CybaKong Academy — Full Learning Source Reconciliation

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Status:** Reconciliation scope and rules established; item-by-item content mapping is the next workstream.  
**Safety:** This document records an implementation plan. It does not copy source articles, change production data, alter learner access, or publish new lessons.

## Objective

CybaKong Academy must provide complete coverage of the useful learning content across all three VBYT/CybaKong learning sources, while presenting one coherent native CybaKong learning experience:

1. VBYT Knowledge Center: 109 published knowledge articles.
2. General VBYT Learning Center: 24 existing learning-module pages in `lib/learning-curriculum.ts`, served through `/learn` and `/learn/[slug]`.
3. CybaKong Academy: 40 modules and 240 lesson slots (six per module).

The target is coverage and quality, not a raw increase in lesson count. A source article or general learning page does not automatically become a separate Academy lesson.

## Confirmed source inventories

### VBYT Knowledge Center
The existing read-only inventory recorded 109 rows in `public.knowledge_articles`, all with `published = true`. Publication in the source Knowledge Center is not, by itself, approval to copy or expose an article in CybaKong. The 109 source records must each receive a disposition in the reconciliation register.

### General VBYT Learning Center
The repository defines 24 learning modules in `lib/learning-curriculum.ts`, with individual pages served by `app/learn/[slug]/page.tsx`. These pages combine a core lesson, practice focus, verification guidance, assessment and improvement actions. This is a separate source from the 109 Knowledge Center articles and must be inventoried independently.

### CybaKong Academy
The Academy curriculum defines nine learning paths, 40 modules and 240 lesson slots in `lib/academy/curriculum.ts`. Learner-facing Academy lessons are confirmed by the project owner to be live and active. Internal editorial labels such as `draft`, `expand`, `new` or `recovery-required` must not be used as learner-access gates or treated as proof that a learner cannot access a lesson. They are internal content-maintenance signals only unless separately verified and explicitly approved as access-control policy.

## Reconciliation decision rules

Every Knowledge Center article and every general Learning Center module must be assessed against the existing Academy curriculum and lesson content.

| Disposition | When to use it | Required action |
|---|---|---|
| **Covered — map only** | An existing Academy lesson already teaches the source's material adequately. | Keep the Academy lesson; record source slug/page, exact Academy lesson ID and relevant learning objectives. Do not create a duplicate. |
| **Expand existing lesson** | An Academy lesson covers the subject but omits useful source detail, practical steps, regional examples, caveats or scenarios. | Improve the existing lesson in place. Preserve its lesson ID and route. Record exactly what was added and its source. |
| **Create new lesson** | No existing Academy lesson adequately covers the distinct learning objective, and it cannot be added coherently to an existing lesson without making it unfocused. | Add a lesson in the most relevant existing module/path where possible. Create a new module only when the curriculum genuinely lacks a suitable home. |
| **Split across lessons** | One source contains several distinct learning objectives that belong in different existing Academy modules. | Map the source to multiple exact lesson IDs; add only the missing material to each. |
| **Reference-only / not a lesson** | The source is a short checklist, announcement, narrow reference or content that does not support a standalone learning objective. | Link or cite it as supporting material, or adapt its useful points into an existing lesson. Do not inflate the lesson count. |
| **Exclude / hold for review** | The source is duplicated, outdated, incomplete, inaccurate, business-only, or unsuitable for public learner guidance. | Record the reason and required review. Do not silently discard it or publish it. |

## Coverage requirements

The reconciliation must deliberately cover, where present in the source material:

- Passwords, MFA, authenticator apps, SMS authentication, passkeys, OTPs, PINs and approval fatigue.
- Account recovery, email security, sessions, linked devices, connected apps and account takeover.
- Nigerian banking, bank impersonation, transfers, beneficiary changes, USSD, POS, payment evidence, pending/reversed transactions and payment-provider safety.
- Mobile money, fintech and payment platforms, wallets, merchant/customer scams and financial account protection.
- SIM replacement, SIM swap, number porting, mobile network issues and accounts tied to phone numbers.
- NIN and identity-document safety, personal information, privacy, permissions and digital exposure.
- WhatsApp and other messaging platforms, phishing, fake support, impersonation, social engineering and recovery scams.
- Device security, apps/APKs, networks, public Wi-Fi, browsers, websites and mobile safety.
- Crypto wallets, recovery phrases, transactions, blockchain/RPC issues and crypto-specific scams.
- Incident response, evidence, reporting, financial fraud response and personal/business recovery.
- Business accounts, employee access, supplier/payment changes, backups and organisational response.
- African/Nigerian context where relevant, without inventing provider procedures or presenting region-specific assumptions as universal facts.

## Source-to-Academy register — required fields

The item-by-item register must include at least:

- Source family: Knowledge Center or General Learning Center.
- Exact source slug/route and source title.
- Source content identifier where available.
- Source review status and last-checked date.
- Main learning objective(s) and key subtopics.
- Relevant Nigerian/African use cases and any provider-specific caveats.
- Existing Academy path, module slug, lesson ID and lesson title.
- Coverage assessment: full, partial or absent.
- Disposition: covered, expand, new lesson, split, reference-only or hold.
- Exact missing concepts/actions to add, or reason no change is needed.
- Duplicate/overlap relationships with other source items.
- Attribution/provenance and review notes.

Every one of the 109 Knowledge Center articles and all 24 general Learning Center modules must appear in this register. No source item should be considered reconciled merely because its title resembles an Academy lesson title.

## Implementation principles

1. Preserve the 40-module / 240-slot Academy structure unless the item-by-item evidence demonstrates a real structural gap.
2. Prefer expanding existing lessons over adding overlapping lessons.
3. Preserve existing Academy lesson IDs and learner-facing routes when expanding content.
4. Create new lesson IDs only through the existing curriculum/content conventions; never reserve IDs informally or create a route without corresponding curriculum and content records.
5. Keep CybaKong learner content native to CybaKong. Do not send learners to the general VBYT Learning Center as a substitute for Academy coverage.
6. Retain source attribution, source slug, adaptation notes, review date and version in the content provenance.
7. Validate current service-specific procedures against official provider guidance before publishing recovery, banking or account-security instructions.
8. Do not expose business-only content to public learners without an explicit audience review.
9. Use the same curated source-to-lesson mapping for AI Coach retrieval so that recommendations point to exact existing CybaKong Academy lesson routes.
10. Keep production databases and production deployments untouched during this reconciliation; work through repository changes, tests and preview review.

## Work sequence

1. Build the complete 109-article Knowledge Center inventory, including titles, slugs, categories and source lengths.
2. Build the complete 24-module General Learning Center inventory, including each module's lesson text, practice focus, verification guidance and linked Knowledge Center slug.
3. Extract the 40 Academy modules, 240 lesson titles/IDs and their learner-facing lesson content.
4. Create the cross-source reconciliation register and identify duplicate clusters, missing coverage and partial coverage.
5. Expand existing Academy lessons first; add only genuinely missing lessons.
6. Add automated coverage checks ensuring every source item has a recorded disposition and every Academy destination resolves to an exact lesson.
7. Review Nigerian/African examples and provider-specific steps for accuracy.
8. Run tests and build checks, then deploy a preview for learner-flow and content review. Production release requires separate approval.

## Current boundary

The existing source mapping document is an initial partial mapping, not completion of this expanded scope. The 109 Knowledge Center articles, the 24 general Learning Center modules and all 240 Academy lesson slots must now be reconciled together. No source content has been bulk-copied and no production content or learner access has been changed by this document.
