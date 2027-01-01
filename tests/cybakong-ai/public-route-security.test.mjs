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
    assert.match(source, /requirePublicCybaKongUser/);
    assert.match(source, /CYBAKONG_AI_PREVIEW_USER_IDS/);
    assert.match(source, /VERCEL_ENV === "production"/);
    assert.match(source, /Cache-Control.*private, no-store/);
  }
  assert.match(auth, /supabase\\.auth\\.getUser\\(\\)/);
  assert.match(auth, /user\\.app_metadata\\?\\.app_origin !== "cybakong"/);
  assert.doesNotMatch(auth, /cookies\\(/i);
  assert.doesNotMatch(auth, /getUser\\(userId/);
});

test("public Coach route bounds actual streamed request bytes before JSON parsing", () => {
  assert.match(coach, /MAX_REQUEST_BODY_BYTES = 12_288/);
  assert.match(coach, /reader\\.read\\(\\)/);
  assert.match(coach, /totalBytes > maximumBytes/);
  assert.match(coach, /JSON\\.parse\\(rawBody\\)/);
  assert.match(coach, /requests\\.size > 2000/);
});

test("metered gateway route bounds request bytes and rejects non-object payloads", () => {
  assert.match(gateway, /MAX_REQUEST_BODY_BYTES = 12_288/);
  assert.match(gateway, /readBoundedRequestText\\(request, MAX_REQUEST_BODY_BYTES\\)/);
  assert.match(gateway, /CYBAKONG_AI_REQUEST_TOO_LARGE/);
  assert.match(gateway, /!Array\\.isArray\\(body\\)/);
  assert.match(gateway, /CYBAKONG_AI_GATEWAY_PREVIEW_ENABLED !== "true"/);
});

test("provider adapter is not reachable through the public offline Coach adapter", () => {
  assert.match(adapter, /adapter\\.charged/);
  assert.match(adapter, /CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED/);
  assert.match(coach, /runCoachGateway/);
  assert.doesNotMatch(coach, /executeMeteredCoachProvider/);
});
