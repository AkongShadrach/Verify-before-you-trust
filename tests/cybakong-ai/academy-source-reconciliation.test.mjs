import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const lesson = await readFile(
  new URL("../../lib/academy/lesson-content/protect-personal-information.ts", import.meta.url),
  "utf8",
);

test("sensitive-information lesson recognises BVN as a protected financial identifier", () => {
  assert.match(lesson, /Financial identity identifiers: BVN and similar bank-issued identifiers/);
  assert.match(lesson, /They are not passwords or OTPs/);
  assert.match(lesson, /legitimate, verified process requires them/);
});
