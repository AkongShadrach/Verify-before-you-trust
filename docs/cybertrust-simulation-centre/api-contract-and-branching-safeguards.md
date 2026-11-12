# CyberTrust Simulation Centre — API Contract & Branching Safeguards

Status: DESIGN REVIEW — NOT IMPLEMENTED
Branch: feature/pi-network-integration

This document defines the security and behaviour contract for the dedicated CyberTrust Simulation Centre. It does not create routes, database objects, migrations, or production changes.

## 1. Non-negotiable trust boundary

- Every API route validates the `cybertrust_pi_session` HTTP-only cookie server-side using the existing HMAC-SHA256 format and `PI_SESSION_SECRET`.
- Reject missing, malformed, expired, or invalid signatures with 401.
- After validating the cookie, confirm `session.uid` exists in `cybertrust_pi_profiles.pi_uid`. A missing profile returns 403; profile/database failures return a non-cacheable 503.
- The authenticated UID comes only from the validated cookie and verified profile. Ignore/reject any browser-supplied `pi_uid`, username, score, correctness, XP, or ownership field.
- Use the server-only `SUPABASE_SECRET_KEY`; never expose it in browser bundles or responses.
- Apply same-origin validation to state-changing requests, matching the existing Pi assessment route. Use `Cache-Control: no-store` for all personalized responses.
- Validate request shape, UUIDs, string lengths, allowed enum values, and payload size before database operations.

## 2. Proposed API surface

### GET /api/pi/simulations
Returns only published, active scenario catalogue data:
- scenario ID, slug, title, summary, learner-facing brief, difficulty, estimated minutes, learning objectives, category display fields, and optional Academy link identifiers.
- Do not return stage options, correctness flags, consequences, answer explanations, unpublished records, or internal authoring fields.

### POST /api/pi/simulations/attempts
Starts an attempt for a published scenario.
- Input: scenario ID only (plus optional explicitly supported client preferences).
- Server derives Pi UID from the validated session.
- Server confirms scenario is published and active, finds exactly one entry stage, and creates the attempt.
- Response: attempt ID and safe entry-stage content with option IDs and option text only.
- Do not return option keys that reveal answer meaning, correctness, feedback, consequences, or future-stage content.

### GET /api/pi/simulations/attempts/:attemptId/stage
Returns the current safe stage for an attempt owned by the session UID.
- Query by attempt ID AND authenticated Pi UID.
- Reject attempts that are completed or abandoned.
- Return only the current stage prompt and safe option IDs/text.
- Never accept a stage ID from the client as proof that it is the current stage.

### POST /api/pi/simulations/attempts/:attemptId/decisions
Submits one decision.
- Input: current stage ID and selected option ID. Any client-provided correctness, score, XP, feedback, next stage, or consequence is ignored/rejected.
- Server validates attempt ownership and in-progress status; stage belongs to the attempt scenario and is the server-determined current stage; selected option belongs to that exact stage.
- Grade and resolve the transition on the server.
- Return safe post-submission feedback, the learner-facing consequence, and the next safe stage (if any), but never expose database answer-key fields.
- A completed attempt cannot accept another decision.

## 3. Atomic decision processing

Decision submission must be one atomic database transaction, preferably a narrowly scoped RPC using SECURITY INVOKER and explicit grants to service_role only.

The transaction must:
1. Lock the attempt row for the duration of the decision.
2. Confirm attempt ID, authenticated Pi UID, in_progress status, and scenario ownership.
3. Confirm the submitted stage is the server-determined current stage for that attempt.
4. Confirm the selected option belongs to that stage.
5. Reject a second response for the same attempt/stage. The existing unique constraint on (attempt_id, stage_id) is a final database guard, not a substitute for validation.
6. Read correctness, feedback, consequence, and next-stage data only inside the server-side transaction.
7. Confirm any next stage belongs to the same scenario as the current stage.
8. Insert the response and update attempt counters/status atomically.
9. Return only a deliberately constructed safe result.

Do not use a SECURITY DEFINER function in public to bypass permissions. If an internal function is later required, keep it outside exposed schemas, explicitly constrain execution, review its privilege context, and run Supabase security advisors.

## 4. Required schema hardening before migration

The current draft's `next_stage_id` foreign key references only `stages(id)`. It does not enforce that the destination stage belongs to the same scenario.

