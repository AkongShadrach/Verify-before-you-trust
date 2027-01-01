import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/server-learning-context.ts", import.meta.url), "utf8");
const supabaseStub = `
export function createClient(...args) {
  globalThis.__cybakongCreateClientCalls = [...(globalThis.__cybakongCreateClientCalls ?? []), args];
  return { __client: true };
}
`;
const sourcesStub = `
export function createCybaKongLearningContextLoader(clients) {
  globalThis.__cybakongLoaderClient = clients;
  return async (uid) => {
    globalThis.__cybakongLoaderUid = uid;
    return { status: "available", context: {
      version: "learning-summary-v1",
      status: "available",
      signals: { source: "server-owned-summary", learningCompletedCount: 3 }
    }};
  };
}
`;
const supabaseUrl = "data:text/javascript;base64," + Buffer.from(supabaseStub).toString("base64");
const sourcesUrl = "data:text/javascript;base64," + Buffer.from(sourcesStub).toString("base64");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText
  .replace('from "@supabase/supabase-js"', 'from "' + supabaseUrl + '"')
  .replace('from "./learning-context-sources"', 'from "' + sourcesUrl + '"');
const moduleUrl = "data:text/javascript;base64," + Buffer.from(compiled).toString("base64");
const { loadDevelopmentCoachLearningContext } = await import(moduleUrl);

const envKeys = [
  "VERCEL_ENV",
  "CYBAKONG_AI_LEARNING_CONTEXT_ENABLED",
  "CYBAKONG_AI_SUPABASE_URL",
  "CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY",
];
function setEnv(values) {
  for (const key of envKeys) {
    if (Object.prototype.hasOwnProperty.call(values, key)) process.env[key] = values[key];
    else delete process.env[key];
  }
}
const unavailable = {
  status: "unavailable",
  context: { version: "learning-summary-v1", status: "unavailable", signals: null },
};

test("development learner loader fails closed in production", async () => {
  setEnv({
    VERCEL_ENV: "production",
    CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "true",
    CYBAKONG_AI_SUPABASE_URL: "https://thoewxsbkefcrrczqtua.supabase.co",
    CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY: "test-only-key",
  });
  globalThis.__cybakongCreateClientCalls = [];
  assert.deepEqual(await loadDevelopmentCoachLearningContext("verified-user-123"), unavailable);
  assert.equal(globalThis.__cybakongCreateClientCalls.length, 0);
});

test("development learner loader fails closed unless explicitly enabled and configured", async () => {
  setEnv({ VERCEL_ENV: "preview", CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "false" });
  globalThis.__cybakongCreateClientCalls = [];
  assert.deepEqual(await loadDevelopmentCoachLearningContext("verified-user-123"), unavailable);
  setEnv({ VERCEL_ENV: "preview", CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "true" });
  assert.deepEqual(await loadDevelopmentCoachLearningContext("verified-user-123"), unavailable);
  assert.equal(globalThis.__cybakongCreateClientCalls.length, 0);
});

test("development learner loader rejects any Supabase project other than the pinned dev project", async () => {
  setEnv({
    VERCEL_ENV: "preview",
    CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "true",
    CYBAKONG_AI_SUPABASE_URL: "https://uydfbmcfxwtjotxlmlqf.supabase.co",
    CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY: "test-only-key",
  });
  globalThis.__cybakongCreateClientCalls = [];
  assert.deepEqual(await loadDevelopmentCoachLearningContext("verified-user-123"), unavailable);
  assert.equal(globalThis.__cybakongCreateClientCalls.length, 0);
});

test("development loader rejects URLs with credentials, paths, queries or fragments", async () => {
  for (const url of [
    "https://user:pass@thoewxsbkefcrrczqtua.supabase.co",
    "https://thoewxsbkefcrrczqtua.supabase.co/unexpected",
    "https://thoewxsbkefcrrczqtua.supabase.co?redirect=example",
    "https://thoewxsbkefcrrczqtua.supabase.co#fragment",
  ]) {
    setEnv({
      VERCEL_ENV: "preview",
      CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "true",
      CYBAKONG_AI_SUPABASE_URL: url,
      CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY: "test-only-key",
    });
    globalThis.__cybakongCreateClientCalls = [];
    assert.deepEqual(await loadDevelopmentCoachLearningContext("verified-user-123"), unavailable);
    assert.equal(globalThis.__cybakongCreateClientCalls.length, 0);
  }
});

test("configured development loader uses only the verified UID and dedicated dev credentials", async () => {
  setEnv({
    VERCEL_ENV: "preview",
    CYBAKONG_AI_LEARNING_CONTEXT_ENABLED: "true",
    CYBAKONG_AI_SUPABASE_URL: "https://thoewxsbkefcrrczqtua.supabase.co",
    CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY: "test-only-key",
  });
  globalThis.__cybakongCreateClientCalls = [];
  const result = await loadDevelopmentCoachLearningContext("verified-user-123");
  assert.equal(result.status, "available");
  assert.equal(globalThis.__cybakongCreateClientCalls.length, 1);
  assert.equal(globalThis.__cybakongCreateClientCalls[0][0], process.env.CYBAKONG_AI_SUPABASE_URL);
  assert.equal(globalThis.__cybakongLoaderUid, "verified-user-123");
  assert.equal(globalThis.__cybakongCreateClientCalls[0][2].auth.persistSession, false);
});
