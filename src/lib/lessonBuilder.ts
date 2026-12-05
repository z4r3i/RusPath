import type { Lesson, Vocabulary, GrammarRule, Dialogue, Exercise } from "@/lib/types";

export interface LessonSeed {
  id: string;
  title: string;
  titleFa: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  unit: string;
  vocabulary: Vocabulary[];
  grammar: GrammarRule;
  dialogue: Dialogue;
}

function makeRng(seedStr: string): () => number {
  let s = 7;
  for (let i = 0; i < seedStr.length; i++) s = (s * 31 + seedStr.charCodeAt(i)) % 2147483647;
  if (s === 0) s = 42;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}

function shuffle<T>(rng: () => number, arr: T[]): T[] {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function buildLesson(seed: LessonSeed): Lesson {
  const rng = makeRng(seed.id);
  const ex: Exercise[] = [];
  const v = seed.vocabulary;
  const eid = (n: number) => seed.id + "-e" + n;

  if (v[0]) {
    ex.push({
      id: eid(1), type: "multiple-choice",
      prompt: "Что означает «" + v[0].ru + "»?",
      promptFa: "معنی «" + v[0].ru + "» چیست؟",
      options: shuffle(rng, [v[0].fa, ...shuffle(rng, v.slice(1).map((w) => w.fa)).slice(0, 3)]),
      answer: v[0].fa,
    });
  }

  if (v[1]) {
    ex.push({
      id: eid(2), type: "multiple-choice",
      prompt: "Как будет «" + v[1].fa + "» по-русски?",
      promptFa: "«" + v[1].fa + "» به روسی چه می‌شود؟",
      options: shuffle(rng, [v[1].ru, ...shuffle(rng, v.filter((_, i) => i !== 1).map((w) => w.ru)).slice(0, 3)]),
      answer: v[1].ru,
    });
  }

  if (v[2]) {
    ex.push({
      id: eid(3), type: "fill-blank",
      prompt: v[2].fa + " — ?",
      promptFa: "واژه‌ی روسی برای «" + v[2].fa + "» را بنویسید",
      answer: v[2].ru,
      hint: "حروف اول: " + v[2].ru.slice(0, 3) + "...",
    });
  }

  const wLine = seed.dialogue.lines.map((l) => l.ru.replace(/[.!?,]/g, "")).find((ru) => { const n = ru.split(" ").length; return n >= 3 && n <= 5; });
  if (wLine) {
    ex.push({
      id: eid(4), type: "word-order",
      prompt: "Составьте предложение",
      promptFa: "جمله را با ترتیب درست بسازید",
      words: shuffle(rng, wLine.split(" ")),
      answer: wLine,
    });
  }

  if (v.length >= 3) {
    const m = v.slice(0, 4);
    ex.push({
      id: eid(5), type: "match",
      prompt: "Соедините слова и переводы",
      promptFa: "هر واژه را به معنی درست وصل کنید",
      pairs: m.map((w) => ({ left: w.ru, right: w.fa })),
      answer: m.map((w) => w.ru + "-" + w.fa).join("; "),
    });
  }

  const dLine = [...seed.dialogue.lines].sort((x, y) => x.ru.length - y.ru.length)[0];
  if (dLine) {
    ex.push({
      id: eid(6), type: "dictation",
      prompt: "Прослушайте и напишите",
      promptFa: "بشنوید و جمله را بنویسید",
      audioText: dLine.ru,
      answer: dLine.ru,
    });
  }

  return { ...seed, exercises: ex };
}