Before migration, add a composite uniqueness target and composite foreign key:
- Keep `UNIQUE (scenario_id, id)` on stages.
- Add `scenario_id` to stage options, or use a relational design that makes the source scenario explicit.
- Enforce the option's stage and next stage against the same scenario with composite foreign keys.
- Ensure a response cannot pair an attempt with a stage from another scenario. This can be enforced by including scenario_id in the response relation and using composite foreign keys, or by a transaction-level check plus equivalent database constraints.
- Consider making `selected_option_id` deletion restrictive rather than SET NULL so historical response integrity is not silently weakened.
- Add an unambiguous current-stage representation for attempts (for example, current_stage_id with a composite FK to the attempt scenario), or derive it from the last accepted response in a deterministic, locked transaction. Do not rely on browser state.
- Ensure every published scenario has exactly one entry stage. Validate this during publishing and again when starting an attempt; a partial unique index can enforce at most one entry stage, while publication validation enforces at least one.
- Add checks for sensible score/counter consistency and terminal-state timestamps.
- Keep RLS enabled and browser-role table access revoked. Service-role access remains server-only and narrowly granted.

## 5. Branching and replay rules

- Every transition target must be in the same scenario.
- A null next-stage target is valid only for a terminal outcome; the server then marks the attempt completed.
- Reject loops that would make an attempt unfinishable, or define and enforce a maximum decision count / stage-visit policy. The content authoring validator should detect cycles and unreachable stages before publication.
- Stage order is presentation metadata, not authority for progression. The transition graph controls the learner's path.
- One accepted decision per stage per attempt. Repeated submissions return a conflict response and do not award additional progress or XP.
- Use database constraints and transaction locks to handle concurrent requests; application-level checks alone are insufficient.
- Do not trust a client-supplied next stage or allow the learner to skip directly to a later stage.

## 6. Safe response shaping

Before submission, the browser may receive:
- scenario title/brief and current stage title/prompt;
- option IDs and learner-facing option text;
- safe simulated evidence materials explicitly intended for learners.

Before submission, the browser must not receive:
- `is_correct`, `consequence`, private author notes, scoring weights, future branch contents, hidden option keys, or raw rows from stage_options.

After a valid submission, return only:
- whether the submitted decision was correct;
- learner-facing feedback and consequence for that selected option;
- safe next-stage prompt/options, if any;
- server-calculated progress/score summary, if part of the approved scoring design.

Do not send raw database records to the client. Use explicit allow-listed response objects.

## 7. Evidence exercise safeguards

- Evidence prompts must use fictional, simulated artefacts only.
- Never request real passwords, OTPs, recovery phrases, private keys, bank details, identity documents, or private screenshots.
- Clearly label all artefacts as simulated.
- If free-text responses are supported, cap length, treat them as untrusted input, and avoid storing unnecessary sensitive data.
- Do not accept uploads in the initial release unless a separate secure upload and retention design is approved.

## 8. XP and progress

- The browser never chooses or submits XP.
- XP reward values must be explicitly approved in the content/scoring design before activation; do not assume values.
- Award progress only from a server-verified completion event and make the award idempotent.
- Keep Simulation Centre XP/progress separate from assessment scoring and general simulation records.
- Do not modify assessment XP behaviour; assessment XP remains zero.

## 9. Required tests before release

1. Missing, invalid, expired, and tampered Pi session are rejected.
2. Valid cookie with no matching Pi profile is rejected.
3. Browser-supplied UID cannot access another learner's attempt.
4. Unpublished scenario cannot be started.
5. Scenario without exactly one entry stage cannot be started.
6. Correctness and consequence fields are absent from all pre-submission responses.
7. Option from another stage is rejected.
8. Stage from another scenario is rejected.
9. Cross-scenario next-stage transition cannot be stored or followed.
10. Replayed decision is rejected without duplicate response, score, progress, or XP.
11. Concurrent duplicate submissions produce exactly one accepted decision.
12. Completed/abandoned attempts cannot be resumed or altered.
13. Client-supplied score, correctness, XP, and next-stage values cannot influence server results.
14. All personalized responses use no-store caching.
15. No secret key or private authoring data appears in client bundles, logs, or responses.

## 10. Implementation gate

Do not create API routes or apply SQL until:
- the schema hardening above is incorporated into a reviewed migration;
- the existing Pi session validation is extracted/reused safely or replicated consistently;
- the atomic submission transaction and its return shape are agreed;
- tests cover the security cases above.

This is a design contract only. No production database changes have been made.
