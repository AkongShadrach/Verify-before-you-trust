# CyberTrust Simulation Centre — Scenario Publishing & Content Validation

Status: DESIGN SPECIFICATION ONLY — NOT YET ENFORCED
Branch: feature/pi-network-integration

This document specifies the rules the authoring/publishing service must enforce before setting a scenario to published. The current SQL draft only enforces *at most one* entry stage through a partial unique index; it does not by itself guarantee a valid playable graph.

## 1. Publication lifecycle

A scenario starts unpublished. Draft authors may add and revise stages, options, fictional evidence, and Academy links. Publication is an explicit server-side action that validates the complete graph and only then changes `is_published` to true. Browser clients must never be allowed to set publication state or bypass validation.

The publication operation must run in a transaction that serializes publication against authoring changes (e.g. lock the scenario row and require all stage/option editing transactions to take that same lock). Validating and publishing in separate transactions is not safe: content could change between the two steps.

Published content must not be edited in place while attempts are active unless the system first adopts immutable scenario versions and binds each attempt to its version. For the initial release, **freeze published scenario stages, options, correctness, consequences, and transitions**. To revise, create a new version or unpublish only when there are no in-progress attempts; never silently alter an active learner's decision graph.

## 2. Structural requirements

A publishable scenario must have:
1. An active category, non-empty slug/title/summary/brief, valid difficulty, and clear learning objectives.
2. Exactly one entry stage (the SQL unique partial index enforces at most one; publishing must enforce at least one).
3. At least one decision stage with at least two distinct learner-facing choices, unless a separately approved evidence-only mode is implemented.
4. Every decision stage has at least two options; every option has non-empty text, feedback, and an explicit correctness value.
5. Every stage and option belongs to this scenario. Every non-null next_stage_id points to a stage in the same scenario (composite FKs provide database defense).
6. An outcome/terminal stage is represented consistently. Under the current model, terminal options use next_stage_id = NULL, and their selected decision completes the attempt. If an outcome stage exists, it must have defined, reachable interaction semantics before publishing; a stage with no options must not strand the learner.
7. Stage keys are unique within a scenario. Stage order is display metadata only, not progression authority.
8. No duplicate option text within one stage after trimming and case folding; no empty or misleading choices.
9. All Academy links use valid module_slug and lesson_id pairs from the code-defined curriculum, if supplied. A null pair is permitted.
10. All evidence is fictional/simulated and suitable for a learner to view; no real credentials, OTPs, recovery phrases, private keys, or identity documents.

## 3. Graph validation algorithm

Treat stages as vertices and non-null option transitions as directed edges.

- Start at the unique entry stage and traverse outgoing option transitions.
- Reject any transition to an unknown or cross-scenario stage.
- Reject unreachable stages (or explicitly remove unused draft-only stages before publication).
- Require at least one terminal choice reachable from the entry stage.
- Require **every possible learner path** to terminate, not just one happy path. For the initial release, reject all reachable directed cycles. This gives a finite directed acyclic graph and prevents infinite loops.
- Reject dead ends: a reachable stage without valid options or an explicit, implemented terminal-stage completion rule.
- Enforce a maximum path length and total stage/option count suitable for the UI; exact limits are product configuration, not yet approved.
- Check that every path has learner-facing feedback and that the consequences do not accidentally reveal future answer keys.

Implementation outline (server-side):
1. Read all stages and options for the scenario inside the publication transaction.
2. Verify one entry stage, unique keys, stage type semantics, and option counts.
3. Build a stage ID -> options map; verify each destination exists in this map.
4. Perform DFS from entry with states UNVISITED, VISITING, VISITED. Encountering VISITING means a cycle: reject.
5. Mark all visited stages; reject if any declared stage is unvisited.
6. Recursively verify each reachable stage has a path to termination and no dead ends; for a DAG, all paths terminate if every branch eventually reaches a valid terminal option.
7. Validate Academy links and simulated evidence, then publish within the same transaction.

## 4. Content quality & safety checks

- Use plain language for everyday learners; explain specialist terminology where needed.
- Each scenario has a realistic Nigerian/African context where relevant, but no fabricated claim that a real person, business, bank, employer, or agency committed wrongdoing.
- Scenario categories cover phishing, malicious APKs and unknown-source downloads, Trojans, WhatsApp/Facebook account hijacking, fake job offers, POS and banking fraud, crypto/Pi wallet risks, social engineering, privacy, evidence preservation, and incident response.
- Provide meaningful consequences for both safe and unsafe decisions. Feedback explains *why*, not only correct/incorrect.
- Do not teach operational abuse. Any malware or account-compromise material is presented as a defensive simulation with fictional artifacts.
- Evidence exercises must never request actual sensitive information. Avoid real screenshots, personal records, or live malicious URLs.
- Ensure branch wording is consistent with the simulated context, accessibility, and mobile display.

## 5. Draft vs published visibility

- Unpublished scenarios are not returned in the learner catalogue or attempt-start endpoint.
- Learner API responses are allow-listed: title/brief, current stage prompt, option ID/text, and explicitly learner-safe simulated evidence only.
- Never return `is_correct`, future-stage details, private feedback/consequence before submission, or unpublished scenario rows.
- Editing and publishing require a separate, authorized staff/admin workflow; Pi learner authentication alone is insufficient authorization to publish.

## 6. Required tests

1. Zero entry stages -> reject publication.
2. Two entry stages -> database rejects second entry.
3. Entry stage with no options -> reject.
4. Decision stage with only one option -> reject.
5. Option pointing outside scenario -> database rejects.
6. Unreachable stage -> reject.
7. Reachable cycle -> reject.
8. One terminating path and one nonterminating path -> reject.
9. No terminal option -> reject.
10. Stage with no implemented completion semantics -> reject.
11. Missing or invalid Academy lesson pair -> reject.
12. Nonfictional sensitive evidence -> reject.
13. Concurrent authoring while publishing cannot invalidate a published graph.
14. In-progress attempt cannot be silently switched to a modified graph.
15. Draft scenario is never visible to learners.
16. Publishing without staff authorization -> reject.
17. Published learner payload contains no hidden answer data.

## 7. Open implementation decisions

- How scenario versions and content updates are represented.
- Whether explicit outcome stages are supported in V1, or terminal options alone finish the scenario.
- Maximum number of stages, choices, and decisions per scenario.
- Staff publishing roles and approval workflow.
- Whether evidence exercises are graded decisions or ungraded reflective prompts.

Until these decisions are resolved, do not enable production publishing or create real learner attempts.
