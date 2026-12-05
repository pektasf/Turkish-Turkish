import {
  QUESTION_BANK,
  SPEAKING_TASKS,
  WRITING_TASKS,
  type ChoiceItem,
} from "./domain";
export const STORAGE_KEY = "turkce-akademi-placement-pilot-v1";
export const SCHEMA_VERSION = 1;
export type SessionPhase =
  | "intro"
  | "practice"
  | "scan"
  | "verification"
  | "writing"
  | "speaking"
  | "review"
  | "results";
export type Session = {
  version: 1;
  phase: SessionPhase;
  consent: boolean;
  practiceDone: boolean;
  startedAt: number | null;
  deadline: number | null;
  sectionStartedAt: number | null;
  index: number;
  answers: Record<string, number>;
  flags: string[];
  writing: Record<string, string>;
  audio: Record<string, { data: string; mime: string }>;
  recordingUsed: string[];
};
export const initialSession = (): Session => ({
  version: 1,
  phase: "intro",
  consent: false,
  practiceDone: false,
  startedAt: null,
  deadline: null,
  sectionStartedAt: null,
  index: 0,
  answers: {},
  flags: [],
  writing: {},
  audio: {},
  recordingUsed: [],
});
export type Action =
  | { type: "CONSENT" }
  | { type: "START"; now: number }
  | { type: "PRACTICE_DONE"; now: number }
  | { type: "ANSWER"; id: string; value: number }
  | { type: "FLAG"; id: string }
  | { type: "NAVIGATE"; index: number }
  | { type: "WRITING"; id: string; value: string }
  | { type: "AUDIO"; id: string; data: string; mime: string }
  | { type: "DELETE_AUDIO"; id: string }
  | { type: "EXPIRE"; now: number }
  | { type: "ADVANCE"; now: number }
  | { type: "RETURN_TO_SPEAKING"; now: number }
  | { type: "CONFIRM_SUBMIT" }
  | { type: "RESET" };
