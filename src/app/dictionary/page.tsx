"use client";

import { useState, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import { useLanguage } from "@/lib/i18n";

export default function DictionaryPage() {
  const { lang, dir, tf, tr } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [favorites] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set<string>();
    const stored = localStorage.getItem("ruspath-favorites");
    if (stored) {
      try {
        return new Set(JSON.parse(stored) as string[]);
      } catch {
        return new Set();
      }
    }
    return new Set();
  });

  const allWords = useMemo(() => {
    const lines = allLessons.flatMap((l) => l.dialogue.lines);
    return allLessons.flatMap((l) => l.vocabulary.map((v) => {
      const line = lines.find((ln) => ln.ru.toLowerCase().includes(v.ru.toLowerCase()));
      return { ...v, lessonTitle: l.titleFa, example: line ? { ru: line.ru, fa: line.fa } : null };
    }));
  }, []);

  const translate = (fa: string) => (lang === "fa" ? fa : tr(fa));

  const categories = useMemo(() => {
    const cats = new Set(allWords.map((w) => w.category));
    return ["all", "favorites", ...Array.from(cats)];
  }, [allWords]);

  const filtered = useMemo(() => {
    let result = allWords;
    if (category !== "all") {
      if (category === "favorites") {
        result = result.filter((w) => favorites.has(w.id));
      } else {
        result = result.filter((w) => w.category === category);
      }
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (w) =>
          w.ru.toLowerCase().includes(q) ||
          w.fa.includes(q) ||
          (lang === "fa" ? w.fa : tr(w.fa)).toLowerCase().includes(q) ||
          w.ipa.toLowerCase().includes(q)
      );
    }
    return result;
  }, [allWords, query, category, favorites, lang, tr]);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  return (
    <main dir={dir} className="page-enter mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <header className="mb-6">
        <div className="mb-1 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("مرجع واژگان", "Vocabulary reference")}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{tf("واژه‌نامه", "Dictionary")}</h1>
        <p className="mt-2 text-sm text-neutral-400">
          {tf(`جستجو در ${allWords.length} واژه — کلیک روی کلمه برای تلفظ`, `Search ${allWords.length} words — click a word to hear it`)}
        </p>
      </header>

      {/* Search */}
      <div className="sticky top-[58px] z-30 -mx-4 mb-4 bg-[#07090c]/85 px-4 py-2 backdrop-blur-lg">
        <div className="relative">
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tf("جستجو (روسی، فارسی، یا IPA)...", "Search (Russian, English, or IPA)...")}
            className="input-base !pl-11"
            dir="ltr"
          />
        </div>
      </div>

      {/* Category filter */}
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`chip ${category === cat ? "chip-active" : ""}`}
          >
            {cat === "all" ? tf("همه", "All") : cat === "favorites" ? tf("دلخواه", "Favorites") : cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="surface p-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-neutral-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <div className="text-neutral-400">{tf("واژه‌ای یافت نشد", "No words found")}</div>
        </div>
      ) : (
        <div className="stagger grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {filtered.map((word) => (
            <button
              key={word.id}
              onClick={() => speak(word.ru)}
              className="surface surface-hover flex w-full items-start justify-between gap-4 p-4 text-start"
            >
              <div className="min-w-0 text-start" dir="ltr">
                <div className="text-lg font-medium text-white">{word.ru}</div>
                <div className="mt-0.5 text-xs text-neutral-500">{word.ipa}</div>
                {word.example && (
                  <div className="mt-2 text-xs text-neutral-500" dir="auto">
                    <span dir="ltr">{word.example.ru}</span> — {translate(word.example.fa)}
                  </div>
                )}
              </div>
              <div className="shrink-0 text-end">
                <div className="text-neutral-200">{translate(word.fa)}</div>
                <div className="mt-1 inline-flex rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-neutral-500">
                  {word.category}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
