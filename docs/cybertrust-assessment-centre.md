# CyberTrust Assessment Centre — Implementation Notes

## Product boundary

The Assessment Centre measures demonstrated cybersecurity knowledge and judgement. It is not the Academy and does not award assessment scores for lesson completion.

The Security Centre consumes completed assessment results and practical simulation evidence. It does not read Academy completion totals as security scores.

## Reuse strategy

The existing Verify Before You Trust database contains:
- 10 security areas;
- 100 active self-assessment prompts (10 per area);
- existing question-to-area relationships;
- existing simulation scenarios and practical attempt data.

The existing assessment prompts are useful source material, but their Yes / No / Not sure / Not applicable response model is a self-reported security check. It is not an objective knowledge test. CyberTrust may link a new objective question to an existing prompt using `source_question_id`, but must not treat a self-report response as a correct/incorrect answer.

## Pi assessment isolation

CyberTrust uses the signed `cybertrust_pi_session` cookie and the verified `pi_uid` from that session. Assessment attempts and answers are stored in Pi-specific tables. Never accept a `pi_uid` or user identifier from the browser as the owner of an attempt.

The new tables are:
- `cybertrust_pi_assessment_questions`: objective question bank, options and server-only answer key;
- `cybertrust_pi_assessment_attempts`: one record per full or domain-specific attempt;
- `cybertrust_pi_assessment_answers`: server-scored answer records.

RLS is enabled. Direct `anon` and `authenticated` access is revoked. Trusted server routes use the server-side Supabase secret key. Correct-option identifiers must never be included in question payloads returned to browsers.

## Question design

Each objective item must have:
- one canonical domain slug;
- a clear question prompt and optional scenario context;
- at least two answer options with stable option IDs;
- one server-held correct option ID;
- an explanation shown after submission;
- a difficulty level;
- an active flag.

New objective items should be scenario-based where practical. Include general digital security across the ten domains; Pi Network and cryptocurrency examples are specialist items within the broader curriculum, not the whole assessment.

Questions remain inactive until reviewed for accuracy, ambiguity, accessibility and a defensible answer key.

## Scoring rules

- Score is calculated server-side from submitted option IDs.
- Full assessment and focused domain assessment are supported.
- A domain score is computed only when the attempt contains scored questions for that domain.
- An unanswered or unassessed domain is not zero; it is Not assessed.
- Assessment score and practical simulation score remain separate.
- Do not combine the two into an overall security index until coverage and weighting rules are agreed and the dashboard can explain the calculation.
- Assessment results measure demonstrated knowledge and judgement, not proof that a device or account is technically secure.

## Implementation order

1. Create and review the Pi-only assessment schema.
2. Author and validate objective question content, reusing suitable source topics.
3. Implement authenticated server routes for question delivery, attempt creation, submission and result history.
4. Build the assessment interface and result detail pages.
5. Connect practical simulation evidence through a consistent domain mapping.
6. Implement the Security Intelligence Engine and dashboard.
