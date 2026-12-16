"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { lessons, allLessons } from "@/data/lessons";
import ExercisePlayer from "@/components/ExercisePlayer";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

const speakerIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
  </svg>
);

export default function LessonContent() {
  const { lang, dir, tf, tr } = useLanguage();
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
    {
      key: "vocab" as const,
      label: tf("واژگان", "Vocabulary"),
      icon: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z",
    },
    {
      key: "grammar" as const,
      label: tf("دستور زبان", "Grammar"),
      icon: "M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4",
    },
    {
      key: "dialogue" as const,
      label: tf("دیالوگ", "Dialogue"),
      icon: "M8 10h8M8 14h5M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z",
    },
    {
      key: "practice" as const,
      label: tf("تمرین", "Practice"),
      icon: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 13l2 2 4-4",
    },
  ];

  return (
    <main dir={dir} className="page-enter mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <header className="surface mb-6 p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300 ring-1 ring-emerald-500/25">
            {lesson.level}
          </span>
          <span className="text-neutral-500">
            {tf(`درس ${idx + 1} از ${allLessons.length}`, `Lesson ${idx + 1} of ${allLessons.length}`)}
          </span>
          <span className="ms-auto flex gap-2">
            {prevLesson ? (
              <a href={appPath(`/lesson?id=${prevLesson.id}`)} className="btn-secondary !px-3 !py-1.5 !text-xs" aria-label={tf("درس قبلی", "Previous lesson")}>
                {tf("→ قبلی", "← Prev")}
              </a>
            ) : (
              <span className="btn-secondary pointer-events-none !px-3 !py-1.5 !text-xs opacity-30">{tf("→ قبلی", "← Prev")}</span>
            )}
            {nextLesson ? (
              <a href={appPath(`/lesson?id=${nextLesson.id}`)} className="btn-secondary !px-3 !py-1.5 !text-xs" aria-label={tf("درس بعدی", "Next lesson")}>
                {tf("بعدی ←", "Next →")}
              </a>
            ) : (
              <span className="btn-secondary pointer-events-none !px-3 !py-1.5 !text-xs opacity-30">{tf("بعدی ←", "Next →")}</span>
            )}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {lang === "fa" ? lesson.titleFa : lesson.title}
        </h1>
        {lang === "fa" && (
          <div className="mt-1 text-base text-neutral-400" dir="ltr">{lesson.title}</div>
        )}
      </header>

      <nav className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-white/5 bg-white/[0.025] p-1.5 sm:grid-cols-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              tab === t.key
                ? "bg-emerald-500/15 text-emerald-300 shadow-sm ring-1 ring-emerald-500/25"
                : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={t.icon} />
            </svg>
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "vocab" && (
        <section className="space-y-2.5">
          <p className="mb-3 text-sm text-neutral-500">
            {tf("روی هر کلمه کلیک کنید تا تلفظ آن را بشنوید", "Click any word to hear its pronunciation")}
          </p>
          {lesson.vocabulary.map((v) => (
            <button
              key={v.id}
              onClick={() => speak(v.ru)}
              className="surface surface-hover flex w-full items-center justify-between gap-4 p-4 text-start"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20 sm:flex">
                  {speakerIcon}
                </span>
                <div className="text-start" dir="ltr">
                  <div className="text-lg font-medium text-white">{v.ru}</div>
                  <div className="text-xs text-neutral-500">{v.ipa}</div>
                </div>
              </div>
              <div className="text-end text-base text-neutral-200 sm:text-lg">
                {lang === "fa" ? v.fa : tr(v.fa)}
              </div>
            </button>
          ))}
        </section>
      )}

      {tab === "grammar" && (
        <section className="space-y-4">
          <div className="surface p-5 sm:p-6">
            <h2 className="text-xl font-bold text-white">
              {lang === "fa" ? lesson.grammar.titleFa : lesson.grammar.title}
            </h2>
            {lang === "fa" && (
              <div className="mt-1 text-xs text-neutral-500" dir="ltr">{lesson.grammar.title}</div>
            )}
            <p className="mt-4 leading-relaxed text-neutral-300">
              {lang === "fa" ? lesson.grammar.explanation : tr(lesson.grammar.explanation)}
            </p>
          </div>

          {lesson.grammar.table && lesson.grammar.table.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-white/8">
              <table className="w-full text-sm">
                <tbody>
                  {lesson.grammar.table.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white/[0.035]" : "bg-white/[0.015]"}>
                      <td className="px-4 py-3 text-lg font-medium text-white" dir="ltr">{row.ru}</td>
                      <td className="px-4 py-3 text-neutral-300">
                        {lang === "fa" ? row.fa : tr(row.fa)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="surface p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
              </svg>
              {tf("مثال‌ها", "Examples")}
            </div>
            <div className="space-y-2">
              {lesson.grammar.examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => speak(ex.ru)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3.5 text-start transition hover:border-emerald-500/25 hover:bg-white/[0.05]"
                >
                  <span className="text-neutral-200">{lang === "fa" ? ex.fa : tr(ex.fa)}</span>
                  <span className="shrink-0 text-lg text-white" dir="ltr">{ex.ru}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === "dialogue" && (
        <section className="space-y-3">
          <p className="mb-3 text-sm text-neutral-500">
            {tf("روی هر جمله کلیک کنید تا بشنوید", "Click any sentence to hear it")}
          </p>
          {lesson.dialogue.lines.map((line, i) => (
            <button
              key={i}
              onClick={() => speak(line.ru)}
              className="surface surface-hover w-full p-4 text-start"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] font-bold text-emerald-300">
                  {line.speaker.slice(0, 1)}
                </span>
                <span className="text-xs font-medium text-emerald-400">{line.speaker}</span>
              </div>
              <div className="text-lg text-white" dir="ltr">{line.ru}</div>
              <div className="mt-1.5 text-sm text-neutral-400">{lang === "fa" ? line.fa : tr(line.fa)}</div>
            </button>
          ))}
        </section>
      )}

      {tab === "practice" && (
        <section className="space-y-4">
          {score.total > 0 && (
            <div className="surface flex items-center justify-between p-4">
              <span className="text-sm text-neutral-400">{tf("امتیاز فعلی", "Current score")}</span>
              <span className="text-2xl font-bold text-emerald-400">{score.correct} / {score.total}</span>
            </div>
          )}
          {lesson.exercises.map((ex, i) => (
            <ExercisePlayer
              key={`${ex.id}-${lang}`}
              exercise={ex}
              index={i}
              total={lesson.exercises.length}
              onAnswer={handleAnswer}
            />
          ))}
        </section>
      )}
    </main>
  );
}
