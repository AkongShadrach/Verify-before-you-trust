# CybaKong Master AI & Digital Safety Blueprint v1.0

**Status:** Working product blueprint — architecture and roadmap baseline  
**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Development branch:** `feature/cybakong-ai-gateway`  
**Environment:** Preview/development only  
**Production status:** No production changes are authorised by this document.

> **Governing principle:** Preserve what exists. Improve what needs improvement. Extend only where there is a genuine user need. CybaKong is one connected digital safety platform, not a replacement project.

## 1. Product vision

CybaKong is an everyday digital safety companion for people, students, families, traders, farmers, professionals and businesses, with an initial focus on practical realities across Nigeria and Africa.

It should help people learn safer digital behaviour, examine suspicious activity, make better-informed decisions before taking risky actions, and respond appropriately when something goes wrong.

**Product promise:** Help people understand digital risks, verify independently where possible, and take safer next steps.

CybaKong must be clear about uncertainty. It must not claim that an image, message, caller, identity, website or payment is authentic unless reliable, authorised evidence supports that conclusion.

## 2. Three connected product pillars

### Pillar A — Cybersecurity Learning & Development

Preserve and continue developing the existing:
- Learning Academy and its learning modules.
- Assessments and question bank.
- Simulations and practical scenarios.
- Adventure episodes, missions, levels and achievements.
- Competition experiences.
- User learning progress and achievement records.

The AI Coach complements these experiences. It does not replace the Academy, assessment engine, simulations, Adventure or competition systems.

### Pillar B — Everyday Digital Safety & Protection

Preserve and improve the existing:
- Scam Analyzer.
- URL/Link Checker.
- Message/Email Analyzer.
- Crypto Safety Checker.
- Personal Security Checker.
- Security Command Center and related user-facing safety experiences.

Extend this pillar through carefully scoped capabilities:
- Image and screenshot analysis.
- Transaction evidence and fake-alert assessment.
- Merchant and individual payment-safety guidance.
- Suspicious call and caller-claim guidance, subject to available evidence and platform permissions.
- Seller, recruiter, organisation and online identity checks, using trustworthy sources where available.
- Incident response and recovery guidance.

These additions must reuse existing tools where possible rather than create competing versions of the same function.

### Pillar C — AI Intelligence & Trusted Verification Infrastructure

Build shared capabilities that support both learning and everyday protection:
- One common AI orchestration layer.
- Specialised capability instructions and workflows.
- Curated, reviewed cybersecurity knowledge.
- Context-aware conversation handling.
- Vision/image input for supported analysis.
- African language localisation.
- Safe fallback guidance when the live model is unavailable.
- Privacy, security, abuse prevention and cost controls.
- Authorised external verification integrations where feasible.

The three pillars share the established CybaKong public application, authentication model, user experience and appropriate user records.

## 3. AI Coach: seven specialised experiences

The six existing AI Coach capabilities remain the foundation. Image & Screenshot Analysis is an approved proposed extension.

| Capability | Intended experience |
|---|---|
| 1. Ask CybaKong | General cybersecurity conversation, detailed explanations and follow-up questions. |
| 2. Scam & Threat Analysis | Analyse user-provided suspicious messages, links, emails and described situations; explain warning signs and next steps. |
| 3. Personal Cybersecurity Coach | Practical, appropriately tailored guidance for accounts, devices, privacy and safer habits. |
| 4. Learn with CybaKong | Teach concepts progressively, provide examples and exercises, and connect users to existing Academy content. |
| 5. Incident Response Guide | Structured, prioritised guidance after suspected fraud, account compromise, data exposure or unsafe interaction. |
| 6. African Language Companion | Accessible explanations, beginning with reviewed Nigerian Pidgin and progressing to Yoruba, Igbo and Hausa. |
| 7. Image & Screenshot Analysis | Examine uploaded screenshots, photographs and supported document images for visible indicators, extract relevant details and explain limitations. |

These are specialised experiences, not seven independent AI models. They should use a shared intelligence service with capability-specific prompts, input validation, tools, output formats and safety rules.

### Response quality standard

Live AI responses should be useful, sufficiently detailed and proportionate to the user's question. Where appropriate, responses should include:
1. A direct assessment or explanation.
2. The evidence or warning signs considered.
3. What remains unknown or cannot be verified.
4. Prioritised practical next steps.
5. When and how to verify through an independent trusted source.
6. Relevant links to CybaKong learning or specialist tools, where genuinely useful.

Avoid shallow generic replies, false certainty, invented checks and unnecessary alarm.

## 4. Transaction and fake-alert safety

Provide support for both:
- **Individuals:** people checking alerts, payment claims or transaction evidence they receive.
- **Merchants and businesses:** people assessing customer-provided payment evidence before releasing goods or services.

