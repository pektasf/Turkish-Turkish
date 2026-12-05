export const LOCAL_PROGRESS_KEY = "turkce-akademi-learning-progress-v1";
export type LocalLearningProgress = { lastLessonId: string | null; visitedLessonIds: string[] };
const emptyProgress: LocalLearningProgress = { lastLessonId: null, visitedLessonIds: [] };

export function readLocalLearningProgress(storage?: Pick<Storage, "getItem">): LocalLearningProgress {
  try {
    const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
    const raw = target?.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return { ...emptyProgress, visitedLessonIds: [] };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { ...emptyProgress, visitedLessonIds: [] };
    const value = parsed as Record<string, unknown>;
    const ids = Array.isArray(value.visitedLessonIds) ? value.visitedLessonIds.filter((id): id is string => typeof id === "string" && /^a1-(?:[1-9]|1[0-2])$|^a1-tanisma$/.test(id)) : [];
    const last = typeof value.lastLessonId === "string" && ids.includes(value.lastLessonId) ? value.lastLessonId : null;
    return { lastLessonId: last, visitedLessonIds: [...new Set(ids)] };
  } catch { return { ...emptyProgress, visitedLessonIds: [] }; }
}

export function writeVisitedLesson(lessonId: string, storage?: Pick<Storage, "setItem" | "getItem">): boolean {
  if (!/^a1-(?:[1-9]|1[0-2])$|^a1-tanisma$/.test(lessonId)) return false;
  try {
    const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
    if (!target) return false;
    const current = readLocalLearningProgress(target);
    target.setItem(LOCAL_PROGRESS_KEY, JSON.stringify({ lastLessonId: lessonId, visitedLessonIds: [...new Set([...current.visitedLessonIds, lessonId])] }));
    return true;
  } catch { return false; }
}
