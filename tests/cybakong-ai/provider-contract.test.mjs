import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const provider = await readFile(new URL("../../lib/cybakong-ai/metered-provider.ts", import.meta.url), "utf8");
const gateway = await readFile(new URL("../../lib/cybakong-ai/coach-gateway.ts", import.meta.url), "utf8");
const types = await readFile(new URL("../../lib/cybakong-ai/offline-coach.ts", import.meta.url), "utf8");

test("live provider is disabled unless an explicit server flag is enabled", () => {
  assert.match(provider, /CYBAKONG_AI_LIVE_PROVIDER_ENABLED !== "true"/);
  assert.match(provider, /OPENAI_API_KEY/);
  assert.match(provider, /CYBAKONG_AI_MODEL/);
});

test("provider execution reserves usage before invoking the provider", () => {
  assert.ok(provider.indexOf("reserveCybaKongAiCoachUse(userId)") < provider.indexOf('fetch("https://api.openai.com/v1/chat/completions"'));
});

test("provider requests use redacted and explicitly untrusted user content", () => {
  assert.match(provider, /prepareCoachInput\(input\)/);
  assert.match(provider, /wrapAsUntrustedContent\(safeInput\.message\)/);
});

test("known token usage is finalized before response parsing", () => {
  assert.ok(provider.indexOf("finalizeCybaKongAiCoachUse(reservation, tokens)") < provider.indexOf("parseCoachResponse(content, safeInput.language)"));
});

test("uncertain outcomes are retained rather than released", () => {
  assert.match(provider, /recordCybaKongAiProviderOutcome\(reservation, "unknown"/);
  assert.match(provider, /if \(!providerInvoked\)/);
  assert.match(provider, /releaseCybaKongAiCoachUse\(reservation\)/);
});

test("live and offline response modes are distinguishable", () => {
  assert.match(provider, /mode: "live-ai"/);
  assert.match(types, /"offline-knowledge" \| "live-ai"/);
});

test("the public Coach route does not activate the live provider", () => {
  assert.doesNotMatch(gateway, /executeMeteredCoachProvider/);
});
