export * from "./types";
export * from "./curriculum";
export { ACADEMY_LESSON_CONTENT } from "./lesson-content/devices";
export { SIM_LESSON_CONTENT } from "./lesson-content/sim";
import { ACADEMY_LESSON_CONTENT } from "./lesson-content/devices";
import { SIM_LESSON_CONTENT } from "./lesson-content/sim";

export function getAcademyLessonContent(lessonId: string) {
  return ACADEMY_LESSON_CONTENT[lessonId] ?? SIM_LESSON_CONTENT[lessonId];
}
