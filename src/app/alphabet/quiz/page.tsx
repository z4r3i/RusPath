'use client';

import { useState, useMemo } from "react";
import { alphabet, type Letter } from "@/lib/alphabet";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

type Phase = "intro" | "running" | "done";

function rng(seed: string): () => number {
  let s = 7;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 2147483647;
  if (s === 0) s = 42;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}

function shuffle<T>(arr: T[], seed: string): T[] {
  const r = rng(seed);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

interface Q { letter: Letter; options: string[]; promptType: "sound" | "letter" }

export default function AlphabetQuizPage() {
  const { lang, dir, tf } = useLanguage();
  const [phase, setPhase] = useState<Phase>("intro");
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const labelOf = (l: Letter) => (lang === "fa" ? l.fa : l.en);

  const questions = useMemo<Q[]>(() => {
    return shuffle(alphabet, "alphabet-quiz").slice(0, 10).map((letter, idx) => {
      const promptType = (letter.order + idx) % 2 === 0 ? "sound" : "letter";
      const distractorPool = alphabet.filter((l) => l.order !== letter.order);
      const distractors = shuffle(distractorPool, `distractors-${letter.order}`);
      const label = (l: Letter) => (lang === "fa" ? l.fa : l.en);
      const correct = promptType === "sound" ? letter.lower : label(letter);
      const opts = promptType === "sound"
        ? shuffle([correct, ...distractors.map((d) => d.lower)], `sound-${letter.order}`)
        : shuffle([correct, ...distractors.map((d) => label(d))], `letter-${letter.order}-${lang}`);
      return { letter, options: opts, promptType };
    });
  }, [lang]);

  const q = questions[i];
  const correctAnswer = q ? (q.promptType === "sound" ? q.letter.lower : labelOf(q.letter)) : "";

  const speak = (text: string) => { const u = new SpeechSynthesisUtterance(text); u.lang = "ru-RU"; speechSynthesis.speak(u); };

  const check = (opt: string) => {
    if (checked) return;
    setSel(opt);
    const ok = opt === correctAnswer;
    if (ok) setScore((s) => s + 1);
    setChecked(true);
  };

  const next = () => {
    if (i + 1 < questions.length) { setI(i + 1); setSel(null); setChecked(false); }
    else setPhase("done");
  };

  const restart = () => { setScore(0); setPhase("running"); setI(0); setSel(null); setChecked(false); };

  const logo = (
    <div className="mb-5 flex items-center justify-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-lg font-bold text-neutral-950 shadow-lg shadow-amber-900/40">
        А
      </span>
      <span className="text-lg font-bold tracking-tight text-white">RusPath</span>
    </div>
  );

  if (phase === "intro") {
    return (
      <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-10">
        <div className="surface p-6 text-center sm:p-9">
          {logo}
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-emerald-400">{tf("آزمون الفبا", "Alphabet quiz")}</div>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {tf("آزمون الفبای روسی", "Russian alphabet quiz")}
          </h1>
          <p className="mx-auto mb-6 max-w-md text-sm text-neutral-400 sm:text-base">
            {tf("۱۰ سؤال — حرف درست را از میان چهار گزینه انتخاب کنید", "10 questions — choose the correct letter from four options")}
          </p>
          <div className="mb-7 grid grid-cols-3 gap-3">
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-white">{tf("۱۰", "10")}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("سؤال", "questions")}</div>
            </div>
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-blue-400">{tf("۳۳", "33")}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("حرف", "letters")}</div>
            </div>
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-amber-400">{tf("۲", "2")}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("نوع سؤال", "question types")}</div>
            </div>
          </div>
          <button onClick={() => setPhase("running")} className="btn-primary w-full sm:w-auto">
            {tf("شروع آزمون", "Start quiz")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </main>
    );
  }

  if (phase === "done") {
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= 70;
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    return (
      <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-10">
        <div className="surface p-6 text-center sm:p-8">
          <div className="relative mx-auto mb-4 flex h-32 w-32 items-center justify-center">
            <svg className="h-32 w-32 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={passed ? "#34d399" : "#fbbf24"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(percent / 100) * circumference} ${circumference}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{percent}%</span>
              <span className="text-lg">{passed ? "🎉" : "📚"}</span>
            </div>
          </div>
          <h1 className="mb-1 text-2xl font-bold text-white sm:text-3xl">
            {passed ? tf("عالی بود!", "Great job!") : tf("نیاز به تمرین بیشتر", "More practice needed")}
          </h1>
          <div className="mb-6 text-neutral-400">
            {tf(`${score} از ${questions.length} درست`, `${score} of ${questions.length} correct`)}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={restart} className="btn-secondary text-sm">
              {tf("آزمون دوباره", "Retake quiz")}
            </button>
            <a href={appPath("/alphabet")} className="btn-primary !py-3 text-sm">
              {tf("بازگشت به الفبا", "Back to alphabet")}
            </a>
          </div>
        </div>
      </main>
    );
  }

  const progress = ((i + (checked ? 1 : 0)) / questions.length) * 100;

  return (
    <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-10">
      <div className="mb-5">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-neutral-400">{tf(`سؤال ${i + 1} از ${questions.length}`, `Question ${i + 1} of ${questions.length}`)}</span>
          <span className="font-medium text-emerald-400">{tf(`امتیاز: ${score}`, `Score: ${score}`)}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-300" style={{ width: progress + "%" }} />
        </div>
      </div>

      <div className="surface p-5 text-center sm:p-6">
        <div className="mb-3 text-sm text-neutral-400">
          {q.promptType === "sound"
            ? tf("این حرف روسی کدام است؟", "Which Russian letter is this?")
            : tf("این حرف چه نامی دارد؟", "What sound does this letter represent?")}
        </div>
        {q.promptType === "sound" ? (
          <div className="mb-6">
            <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-3xl border border-white/8 bg-gradient-to-b from-white/[0.07] to-white/[0.02]">
              <span className="text-6xl font-bold text-white" dir="ltr">{q.letter.upper}{q.letter.lower}</span>
            </div>
            <button onClick={() => speak(q.letter.lower)} className="btn-secondary !px-4 !py-2 text-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
              </svg>
              {tf("شنیدن", "Listen")}
            </button>
          </div>
        ) : (
          <div className="mb-6">
            <div className="mb-2 text-4xl font-bold text-white">{labelOf(q.letter)}</div>
            <div className="text-sm text-neutral-500">
              {tf("حرف درست را انتخاب کنید", "Choose the correct letter")}
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          {q.options.map((opt) => {
            const isAnswer = checked && opt === correctAnswer;
            const isWrongPick = checked && sel === opt && opt !== correctAnswer;
            return (
              <button
                key={opt}
                onClick={() => check(opt)}
                disabled={checked}
                dir={q.promptType === "sound" ? "ltr" : dir}
                className={"rounded-xl border px-4 py-3.5 text-2xl font-medium transition " + (
                  isWrongPick ? "border-red-500/60 bg-red-500/10 text-white" :
                  isAnswer ? "border-emerald-500/60 bg-emerald-500/10 text-white" :
                  sel === opt ? "border-emerald-500/60 bg-emerald-500/10 text-white" :
                  "border-white/8 bg-white/[0.03] text-neutral-200 hover:border-white/20 hover:bg-white/[0.05]"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {checked && (
          <div className={"mt-5 rounded-xl border p-4 " + (sel === correctAnswer ? "border-emerald-500/40 bg-emerald-500/10" : "border-red-500/40 bg-red-500/10")}>
            <div className={"font-bold " + (sel === correctAnswer ? "text-emerald-300" : "text-red-300")}>
              {sel === correctAnswer ? tf("✓ درست!", "✓ Correct!") : tf("✗ نادرست", "✗ Incorrect")}
            </div>
            <div className="mt-1 text-sm text-neutral-300">
              {tf("حرف", "Letter")} <span className="font-semibold text-white" dir="ltr">{q.letter.upper}{q.letter.lower}</span> = {labelOf(q.letter)}
            </div>
          </div>
        )}
        {checked && (
          <button onClick={next} className="btn-primary mt-4 w-full">
            {i + 1 < questions.length ? tf("سؤال بعدی", "Next question") : tf("دیدن نتیجه", "See results")}
          </button>
        )}
      </div>
    </main>
  );
}