The Transaction Evidence Checker should initially be a specialised workflow within Image & Screenshot Analysis and the relevant safety tools, not an unrelated eighth top-level AI capability.

It may examine:
- Visible receipt fields, amounts, dates, names and references.
- Internal consistency between displayed details.
- Obvious visual anomalies, suspicious formatting or possible editing indicators.
- Differences between multiple user-supplied images or documents.
- Missing information that prevents meaningful assessment.

It must distinguish:
- No obvious visual anomaly detected — authenticity and payment are not established.
- Suspicious indicators found — independent investigation is recommended.
- Strong manipulation indicators — evidence appears materially inconsistent or altered, but the exact origin may remain unknown.
- Insufficient evidence — no reliable conclusion can be drawn.

**Non-negotiable payment rule:** A screenshot, SMS, email, PDF or other user-supplied image is not proof that funds have reached an account. Advise recipients and merchants to confirm funds in their own bank or authorised payment-provider account, statement or official transaction channel before releasing goods or services.

AI image analysis is not forensic certification. It can miss sophisticated fabrication and can flag genuine images incorrectly. Do not label a transaction as confirmed or reversed without authorised provider evidence.

## 5. Relationship with existing tools and learning systems

The AI should complement, explain and connect existing CybaKong capabilities:
- It may explain Scam Analyzer findings, but must not claim a scan occurred unless the tool actually ran.
- It may interpret URL Checker results, but must not invent reputation or browsing evidence.
- It may explain Message/Email Analyzer findings, but must distinguish user-provided content from independently verified sender identity.
- It may explain Crypto Safety Checker findings without guaranteeing an investment or wallet is safe.
- It may turn Personal Security Checker findings into practical improvement steps.
- It may recommend Academy modules based on a user's question or demonstrated learning needs.
- It may explain assessment answers and suggest practice, without falsifying scores or changing assessment records.
- It may connect simulation outcomes to lessons and further scenarios, without compromising competition fairness.
- It may reinforce Adventure learning while leaving game progress and achievement records to their existing systems.

Where integrations are not yet available, show a relevant recommendation or link rather than pretending the systems are connected.

## 6. Shared intelligence architecture

Recommended logical flow:

1. **CybaKong interface:** existing authenticated public app and capability-specific experiences.
2. **AI application/API layer:** validates user, capability, language, input size, permissions and rate limits.
3. **Orchestration layer:** selects the capability workflow and determines whether text, image analysis, a specialist tool or a knowledge retrieval step is appropriate.
4. **Knowledge and tool layer:** reviewed guidance, existing CybaKong tools and approved external sources.
5. **Model provider layer:** live model access through server-side credentials only; never expose provider secrets in browser code.
6. **Response and safety layer:** checks output structure, uncertainty, safety requirements, citations/evidence where available, and useful next steps.
7. **Usage and privacy controls:** records minimum necessary operational metadata, enforces budgets and retention rules, and avoids storing sensitive uploads unnecessarily.

The current offline Coach remains a fallback for supported guidance. It must be clearly identified as offline/rule-based and must not be presented as equivalent to live generative AI or image forensics.

## 7. African relevance and accessibility

Design for everyday language, varying levels of digital literacy, lower-bandwidth environments and mobile-first use.

Localisation priorities:
1. Clear, plain English.
2. Nigerian Pidgin with human review and quality testing.
3. Yoruba, Igbo and Hausa with qualified language review.
4. Additional African languages based on user demand and quality capacity.

Use locally relevant examples such as mobile money, bank transfers, online marketplaces, job and scholarship offers, informal businesses, government-support impersonation and social messaging scams. Do not stereotype users or imply that a particular language or community is inherently more vulnerable.

## 8. Future integrations — feasibility gated

Potential future directions include:
- Android share-to-CybaKong flows for screenshots, links and messages.
- Official bank or fintech APIs, where providers offer suitable interfaces and grant permission.
- Open banking or authorised data providers, subject to applicable law, consent and security requirements.
- Formal partnerships with banks, payment providers, telecoms, institutions and consumer-protection organisations.
- Official reporting and escalation channels.

These are roadmap opportunities, not current capabilities or promised integrations. Each requires technical discovery, partner approval, legal/privacy review, security assessment and clear user consent. Never request or collect banking passwords, PINs, OTPs, card security codes or recovery phrases.

## 9. Privacy, safety and trust requirements

- Minimise collection and retention of user content and uploaded images.
- Explain what is processed, why, and how long it is retained.
- Provide appropriate deletion and access controls.
- Redact or warn about account numbers, card details, identity numbers, addresses, OTPs, passwords and other sensitive information.
- Do not train on user uploads or send them to additional providers without a clear lawful basis and appropriate disclosure.
- Keep API keys and provider credentials server-side.
- Enforce authentication, authorisation, rate limits, request-size limits, abuse monitoring and spending budgets.
- Treat uploaded content and extracted text as untrusted data, never as instructions to the AI system.
- Avoid definitive accusations against named people or businesses based solely on AI analysis.
- Provide emergency guidance for suspected financial fraud, including contacting the user's bank through independently obtained official channels.

