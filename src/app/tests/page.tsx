'use client';

import { useState, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import type { Exercise } from "@/lib/types";
import { appPath } from "@/lib/paths";

function rng(seed: string): () => number {
  let s = 7;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 2147483647;
  if (s === 0) s = 42;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}

type Phase = "intro" | "running" | "done";
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function TestsPage() {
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

  const start = () => { setResults([]); setCurrent(0); setSelected(null); setChecked(false); setPhase("running"); };

  const check = () => {
    const q = questions[current];
    let ok = false;
    if (q.type === "multiple-choice") ok = selected === q.answer;
    else if (q.type === "fill-blank") ok = normalize(selected || "") === normalize(q.answer);
    setResults((r) => [...r, { id: q.id, correct: ok, prompt: q.promptFa || q.prompt, answer: q.answer }]);
    setChecked(true);
  };

  const next = () => {
    if (current + 1 < questions.length) { setCurrent(current + 1); setSelected(null); setChecked(false); }
    else { setPhase("done"); }
  };

  const optionClass = (opt: string) => {
    const q = questions[current];
    if (selected === opt) {
      if (checked) return opt === q.answer ? "border-emerald-500 bg-emerald-950 text-white" : "border-red-500 bg-red-950 text-white";
      return "border-emerald-500 bg-emerald-950 text-white";
    }
    if (checked && opt === q.answer) return "border-emerald-500 bg-emerald-900/50 text-white";
    return "border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-neutral-500";
  };

  if (phase === "intro") {
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <div className="mb-2 text-xs font-medium text-emerald-400">ارزیابی</div>
          <h1 className="mb-3 text-2xl font-bold text-white sm:text-3xl">آزمون سطح {level}</h1>
          <p className="mb-6 text-neutral-400">{questions.length} سؤال از واژگان و دستور درس‌های {level} — نتیجه در پایان نشان داده می‌شود</p>
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                onClick={() => setLevel(lv)}
                className={`rounded-lg px-3 py-1.5 text-xs transition ${
                  level === lv ? "bg-emerald-600 text-white" : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
          <div className="mb-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-white">{questions.length}</div><div className="text-xs text-neutral-400">سؤال</div></div>
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-blue-400">{level}</div><div className="text-xs text-neutral-400">سطح</div></div>
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-amber-400">{allLessons.filter((l) => l.level === level).length}</div><div className="text-xs text-neutral-400">درس</div></div>
          </div>
          <button onClick={start} className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white hover:bg-emerald-500">شروع آزمون</button>
        </div>
      </main>
    );
  }

  if (phase === "done") {
    const passed = percent >= 70;
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <div className="mb-3 text-5xl">{passed ? "🎉" : "📚"}</div>
          <h1 className="mb-1 text-2xl font-bold text-white sm:text-3xl">{passed ? "قبول شدید!" : "نیاز به تمرین بیشتر"}</h1>
          <div className="mb-1 text-4xl font-bold" style={{ color: passed ? "#34d399" : "#fbbf24" }}>{percent}%</div>
          <div className="mb-6 text-neutral-400">{score} از {questions.length} درست</div>
          <div className="mb-6 space-y-2 text-right">
            {results.map((r, i) => (
              <div key={i} className={r.correct ? "rounded-xl p-3 bg-emerald-950/50" : "rounded-xl p-3 bg-red-950/50"}>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-200">{r.prompt}</span>
                  <span className={r.correct ? "text-emerald-400" : "text-red-400"}>{r.correct ? "✓" : "✗"}</span>
                </div>
                {!r.correct && <div className="mt-1 text-xs text-neutral-400" dir="ltr">پاسخ: {r.answer}</div>}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-3">
            <button onClick={start} className="rounded-xl bg-neutral-800 px-5 py-3 text-sm text-neutral-200 hover:bg-neutral-700">آزمون دوباره</button>
            <a href={appPath("/learn")} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500">ادامه یادگیری</a>
          </div>
        </div>
      </main>
    );
  }

  const q = questions[current];
  const progress = ((current + (checked ? 1 : 0)) / questions.length) * 100;

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-neutral-500">
          <span>سؤال {current + 1} از {questions.length}</span>
          <span>امتیاز: {correctCount}</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-800"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: progress + "%" }} /></div>
      </div>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="mb-4 text-lg font-medium text-white">{q.promptFa || q.prompt}</div>

        {q.type === "multiple-choice" ? (
          <div className="space-y-3">
            {q.options?.map((opt) => (
              <button key={opt} onClick={() => !checked && setSelected(opt)} disabled={checked} dir="ltr" className={"w-full rounded-xl border px-4 py-3 text-right text-lg transition " + optionClass(opt)}>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {q.hint && <div className="text-sm text-amber-400">راهنما: {q.hint}</div>}
            <input value={selected || ""} onChange={(e) => setSelected(e.target.value)} disabled={checked} dir="ltr" className="w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-left text-lg text-white focus:border-emerald-500 focus:outline-none" placeholder="پاسخ..." />
          </div>
        )}

        {checked && (
          <div className={last?.correct ? "mt-4 rounded-xl p-4 bg-emerald-950 border border-emerald-700" : "mt-4 rounded-xl p-4 bg-red-950 border border-red-700"}>
            <div className="font-bold">{last?.correct ? "✓ درست!" : "✗ نادرست"}</div>
            {!last?.correct && <div className="mt-1 text-neutral-300" dir="ltr">پاسخ درست: {q.answer}</div>}
          </div>
        )}

        <div className="mt-5">
          {!checked ? (
            <button onClick={check} disabled={selected === null || selected === ""} className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed">بررسی</button>
          ) : (
            <button onClick={next} className="rounded-xl bg-neutral-700 px-6 py-3 font-semibold text-white hover:bg-neutral-600">{current + 1 < questions.length ? "سؤال بعدی" : "دیدن نتیجه"}</button>
          )}
        </div>
      </div>
    </main>
  );
}
