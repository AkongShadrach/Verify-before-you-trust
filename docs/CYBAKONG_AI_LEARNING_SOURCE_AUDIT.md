# CybaKong AI — Learning source audit (Step 81)

Status: source contracts inspected; no database adapter connected.

This audit is based on the public CybaKong server routes on `feature/cybakong-ai-gateway`. It describes code-level query contracts, not a fresh production schema inspection or live-data validation.

## Approved candidate signals

| Coach signal | Existing source | Ownership filter | Safe derivation |
|---|---|---|---|
| `learningCompletedCount` | `cybakong_public_lesson_progress` via `app/api/cybakong/academy/lesson-progress/route.ts` | `.eq("user_id", user.id)` | Count completed canonical modules, not raw lesson rows. Existing route resolves module aliases and requires all six lessons in a module to be completed. |
| `assessmentScorePercent` | `cybakong_public_assessment_attempts` via `app/api/cybakong/assessment/route.ts` | `.eq("user_id", user.id)` | Select latest submitted attempt's `score_percent`; ignore in-progress attempts. |
| `simulationCompletedCount` | `cybakong_public_simulation_attempts` via `app/api/cybakong/simulations/route.ts` | `.eq("user_id", user.id)` | Count rows with `status = "completed"`. Do not expose selected choices, metadata, or scenario answer data. |
| `personalClinicRiskLevel` | `cybakong_public_clinic_assessments` via `app/api/cybakong/security-clinic/route.ts` | `.eq("user_id", user.id).eq("assessment_type", "personal")` | Use the most recent personal assessment's `risk_level`. Never include business assessment records. |

## Source-specific restrictions

### Academy
- Table: `cybakong_public_lesson_progress`.
- Candidate fields observed: `lesson_id,module_slug,status,knowledge_check_score,knowledge_check_total,started_at,completed_at,updated_at`.
- Count only canonical module completion after resolving `module_slug` aliases against `ACADEMY_MODULES`; every lesson in a module must be completed.
- Never pass lesson IDs, module slugs, timestamps, XP, or knowledge-check answers/scores into Coach context. The current signal contract is a completed-module count only.
- The existing route also reads `cybakong_public_progress` and legacy `cybertrust_pi_progress` by `pi_uid = "public:" + user.id`. Those legacy XP/level records are not required by the AI contract and must not be used as a substitute for public Supabase ownership.

### Assessment
- Candidate attempt fields observed: `status,score_percent,submitted_at,created_at` (the route also selects other operational fields).
- Only submitted score percentage is eligible, converted by the normaliser to a broad performance band.
- Never include question IDs, question text, answer snapshots, correct-option IDs, explanations, or raw answers.
- The question catalogue is global content, not learner context.

### Simulations
- Candidate attempt fields observed: `status,score,completed_at` (route also selects identifiers, XP and start metadata).
- Only count completed attempts. Score/choice/metadata is not needed by the current Coach contract.
- Scenario records contain `choices` and `best_choice_index`; do not query or pass these for learner context.

### Security Clinic
- Candidate fields observed: `assessment_type,risk_level,completed_at`.
- Only personal assessments are eligible. The current GET returns business assessment history too, including organisation name and recommendations; never reuse its response payload as Coach context.
- Exclude organisation names/types, respondent roles, domain IDs/titles, answers, recommendations, strengths, improvement areas, and business risk details.

## Identity and access boundary

- The AI caller must first use `requirePublicCybaKongUser()`, which checks Supabase `auth.getUser()` and trusted `app_metadata.app_origin === "cybakong"`.
- Every service-role source query must filter by the verified `user.id` in the database query itself. Clinic additionally filters `assessment_type = "personal"`.
- Never accept a user ID from request JSON, browser state, profile metadata, or the Pi compatibility cookie.
- Do not fetch full public API payloads and then attempt to redact them for AI. Query only the minimum aggregate source fields.
- Source failure means no learner context; Coach must continue without personalisation or return the existing safe offline response. No partial summary from a failed source batch.

## Current decision

All four signal concepts have plausible source paths and explicit ownership filters in the existing route code. However, the Academy route has legacy Pi progress alongside public progress, and the route code does not replace a formal schema/access review. The Step 80 provider therefore remains dependency-injected and unused by the public Coach route. No Supabase query, production row access, migration, policy change, provider activation, or deployment was performed.
