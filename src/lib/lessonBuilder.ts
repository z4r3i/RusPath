import type { Lesson, Vocabulary, GrammarRule, Dialogue, Exercise } from "@/lib/types";
import { faToEn } from "@/data/translations";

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

const en = (s: string) => faToEn[s] ?? s;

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
  const faPool = v.map((w) => w.fa);
  const enPool = v.map((w) => en(w.fa));
  const ruPool = v.map((w) => w.ru);
  const distract = (correct: string, pool: string[], n: number) =>
    shuffle(rng, pool.filter((x) => x !== correct)).slice(0, n);

  // 1) meaning MC (ru -> fa/en)
  ex.push({
    id: eid(1), type: "multiple-choice",
    prompt: "Что означает «" + v[0].ru + "»?",
    promptFa: "معنی «" + v[0].ru + "» چیست؟",
    promptEn: "What does «" + v[0].ru + "» mean?",
    options: shuffle(rng, [v[0].fa, ...distract(v[0].fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(v[0].fa), ...distract(en(v[0].fa), enPool, 3)]),
    answer: v[0].fa,
    answerEn: en(v[0].fa),
  });

  // 2) reverse MC (fa/en -> ru)
  if (v[1]) ex.push({
    id: eid(2), type: "multiple-choice",
    prompt: "Как будет «" + v[1].fa + "» по-русски?",
    promptFa: "«" + v[1].fa + "» به روسی چه می‌شود؟",
    promptEn: "How do you say «" + en(v[1].fa) + "» in Russian?",
    options: shuffle(rng, [v[1].ru, ...distract(v[1].ru, ruPool, 3)]),
    optionsEn: shuffle(rng, [v[1].ru, ...distract(v[1].ru, ruPool, 3)]),
    answer: v[1].ru,
    answerEn: v[1].ru,
  });

  // 3) listening MC (audio -> meaning)
  if (v[2]) ex.push({
    id: eid(3), type: "multiple-choice",
    prompt: "Прослушайте и выберите значение",
    promptFa: "گوش کنید و معنی را انتخاب کنید",
    promptEn: "Listen and choose the meaning",
    audioText: v[2].ru,
    options: shuffle(rng, [v[2].fa, ...distract(v[2].fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(v[2].fa), ...distract(en(v[2].fa), enPool, 3)]),
    answer: v[2].fa,
    answerEn: en(v[2].fa),
  });

  // 4) fill-blank with hint
  if (v[3]) ex.push({
    id: eid(4), type: "fill-blank",
    prompt: "Напишите слово: " + v[3].fa,
    promptFa: "واژهٔ روسی برای «" + v[3].fa + "» را بنویسید",
    promptEn: "Write the Russian word for «" + en(v[3].fa) + "»",
    answer: v[3].ru,
    hint: "حروف اول: " + v[3].ru.slice(0, 3) + "...",
    hintEn: "First letters: " + v[3].ru.slice(0, 3) + "...",
  });

  // 5) fill-blank no hint
  if (v[4]) ex.push({
    id: eid(5), type: "fill-blank",
    prompt: v[4].fa + " = ?",
    promptFa: "معادل روسی «" + v[4].fa + "» را تایپ کنید",
    promptEn: "Type the Russian equivalent of «" + en(v[4].fa) + "»",
    answer: v[4].ru,
  });

  // 6) word-order from dialogue
  const wLine = seed.dialogue.lines.map((l) => l.ru.replace(/[.!?,]/g, "")).find((ru) => {
    const n = ru.split(" ").length; return n >= 3 && n <= 6;
  });
  if (wLine) ex.push({
    id: eid(6), type: "word-order",
    prompt: "Составьте предложение",
    promptFa: "جمله را با ترتیب درست بسازید",
    promptEn: "Put the words in the correct order to make a sentence",
    words: shuffle(rng, wLine.split(" ")),
    answer: wLine,
  });

  // 7) match (up to 6 words)
  if (v.length >= 4) {
    const m = v.slice(0, 6);
    ex.push({
      id: eid(7), type: "match",
      prompt: "Соедините слова и переводы",
      promptFa: "هر واژه را به معنی درست وصل کنید",
      promptEn: "Match each word with its translation",
      pairs: m.map((w) => ({ left: w.ru, right: w.fa, rightEn: en(w.fa) })),
      answer: m.map((w) => w.ru + "-" + w.fa).join("; "),
    });
  }

  // 8) meaning MC on later word
  const later = v[5] || v[1];
  if (later) ex.push({
    id: eid(8), type: "multiple-choice",
    prompt: "Что означает «" + later.ru + "»?",
    promptFa: "معنی «" + later.ru + "» چیست؟",
    promptEn: "What does «" + later.ru + "» mean?",
    options: shuffle(rng, [later.fa, ...distract(later.fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(later.fa), ...distract(en(later.fa), enPool, 3)]),
    answer: later.fa,
    answerEn: en(later.fa),
  });

  // 9) dictation
  const dLine = [...seed.dialogue.lines].sort((x, y) => x.ru.length - y.ru.length)[0];
  if (dLine) ex.push({
    id: eid(9), type: "dictation",
    prompt: "Прослушайте и напишите",
    promptFa: "بشنوید و جمله را دقیقاً بنویسید",
    promptEn: "Listen and write the sentence exactly",
    audioText: dLine.ru,
    answer: dLine.ru,
  });

  // 10) listening MC on later word
  const listenWord = v[7] || v[2];
  if (listenWord) ex.push({
    id: eid(10), type: "multiple-choice",
    prompt: "Прослушайте и выберите значение",
    promptFa: "گوش کنید و معنی را انتخاب کنید",
    promptEn: "Listen and choose the meaning",
    audioText: listenWord.ru,
    options: shuffle(rng, [listenWord.fa, ...distract(listenWord.fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(listenWord.fa), ...distract(en(listenWord.fa), enPool, 3)]),
    answer: listenWord.fa,
    answerEn: en(listenWord.fa),
  });

  // 11) reverse MC on later word (fa -> ru)
  const rev2 = v[8] || v[1];
  if (rev2) ex.push({
    id: eid(11), type: "multiple-choice",
    prompt: "Как будет «" + rev2.fa + "» по-русски?",
    promptFa: "«" + rev2.fa + "» به روسی چه می‌شود؟",
    promptEn: "How do you say «" + en(rev2.fa) + "» in Russian?",
    options: shuffle(rng, [rev2.ru, ...distract(rev2.ru, ruPool, 3)]),
    optionsEn: shuffle(rng, [rev2.ru, ...distract(rev2.ru, ruPool, 3)]),
    answer: rev2.ru,
    answerEn: rev2.ru,
  });

  // 12) second match set (later words)
  if (v.length >= 10) {
    const m2 = v.slice(6, 10);
    ex.push({
      id: eid(12), type: "match",
      prompt: "Соедините слова и переводы",
      promptFa: "هر واژه را به معنی درست وصل کنید",
      promptEn: "Match each word with its translation",
      pairs: m2.map((w) => ({ left: w.ru, right: w.fa, rightEn: en(w.fa) })),
      answer: m2.map((w) => w.ru + "-" + w.fa).join("; "),
    });
  }
  // 13) meaning MC on later word (v[9])
  if (v[9]) ex.push({
    id: eid(13), type: "multiple-choice",
    prompt: "Что означает «" + v[9].ru + "»?",
    promptFa: "معنی «" + v[9].ru + "» چیست؟",
    promptEn: "What does «" + v[9].ru + "» mean?",
    options: shuffle(rng, [v[9].fa, ...distract(v[9].fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(v[9].fa), ...distract(en(v[9].fa), enPool, 3)]),
    answer: v[9].fa,
    answerEn: en(v[9].fa),
  });

  // 14) reverse MC on later word (v[10])
  if (v[10]) ex.push({
    id: eid(14), type: "multiple-choice",
    prompt: "Как будет «" + v[10].fa + "» по-русски?",
    promptFa: "«" + v[10].fa + "» به روسی چه می‌شود؟",
    promptEn: "How do you say «" + en(v[10].fa) + "» in Russian?",
    options: shuffle(rng, [v[10].ru, ...distract(v[10].ru, ruPool, 3)]),
    optionsEn: shuffle(rng, [v[10].ru, ...distract(v[10].ru, ruPool, 3)]),
    answer: v[10].ru,
    answerEn: v[10].ru,
  });

  // 15) listening MC on later word (v[11])
  if (v[11]) ex.push({
    id: eid(15), type: "multiple-choice",
    prompt: "Прослушайте и выберите значение",
    promptFa: "گوش کنید و معنی را انتخاب کنید",
    promptEn: "Listen and choose the meaning",
    audioText: v[11].ru,
    options: shuffle(rng, [v[11].fa, ...distract(v[11].fa, faPool, 3)]),
    optionsEn: shuffle(rng, [en(v[11].fa), ...distract(en(v[11].fa), enPool, 3)]),
    answer: v[11].fa,
    answerEn: en(v[11].fa),
  });

  // 16) fill-blank with hint (v[12])
  if (v[12]) ex.push({
    id: eid(16), type: "fill-blank",
    prompt: "Напишите слово: " + v[12].fa,
    promptFa: "واژهٔ روسی برای «" + v[12].fa + "» را بنویسید",
    promptEn: "Write the Russian word for «" + en(v[12].fa) + "»",
    answer: v[12].ru,
    hint: "حروف اول: " + v[12].ru.slice(0, 3) + "...",
    hintEn: "First letters: " + v[12].ru.slice(0, 3) + "...",
  });

  // 17) fill-blank no hint (v[13])
  if (v[13]) ex.push({
    id: eid(17), type: "fill-blank",
    prompt: v[13].fa + " = ?",
    promptFa: "معادل روسی «" + v[13].fa + "» را تایپ کنید",
    promptEn: "Type the Russian equivalent of «" + en(v[13].fa) + "»",
    answer: v[13].ru,
  });

  // 18) word-order from a grammar example sentence
  const gLine = seed.grammar.examples
    .map((g) => g.ru.replace(/[.!?,]/g, ""))
    .find((ru) => {
      const n = ru.split(" ").length;
      return n >= 3 && n <= 6;
    });
  if (gLine) ex.push({
    id: eid(18), type: "word-order",
    prompt: "Составьте предложение из примера грамматики",
    promptFa: "جملهٔ مثال دستور را با ترتیب درست بسازید",
    promptEn: "Put the words in order to build the grammar example sentence",
    words: shuffle(rng, gLine.split(" ")),
    answer: gLine,
  });

  // 19) dialogue comprehension: fill a vocabulary word into a dialogue line
  const comp = (() => {
    for (let i = 0; i < v.length; i++) {
      const w = v[i];
      const line = seed.dialogue.lines.find((l) => l.ru.toLowerCase().includes(w.ru.toLowerCase()));
      if (line) {
        const idx = line.ru.toLowerCase().indexOf(w.ru.toLowerCase());
        const actual = line.ru.slice(idx, idx + w.ru.length);
        return { word: w, context: line.ru.replace(actual, "___") };
      }
    }
    return null;
  })();
  if (comp) ex.push({
    id: eid(19), type: "fill-blank",
    prompt: "Полностью заполните строку диалога",
    promptFa: "جملهٔ دیالوگ را با واژهٔ «" + comp.word.fa + "» کامل کنید",
    promptEn: "Complete the dialogue line with the word «" + en(comp.word.fa) + "»",
    context: comp.context,
    answer: comp.word.ru,
    hint: "حروف اول: " + comp.word.ru.slice(0, 3) + "...",
    hintEn: "First letters: " + comp.word.ru.slice(0, 3) + "...",
  });

  return { ...seed, exercises: ex };
}
