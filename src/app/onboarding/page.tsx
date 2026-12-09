'use client';

import { useState } from "react";
import { lessonMeta } from "@/data/lessons";
import { appPath } from "@/lib/paths";

const GOALS = ["سفر", "کار", "دانشگاه", "علاقه شخصی", "مهاجرت"];
const TIMES = ["۵ دقیقه", "۱۵ دقیقه", "۳۰ دقیقه", "۱ ساعت"];
const LEVELS = ["صفر", "کمی", "متوسط", "پیشرفته"];
const CONTENTS = ["دیالوگ‌ها", "دستور زبان", "داستان‌ها", "اخبار", "شعر و طنز"];

interface Answer { goal: string; time: string; level: string; content: string }

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const [level, setLevel] = useState("");
  const [content, setContent] = useState("");
  const [phase, setPhase] = useState<"questions" | "summary">("questions");

  const canNext = step === 0 ? !!goal : step === 1 ? !!time : step === 2 ? !!level : !!content;

  const finish = () => {
    const data: Answer = { goal, time, level, content };
    localStorage.setItem("ruspath-onboarding", JSON.stringify(data));
    localStorage.setItem("ruspath-content", content);
    const map: Record<string, string> = { "صفر": "A1", "کمی": "A2", "متوسط": "B1", "پیشرفته": "C1" };
    const cefr = map[level] || "A1";
    localStorage.setItem("ruspath-level", cefr);
    const first = lessonMeta.find((m) => m.level === cefr);
    window.location.assign(appPath(first ? `/lesson?id=${first.id}` : "/learn"));
  };

  const questions = [
    { q: "چرا می‌خواهید روسی یاد بگیرید؟", opts: GOALS, val: goal, set: setGoal },
    { q: "روزانه چقدر وقت دارید؟", opts: TIMES, val: time, set: setTime },
    { q: "سطح فعلی شما؟", opts: LEVELS, val: level, set: setLevel },
    { q: "نوع محتوای مورد علاقه؟", opts: CONTENTS, val: content, set: setContent },
  ];

  const q = questions[step];

  if (phase === "summary") {
    return (
      <main dir="rtl" className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-8">
        <div className="mb-8 text-center">
          <div className="mb-2 text-sm font-medium text-emerald-400">RusPath</div>
          <h1 className="text-3xl font-bold text-white">مسیر یادگیری شما</h1>
          <p className="mt-2 text-neutral-400">بر اساس جواب‌هایتان، این مسیر ساخته شد</p>
        </div>

        <div className="mb-6 space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400">هدف</span>
            <span className="text-lg font-medium text-white">{goal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400">وقت روزانه</span>
            <span className="text-lg font-medium text-white">{time}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400">سطح</span>
            <span className="text-lg font-medium text-white">{level}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400">محتوای مورد علاقه</span>
            <span className="text-lg font-medium text-white">{content}</span>
          </div>
        </div>

        <div className="text-center">
          <button onClick={finish} className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white hover:bg-emerald-500">شروع یادگیری</button>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-8">
      <div className="mb-8 text-center">
        <div className="mb-2 text-sm font-medium text-emerald-400">RusPath</div>
        <h1 className="text-3xl font-bold text-white">خوش آمدید</h1>
        <p className="mt-2 text-neutral-400">چند سؤال کوتاه برای ساخت مسیر یادگیری شما</p>
      </div>

      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-neutral-500">
          <span>مرحله {step + 1} از ۴</span>
          <span>{Math.round(((step + (canNext ? 1 : 0)) / 4) * 100)}%</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-800">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: ((step + 1) / 4) * 100 + "%" }} />
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="mb-5 text-xl font-semibold text-white">{q.q}</h2>
        <div className="space-y-3">
          {q.opts.map((opt) => (
            <button
              key={opt}
              onClick={() => q.set(opt)}
              className={"w-full rounded-xl border px-4 py-3 text-right transition " + (q.val === opt ? "border-emerald-500 bg-emerald-950 text-white" : "border-neutral-700 bg-neutral-800 text-neutral-300 hover:border-neutral-500")}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-xl bg-neutral-800 px-5 py-2 text-sm text-neutral-300 hover:bg-neutral-700 disabled:opacity-40"
          >
            قبلی
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext}
              className="rounded-xl bg-emerald-600 px-6 py-2 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
            >
              بعدی
            </button>
          ) : (
            <button
              onClick={() => setPhase("summary")}
              disabled={!canNext}
              className="rounded-xl bg-emerald-600 px-6 py-2 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
            >
              دیدن مسیر
            </button>
          )}
        </div>
      </div>
    </main>
  );
}