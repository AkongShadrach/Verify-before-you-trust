# CyberTrust Simulation Centre — Scenario Publishing & Content Validation

Status: DRAFT SPECIFICATION; NOT DEPLOYED
Scope: Dedicated CyberTrust Simulation Centre only. Do not change general simulations or CyberTrust assessment.

## Publishing workflow

A scenario begins unpublished. Editing a published scenario must not silently change content used by an in-progress attempt. Until immutable content versions/snapshots exist, block edits to published scenarios that have active attempts.

1. Author scenario, stages, options, and simulated evidence.
2. Validate the complete graph server-side using a consistent database snapshot.
3. Preview as an authorized editor without creating learner rewards.
4. Publish only through an authorized server operation after validation succeeds in the same transaction.
5. Unpublish to hide the scenario and prevent new attempts; decide separately whether existing attempts can finish.
6. Revise through a new content version before changing published content.

## Required structural checks

- Scenario has a valid active category, nonempty title, summary and brief, valid difficulty, sensible duration, and at least one meaningful learning objective.
- Exactly one entry stage exists. The schema's partial unique index enforces at most one; publishing validation enforces at least one.
- Every stage has a unique stage_key, meaningful prompt, valid type, and learner-facing content.
- Each decision stage has at least two distinct nonempty options. Option text must not duplicate after trimming and case-folding.
- Every option has learner-facing feedback. Incorrect choices must not be described as successful.
- Every non-null next_stage_id belongs to the same scenario. Cross-scenario links are rejected.
- Every referenced stage, option and evidence prompt belongs to the scenario being published.
- Outcome stages are terminal and have no outgoing options.
- V1 permits only decision and outcome stages. Reflection/evidence stages remain blocked until their server-side response and advancement protocol is implemented.
- Every stage is reachable from the entry stage; reject orphaned stages.
- The graph must be acyclic for V1. Reject self-loops and all other cycles.
- Every branch must terminate at an outcome stage. A null next_stage_id on a decision option is not allowed in V1.
- At least one safe action must be represented at each decision. If multiple answers are defensible, author them explicitly and define grading rather than forcing a false single-answer rule.
- The longest decision path must be bounded. Proposed cap: 20 decisions; confirm this limit before enforcement.
- Reject excessive node counts, oversized text, and oversized simulated-evidence payloads.
- Include actionable recovery guidance for risky choices, not only punitive feedback.

## Graph validation algorithm

Run inside a transaction while holding a scenario-level authoring lock. All child-row authoring mutations must use the same lock to prevent validation/publish races.

```text
validateScenario(scenarioId):
  load scenario, category, all stages, options and evidence prompts
  validate scenario fields and category is active
  assert exactly one entry stage
  assert every option stage and destination belongs to this scenario
  assert every decision has >= 2 distinct options
  assert every outcome has zero outgoing options
  assert all stages are V1-supported (decision or outcome)
  DFS(entry):
    if node is GRAY: reject cycle
    if node is BLACK: return
    mark GRAY
    if node is decision:
      require every option to have a destination
      DFS(each destination)
    else:
      record terminal outcome
    mark BLACK
  assert every stage is BLACK (no unreachable nodes)
  assert at least one terminal outcome exists
  compute longest decision path; enforce approved cap
  validate evidence safety and Academy links
  return structured errors and a graph summary
```

Acyclicity plus the requirement that every decision edge leads to another validated node and every leaf is an outcome ensures all paths terminate. Validate the entire graph, not only the first branch.

## Safe content and simulated evidence

- Use fictional messages, screenshots, files, invoices, payment notices, job adverts, fake support chats, and phone/app prompts. Mark each artefact **SIMULATED**.
- Never request real OTPs, passwords, recovery phrases, private keys, bank details, identity documents, or private screenshots.
- Do not publish functional malicious APKs, active phishing destinations, executable payloads, credential collection forms, or dangerous downloads. Use inert mockups or text-only representations.
- Use reserved example domains such as example.com for mock URLs; never direct learners to a real scam destination.
- Do not expose real people's private details or accuse identifiable people or businesses.
- Include WhatsApp/Facebook hijacking, fake jobs, malicious APKs and Trojans, POS/transfer scams, Pi and crypto wallet threats, impersonation, social engineering, evidence preservation and incident recovery in accessible everyday language.

## Academy links

If module_slug and lesson_id are supplied, require both and validate them against the current code-defined Academy curriculum at publish time. Confirm the lesson belongs to the selected module and is available. Scenarios without Academy links may still be published if independently complete.

## Editorial and difficulty review

- Beginner: plain-language everyday risks, minimal jargon, short decisions.
- Intermediate: competing signals, multi-step consequences, evidence checks.
- Advanced: complex branching, ambiguous evidence, layered incidents and recovery choices.
- Review spelling, clarity, cultural context, mobile readability and non-stigmatizing feedback.
- Check answer correctness against explanations and consequences.
- Require human editorial approval for ambiguous legal, medical, financial or real-world safety claims.

## Publishing API requirements

An editor-only server endpoint must authenticate the editor separately from ordinary Pi learner identity. A Pi learner session alone is not publishing authorization.

The endpoint must:
- reject unauthorized editors with 403;
- validate and publish within one transaction under the scenario lock;
- return actionable validation errors with stage/option identifiers;
- record publication time, editor identity, content version and validation outcome when audit fields exist;
- never permit browser clients to update stage options or set is_published directly.

## Release blockers

1. Atomic server-side decision processing and attempt ownership checks.
2. Editor authorization and transactional publication validation.
3. Immutable content versioning or safe active-attempt edit policy.
4. Approved path-depth limit and XP/reward policy.
5. Tests for cycles, disconnected nodes, missing/multiple entry stages, cross-scenario edges, unsupported stage types, invalid options and unsafe evidence.
6. Migration generation through Supabase CLI, controlled application, security advisors and end-to-end tests.

This specification does not create an endpoint or activate content.

## Learner-first scenario design standard

This Simulation Centre is designed for everyday people, not cybersecurity professionals. Scenarios must use plain language and familiar situations from messaging apps, social media, phone calls, banking, payments, online shopping, jobs, grants, family life and cryptocurrency use.

Every published scenario must include:
- At least **three meaningful decision points**. These should be genuine moments where the learner chooses what to do next, not three versions of the same question.
- Branches that visibly change the situation's risk level. Choices should lead to safer, cautionary or higher-risk consequences, with an opportunity to recover where realistic.
- Everyday wording and realistic choices that a non-technical learner might actually consider.
- Clear feedback explaining why a choice is safer or riskier, what could happen next, and what practical action to take.
- A useful ending that reinforces what the learner should do in a real situation.
- Fictional evidence and prompts only. Never ask learners to enter real passwords, OTPs, recovery phrases, private keys, full payment-card or bank details, identity numbers, or intimate material.

Use a consistent learner flow where relevant: familiar situation → simulated message/evidence → investigation or safety checklist → at least three branching decision points → risk-aware outcome → simple practical lesson. Evidence exercises should support the story, not turn the experience into a professional forensic examination.

This is the minimum standard for all new scenarios. Existing scenarios should be reviewed against it as part of ongoing quality improvement; do not discard or rewrite the library wholesale.
