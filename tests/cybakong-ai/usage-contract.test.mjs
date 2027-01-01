import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const usage = await readFile(new URL("../../lib/cybakong-ai/usage.ts", import.meta.url), "utf8");
const gateway = await readFile(new URL("../../lib/cybakong-ai/coach-gateway.ts", import.meta.url), "utf8");
const migration = await readFile(
  new URL("../../supabase/migrations/20261230220000_cybakong_ai_coach_usage_reservations.sql", import.meta.url),
  "utf8",
);

test("usage reservation resolves premium entitlement on the server", () => {
  assert.match(usage, /hasPublicCybaKongPremium\(entitlementClient, userId\)/);
  assert.match(usage, /reserve_cybakong_ai_coach_usage/);
  assert.match(usage, /createUsageAdminClient/);
});

test("gateway fails closed for chargeable adapters", () => {
  assert.match(gateway, /if \(adapter\.charged\)/);
  assert.match(gateway, /CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED/);
});

test("ambiguous provider outcomes are recorded for reconciliation", () => {
  assert.match(usage, /outcome: "succeeded" \| "unknown"/);
  assert.match(migration, /provider_outcome in \('pending', 'not_invoked', 'succeeded', 'unknown'\)/);
  assert.match(migration, /reconcile_cybakong_ai_coach_succeeded/);
});

test("usage release is restricted to requests where the provider was not invoked", () => {
  assert.match(migration, /Only release when the provider was never invoked/);
  assert.match(migration, /if v_reservation\.provider_outcome <> 'pending' then/);
  assert.match(migration, /'requires_reconciliation', true/);
});

test("monthly reservations are atomic and protected from direct public access", () => {
  assert.match(migration, /pg_advisory_xact_lock/);
  assert.match(migration, /enable row level security/);
  assert.match(migration, /revoke all on public\.cybakong_ai_coach_reservations from anon, authenticated/);
});
