import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const provider = await readFile(new URL("../../lib/cybakong-ai/metered-provider.ts", import.meta.url), "utf8");
const lifecycle = await readFile(new URL("../../lib/cybakong-ai/metered-lifecycle.ts", import.meta.url), "utf8");
const gateway = await readFile(new URL("../../lib/cybakong-ai/coach-gateway.ts", import.meta.url), "utf8");
const types = await readFile(new URL("../../lib/cybakong-ai/offline-coach.ts", import.meta.url), "utf8");

test("live provider is disabled unless an explicit server flag is enabled", () => {
  assert.match(provider, /CYBAKONG_AI_LIVE_PROVIDER_ENABLED !== "true"/);
  assert.match(provider, /OPENAI_API_KEY/);
  assert.match(provider, /CYBAKONG_AI_MODEL/);
});

test("provider lifecycle reserves before invoking and finalizes successful usage", () => {
  assert.ok(lifecycle.indexOf("dependencies.reserve()") < lifecycle.indexOf("dependencies.invoke(reservation)"));
  assert.ok(lifecycle.indexOf("dependencies.invoke(reservation)") < lifecycle.indexOf("dependencies.finalize(reservation, execution.usage)"));
});

test("provider requests use redacted and explicitly untrusted user content", () => {
  assert.match(provider, /prepareCoachInput\(input\)/);
  assert.match(provider, /wrapAsUntrustedContent\(safeInput\.message\)/);
});

test("ambiguous provider outcomes are recorded and never released", () => {
  assert.match(lifecycle, /confirmedUsage === undefined \? "unknown" : "succeeded"/);
  assert.match(lifecycle, /if \(!providerInvoked\)/);
  assert.match(lifecycle, /dependencies\.release\(reservation\)/);
});

test("provider response mode is distinct from offline knowledge mode", () => {
  assert.match(provider, /mode: "live-ai"/);
  assert.match(types, /"offline-knowledge" \| "live-ai"/);
});

test("the public Coach route does not activate the live provider", () => {
  assert.doesNotMatch(gateway, /executeMeteredCoachProvider/);
});
