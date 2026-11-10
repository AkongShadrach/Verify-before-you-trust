export type AcademyContentStatus =
  | "existing"
  | "expand"
  | "new"
  | "recovery-required"
  | "draft"
  | "technical-review"
  | "educational-review"
  | "revision-required"
  | "approved"
  | "published";

export type AcademyAssignmentType = "primary" | "supporting" | "unassigned";

export type AcademyLesson = {
  id: string;
  sequence: number;
  title: string | null;
  contentStatus: AcademyContentStatus;
  assignmentType: AcademyAssignmentType;
  primaryArticleSlug?: string;
  supportingArticleSlugs: string[];
};

export type AcademyModule = {
  id: string;
  number: string;
  pathId: string;
  slug: string;
  title: string;
  description: string;
  legacySlugs: string[];
  lessons: AcademyLesson[];
};

export type AcademyPath = {
  id: string;
  code: string;
  sequence: number;
  title: string;
  description: string;
  moduleNumbers: string[];
};

export type AcademyCurriculumSummary = {
  paths: number;
  modules: number;
  lessons: number;
  recoveredLessonTitles: number;
  lessonTitlesRequiringRecovery: number;
};
