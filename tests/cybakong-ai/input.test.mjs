import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/input.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ES2022,
  },
}).outputText;
const inputModule = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("prepareCoachInput preserves the selected capability and trims ordinary input", () => {
  const result = inputModule.prepareCoachInput({
    capability: "ask",
    message: "  Is this message suspicious?  ",
    language: "english",
  });
  assert.equal(result.capability, "ask");
  assert.equal(result.message, "Is this message suspicious?");
  assert.equal(result.language, "english");
});

test("prepareCoachInput redacts submitted OTPs and PINs", () => {
  const result = inputModule.prepareCoachInput({
    capability: "threat",
    message: "The OTP is 123456 and my PIN: 9876. Is this safe?",
  });
  assert.doesNotMatch(result.message, /123456|9876/);
  assert.match(result.message, /REDACTED/);
});

test("prepareCoachInput redacts recovery phrases and private keys", () => {
  const result = inputModule.prepareCoachInput({
    capability: "incident",
    message: "My recovery phrase is alpha beta gamma delta epsilon zeta. Help me.",
  });
  assert.doesNotMatch(result.message, /alpha beta gamma delta epsilon zeta/);
  assert.match(result.message, /REDACTED/);
});

test("prepareCoachInput rejects non-string and too-short content", () => {
  assert.throws(() => inputModule.prepareCoachInput({ capability: "ask", message: 42 }), {
    message: "CYBAKONG_AI_INVALID_INPUT",
  });
  assert.throws(() => inputModule.prepareCoachInput({ capability: "ask", message: "ok" }), {
    message: "CYBAKONG_AI_INPUT_TOO_SHORT",
  });
});

test("prepareCoachInput rejects content above the Coach limit", () => {
  assert.throws(() => inputModule.prepareCoachInput({
    capability: "ask",
    message: "x".repeat(3001),
  }), { message: "CYBAKONG_AI_INPUT_TOO_LONG" });
});
