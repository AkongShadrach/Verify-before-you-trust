# CybaKong AI Knowledge Evaluation

## Purpose

This deterministic evaluation suite checks the curated knowledge retrieval layer and the six offline Coach experiences before any catalogue entry is considered for production approval. It does not claim to measure live-model accuracy, detect every unsafe response, or replace human review.

## Evaluation dimensions

- **Scenario relevance:** representative user scenarios retrieve their expected specialist knowledge entry.
- **Capability isolation:** a capability receives only shared guidance and its own expected specialist entry.
- **Release isolation:** preview-only entries produce an empty context when the production release target is selected.
- **Privacy and boundedness:** retrieved context does not echo user identifiers or secrets and remains within the existing entry and character limits.
- **Prompt provenance:** prompt instructions preserve uncertainty and prevent internally authored guidance from being presented as official external authority.
- **Six-capability response quality:** the offline experiences are exercised against fixed scenario cases for usefulness, bounded output, non-accusation and key safety constraints.

## Current evaluation corpus

The retrieval corpus covers unexpected login links, advance-fee pressure, account protection, social impersonation, incident response, language clarity and evidence limits.

The capability-quality corpus covers:
1. Ask CybaKong — ambiguous bank-transfer screenshot.
2. Scam & Threat Analysis — unexpected login link requesting bank details.
3. Personal Cybersecurity Coach — account and password protection.
4. Learn with CybaKong — verifying a person claiming to be a WhatsApp friend.
5. Incident Response Guide — money sent to an impersonator/vendor.
6. African Language Companion — plain-language Pidgin guidance.

Additional assertions check that screenshot evidence is not treated as proof of payment, fund recovery is never guaranteed, recovery-fee payments are not recommended, and submitted OTPs or personal identifiers are not echoed in responses.

## Interpretation and limitations

A passing suite demonstrates that these fixed retrieval and offline response contracts behave as expected. It does not prove that every real-world query will retrieve the ideal content, that a model will always follow its prompt, or that any knowledge entry is factually correct. The Pidgin case checks the existing basic Pidgin adaptation only; it is not a linguistic quality certification. Yoruba, Igbo and Hausa require qualified translation and review before being represented as fully supported experiences.

Production approval still requires a genuine human review record and traceable source reference. Before enabling paid live AI, evaluation must add reviewed adversarial cases, ambiguous scenarios, regression examples and human-rated model outputs.

## Run

```bash
npm test
npx tsc --noEmit
```

## Retrieval matching quality

Keyword retrieval uses whole-word matching with common English plural handling to reduce substring false positives. The evaluation suite includes a negative `coffee`/`fee` case and positive plural forms such as `fees` and `links`.

## Adversarial input-boundary checks

The input contract tests also exercise hostile instructions embedded in user-submitted content, JSON-string isolation, password and verification-code redaction, recovery-secret redaction, and ordinary educational mentions of security terms. These tests validate the application boundary; they do not claim that prompt injection can be eliminated completely.

## Generated-response disclosure checks

The response contract rejects output that appears to repeat labelled passwords, PINs, OTPs, verification codes, recovery phrases or private keys. Tests also ensure ordinary safety education can mention these credential types without triggering the disclosure guard, and that undocumented provider/debug fields are not returned to callers. This is a deterministic safeguard, not a guarantee that every possible secret format can be detected.


## Offline language support honesty

The offline Coach currently offers English and a basic Pidgin adaptation. Yoruba, Igbo and Hausa are not yet reviewed translations. When one of those languages is requested in offline mode, the response is explicitly returned as English and its disclaimer states that reviewed translation is not yet available. This avoids presenting English text as a completed African-language experience. Qualified translation and review remain required before those languages are advertised as supported.

## Context-aware Coach triage

A deterministic triage layer classifies a small set of high-signal descriptions into a recommended next workflow: credential exposure, financial loss, suspicious links, impersonation, payment evidence, advance-fee pressure, account protection or general guidance. The offline Coach uses this classification to prioritise the matching existing safety guidance when multiple risk signals overlap.

Triage is a routing aid only. It does not verify a report, inspect an account, determine whether a person is fraudulent, or initiate an external action. Unknown descriptions receive cautious general guidance. The tests cover urgent credential and financial incidents, payment-evidence limits, distinct link/impersonation paths, and the no-network/no-database boundary.

