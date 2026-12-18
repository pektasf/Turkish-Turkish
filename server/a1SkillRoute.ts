export const A1_SKILLS = ["reading", "listening", "writing", "speaking"] as const;
export type A1Skill = (typeof A1_SKILLS)[number];

export const A1_SKILL_PILOT_LESSONS = ["a1-tanisma", "a1-2", "a1-3", "a1-12"] as const;

export function isA1SkillPilotLesson(lessonId: string): boolean {
  return A1_SKILL_PILOT_LESSONS.includes(lessonId as (typeof A1_SKILL_PILOT_LESSONS)[number]);
}

export function getMissingA1Skills(lessonId: string, evidencedSkills: readonly string[]): A1Skill[] {
  if (!isA1SkillPilotLesson(lessonId)) return [];
  const complete = new Set(evidencedSkills);
  return A1_SKILLS.filter(skill => !complete.has(skill));
}
