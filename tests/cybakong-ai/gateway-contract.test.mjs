import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const gateway = await readFile(new URL("../../lib/cybakong-ai/coach-gateway.ts", import.meta.url), "utf8");
const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");

test("shared gateway sanitises input before executing the selected adapter", () => {
  assert.ok(gateway.indexOf("prepareCoachInput(input)") < gateway.indexOf("adapter.execute(safeInput)"));
});

test("paid adapters fail closed before execution", () => {
  const guard = gateway.indexOf("if (adapter.charged)");
  const execute = gateway.indexOf("adapter.execute(safeInput)");
  assert.ok(guard >= 0 && guard < execute);
  assert.match(gateway, /CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED/);
});

test("gateway reports engine and billing state from the selected adapter", () => {
  assert.match(gateway, /engine: adapter.id/);
  assert.match(gateway, /charged: adapter.charged/);
});

test("all six released capabilities explicitly use the offline adapter", () => {
  for (const capability of ["ask", "threat", "personal", "learn", "incident", "language"]) {
    assert.match(route, new RegExp(`^${capability}: \\{ adapter: offlineCoachAdapter`, "m"));
  }
  assert.doesNotMatch(route, /image:/);
});

test("public route remains production-disabled and preview-allowlisted", () => {
  assert.match(route, /VERCEL_ENV === "production"/);
  assert.match(route, /CYBAKONG_AI_PREVIEW_USER_IDS/);
  assert.match(route, /requirePublicCybaKongUser/);
});