## Shared recommendation standard

All six Coach capabilities inherit a common recommendation standard in the system prompt. It requires one prioritised next action, concrete and proportionate steps, independent official-channel verification for suspected loss or compromise, account-level payment confirmation rather than screenshot trust, and capability-appropriate learning or personal-security actions. It also prevents the Coach from implying an existing CybaKong tool has already run. Contract tests verify that these rules are shared across all capability profiles.

## Scenario-based recommendation evaluation

The triage test suite includes a realistic everyday-fraud matrix covering WhatsApp support OTP disclosure, a transfer to an impersonator, a fake bank login page, a relative using a new number, customer payment screenshots, grant-release fees and routine account hardening. Each case asserts the selected intent, Coach capability, urgency and concrete next action. Additional contract checks constrain outputs to the six released capabilities and three approved priority levels. These are deterministic routing tests, not proof that a real-world event is genuine or fraudulent.

## Mixed-signal priority and conflict handling

When one description contains multiple recognised risk signals, triage now evaluates all matches and orders them by priority (urgent, high, normal) rather than accepting the first catalogue match. It returns the highest-priority workflow and combines at most two next actions from that same priority tier. Lower-priority actions cannot displace or dilute an urgent response. Tests cover simultaneous financial loss and OTP disclosure, urgent-versus-high/normal conflicts, multiple high-priority signals and unchanged single-signal wording. This remains deterministic routing, not event verification.

## Recommendation explainability

Each deterministic triage result now includes a fixed, plain-language rationale explaining the risk pattern and why the next action is prioritised. The offline Coach appends that rationale to its existing lesson field for recognised patterns, followed by an explicit reminder that classification is not confirmation that fraud occurred. When several signals overlap, the explanation includes up to two rationales from the highest-priority tier only. The rationale does not quote the submitted message, expose hidden model reasoning, inspect external records or claim verification. Tests cover all triage outcomes, mixed urgent signals and the user-facing offline explanation.

## Response quality and consistency controls

The offline Coach applies capability-specific quality constraints: personal coaching is limited to three focused improvements, learning guidance includes a practical reflection, and urgent incident triage places its time-sensitive action first. Risk labels are aligned with deterministic triage priority (urgent becomes high, high becomes caution) without representing the label as verification. Regression tests cover these behaviours alongside the existing six-capability safety corpus. These controls improve consistency but do not replace human review or guarantee suitability for every individual situation.


## Ambiguous and difficult scenario evaluation

The triage evaluation now distinguishes several situations that should not receive identical advice:

- Opening or clicking a suspicious link, without known credential entry, is not treated as proof of compromise. Guidance starts by closing the page and checks whether credentials, payment details or downloads were involved.
- Entering a password after opening a link remains an urgent credential-exposure case.
- Sharing an OTP is treated as urgent account-protection work even when the user reports no known financial loss; the Coach does not imply that money was taken.
- An uncertain or pending transfer is routed to direct account and transaction-status checks, not labelled as confirmed financial loss.
- A payment screenshot remains insufficient evidence that funds arrived.
- An unfamiliar number claiming to be a relative receives separate-channel identity verification, not a definitive fraud accusation.
- An upfront grant or prize release fee receives a clear pause/do-not-pay recommendation.
- Vague descriptions remain in the general guidance path rather than being forced into a threat category.

These are fixed deterministic test cases. They validate proportionate routing and wording, not the truth of a real-world report or the safety of a particular link, account or transaction.


## Cross-capability response consistency

A recognised risk now contributes the same prioritised next action at the top of the response regardless of whether the user opened Ask, Threat, Personal, Learn, Incident or Language. Capability-specific explanations and supporting steps remain in place, duplicate actions are removed, and the eight-step limit is preserved. The regression matrix checks confirmed financial loss, uncertain transfers and opened-link scenarios across all six experiences. This ensures a capability choice does not suppress a more time-sensitive safety action; it still does not verify the underlying event.


## Public route security and integration readiness

The current public Coach route and metered gateway route are preview-only. Both require the authenticated public CybaKong Supabase user, check the trusted `app_metadata.app_origin` boundary, apply a configured user-ID allowlist, reject production execution, and return private no-store responses. The Coach route invokes only the offline adapter; the shared gateway rejects charged adapters until paid execution is separately approved. Neither route accepts Pi session identity as a substitute for public CybaKong authentication.

