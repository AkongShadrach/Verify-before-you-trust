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

const passwordLesson = await readFile(
  new URL("../../lib/academy/lesson-content/password-security.ts", import.meta.url),
  "utf8",
);

test("password security lesson distinguishes password spraying from credential stuffing", () => {
  assert.match(passwordLesson, /Password spraying is a different attack pattern/);
  assert.match(passwordLesson, /tries them against many different accounts/);
  assert.match(passwordLesson, /CT-A02-M03-L03-Q05/);
});


const deviceLessons = await readFile(
  new URL("../../lib/academy/lesson-content/devices.ts", import.meta.url),
  "utf8",
);

test("Module 21 has one canonical lesson record per lesson ID and retains lost-device safeguards", () => {
  for (let number = 1; number <= 6; number += 1) {
    const id = "CT-A06-M21-L0" + number;
    assert.equal(deviceLessons.split('"' + id + '": {').length - 1, 1, id + " must have exactly one canonical record");
    for (let question = 1; question <= 4; question += 1) {
      const questionId = id + "-Q0" + question;
      assert.equal(deviceLessons.split('id: "' + questionId + '"').length - 1, 1, questionId + " must exist exactly once");
    }
  }

  assert.match(deviceLessons, /confronting a suspected thief|do not confront anyone/i);
  assert.match(deviceLessons, /Contact your mobile operator to suspend or replace the SIM/i);
  assert.match(deviceLessons, /Contact your bank or payment provider/i);
  assert.match(deviceLessons, /remote-lock or lost-device feature attempts to secure the device/i);
  assert.match(deviceLessons, /may remove local information, but it can also make later recovery or evidence collection harder/i);
  assert.match(deviceLessons, /never disclose your password or authentication code/i);
  assert.match(deviceLessons, /do not assume that every missing device has been accessed/i);
});

test("the shadowed Module 21 registry is no longer part of the Academy resolver", async () => {
  const resolver = await readFile(
    new URL("../../lib/academy/index.ts", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(resolver, /LOST_DEVICE_LESSON_CONTENT|lost-devices/);
});
