export type LearningLesson = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1";
};

/**
 * This is intentionally server-owned. Client locks improve UX but are not an
 * authorization boundary. Keep this list synchronized with the published
 * learning manifest until the versioned manifest work in P2 lands.
 */
export const learningLessons: readonly LearningLesson[] = [
  { id: "a1-tanisma", level: "A1" },
  { id: "a1-2", level: "A1" },
  { id: "a1-3", level: "A1" },
  { id: "a1-4", level: "A1" },
  { id: "a1-5", level: "A1" },
  { id: "a1-6", level: "A1" },
  { id: "a1-7", level: "A1" },
  { id: "a1-8", level: "A1" },
  { id: "a1-9", level: "A1" },
  { id: "a1-10", level: "A1" },
  { id: "a1-11", level: "A1" },
  { id: "a1-12", level: "A1" },
  { id: "a2-gecmis", level: "A2" },
  { id: "a2-rica", level: "A2" },
  { id: "b1-fikir", level: "B1" },
  { id: "b2-ton", level: "B2" },
  { id: "c1-sunum", level: "C1" },
  { id: "a2-dinleme-plan", level: "A2" },
  { id: "b1-dinleme-kulup", level: "B1" },
  { id: "b2-dinleme-sehir", level: "B2" },
];

export const a1LessonIds = learningLessons.filter((lesson) => lesson.level === "A1").map((lesson) => lesson.id);
const lessonById = new Map(learningLessons.map((lesson) => [lesson.id, lesson]));

export function getLearningLesson(lessonId: string): LearningLesson | undefined {
  return lessonById.get(lessonId);
}

export function isA1Complete(completedLessonIds: Iterable<string>): boolean {
  const completed = new Set(completedLessonIds);
  return a1LessonIds.every((lessonId) => completed.has(lessonId));
}

export function canCompleteLesson(lessonId: string, completedLessonIds: Iterable<string>): boolean {
  const lesson = getLearningLesson(lessonId);
  if (!lesson) return false;
  const completed = new Set(completedLessonIds);
  if (completed.has(lessonId)) return true;
  if (lesson.level !== "A1") return isA1Complete(completed);
  const lessonIndex = a1LessonIds.indexOf(lessonId);
  return lessonIndex >= 0 && a1LessonIds.slice(0, lessonIndex).every((priorLessonId) => completed.has(priorLessonId));
}