Both routes now cap streamed request bodies at 12 KiB before JSON parsing. The metered gateway rejects array payloads, and the offline Coach preview rate-limit map removes stale entries when its size grows beyond the cleanup threshold.

Important release limitation: the current in-memory rate limits are per running application instance and are not a distributed abuse-control system. They are suitable only as an additional preview safeguard. Before wider public release, replace or supplement them with shared, persistent rate limiting and abuse monitoring, review the preview allowlist process, and complete the separate entitlement, privacy, retention and production-release reviews. The development usage ledger is not proof that commercial entitlements or production accounting are ready. No production schema or data is changed by these route checks.


## Coach interface response validation

The existing AI Coach page now validates the API response at the client boundary before rendering it. It checks the required text fields and their bounds, step count and step types, supported risk values, supported language identifiers, and the explicit offline-knowledge mode. A successful HTTP response with an unexpected or malformed payload produces a safe retry message instead of being cast and rendered as a trusted Coach result. This is an additional UI boundary; the server-side response validator remains authoritative.


## Coach UI and API contract alignment

A regression test now checks that the six capability choices displayed by the existing Coach page are all present in the server capability registry, and that the language identifiers exposed by the UI match the route's accepted identifiers. It also verifies that the browser sends only capability, language and message: provider and engine selection remain server-controlled.


## Public Coach request schema boundary

The public Coach API now accepts only three request properties: `capability`, `language`, and `message`. Unexpected properties are rejected, so callers cannot attach arbitrary profile, learning-history, assessment, simulation, or other context to the current endpoint. Unsupported or missing language values are rejected with a client error rather than silently converted to English.

This is a deliberate prerequisite for future context integration. Any personal learning context must be sourced server-side from verified public CybaKong ownership, reduced to an explicitly approved minimum field set, and covered by privacy and access-control tests. The current endpoint does not fetch personal learning records or accept client-supplied context.


## Step 79 — Privacy-minimised learner context contract

A future Coach context provider may use only these aggregate signals, and only after server-side retrieval with the authenticated public CybaKong Supabase UID and explicit ownership filters:

- Count of completed Academy modules (bounded integer).
- Latest assessment performance band derived server-side from a valid percentage; no answers, question IDs, or attempt IDs.
- Count of completed simulations (bounded integer); no selected choices, active attempts, or scenario answers.
- Personal Security Clinic risk band only; no business assessments, organisation names, respondent roles, raw answers, or recommendation text.

The contract is implemented in `lib/cybakong-ai/user-context.ts`. It rejects unknown properties, identifiers, email addresses, raw answers, business/organisation fields, and secrets; invalid values fail closed. It formats a short context block only for Ask, Learn, and Personal Coach workflows. The values are aggregate context, not proof of current security status or a source of entitlement decisions.

**This is a contract and test layer only.** It does not query Supabase, accept context from the browser, attach learner data to Coach prompts, or alter any database. The current public Coach request schema remains limited to capability, language, and message. A future server-side provider must independently prove authenticated ownership for every source query and must not use Pi-only Adventure endpoints. Production data access and any schema/policy changes remain separately gated.


## Step 80 — Server-side learning context provider boundary

Added `lib/cybakong-ai/learning-context-provider.ts` as an injectable server-side orchestration boundary. It accepts the verified public CybaKong UID supplied by the caller, passes that UID to each source adapter, limits the number of configured sources, rejects conflicting summary fields, normalises through the Step 79 allowlist, and fails closed if any source fails.

The provider intentionally creates no Supabase client and performs no database queries. A source adapter is not eligible for connection until its exact table/schema, access model, and query-level `.eq("user_id", authenticatedUserId)` ownership filter have been inspected. The provider must never be given a browser-supplied UID. It is not invoked by the public Coach route; the route continues to accept only capability, language, and message.

This milestone is infrastructure and contract coverage, not a live learner-data integration. The Academy schema/path still requires exact source inspection, and public API responses must not be blindly reused because they may contain raw attempts, correct answers, or business assessment details. No production data was read, no database was changed, and no deployment was triggered.


## Step 81 — Existing learner source audit

