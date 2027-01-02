import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const provider = await readFile(new URL("../../lib/cybakong-ai/learning-context-provider.ts", import.meta.url), "utf8");
const auth = await readFile(new URL("../../lib/cybakong-ai/auth.ts", import.meta.url), "utf8");
const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const serverLoader = await readFile(new URL("../../lib/cybakong-ai/server-learning-context.ts", import.meta.url), "utf8");

test("learning provider accepts an authenticated UID and passes it to every source", () => {
  assert.match(provider, /loadCoachLearningContext\(\s*authenticatedUserId: string/);
  assert.match(provider, /source\.getOwnedSummary\(authenticatedUserId\)/);
  assert.match(provider, /requirePublicCybaKongUser\(\)/);
  assert.match(auth, /user\.app_metadata\?\.app_origin !== "cybakong"/);
});

test("provider fails closed for invalid identities, missing sources, and source failures", () => {
  assert.match(provider, /authenticatedUserId\.trim\(\)\.length < 8/);
  assert.match(provider, /sources\.length === 0/);
  assert.match(provider, /sources\.length > 4/);
  assert.match(provider, /catch \{/);
  assert.match(provider, /status: "unavailable"/);
});

test("provider requires each source to apply an ownership filter in its query", () => {
  assert.match(provider, /\.eq\("user_id", authenticatedUserId\)/);
  assert.match(provider, /Do not fetch a shared table and filter afterwards/);
  assert.match(provider, /never accept a UID from request JSON/);
});

test("provider merges only normalised allowlisted summaries and rejects collisions", () => {
  assert.match(provider, /normaliseCoachLearningContext\(merged\)/);
  assert.match(provider, /hasOwnProperty\.call\(merged, key\)/);
  assert.match(provider, /Conflicting learning source signal/);
  assert.match(provider, /Promise\.all/);
});

test("public Coach route uses only the verified identity for optional, development-only context", async () => {
  assert.ok(route.includes("loadDevelopmentCoachLearningContext(user.id)"));
  assert.doesNotMatch(route, /record\.context|record\.learningHistory|record\.profile/);
  assert.ok(route.includes("validateCoachRequest(body)"));
  assert.ok(serverLoader.includes('CYBAKONG_AI_LEARNING_CONTEXT_ENABLED !== "true"'));
  assert.ok(serverLoader.includes('process.env.VERCEL_ENV === "production"'));
  const requestValidator = await readFile(new URL("../../lib/cybakong-ai/coach-request.ts", import.meta.url), "utf8");
  assert.ok(requestValidator.includes('new Set(["capability", "language", "message", "conversationHistory"])'));
});
