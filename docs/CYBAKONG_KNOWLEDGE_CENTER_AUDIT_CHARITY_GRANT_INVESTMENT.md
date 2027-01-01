# Knowledge Center Audit — Charity, Grant and Investment Scams

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source family:** VBYT Knowledge Center, `public.knowledge_articles`  
**Reviewed source slugs:** `charity-scams`, `grant-scams`, `investment-scams`  
**Primary Academy destination:** Module 16 — Recognise Fake Opportunities (`recognise-fake-opportunities`)

## Source records inspected

Read the three published `en-NG` Knowledge Center records directly from the production database using a read-only query. The source content is concise (343–377 characters each):

- **Charity Scams: Verify the Cause and Payment Route** (`charity-scams`): scammers copy genuine charities and exploit urgent disaster, illness or community appeals. Verify the organisation and beneficiary independently; use a trusted payment route; be cautious with forwarded messages, personal accounts and secrecy.
- **Grant Scams: Verify the Programme and Application Channel** (`grant-scams`): fraudulent grants seek fees, identity data or account access. Verify the programme through an official independently published channel. An urgent deadline, registration fee or social-media announcement is not proof. Never disclose authentication secrets.
- **Investment Scams: Returns Are Not Proof** (`investment-scams`): fraudulent offers promise guaranteed or unusually high returns, use fake testimonials and rush deposits. Verify the operator, product, withdrawal process and relevant regulator/institution independently; do not rely solely on promoter-provided links or contacts.

## Academy content inspected

Inspected all six lesson records in `lib/academy/lesson-content/recognise-fake-opportunities.ts`, their structured sections, scenarios and four knowledge-check questions each (24 questions total). Confirmed the registry is exported, imported and included in `getAcademyLessonContent`; Module 16 is present in `lib/academy/curriculum.ts`.

| Source | Exact Academy destination | Coverage finding |
|---|---|---|
| `charity-scams` | `CT-A05-M16-L05` — Charity and Giveaway Scams; supporting `CT-A05-M16-L06` | **Covered.** L05 verifies the charity, specific campaign, beneficiary and donation route; distinguishes registration of an organisation from authorisation of a particular fundraiser; covers advance-fee prizes, authentication-code requests, privacy and response after payment. L06 reinforces verification when group data or organisational opportunities are involved. |
| `grant-scams` | `CT-A05-M16-L03` — Grant Scams: Verify the Programme and Application Channel; supporting `CT-A05-M16-L06` | **Covered.** L03 verifies the funder, published programme, eligibility, portal, representative, fee and document requests; protects community participants' identity data and covers response after payment or disclosure. L06 reinforces independent verification and group-data minimisation. |
| `investment-scams` | `CT-A05-M16-L04` — Investment Scams: Returns Are Not Proof; supporting `CT-A05-M16-L06` | **Covered.** L04 addresses guaranteed returns, recruitment incentives, regulator authorisation for the specific activity, the actual product, withdrawal conditions, fabricated testimonials/screenshots, payment routes, wallet secrets and incident response. |

## Practical scenario and assessment review

- **Grant:** L03's scenario is a Calabar youth organisation receiving a WhatsApp grant announcement. Its four questions test a grant shortlist never applied for, a personal-account validation fee, identity documents for members, independently finding the funder, and prompt bank/provider reporting after payment.
- **Investment:** L04's scenario is a Nairobi small-business owner invited into an investment group. Its four questions test guaranteed weekly returns and recruitment, the difference between company registration and financial authorisation, withdrawal screenshots, and prompt reporting after a suspected transfer.
- **Charity/giveaway:** L05's scenario is an urgent flood fundraiser using a copied charity logo. Its four questions test the personal-account destination, an unexpected prize with delivery fee and OTP request, the difference between charity registration and campaign authorisation, and safe response after payment.

The lessons teach a useful three-part verification distinction: confirm the organisation, confirm the specific opportunity/campaign and authorised representative, then confirm the actual payment or application destination. One genuine element does not authenticate the others.

## Nigerian/African relevance and accuracy

The grant scenario is directly situated in Calabar and uses WhatsApp, a community organisation, a foundation and a personal bank account. The investment scenario uses a small-business owner and online investment group. The source and Academy material support common local risk patterns without asserting that all grant programmes charge no fees or that every payment can be reversed. They appropriately recommend independently checking the funder's published terms, the specific investment activity with the relevant regulator, and contacting a bank/payment provider promptly without promising recovery.

## Disposition

**Covered — map only.** No lesson creation, content expansion or runtime code change is required for these three sources. The existing Module 16 lessons directly cover the source objectives with materially deeper decision practice and knowledge checks. Creating standalone lessons from these short reference articles would duplicate existing content and increase learner burden.

Module 16 lessons are substantial in length (approximately 12.4k–16.4k source characters per lesson). A later editorial pass should look for repetition and shorten only where the same principle is repeated, while preserving separate grant, investment, charity, recruitment and general opportunity-verification decisions. Do not bulk-copy the short Knowledge Center summaries into already comprehensive lessons.

## Audit boundary

This was a read-only source inspection and repository content/registry review. It was not an end-to-end browser test. No production database changes, paid API calls or deployments were performed.
