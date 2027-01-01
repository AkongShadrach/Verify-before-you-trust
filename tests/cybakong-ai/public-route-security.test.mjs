import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const gateway = await readFile(new URL("app/api/cybakong/ai/gateway/route.ts", root), "utf8");
const coach = await readFile(new URL("app/api/cybakong/ai/coach/route.ts", root), "utf8");
const auth = await readFile(new URL("lib/cybakong-ai/auth.ts", root), "utf8");
const adapter = await readFile(new URL("lib/cybakong-ai/coach-gateway.ts", root), "utf8");

test("both AI routes enforce public CybaKong authentication and preview allowlisting", () => {
  for (const source of [gateway, coach]) {
    assert.ok(source.includes("requirePublicCybaKongUser"));
    assert.ok(source.includes("CYBAKONG_AI_PREVIEW_USER_IDS"));
    assert.ok(source.includes('VERCEL_ENV === "production"'));
    assert.ok(source.includes('"Cache-Control": "private, no-store"'));
  }
  assert.ok(auth.includes("supabase.auth.getUser()"));
  assert.ok(auth.includes('user.app_metadata?.app_origin !== "cybakong"'));
  assert.ok(!auth.includes("cookies("));
  assert.ok(!auth.includes("getUser(userId"));
});

test("public Coach route bounds actual streamed request bytes before JSON parsing", () => {
  assert.ok(coach.includes("MAX_REQUEST_BODY_BYTES = 12_288"));
  assert.ok(coach.includes("reader.read()"));
  assert.ok(coach.includes("totalBytes > maximumBytes"));
  assert.ok(coach.includes("JSON.parse(rawBody)"));
  assert.ok(coach.includes("requests.size > 2000"));
});

test("metered gateway route bounds request bytes and rejects non-object payloads", () => {
  assert.ok(gateway.includes("MAX_REQUEST_BODY_BYTES = 12_288"));
  assert.ok(gateway.includes("readBoundedRequestText(request, MAX_REQUEST_BODY_BYTES)"));
  assert.ok(gateway.includes("CYBAKONG_AI_REQUEST_TOO_LARGE"));
  assert.ok(gateway.includes("!Array.isArray(body)"));
  assert.ok(gateway.includes('CYBAKONG_AI_GATEWAY_PREVIEW_ENABLED !== "true"'));
});

test("provider adapter is not reachable through the public offline Coach adapter", () => {
  assert.ok(adapter.includes("adapter.charged"));
  assert.ok(adapter.includes("CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED"));
  assert.ok(coach.includes("runCoachGateway"));
  assert.ok(!coach.includes("executeMeteredCoachProvider"));
});