Inspected the public Academy lesson-progress, Assessment, Simulation Lab, and Security Clinic route implementations. Added `docs/CYBAKONG_AI_LEARNING_SOURCE_AUDIT.md` documenting the candidate aggregate fields, query-level ownership filters, source-specific exclusions, and unresolved legacy Pi progress boundary.

The four candidate signals map to the existing Step 79 allowlist: completed Academy modules, latest submitted assessment score percentage, completed simulation count, and latest personal-only Clinic risk level. Business Clinic records, raw answers, answer snapshots, simulation choices/metadata, identifiers, and Pi identity are excluded.

Added `tests/cybakong-ai/learning-source-audit.test.mjs` to guard the observed ownership filters and privacy boundaries. This remains a source-code audit, not a production schema/data validation. The Step 80 provider remains unconnected and the Coach route unchanged. No production user records were read and no database or deployment changes were made.


## Academy learning-context source adapter

The first source-specific adapter is implemented for the public Academy progress table, `cybakong_public_lesson_progress`. It selects only `lesson_id`, `module_slug` and `status`, and applies the verified public CybaKong UID through a query-level `user_id` equality filter. It derives the count of fully completed six-lesson modules using the canonical Academy curriculum and returns only `learningCompletedCount`. Lesson identifiers, module slugs, scores, answers, timestamps and raw rows are not passed to the Coach.

The adapter is dependency-injected and is not wired into the public Coach route. The production route remains disabled, and no production user records were queried. Before wiring, the source client and data-access permissions must be reviewed under the separate release approval gate. Automated source-contract tests check the selected columns, ownership filter, aggregation and deliberate non-integration.


## Assessment learning-context source adapter

The second source-specific adapter reads only the latest submitted attempt from `cybakong_public_assessment_attempts`. It selects `status`, `score_percent` and `submitted_at`, filters by the verified public CybaKong UID and submitted status at query level, orders by submission time descending, and limits the result to one row. The adapter validates the score range and timestamp, then returns only the percentage for the existing context normaliser to convert into a coarse performance band. It does not query the assessment answer-detail table, question snapshots, correct options or raw answers. No submitted attempt produces no assessment signal.

The adapter remains unwired from the public Coach route pending the separate data-access and release approval gates. Contract tests cover the ownership filter, latest-submission selection, field minimisation, validation and non-integration.


## Simulation learning-context source adapter

The third source-specific adapter counts completed public Simulation Lab attempts from `cybakong_public_simulation_attempts`. It selects only `id`, `status` and `completed_at`, and applies both the verified public CybaKong UID and completed status as query-level filters. It validates the completion records and enforces a 1,000-record summary bound before returning only `simulationCompletedCount`. It does not read scenario content, answer metadata, selected choices, correct choices or scores.

The adapter remains unwired from the public Coach route pending separate data-access and release approval. Contract tests cover ownership/status filters, field minimisation, bounded validation and deliberate non-integration.


## Personal Security Clinic learning-context source adapter

The fourth source-specific adapter reads only the latest personal assessment from `cybakong_public_clinic_assessments`. It selects `assessment_type`, `risk_level` and `completed_at`, filters by the verified public CybaKong UID and `assessment_type = personal` at query level, orders newest first and limits the result to one row. It validates the allowed risk band and completion timestamp, then returns only `personalClinicRiskLevel`.

Business assessments are excluded. Organisation and respondent details, answers, recommendations, strengths, improvement areas and domain details are not selected. The adapter remains unwired from the public Coach route pending separate data-access and release approval. Contract tests cover ownership/type filters, latest-record selection, field minimisation, validation and deliberate non-integration.


## Four-source learning-context assembly

The four reviewed source adapters can now be assembled through `createCybaKongLearningContextLoader` in `lib/cybakong-ai/learning-context-sources.ts`. It requires explicit server-side clients for Academy, Assessment, Simulation and Personal Security Clinic, then delegates the verified UID and the four ownership-scoped sources to the existing fail-closed provider. The result is normalised to the allowlisted aggregate context contract.

This is an integration factory only: it does not create a database client, authenticate a user, query implicitly, or connect itself to the public Coach route. The caller must obtain the UID from the verified public CybaKong authentication boundary. Route integration remains gated on separate data-access approval, shared rate limiting/abuse controls and release review.
