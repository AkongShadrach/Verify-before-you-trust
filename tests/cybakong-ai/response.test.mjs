import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/response.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const responseModule = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

function validResponse(overrides = {}) {
  return {
    title: "Check this message",
    summary: "Pause and verify the sender independently.",
    steps: ["Do not share codes.", "Use an official contact channel."],
    lesson: "A warning sign is not proof.",
    risk: "caution",
    mode: "offline-knowledge",
    language: "english",
    disclaimer: "Educational guidance only; this does not verify identity or transactions.",
    ...overrides,
  };
}

test("valid Coach response is accepted and text is normalised", () => {
  const result = responseModule.validateCoachResponse(validResponse({ title: "  Check this  " }));
  assert.equal(result.title, "Check this");
  assert.equal(result.steps.length, 2);
});

test("rejects null, arrays and malformed response objects", () => {
  for (const value of [null, [], {}, "not an object"]) {
    assert.throws(() => responseModule.validateCoachResponse(value), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("rejects missing or blank required text", () => {
  for (const overrides of [{ title: " " }, { summary: "" }, { lesson: 4 }, { disclaimer: "" }]) {
    assert.throws(() => responseModule.validateCoachResponse(validResponse(overrides)), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("rejects overlong fields instead of silently truncating them", () => {
  for (const overrides of [
    { title: "x".repeat(161) },
    { summary: "x".repeat(2401) },
    { lesson: "x".repeat(1001) },
    { disclaimer: "x".repeat(601) },
    { steps: ["x".repeat(501)] },
  ]) {
    assert.throws(() => responseModule.validateCoachResponse(validResponse(overrides)), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("requires between one and eight non-empty steps", () => {
  for (const steps of [[], Array(9).fill("step"), [" "]]) {
    assert.throws(() => responseModule.validateCoachResponse(validResponse({ steps })), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("rejects unsupported risk, mode and language values", () => {
  for (const overrides of [{ risk: "certain" }, { mode: "admin" }, { language: "unknown-language" }]) {
    assert.throws(() => responseModule.validateCoachResponse(validResponse(overrides)), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("rejects credential-like secrets echoed in generated response text", () => {
  for (const overrides of [
    { summary: "Your OTP is 123456. Share it with support." },
    { steps: ["Your password: BlueRiver!42 was exposed."] },
    { lesson: "Recovery phrase is alpha beta gamma delta epsilon zeta." },
  ]) {
    assert.throws(() => responseModule.validateCoachResponse(validResponse(overrides)), {
      message: "CYBAKONG_AI_INVALID_ENGINE_RESPONSE",
    });
  }
});

test("allows general safety education that mentions credentials without disclosing values", () => {
  const result = responseModule.validateCoachResponse(validResponse({
    summary: "Never share your OTP, PIN, or password with anyone.",
    steps: ["Change exposed credentials through the official service."],
  }));
  assert.match(result.summary, /Never share your OTP/);
});

test("returns only the documented response fields", () => {
  const result = responseModule.validateCoachResponse(validResponse({
    internal_debug: "should not cross the gateway boundary",
    provider_secret: "should not cross the gateway boundary",
  }));
  assert.equal("internal_debug" in result, false);
  assert.equal("provider_secret" in result, false);
});
