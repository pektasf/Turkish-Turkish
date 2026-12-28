export const STARTER_LESSON_ID = "a1-tanisma";

// No free-form writing or personal details are sent with completion.
export type StarterLessonProof = {
  version: "v1";
  answer: string;
  fill: string;
  finalAnswer: string;
  roleAnswers: string[];
  productionChecked: true;
  canDoChecked: true;
};