const durations: Record<string, number> = {
  practice: 3,
  scan: 24,
  verification: 15,
  writing: 20,
  speaking: 8,
};
function enter(s: Session, phase: SessionPhase, now: number): Session {
  const mins = durations[phase];
  return {
    ...s,
    phase,
    index: 0,
    sectionStartedAt: now,
    deadline: mins ? now + mins * 60_000 : null,
  };
}
export function reducer(s: Session, a: Action): Session {
  switch (a.type) {
    case "CONSENT":
      return { ...s, consent: true };
    case "START":
      return s.consent
        ? enter({ ...s, startedAt: a.now }, "practice", a.now)
        : s;
    case "PRACTICE_DONE":
      return s.phase === "practice"
        ? enter({ ...s, practiceDone: true }, "scan", a.now)
        : s;
    case "ANSWER":
      return ["scan", "verification"].includes(s.phase) &&
        Number.isInteger(a.value) &&
        a.value >= 0 &&
        a.value < 4 &&
        QUESTION_BANK.some(q => q.id === a.id && q.phase === s.phase)
        ? { ...s, answers: { ...s.answers, [a.id]: a.value } }
        : s;
    case "FLAG":
      return {
        ...s,
        flags: s.flags.includes(a.id)
          ? s.flags.filter(x => x !== a.id)
          : [...s.flags, a.id],
      };
    case "NAVIGATE":
      return {
        ...s,
        index: Math.max(0, Math.min(a.index, sectionItems(s.phase).length - 1)),
      };
    case "WRITING":
      return s.phase === "writing"
        ? { ...s, writing: { ...s.writing, [a.id]: a.value.slice(0, 3500) } }
        : s;
    case "AUDIO":
      return (s.phase === "speaking" || s.phase === "review") &&
        SPEAKING_TASKS.some(t => t.id === a.id) &&
        s.recordingUsed.filter(id => id === a.id).length < 2
        ? {
            ...s,
            audio: { ...s.audio, [a.id]: { data: a.data, mime: a.mime } },
            recordingUsed: [...s.recordingUsed, a.id],
          }
        : s;
    case "DELETE_AUDIO":
      return {
        ...s,
        audio: Object.fromEntries(
          Object.entries(s.audio).filter(([id]) => id !== a.id)
        ),
      };
    case "EXPIRE":
      return s.deadline !== null && a.now >= s.deadline
        ? ((
            {
              practice: enter({ ...s, practiceDone: true }, "scan", a.now),
              scan: enter(s, "verification", a.now),
              verification: enter(s, "writing", a.now),
              writing: enter(s, "speaking", a.now),
              speaking: {
                ...s,
                phase: "review",
                index: 0,
                deadline: null,
                sectionStartedAt: null,
              },
            } as Partial<Record<SessionPhase, Session>>
          )[s.phase] ?? s)
        : s;
    case "ADVANCE":
      return (
        (
          {
            scan: enter(s, "verification", a.now),
            verification: enter(s, "writing", a.now),
            writing: enter(s, "speaking", a.now),
            speaking: {
              ...s,
              phase: "review",
              deadline: null,
              sectionStartedAt: null,
            },
          } as Partial<Record<SessionPhase, Session>>
        )[s.phase] ?? s
      );
    case "RETURN_TO_SPEAKING":
      return s.phase === "review"
        ? {
            ...s,
            phase: "speaking",
            index: 0,
            sectionStartedAt: a.now,
            deadline: a.now + durations.speaking * 60_000,
          }
        : s;
    case "CONFIRM_SUBMIT":
      return s.phase === "review" ? { ...s, phase: "results" } : s;
    case "RESET":
      return initialSession();
  }
}
export function sectionItems(phase: SessionPhase): ChoiceItem[] {
  return QUESTION_BANK.filter(q => q.phase === phase);
}
export function normalizeSession(value: unknown): Session {
  const fresh = initialSession();
  if (!value || typeof value !== "object") return fresh;
  const v = value as Record<string, unknown>;
  if (
    v.version !== SCHEMA_VERSION ||
    !(
      [
        "intro",
        "practice",
        "scan",
        "verification",
        "writing",
        "speaking",
        "review",
        "results",
      ] as unknown[]
    ).includes(v.phase)
  )
    return fresh;
  const answers: Record<string, number> = {};
  if (v.answers && typeof v.answers === "object")
    for (const [id, n] of Object.entries(v.answers as Record<string, unknown>))
      if (
        QUESTION_BANK.some(q => q.id === id) &&
        Number.isInteger(n) &&
        Number(n) >= 0 &&
        Number(n) < 4
      )
        answers[id] = Number(n);
  const writing: Record<string, string> = {};
  if (v.writing && typeof v.writing === "object")
    for (const [id, text] of Object.entries(
      v.writing as Record<string, unknown>
    ))
      if (WRITING_TASKS.some(t => t.id === id) && typeof text === "string")
        writing[id] = text.slice(0, 3500);
  const audio: Session["audio"] = {};
  if (v.audio && typeof v.audio === "object")
    for (const [id, rec] of Object.entries(v.audio as Record<string, unknown>))
      if (
        SPEAKING_TASKS.some(t => t.id === id) &&
        rec &&
        typeof rec === "object"
      ) {
        const r = rec as Record<string, unknown>;
        if (
          typeof r.data === "string" &&
          r.data.length < 8_000_000 &&
          typeof r.mime === "string"
        )
          audio[id] = { data: r.data, mime: r.mime };
      }
  return {
    ...fresh,
    phase: v.phase as SessionPhase,
    consent: v.consent === true,
    practiceDone: v.practiceDone === true,
    startedAt: typeof v.startedAt === "number" ? v.startedAt : null,
    deadline: typeof v.deadline === "number" ? v.deadline : null,
    sectionStartedAt:
      typeof v.sectionStartedAt === "number" ? v.sectionStartedAt : null,
    index: Number.isInteger(v.index)
      ? Math.max(0, Math.min(Number(v.index), 11))
      : 0,
    answers,
    writing,
    audio,
    flags: Array.isArray(v.flags)
      ? v.flags.filter(
          (x): x is string =>
            typeof x === "string" && QUESTION_BANK.some(q => q.id === x)
        )
      : [],
    recordingUsed: Array.isArray(v.recordingUsed)
      ? v.recordingUsed.filter(
          (x): x is string =>
            typeof x === "string" && SPEAKING_TASKS.some(t => t.id === x)
        )
      : [],
  };
}
export function loadSession(storage?: Pick<Storage, "getItem">): Session {
  try {
    const target =
      storage ??
      (typeof window !== "undefined" ? window.localStorage : undefined);
    const raw = target?.getItem(STORAGE_KEY);
    return raw ? normalizeSession(JSON.parse(raw)) : initialSession();
  } catch {
    return initialSession();
  }
}
export function saveSession(
  s: Session,
  storage?: Pick<Storage, "setItem">
): boolean {
  try {
    const target =
      storage ??
      (typeof window !== "undefined" ? window.localStorage : undefined);
    if (!target) return false;
    target.setItem(STORAGE_KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
export function remainingSeconds(s: Session, now: number): number | null {
  return s.deadline === null
    ? null
    : Math.max(0, Math.ceil((s.deadline - now) / 1000));
}
