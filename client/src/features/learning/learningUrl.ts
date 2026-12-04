export type LearningRouteState = {
  level: string;
  unit: string | null;
  lesson: string | null;
  sample: boolean;
};

const orderedKeys = ["level", "unit", "lesson", "sample"] as const;

export function parseLearningRoute(search: string, validLevels: readonly string[]): LearningRouteState {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const requestedLevel = params.get("level");
  return {
    level: requestedLevel && validLevels.includes(requestedLevel) ? requestedLevel : "Tümü",
    unit: params.get("unit") || null,
    lesson: params.get("lesson") || null,
    sample: params.get("sample") === "1",
  };
}

export function serializeLearningRoute(state: Partial<LearningRouteState>): string {
  const params = new URLSearchParams();
  for (const key of orderedKeys) {
    const value = state[key];
    if (key === "sample") {
      if (value === true && typeof state.lesson === "string" && state.lesson.length > 0) params.set(key, "1");
      continue;
    }
    if (typeof value === "string" && value.length > 0) params.set(key, value);
  }
  const query = params.toString();
  return `/ogrenme${query ? `?${query}` : ""}`;
}

export function normalizeLearningRoute(search: string, validLevels: readonly string[]): string {
  return serializeLearningRoute(parseLearningRoute(search, validLevels));
}

export const SAMPLE_LESSON_ID = "a1-tanisma";

export const SAMPLE_LESSON_ROUTE = serializeLearningRoute({
  level: "A1",
  unit: "a1-1",
  lesson: SAMPLE_LESSON_ID,
  sample: true,
});
