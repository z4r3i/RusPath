"use client";

import { useState, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import { useLanguage } from "@/lib/i18n";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function LibraryPage() {
  const { lang, dir, tf, tr } = useLanguage();
  const [showTranslation, setShowTranslation] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState("all");

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  const translate = (fa: string) => (lang === "fa" ? fa : tr(fa));

  const shown = useMemo(
    () => allLessons.filter((l) => levelFilter === "all" || l.level === levelFilter),
    [levelFilter]
  );

  return (
    <main dir={dir} className="page-enter mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <header className="mb-6">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("دیالوگ‌های واقعی", "Real dialogues")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("کتابخانه دیالوگ", "Dialogue library")}</h1>
        <p className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">
          {tf("تمام دیالوگ‌های درس‌ها — روی هر جمله کلیک کنید تا بشنوید", "All lesson dialogues — click any sentence to hear it")}
        </p>
      </header>

      {/* Controls */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {["all", ...LEVELS].map((lv) => (
            <button
              key={lv}
              onClick={() => { setLevelFilter(lv); setExpandedId(null); }}
              className={`chip !px-3 ${levelFilter === lv ? "chip-active" : ""}`}
            >
              {lv === "all" ? tf("همه", "All") : lv}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className={`chip ${showTranslation ? "chip-active" : ""}`}
            aria-pressed={showTranslation}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {showTranslation ? <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /> : <path d="M3 3l18 18M10.6 10.7a2.5 2.5 0 0 0 3.4 3.4M9.9 5.2A10.6 10.6 0 0 1 12 5c6.5 0 10 7 10 7a17.5 17.5 0 0 1-3.2 4.1M6.2 6.2A17.2 17.2 0 0 0 2 12s3.5 7 10 7c1.6 0 3.1-.4 4.4-1" />}
            </svg>
            {showTranslation ? tf("ترجمه: نمایش", "Translation: on") : tf("ترجمه: مخفی", "Translation: off")}
          </button>
        </div>
      </div>

      <div className="mb-4 text-xs text-neutral-500">
        {tf(
          `${shown.length} درس · برای تمرین شنیداری ترجمه را مخفی کنید`,
          `${shown.length} lessons · hide the translation for listening practice`
        )}
      </div>

      <div className="stagger space-y-3">
        {shown.map((lesson) => {
          const isExpanded = expandedId === lesson.id;
          return (
            <div
              key={lesson.id}
              className={`surface overflow-hidden transition ${isExpanded ? "border-emerald-500/25" : "surface-hover"}`}
            >
              {/* Lesson header — clickable */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                className="flex w-full items-center justify-between gap-4 p-4 text-start sm:px-5"
                aria-expanded={isExpanded}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/20">
                    {lesson.level}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-base font-semibold text-white sm:text-lg">
                      {lang === "fa" ? lesson.titleFa : lesson.title}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500">
                      {tf(`${lesson.dialogue.lines.length} جمله`, `${lesson.dialogue.lines.length} lines`)}
                    </div>
                  </div>
                </div>
                <svg
                  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className={`shrink-0 text-neutral-500 transition-transform duration-200 ${isExpanded ? "rotate-180 text-emerald-300" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {/* Dialogue lines */}
              {isExpanded && (
                <div className="space-y-2 border-t border-white/5 bg-black/15 p-4 sm:px-5">
                  {lesson.dialogue.lines.map((line, i) => (
                    <button
                      key={i}
                      onClick={() => speak(line.ru)}
                      className="group w-full rounded-xl border border-white/5 bg-white/[0.03] p-3.5 text-start transition hover:border-emerald-500/25 hover:bg-white/[0.05]"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-emerald-400">{line.speaker}</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/[0.05] text-neutral-500 transition group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
                          </svg>
                        </span>
                      </div>
                      <div className="text-lg text-white" dir="ltr">{line.ru}</div>
                      {showTranslation && (
                        <div className="mt-1.5 text-sm text-neutral-400">{translate(line.fa)}</div>
                      )}
                    </button>
                  ))}

                  {/* Play all button */}
                  <button
                    onClick={() => {
                      const text = lesson.dialogue.lines.map((l) => l.ru).join(" ");
                      speak(text);
                    }}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    {tf("پخش کل دیالوگ", "Play whole dialogue")}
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
