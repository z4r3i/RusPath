"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { lessons, allLessons } from "@/data/lessons";
import ExercisePlayer from "@/components/ExercisePlayer";
import { appPath } from "@/lib/paths";

export default function LessonContent() {
  const params = useSearchParams();
  const id = params.get("id") || "a1-u1-l1";
  const lesson = lessons[id] || lessons["a1-u1-l1"];

  const idx = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
  const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

  const [tab, setTab] = useState<"vocab" | "grammar" | "dialogue" | "practice">("vocab");
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const handleAnswer = (correct: boolean) => {
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  };

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  const tabs = [
    { key: "vocab" as const, label: "واژگان" },
    { key: "grammar" as const, label: "دستور زبان" },
    { key: "dialogue" as const, label: "دیالوگ" },
    { key: "practice" as const, label: "تمرین" },
  ];

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">{lesson.level} · درس {idx + 1}</div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{lesson.titleFa}</h1>
        <div className="mt-1 text-lg text-neutral-400" dir="ltr">{lesson.title}</div>
      </header>

      {/* Lesson nav */}
      <div className="mb-4 flex gap-2 text-sm">
        {prevLesson ? (
          <a href={appPath(`/lesson?id=${prevLesson.id}`)} className="rounded-lg bg-neutral-800 px-3 py-1.5 text-neutral-300 hover:bg-neutral-700">
            → درس قبلی
          </a>
        ) : (
          <span className="rounded-lg bg-neutral-900 px-3 py-1.5 text-neutral-700">→ درس قبلی</span>
        )}
        {nextLesson ? (
          <a href={appPath(`/lesson?id=${nextLesson.id}`)} className="rounded-lg bg-neutral-800 px-3 py-1.5 text-neutral-300 hover:bg-neutral-700">
            درس بعدی ←
          </a>
        ) : (
          <span className="rounded-lg bg-neutral-900 px-3 py-1.5 text-neutral-700">درس بعدی ←</span>
        )}
      </div>

      <nav className="mb-6 flex flex-wrap gap-2 border-b border-neutral-800 pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.key ? "bg-emerald-600 text-white" : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "vocab" && (
        <section className="space-y-3">
          <p className="mb-4 text-sm text-neutral-400">روی هر کلمه کلیک کنید تا تلفظ آن را بشنوید</p>
          {lesson.vocabulary.map((v) => (
            <button
              key={v.id}
              onClick={() => speak(v.ru)}
              className="flex w-full items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-right hover:border-emerald-700"
            >
              <div className="text-left" dir="ltr">
                <div className="text-lg font-medium text-white">{v.ru}</div>
                <div className="text-sm text-neutral-500">{v.ipa}</div>
              </div>
              <div className="text-lg text-neutral-200">{v.fa}</div>
            </button>
          ))}
        </section>
      )}

      {tab === "grammar" && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">{lesson.grammar.titleFa}</h2>
          <div className="text-xs text-neutral-500" dir="ltr">{lesson.grammar.title}</div>
          <p className="text-neutral-300 leading-relaxed">{lesson.grammar.explanation}</p>
          {lesson.grammar.table && lesson.grammar.table.length > 0 && (
            <div className="overflow-hidden rounded-xl border border-neutral-800">
              <table className="w-full text-sm">
                <tbody>
                  {lesson.grammar.table.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-neutral-900" : "bg-neutral-900/50"}>
                      <td className="px-4 py-2 text-lg text-white" dir="ltr">{row.ru}</td>
                      <td className="px-4 py-2 text-neutral-300">{row.fa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="space-y-2 rounded-xl border border-neutral-800 bg-neutral-900 p-4">
            <div className="mb-2 text-sm font-medium text-emerald-400">مثال‌ها</div>
            {lesson.grammar.examples.map((ex, i) => (
              <button
                key={i}
                onClick={() => speak(ex.ru)}
                className="flex w-full items-center justify-between rounded-lg bg-neutral-800 p-3 text-right hover:bg-neutral-700"
              >
                <span className="text-neutral-200">{ex.fa}</span>
                <span className="text-lg text-white" dir="ltr">{ex.ru}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {tab === "dialogue" && (
        <section className="space-y-3">
          <p className="mb-4 text-sm text-neutral-400">روی هر جمله کلیک کنید تا بشنوید</p>
          {lesson.dialogue.lines.map((line, i) => (
            <button
              key={i}
              onClick={() => speak(line.ru)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-right hover:border-emerald-700"
            >
              <div className="mb-1 text-xs font-medium text-emerald-400">{line.speaker}</div>
              <div className="text-lg text-white" dir="ltr">{line.ru}</div>
              <div className="mt-1 text-neutral-400">{line.fa}</div>
            </button>
          ))}
        </section>
      )}

      {tab === "practice" && (
        <section className="space-y-4">
          {score.total > 0 && (
            <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-center">
              <div className="text-sm text-neutral-400">امتیاز فعلی</div>
              <div className="text-2xl font-bold text-emerald-400">{score.correct} / {score.total}</div>
            </div>
          )}
          {lesson.exercises.map((ex, i) => (
            <ExercisePlayer key={ex.id} exercise={ex} index={i} total={lesson.exercises.length} onAnswer={handleAnswer} />
          ))}
        </section>
      )}
    </main>
  );
}
