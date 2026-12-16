export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type ExerciseType =
  | "multiple-choice"
  | "fill-blank"
  | "word-order"
  | "match"
  | "dictation";

export interface Vocabulary {
  id: string;
  ru: string;
  fa: string;
  ipa: string;
  category: string;
}

export interface GrammarRule {
  title: string;
  titleFa: string;
  explanation: string;
  table?: { ru: string; fa: string }[];
  examples: { ru: string; fa: string }[];
}

export interface Dialogue {
  audio?: string;
  lines: { speaker: string; ru: string; fa: string }[];
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  promptFa?: string;
  promptEn?: string;
  options?: string[];
  optionsEn?: string[];
  answer: string;
  answerEn?: string;
  audioText?: string;
  pairs?: { left: string; right: string; rightEn?: string }[];
  words?: string[];
  hint?: string;
  hintEn?: string;
  context?: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleFa: string;
  level: CEFRLevel;
  unit: string;
  vocabulary: Vocabulary[];
  grammar: GrammarRule;
  dialogue: Dialogue;
  exercises: Exercise[];
}
