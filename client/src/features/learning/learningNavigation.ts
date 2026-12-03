import { a1Units } from "@/data/a1Curriculum";
import type { Lesson } from "@/data/lessonContent";

/**
 * A1 route order is derived from the curriculum, not from the visual card order.
 * a1-rutin is intentionally represented by the A1-3 task id because the old
 * standalone lesson is excluded from the learning library.
 */
export function getLearningLessonOrder(allLessons: Lesson[]): Lesson[] {
  const a1RouteIds = a1Units.map((unit) => unit.lessonIds.find((lessonId) => lessonId !== "a1-rutin") ?? unit.id);
  const a1Route = a1RouteIds
    .map((lessonId) => allLessons.find((lesson) => lesson.id === lessonId))
    .filter((lesson): lesson is Lesson => Boolean(lesson));
  const a1RouteIdSet = new Set(a1Route.map((lesson) => lesson.id));
  return [...a1Route, ...allLessons.filter((lesson) => !a1RouteIdSet.has(lesson.id))];
}

export function getNextAvailableLesson(
  allLessons: Lesson[],
  currentLessonId: string,
  isLocked: (lesson: Lesson) => boolean,
): Lesson | null {
  const orderedLessons = getLearningLessonOrder(allLessons);
  const currentIndex = orderedLessons.findIndex((lesson) => lesson.id === currentLessonId);
  const candidates = currentIndex < 0 ? orderedLessons : orderedLessons.slice(currentIndex + 1);
  return candidates.find((lesson) => !isLocked(lesson)) ?? null;
}
