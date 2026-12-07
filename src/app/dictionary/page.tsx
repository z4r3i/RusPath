"use client";

import { useState, useMemo } from "react";
import { allLessons } from "@/data/lessons";

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const allWords = useMemo(() => {
    const lines = allLessons.flatMap((l) => l.dialogue.lines);
    return allLessons.flatMap((l) => l.vocabulary.map((v) => {
      const line = lines.find((ln) => ln.ru.toLowerCase().includes(v.ru.toLowerCase()));
      return { ...v, lessonTitle: l.titleFa, example: line ? { ru: line.ru, fa: line.fa } : null };
    }));
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(allWords.map((w) => w.category));
    return ["all", ...Array.from(cats)];
  }, [allWords]);

  const filtered = useMemo(() => {
    let result = allWords;
    if (category !== "all") result = result.filter((w) => w.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (w) => w.ru.toLowerCase().includes(q) || w.fa.includes(q) || w.ipa.toLowerCase().includes(q)
      );
    }
    return result;
  }, [allWords, query, category]);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">مرجع واژگان</div>
        <h1 className="text-3xl font-bold text-white">واژه‌نامه</h1>
        <p className="mt-2 text-sm text-neutral-400">جستجو در {allWords.length} واژه — کلیک روی کلمه برای تلفظ</p>
      </header>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجو (روسی، فارسی، یا IPA)..."
          className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-white placeholder:text-neutral-600 focus:border-emerald-500 focus:outline-none"
          dir="ltr"
        />
      </div>

      {/* Category filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${
              category === cat
                ? "bg-emerald-600 text-white"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            {cat === "all" ? "همه" : cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center text-neutral-400">
          واژه‌ای یافت نشد
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((word) => (
            <button
              key={word.id}
              onClick={() => speak(word.ru)}
              className="flex w-full items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-right transition hover:border-emerald-700"
            >
              <div className="text-left" dir="ltr">
                <div className="text-lg font-medium text-white">{word.ru}</div>
                <div className="text-xs text-neutral-500">{word.ipa}</div>
              </div>
              <div className="text-right">
                <div className="text-neutral-200">{word.fa}</div>
                <div className="mt-0.5 text-xs text-neutral-600">{word.category}</div>
                {word.example && (
                  <div className="mt-1 text-xs text-neutral-500" dir="ltr">{word.example.ru} — {word.example.fa}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
