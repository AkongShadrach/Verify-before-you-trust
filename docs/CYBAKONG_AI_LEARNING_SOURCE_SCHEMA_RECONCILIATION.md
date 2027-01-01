# CybaKong AI learning-source schema reconciliation

**Status:** schema metadata reviewed; learner-data execution remains disabled.

## Scope and evidence

This review compared the four source adapters with the existing public CybaKong database schema. The production inspection was limited to table/column metadata through the Supabase schema listing. No production rows were queried, exported, or changed.

The isolated `CYBAKONG_AI_GATEWAY_DEV` project currently contains only the AI usage and reservation tables. It does not contain the four public learner-progress tables. The development loader therefore correctly remains unavailable unless its explicit feature flag and dedicated development credentials are configured; it must not fall back to production.

## Verified source contracts

| Source | Existing table | Adapter-selected fields | Ownership / scope filter | Result |
|---|---|---|---|---|
| Academy | `cybakong_public_lesson_progress` | `lesson_id,module_slug,status` | `user_id = verified UID` | Completed module count only |
| Assessment | `cybakong_public_assessment_attempts` | `status,score_percent,submitted_at` | `user_id = verified UID`, `status = submitted` | Latest score, normalised to a performance band |
| Simulations | `cybakong_public_simulation_attempts` | `id,status,completed_at` | `user_id = verified UID`, `status = completed` | Completed attempt count only |
| Personal Clinic | `cybakong_public_clinic_assessments` | `assessment_type,risk_level,completed_at` | `user_id = verified UID`, `assessment_type = personal` | Latest personal risk band only |

All four tables exist in the inspected schema and have RLS enabled. Their ownership key is the UUID `user_id`. The selected columns exist with compatible types. In particular, assessment `score_percent` is PostgreSQL `numeric`; the adapter validates a finite number in the 0–100 range.

## Explicit exclusions

- Do not read assessment answer-detail rows, selected options, correct-option snapshots, or question content.
- Do not read simulation answers, choices, scenario content, or scoring detail.
- Do not read Clinic `answers`, organisation names/types, respondent roles, domain scores, strengths, improvement areas, or recommendations.
- Do not query any learner rows as part of schema reconciliation.
- Do not enable a production-backed service-role client or point the development loader at production.
- Do not create duplicate learner tables in the AI development project merely to mirror production.

## Release gate

The development loader is intentionally pinned to project `thoewxsbkefcrrczqtua` and requires both `CYBAKONG_AI_LEARNING_CONTEXT_ENABLED=true` and dedicated `CYBAKONG_AI_SUPABASE_URL` / `CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY` values. The production guard and exact project-host check remain mandatory.

Because the isolated development project does not contain the learner source tables, real learner-context queries cannot be enabled there yet. Keep the feature flag off. Next work should strengthen adapter tests with synthetic fixtures and retain the fail-closed behavior. Any future access to production learner records requires separate explicit approval and a reviewed least-privilege access design.
