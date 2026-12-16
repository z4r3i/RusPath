'use client';

import { useState, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import type { Exercise } from "@/lib/types";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

function rng(seed: string): () => number {
  let s = 7;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 2147483647;
  if (s === 0) s = 42;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}

type Phase = "intro" | "running" | "done";
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function TestsPage() {
  const { lang, dir, tf } = useLanguage();
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState("A1");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<{ id: string; correct: boolean; prompt: string; answer: string }[]>([]);

  const questions = useMemo<Exercise[]>(() => {
    const pool: Exercise[] = [];
    allLessons.filter((l) => l.level === level).forEach((l) => {
      l.exercises.filter((e) => e.type === "multiple-choice" || e.type === "fill-blank").forEach((e) => pool.push(e));
    });
    const r = rng("ruspath-tests-" + level);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 20);
  }, [level]);

  const score = results.filter((r) => r.correct).length;
  const percent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const normalize = (s: string) => s.trim().toLowerCase().replace(/ë/g, "е");
  const last = results[results.length - 1];
  const correctCount = results.filter((r) => r.correct).length;

  const promptOf = (q: Exercise) =>
    lang === "en" ? q.promptEn || q.prompt : q.promptFa || q.prompt;
  const optionsOf = (q: Exercise) => (lang === "en" ? q.optionsEn ?? q.options : q.options);
  const answerOf = (q: Exercise) =>
    q.type === "multiple-choice"
      ? lang === "en" ? q.answerEn ?? q.answer : q.answer
      : q.answer;

  const start = () => { setResults([]); setCurrent(0); setSelected(null); setChecked(false); setPhase("running"); };

  const check = () => {
    const q = questions[current];
    let ok = false;
    if (q.type === "multiple-choice") ok = selected === answerOf(q);
    else if (q.type === "fill-blank") ok = normalize(selected || "") === normalize(q.answer);
    setResults((r) => [...r, { id: q.id, correct: ok, prompt: promptOf(q), answer: answerOf(q) }]);
    setChecked(true);
  };

  const next = () => {
    if (current + 1 < questions.length) { setCurrent(current + 1); setSelected(null); setChecked(false); }
    else { setPhase("done"); }
  };

  if (phase === "intro") {
    return (
      <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-10">
        <div className="surface p-6 text-center sm:p-9">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/25 to-teal-600/5 text-teal-300 ring-1 ring-teal-500/25">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6M9 13l2 2 4-4" />
            </svg>
          </div>
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-emerald-400">{tf("ارزیابی", "Assessment")}</div>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {tf(`آزمون سطح ${level}`, `Level ${level} test`)}
          </h1>
          <p className="mx-auto mb-6 max-w-md text-sm text-neutral-400 sm:text-base">
            {tf(
              `${questions.length} سؤال از واژگان و دستور درس‌های ${level} — نتیجه در پایان نشان داده می‌شود`,
              `${questions.length} questions on vocabulary and grammar from ${level} lessons — results are shown at the end`
            )}
          </p>
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                onClick={() => setLevel(lv)}
                className={`chip !px-3.5 ${level === lv ? "chip-active" : ""}`}
              >
                {lv}
              </button>
            ))}
          </div>
          <div className="mb-7 grid grid-cols-3 gap-3">
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-white">{questions.length}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("سؤال", "questions")}</div>
            </div>
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-blue-400">{level}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("سطح", "level")}</div>
            </div>
            <div className="surface-soft px-3 py-4">
              <div className="text-2xl font-bold text-amber-400">{allLessons.filter((l) => l.level === level).length}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{tf("درس", "lessons")}</div>
            </div>
          </div>
          <button onClick={start} className="btn-primary w-full sm:w-auto">
            {tf("شروع آزمون", "Start test")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </main>
    );
  }

  if (phase === "done") {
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
            {passed ? tf("قبول شدید!", "You passed!") : tf("نیاز به تمرین بیشتر", "More practice needed")}
          </h1>
          <div className="mb-6 text-neutral-400">
            {tf(`${score} از ${questions.length} درست`, `${score} of ${questions.length} correct`)}
          </div>
          <div className="mb-6 max-h-72 space-y-2 overflow-y-auto pe-1 text-start">
            {results.map((r, i) => (
              <div
                key={i}
                className={`rounded-xl border p-3 ${
                  r.correct ? "border-emerald-500/20 bg-emerald-500/[0.07]" : "border-red-500/20 bg-red-500/[0.07]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-neutral-200">{r.prompt}</span>
                  <span className={r.correct ? "text-emerald-400" : "text-red-400"}>{r.correct ? "✓" : "✗"}</span>
                </div>
                {!r.correct && (
                  <div className="mt-1 text-xs text-neutral-400" dir="auto">
                    {tf("پاسخ:", "Answer:")} <span dir="ltr">{r.answer}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={start} className="btn-secondary text-sm">
              {tf("آزمون دوباره", "Retake test")}
            </button>
            <a href={appPath("/learn")} className="btn-primary !py-3 text-sm">
              {tf("ادامه یادگیری", "Continue learning")}
            </a>
          </div>
        </div>
      </main>
    );
  }

  const q = questions[current];
  const progress = ((current + (checked ? 1 : 0)) / questions.length) * 100;
  const correctAnswer = answerOf(q);
  const hint = lang === "en" ? q.hintEn || q.hint : q.hint;

  return (
    <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-10">
      <div className="mb-5">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-neutral-400">{tf(`سؤال ${current + 1} از ${questions.length}`, `Question ${current + 1} of ${questions.length}`)}</span>
          <span className="font-medium text-emerald-400">{tf(`امتیاز: ${correctCount}`, `Score: ${correctCount}`)}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-300" style={{ width: progress + "%" }} />
        </div>
      </div>

      <div className="surface p-5 sm:p-6">
        <div className="mb-5 text-lg font-medium leading-relaxed text-white">{promptOf(q)}</div>

        {q.type === "multiple-choice" ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {optionsOf(q)?.map((opt) => {
              const isAnswer = checked && opt === correctAnswer;
              const isWrongPick = checked && selected === opt && opt !== correctAnswer;
              return (
                <button
                  key={opt}
                  onClick={() => !checked && setSelected(opt)}
                  disabled={checked}
                  dir={lang === "en" ? "ltr" : "rtl"}
                  className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-start text-lg transition ${
                    isWrongPick
                      ? "border-red-500/60 bg-red-500/10 text-white"
                      : selected === opt || isAnswer
                      ? "border-emerald-500/60 bg-emerald-500/10 text-white"
                      : "border-white/8 bg-white/[0.03] text-neutral-200 hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                      isWrongPick
                        ? "border-red-400 bg-red-400/20"
                        : selected === opt || isAnswer
                        ? "border-emerald-400 bg-emerald-400/20"
                        : "border-white/20 group-hover:border-white/40"
                    }`}
                  >
                    {(selected === opt || isAnswer) && (
                      <span className={`h-2 w-2 rounded-full ${isWrongPick ? "bg-red-300" : "bg-emerald-300"}`} />
                    )}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {hint && (
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-1.5 text-sm text-amber-300">
                {tf("راهنما", "Hint")}: {hint}
              </div>
            )}
            <input
              value={selected || ""}
              onChange={(e) => setSelected(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !checked && selected) check(); }}
              disabled={checked}
              dir="ltr"
              className="input-base text-left text-lg"
              placeholder={tf("پاسخ...", "Answer...")}
            />
          </div>
        )}

        {checked && (
          <div className={last?.correct ? "mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4" : "mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-4"}>
            <div className={`font-bold ${last?.correct ? "text-emerald-300" : "text-red-300"}`}>
              {last?.correct ? tf("✓ درست!", "✓ Correct!") : tf("✗ نادرست", "✗ Incorrect")}
            </div>
            {!last?.correct && (
              <div className="mt-1 text-neutral-300" dir="auto">
                {tf("پاسخ درست:", "Correct answer:")} <span dir="ltr">{correctAnswer}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-5">
          {!checked ? (
            <button
              onClick={check}
              disabled={selected === null || selected === ""}
              className="btn-primary !px-6 !py-2.5 text-sm"
            >
              {tf("بررسی", "Check")}
            </button>
          ) : (
            <button onClick={next} className="btn-primary !px-6 !py-2.5 text-sm">
              {current + 1 < questions.length ? tf("سؤال بعدی", "Next question") : tf("دیدن نتیجه", "See results")}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
