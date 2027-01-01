import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/execution-control.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const url = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const { withCoachExecutionDeadline, CoachExecutionTimeoutError } = await import(url);

test("returns successful Coach work and clears the deadline", async () => {
  assert.equal(await withCoachExecutionDeadline(async () => "done", { timeoutMs: 100 }), "done");
});

test("aborts a stalled operation when its execution deadline expires", async () => {
  let observedAbort = false;
  await assert.rejects(
    withCoachExecutionDeadline((signal) => new Promise((resolve) => {
      signal.addEventListener("abort", () => { observedAbort = true; }, { once: true });
    }), { timeoutMs: 10 }),
    CoachExecutionTimeoutError,
  );
  assert.equal(observedAbort, true);
});

test("propagates caller cancellation and does not start already-cancelled work", async () => {
  const controller = new AbortController();
  controller.abort();
  let started = false;
  await assert.rejects(
    withCoachExecutionDeadline(async () => { started = true; return "no"; }, { parentSignal: controller.signal }),
    /CYBAKONG_AI_EXECUTION_ABORTED/,
  );
  assert.equal(started, false);
});

test("rejects invalid execution deadlines", async () => {
  await assert.rejects(withCoachExecutionDeadline(async () => "x", { timeoutMs: 0 }), /INVALID_CONFIG/);
});


test("propagates cancellation that arrives after Coach execution has started", async () => {
  const controller = new AbortController();
  let started = false;
  let observedAbort = false;
  const execution = withCoachExecutionDeadline((signal) => new Promise((resolve) => {
    started = true;
    signal.addEventListener("abort", () => {
      observedAbort = true;
      resolve("aborted");
    }, { once: true });
  }), { timeoutMs: 1_000, parentSignal: controller.signal });

  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(started, true);
  controller.abort();
  await assert.rejects(execution, /CYBAKONG_AI_EXECUTION_ABORTED/);
  assert.equal(observedAbort, true);
});
