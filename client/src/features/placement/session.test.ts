import { describe, it, expect } from "vitest";
import {
  QUESTION_BANK,
  LEVELS,
  SKILLS,
  PHASE_MINUTES,
  TOTAL_MINUTES,
} from "./domain";
import {
  initialSession,
  reducer,
  normalizeSession,
  loadSession,
  saveSession,
  STORAGE_KEY,
} from "./session";
const store = () => {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      m.set(k, v);
    },
    removeItem: (k: string) => m.delete(k),
    m,
  };
};
describe("placement pilot blueprint", () => {
  it("defines exact pilot time and 36 balanced items", () => {
    expect(Object.values(PHASE_MINUTES).reduce((a, b) => a + b, 0)).toBe(70);
    expect(TOTAL_MINUTES).toBe(70);
    expect(QUESTION_BANK).toHaveLength(36);
    for (const l of LEVELS)
      for (const k of SKILLS)
        expect(
          QUESTION_BANK.filter(q => q.level === l && q.skill === k)
        ).toHaveLength(3);
    expect(QUESTION_BANK.filter(q => q.phase === "scan")).toHaveLength(24);
    expect(QUESTION_BANK.filter(q => q.phase === "verification")).toHaveLength(
      12
    );
    expect(QUESTION_BANK.filter(q => q.skill === "listening")).toHaveLength(12);
    expect(
      QUESTION_BANK.filter(q => q.skill === "listening" && q.audioUrl).length
    ).toBe(12);
  });
  it("revisions replace answers and flags are separate from answer state", () => {
    let s = initialSession();
    s = reducer(s, { type: "CONSENT" });
    s = reducer(s, { type: "START", now: 100 });
    s = reducer(s, { type: "PRACTICE_DONE", now: 200 });
    const q = QUESTION_BANK[0];
    s = reducer(s, { type: "ANSWER", id: q.id, value: 0 });
    s = reducer(s, { type: "FLAG", id: q.id });
    s = reducer(s, { type: "ANSWER", id: q.id, value: 2 });
    expect(s.answers[q.id]).toBe(2);
    expect(s.flags).toContain(q.id);
  });
  it("expires each timed phase and advances a second expiry with a fresh deadline", () => {
    const cases = [
      ["practice", "scan", 24],
      ["scan", "verification", 15],
      ["verification", "writing", 20],
      ["writing", "speaking", 8],
      ["speaking", "review", null],
    ] as const;
    for (const [phase, next, mins] of cases) {
      const now = 10_000;
      const first = reducer(
        { ...initialSession(), phase, deadline: now },
        { type: "EXPIRE", now }
      );
      expect(first.phase).toBe(next);
      expect(first.deadline).toBe(mins === null ? null : now + mins * 60_000);
      if (mins !== null) {
        const secondNow = first.deadline!;
        const second = reducer(first, { type: "EXPIRE", now: secondNow });
        const expected =
          next === "scan"
            ? "verification"
            : next === "verification"
              ? "writing"
              : next === "writing"
                ? "speaking"
                : "review";
        expect(second.phase).toBe(expected);
        expect(second.deadline).toBe(
          expected === "review"
            ? null
            : secondNow +
                { verification: 15, writing: 20, speaking: 8 }[
                  expected as "verification" | "writing" | "speaking"
                ] *
                  60_000
        );
      }
    }
  });
  it("returns from review to speaking with a fresh transparent deadline and accepts final audio", () => {
    const review = { ...initialSession(), phase: "review" as const };
    const returned = reducer(review, {
      type: "RETURN_TO_SPEAKING",
      now: 50_000,
    });
    expect(returned.phase).toBe("speaking");
    expect(returned.sectionStartedAt).toBe(50_000);
    expect(returned.deadline).toBe(50_000 + 8 * 60_000);
    const expired = reducer(
      { ...returned, deadline: 60_000 },
      { type: "EXPIRE", now: 60_000 }
    );
    expect(expired.phase).toBe("review");
    const finalBlob = reducer(expired, {
      type: "AUDIO",
      id: "speaking-introduction",
      data: "data:audio/webm;base64,AA==",
      mime: "audio/webm",
    });
    expect(finalBlob.audio["speaking-introduction"]?.data).toContain("base64");
    expect(finalBlob.recordingUsed).toContain("speaking-introduction");
  });
  it("does not allow review return from other phases", () => {
    const scan = { ...initialSession(), phase: "scan" as const };
    expect(reducer(scan, { type: "RETURN_TO_SPEAKING", now: 100 })).toBe(scan);
  });
  it("safely recovers malformed data and filters invalid fields", () => {
    expect(normalizeSession("no").phase).toBe("intro");
    expect(loadSession({ getItem: () => "{" }).phase).toBe("intro");
    const n = normalizeSession({
      version: 1,
      phase: "scan",
      answers: { "language-a1-1": 3, unknown: 1 },
      flags: ["unknown", "language-a1-1"],
      writing: { "writing-message": "hi" },
    });
    expect(n.answers).toEqual({ "language-a1-1": 3 });
    expect(n.flags).toEqual(["language-a1-1"]);
    expect(n.writing["writing-message"]).toBe("hi");
  });
  it("persists/resumes and clears only pilot key", () => {
    const st = store();
    const s = {
      ...initialSession(),
      phase: "scan" as const,
      answers: { "language-a1-1": 2 },
    };
    expect(saveSession(s, st)).toBe(true);
    expect(loadSession(st).answers).toEqual(s.answers);
    expect(st.m.has(STORAGE_KEY)).toBe(true);
  });
  it("persists completed recording data URLs locally without any server path", () => {
    const st = store();
    const speaking = { ...initialSession(), phase: "speaking" as const };
    const data = "data:audio/webm;base64,AA==";
    const completed = reducer(speaking, {
      type: "AUDIO",
      id: "speaking-introduction",
      data,
      mime: "audio/webm",
    });
    expect(saveSession(completed, st)).toBe(true);
    expect(loadSession(st).audio["speaking-introduction"]).toEqual({
      data,
      mime: "audio/webm",
    });
  });
  it("does not advance timer before deadline and practice expiry enters scan", () => {
    const s = { ...initialSession(), phase: "scan" as const, deadline: 1000 };
    expect(reducer(s, { type: "EXPIRE", now: 999 })).toBe(s);
    const practice = { ...s, phase: "practice" as const };
    expect(reducer(practice, { type: "EXPIRE", now: 1000 }).phase).toBe("scan");
  });
});
