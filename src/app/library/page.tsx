"use client";

import { useState } from "react";
import { allLessons } from "@/data/lessons";

export default function LibraryPage() {
  const [showFa, setShowFa] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">دیالوگ‌های واقعی</div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">کتابخانه دیالوگ</h1>
        <p className="mt-2 text-sm text-neutral-400">تمام دیالوگ‌های درس‌ها — روی هر جمله کلیک کنید تا بشنوید</p>
      </header>

      {/* Toggle translation */}
      <div className="mb-6 flex items-center gap-2">
        <button
          onClick={() => setShowFa(!showFa)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            showFa ? "bg-emerald-600 text-white" : "bg-neutral-800 text-neutral-400"
          }`}
        >
          {showFa ? "ترجمه: نمایش" : "ترجمه: مخفی"}
        </button>
        <span className="text-xs text-neutral-500">
          برای تمرین شنیداری ترجمه را مخفی کنید
        </span>
      </div>

      <div className="space-y-4">
        {allLessons.map((lesson) => {
          const isExpanded = expandedId === lesson.id;
          return (
            <div key={lesson.id} className="rounded-2xl border border-neutral-800 bg-neutral-900">
              {/* Lesson header — clickable */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                className="flex w-full items-center justify-between p-4 text-right"
              >
                <div>
                  <div className="mb-0.5 text-xs text-emerald-400">{lesson.level}</div>
                  <div className="text-lg font-semibold text-white">{lesson.titleFa}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-500">{lesson.dialogue.lines.length} جمله</span>
                  <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className={`text-neutral-500 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>

              {/* Dialogue lines */}
              {isExpanded && (
                <div className="space-y-2 border-t border-neutral-800 p-4">
                  {lesson.dialogue.lines.map((line, i) => (
                    <button
                      key={i}
                      onClick={() => speak(line.ru)}
                      className="w-full rounded-xl bg-neutral-800/50 p-3 text-right transition hover:bg-neutral-800"
                    >
                      <div className="mb-1 text-xs font-medium text-emerald-400">{line.speaker}</div>
                      <div className="text-lg text-white" dir="ltr">{line.ru}</div>
                      {showFa && <div className="mt-1 text-sm text-neutral-400">{line.fa}</div>}
                    </button>
                  ))}

                  {/* Play all button */}
                  <button
                    onClick={() => {
                      const text = lesson.dialogue.lines.map((l) => l.ru).join(" ");
                      speak(text);
                    }}
                    className="mt-2 w-full rounded-xl bg-emerald-950 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-900"
                  >
                    ▶ پخش کل دیالوگ
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
