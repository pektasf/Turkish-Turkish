import { describe, expect, it } from "vitest";
import { LOCAL_PROGRESS_KEY, readLocalLearningProgress, writeVisitedLesson } from "./localProgress";

function memoryStorage() {
  const values = new Map<string, string>();
  return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, values };
}

describe("privacy-preserving local learning progress", () => {
  it("serializes only lesson IDs and deduplicates visits", () => {
    const storage = memoryStorage();
    expect(writeVisitedLesson("a1-2", storage)).toBe(true);
    expect(writeVisitedLesson("a1-2", storage)).toBe(true);
    expect(readLocalLearningProgress(storage)).toEqual({ lastLessonId: "a1-2", visitedLessonIds: ["a1-2"] });
    expect(storage.values.get(LOCAL_PROGRESS_KEY)).not.toMatch(/Ada|Ankara|English|answer|city|language/i);
  });
  it("rejects foreign IDs and safely recovers from corrupt or unavailable storage", () => {
    const storage = memoryStorage();
    expect(writeVisitedLesson("a2-rica", storage)).toBe(false);
    storage.setItem(LOCAL_PROGRESS_KEY, "{broken");
    expect(readLocalLearningProgress(storage)).toEqual({ lastLessonId: null, visitedLessonIds: [] });
    expect(readLocalLearningProgress({ getItem: () => { throw new Error("blocked"); } })).toEqual({ lastLessonId: null, visitedLessonIds: [] });
  });
  it("filters IDs and derives a valid last-visited record", () => {
    const storage = memoryStorage();
    storage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify({ lastLessonId: "a1-12", visitedLessonIds: ["a1-2", "a2-rica", "a1-12", 4] }));
    expect(readLocalLearningProgress(storage)).toEqual({ lastLessonId: "a1-12", visitedLessonIds: ["a1-2", "a1-12"] });
  });
});
