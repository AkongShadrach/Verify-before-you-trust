# CybaKong AI Coach Usage Reconciliation Runbook

Status: operational design draft. This is not an automated worker and does not authorise production database changes.

## Purpose

Protect monthly AI Coach allowances when an OpenAI request may have been processed but the application cannot confirm that its usage reservation was finalized.

The reservation ledger is deliberately conservative:
- `pending`: the provider call has not yet been recorded as attempted; it is releasable only after a confirmed pre-provider failure.
- `succeeded`: the provider returned a successful response; the reservation must be consumed, never released.
- `unknown`: a timeout, transport error, invalid response, or other ambiguous outcome occurred; keep the reservation held pending investigation.
- `not_invoked`: the application confirmed the provider was never invoked and safely released the reservation.

## Evidence rules

1. A provider request ID is a correlation value for support and log investigation. It is not an idempotency key and does not guarantee that the response can be retrieved.
2. The client request ID sent by the application is also a correlation aid, not proof that a provider request was or was not processed.
3. A timeout or lost response is not evidence that the provider did not process the request.
4. Never release an `unknown` reservation merely because it is old or its `expires_at` timestamp has passed.
5. Never invent token counts. Only record actual token usage when supported by a provider response or authoritative provider usage record.
6. Do not expose reservation IDs, provider request IDs, user IDs, or operational logs to public clients.

## Operator workflow

For each reservation in `pending` reconciliation:

1. Use the reservation ID and provider request ID (if present) to correlate the Vercel application log and provider-side support/usage evidence.
2. If a successful provider response and actual token counts are durably recorded on the reservation (`provider_outcome = 'succeeded'`), use the service-role-only `reconcile_cybakong_ai_coach_succeeded` RPC. It reads the stored token counts/model, consumes the reservation atomically, and increments monthly `used_count` exactly once. If success is confirmed externally but not durably recorded, first record the evidence through the restricted provider-outcome operation; never invent token counts.
3. If authoritative evidence confirms the provider was never invoked, release the reservation using the release RPC. The RPC must refuse release when the recorded provider outcome is `succeeded` or `unknown`.
4. If the evidence is inconclusive, leave the reservation held and escalate for manual review. Do not grant a replacement request by releasing quota.
5. Record the investigation outcome in the approved internal incident/ticket system. Do not put message content, secrets, OTPs, passwords, or personal data in reconciliation notes.

## Required verification after any manual resolution

- Confirm the reservation's final status and provider outcome.
- Confirm the monthly usage counter changed exactly once for a consumed reservation and did not change for a released reservation.
- Confirm repeated finalization is idempotent.
- Confirm a second release attempt is idempotent.
- Confirm an unknown or succeeded reservation cannot be released.
- Confirm public/anonymous/authenticated clients cannot execute the usage RPCs or read the ledger tables.

## Known limitations / release blockers

- There is no scheduled reconciliation worker or operator dashboard yet. The SQL draft now includes a service-role-only, idempotent RPC for reconciling durably recorded `succeeded` outcomes; it is not yet a deployed operator interface.
- The current provider request ID cannot by itself establish final token usage or prove non-invocation.
- If recording the provider outcome itself fails, the reservation may remain in its initial `pending` state. Application logs then become an investigation aid, but not a durable source of truth.
- The SQL file is a design draft, not a Supabase migration. It has not been applied to any database.
- The connected production database must not be used for migration validation. Create and validate an isolated non-production Supabase project before enabling functional tests.
- Before pilot release, build an audited operator workflow around the service-role-only reconciliation RPC and test reservation/finalization/release concurrency and failure paths.

## Pilot safety position

Keep the Gateway preview-only. Do not enable the AI Coach in production until migration review, isolated database testing, reconciliation operations, durable logging, rate-limit design, and end-to-end tests have passed.