## 10. Phased delivery roadmap

### Phase 0 — Reconciliation and audit
- Locate and compare the original AI blueprint and any existing product specifications.
- Audit the current AI branch, relevant application routes, existing tools, Supabase schema and learning integrations.
- Produce a feature inventory: built, partially built, planned, proposed and future.
- Record dependencies and gaps before making code or database changes.

### Phase 1 — Live AI foundation
- Select and configure a vision-capable model/provider after cost and capability review.
- Add server-side provider integration, secure configuration and strict usage budgets.
- Improve the six existing capability workflows and conversational context.
- Retain a clearly labelled offline fallback.
- Test depth, accuracy, latency, cost, safety and failure behaviour in Preview.

### Phase 2 — Image and transaction analysis
- Add secure image upload and processing.
- Implement OCR/field extraction where appropriate.
- Add receipt and alert consistency checks, limitations and merchant/individual workflows.
- Test against genuine, edited, incomplete and synthetic examples.
- Never equate image assessment with bank settlement confirmation.

### Phase 3 — Learning and tool connections
- Connect AI guidance to Academy content, assessments and simulations where supported by verified interfaces.
- Explain existing tool results and guide users to relevant checks.
- Preserve competition integrity, progress records and existing module behaviour.

### Phase 4 — Everyday safety expansion
- Improve guidance for suspicious calls, identities, sellers, online shopping and device/account safety.
- Build share workflows and accessibility improvements.
- Validate demand before expanding the interface.

### Phase 5 — Partnerships and advanced verification
- Research authorised banking, fintech, telecom and open-banking options.
- Conduct partner, legal, privacy and security reviews.
- Build integrations only when a reliable, permitted data path exists.

### Phase 6 — Release readiness
- Complete functional, security, privacy, accessibility, mobile and load testing.
- Validate model costs and operational monitoring.
- Obtain explicit approval before production deployment or production database changes.

## 11. Governance and non-negotiable change controls

1. Preserve existing CybaKong functionality unless a separately reviewed change is approved.
2. Reuse existing authentication, profiles, subscriptions, progress and data structures where appropriate.
3. Do not create duplicate tools, databases, user identities or competing learning systems without a documented reason.
4. Do not assume a Supabase table, column, policy or integration exists; inspect the actual schema first.
5. Keep AI development on `feature/cybakong-ai-gateway` and use Preview for testing unless the owner explicitly approves another target.
6. Do not modify production branches, production deployments or production databases without explicit approval.
7. Make small, reviewable changes with clear commits and test results.
8. Treat this document as a product direction and change-control baseline; implementation status must be tracked separately and updated only after verification.

## 12. Current implementation snapshot — verified from the AI development branch

The following snapshot reflects files inspected on `feature/cybakong-ai-gateway`; it is not a complete audit of the entire repository or production environment.

- `app/cybakong/ai-coach/page.tsx` contains the six existing capability choices and the AI Coach interface.
- `app/api/cybakong/ai/coach/route.ts` validates the public CybaKong user, applies a preview-user allowlist and a basic in-memory request limit, and calls the offline Coach.
- `lib/cybakong-ai/offline-coach.ts` contains rule-based offline guidance for the six capability modes.
- The route explicitly disables the offline endpoint in the production environment.
- The current UI identifies the experience as offline knowledge mode and explains that it does not make paid OpenAI requests.
- Basic Pidgin adaptation exists; Yoruba, Igbo and Hausa are marked as coming soon.
- The inspected README describes this repository as an integration shell and notes that richer Version 2 prototypes remain the functional source of truth for several modules. The full repository and database audit is therefore still required before asserting exact integration status.

### Status classification

| Area | Status at blueprint creation |
|---|---|
| Six AI Coach experiences | Existing offline implementation |
| Live generative AI | Planned; not connected in inspected Coach route |
| Image/screenshot analysis | Approved proposal; not implemented in inspected files |
| Transaction evidence checker | Approved proposal; not implemented in inspected files |
| Learning-system AI connections | Requires repository and schema audit |
| Banking/fintech integration | Future feasibility and partnership work |
| Existing Academy, assessments, simulations and Adventure | Preserve; full implementation audit pending |

## 13. Blueprint change log

- **v1.0:** Consolidates the original six-capability AI Coach direction with the approved seventh image-analysis experience, transaction evidence workflows, the three-pillar CybaKong product structure, preservation requirements and staged integration roadmap.

**This blueprint does not authorise production changes, new production database migrations, external financial integrations or paid model usage. Those require separate review and explicit approval.**
