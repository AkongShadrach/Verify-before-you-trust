export type LessonCalloutTone = "warning" | "principle" | "takeaway";

export type LessonContentBlock =
  | { type: "lead" | "paragraph" | "heading"; text: string }
  | { type: "bullet-list"; title?: string; items: string[] }
  | { type: "callout"; tone: LessonCalloutTone; title: string; body: string }
  | { type: "scenario"; title: string; setting: string; situation: string; evidence: string[]; decision: string; consequence: string; response: string }
  | { type: "steps"; title: string; items: string[] }
  | { type: "professional-insight"; title: string; body: string }
  | { type: "practical-action"; title: string; items: string[] };

export type LessonKnowledgeCheckQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

export type AcademyLessonContent = {
  lessonId: string;
  version: string;
  estimatedMinutes: number;
  contentStatus: "draft" | "technical-review" | "educational-review" | "approved" | "published";
  blocks: LessonContentBlock[];
  knowledgeCheck: LessonKnowledgeCheckQuestion[];
};

export type AcademyLessonContentRecord = Record<string, AcademyLessonContent>;
