'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import { alphabet, type Letter } from "@/lib/alphabet";

type Phase = "intro" | "running" | "done";

function shuffle<T>(arr: T[]): T[] {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

interface Q { letter: Letter; options: string[]; promptType: "sound" | "letter" }

export default function AlphabetQuizPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const questions = useMemo<Q[]>(() => {
    return shuffle(alphabet).slice(0, 10).map((letter) => {
      const promptType = Math.random() < 0.5 ? "sound" : "letter";
      const distractorPool = alphabet.filter((l) => l.order !== letter.order);
      const distractors = shuffle(distractorPool).slice(0, 3);
      const correct = promptType === "sound" ? letter.lower : letter.fa;
      const opts = promptType === "sound"
        ? shuffle([correct, ...distractors.map((d) => d.lower)])
        : shuffle([correct, ...distractors.map((d) => d.fa)]);
      return { letter, options: opts, promptType };
    });
  }, [phase]);

  const q = questions[i];
  const correctAnswer = q ? (q.promptType === "sound" ? q.letter.lower : q.letter.fa) : "";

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

  if (phase === "intro") {
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <div className="mb-2 text-xs font-medium text-emerald-400">آزمون الفبا</div>
          <h1 className="mb-3 text-3xl font-bold text-white">آزمون الفبای روسی</h1>
          <p className="mb-6 text-neutral-400">۱۰ سؤال — حرف درست را از میان چهار گزینه انتخاب کنید</p>
          <div className="mb-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-white">۱۰</div><div className="text-xs text-neutral-400">سؤال</div></div>
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-blue-400">۳۳</div><div className="text-xs text-neutral-400">حرف</div></div>
            <div className="rounded-xl bg-neutral-800 p-3"><div className="text-2xl font-bold text-amber-400">۲</div><div className="text-xs text-neutral-400">نوع سؤال</div></div>
          </div>
          <button onClick={() => setPhase("running")} className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white hover:bg-emerald-500">شروع آزمون</button>
        </div>
      </main>
    );
  }

  if (phase === "done") {
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= 70;
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <div className="mb-3 text-5xl">{passed ? "🎉" : "📚"}</div>
          <h1 className="mb-1 text-3xl font-bold text-white">{passed ? "عالی بود!" : "نیاز به تمرین بیشتر"}</h1>
          <div className="mb-1 text-4xl font-bold" style={{ color: passed ? "#34d399" : "#fbbf24" }}>{percent}%</div>
          <div className="mb-6 text-neutral-400">{score} از {questions.length} درست</div>
          <div className="flex justify-center gap-3">
            <button onClick={() => { setScore(0); setPhase("running"); setI(0); setSel(null); setChecked(false); }} className="rounded-xl bg-neutral-800 px-5 py-3 text-sm text-neutral-200 hover:bg-neutral-700">آزمون دوباره</button>
            <Link href="/alphabet" className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500">بازگشت به الفبا</Link>
          </div>
        </div>
      </main>
    );
  }

  const progress = ((i + (checked ? 1 : 0)) / questions.length) * 100;

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-neutral-500">
          <span>سؤال {i + 1} از {questions.length}</span>
          <span>امتیاز: {score}</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-800"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: progress + "%" }} /></div>
      </div>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="mb-2 text-sm text-neutral-400">{q.promptType === "sound" ? "این حرف روسی کدام است؟" : "این حرف چه نامی دارد؟"}</div>
        {q.promptType === "sound" ? (
          <div className="mb-5 text-center">
            <div className="mb-3 text-7xl font-bold text-white" dir="ltr">{q.letter.upper}{q.letter.lower}</div>
            <button onClick={() => speak(q.letter.lower)} className="rounded-lg bg-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700">🔊 شنیدن</button>
          </div>
        ) : (
          <div className="mb-5 text-center">
            <div className="mb-3 text-4xl font-bold text-white">{q.letter.fa}</div>
            <div className="text-sm text-neutral-500">حرف درست را انتخاب کنید</div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => check(opt)}
              disabled={checked}
              dir="ltr"
              className={"rounded-xl border px-4 py-3 text-2xl font-medium transition " + (
                checked && opt === correctAnswer ? "border-emerald-500 bg-emerald-950 text-white" :
                checked && sel === opt ? "border-red-500 bg-red-950 text-white" :
                sel === opt ? "border-emerald-500 bg-emerald-950 text-white" :
                "border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-neutral-500"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
        {checked && (
          <div className={"mt-5 rounded-xl p-4 text-center " + (sel === correctAnswer ? "bg-emerald-950 border border-emerald-700" : "bg-red-950 border border-red-700")}>
            <div className="font-bold">{sel === correctAnswer ? "درست!" : "نادرست"}</div>
            <div className="mt-1 text-sm text-neutral-300">حرف {q.letter.upper}{q.letter.lower} = {q.letter.fa}</div>
          </div>
        )}
        {checked && (
          <button onClick={next} className="mt-4 w-full rounded-xl bg-neutral-700 px-6 py-3 font-semibold text-white hover:bg-neutral-600">
            {i + 1 < questions.length ? "سؤال بعدی" : "دیدن نتیجه"}
          </button>
        )}
      </div>
    </main>
  );
}
