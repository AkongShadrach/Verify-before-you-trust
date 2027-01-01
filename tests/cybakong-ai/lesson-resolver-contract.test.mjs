import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const resolver = await readFile(new URL("../../lib/cybakong-ai/lesson-resolver.ts", import.meta.url), "utf8");
const coachPage = await readFile(new URL("../../app/cybakong/ai-coach/page.tsx", import.meta.url), "utf8");
const coachRoute = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const academyIndex = await readFile(new URL("../../lib/academy/index.ts", import.meta.url), "utf8");

test("natural WhatsApp hijack wording resolves to the account-compromise lesson", () => {
  for (const phrase of [
    "whatsapp is hijacked",
    "whatsapp was hijacked",
    "whatsapp hijacked",
    "whatsapp is hacked",
    "whatsapp was hacked",
  ]) assert.ok(resolver.includes(`"${phrase}"`), `missing phrase mapping: ${phrase}`);
  assert.match(resolver, /lessonId:\s*"CT-A08-M30-L01"/);
});

test("all mapped lessons are validated against Academy lesson and content registries", () => {
  assert.match(resolver, /getAcademyLesson\(match\.lessonId\)/);
  assert.match(resolver, /getAcademyLessonContent\(match\.lessonId\)/);
  assert.match(resolver, /if \(!resolved \|\| !resolved\.lesson\.title\) return null/);
  assert.match(resolver, /if \(!content\) return null/);
  assert.match(academyIndex, /export function getAcademyLessonContent/);
  assert.match(academyIndex, /export \* from "\.\/curriculum"/);
});

test("Coach API attaches only the deterministic server-side lesson recommendation", () => {
  assert.match(coachRoute, /lessonRecommendation:\s*resolveCoachLesson\(message\)/);
  assert.match(coachRoute, /import \{ resolveCoachLesson \} from "@\/lib\/cybakong-ai\/lesson-resolver"/);
  assert.doesNotMatch(coachRoute, /lessonRecommendation:\s*.*request\.json/);
});

test("Coach UI validates and renders only an internal CybaKong lesson route", () => {
  assert.match(coachPage, /function isLessonRecommendation\(value: unknown\)/);
  assert.match(coachPage, /item\.href === `\/cybakong\/academy\/\$\{item\.moduleSlug\}\/lessons\/\$\{item\.lessonId\}`/);
  assert.match(coachPage, /href=\{result\.lessonRecommendation\.href\}/);
  assert.match(coachPage, /Continue learning this exact topic/);
});
