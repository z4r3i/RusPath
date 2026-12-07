"use client";

import { useState, useEffect } from "react";
import { allLessons } from "@/data/lessons";
import { getCards, type SRSCard } from "@/lib/srs";

interface Stats {
  totalWords: number;
  learned: number;
  due: number;
  streak: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [cards, setCards] = useState<SRSCard[]>([]);

  useEffect(() => {
    const c = getCards();
    const now = Date.now();
    const learned = c.filter((x) => x.repetitions > 0).length;
    const due = c.filter((x) => x.dueAt <= now).length;
    const streak = parseInt(localStorage.getItem("ruspath-streak") || "0", 10);
    const totalWords = allLessons.reduce((n, l) => n + l.vocabulary.length, 0);
    setStats({ totalWords, learned, due, streak });
    setCards(c);
  }, []);

  if (!stats) {
    return (
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center text-neutral-400">در حال بارگذاری...</div>
      </main>
    );
  }

  const progressPercent = stats.totalWords > 0 ? (stats.learned / stats.totalWords) * 100 : 0;

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8">
        <div className="mb-1 text-xs font-medium text-emerald-400">پیشرفت شما</div>
        <h1 className="text-3xl font-bold text-white">داشبورد</h1>
      </header>

      <div className="space-y-6">
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-center">
              <div className="text-3xl font-bold text-emerald-400">{stats.streak}</div>
              <div className="mt-1 text-xs text-neutral-400">روز پیوسته</div>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-center">
              <div className="text-3xl font-bold text-blue-400">{stats.learned}</div>
              <div className="mt-1 text-xs text-neutral-400">واژه یادگرفته</div>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-center">
              <div className="text-3xl font-bold text-amber-400">{stats.due}</div>
              <div className="mt-1 text-xs text-neutral-400">آماده مرور</div>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4 text-center">
              <div className="text-3xl font-bold text-violet-400">{stats.totalWords}</div>
              <div className="mt-1 text-xs text-neutral-400">کل واژگان</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
            <div className="mb-2 flex justify-between">
              <span className="text-sm text-neutral-400">پیشرفت واژگان</span>
              <span className="text-sm font-medium text-emerald-400">{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-3 rounded-full bg-neutral-800">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="mt-2 text-xs text-neutral-500">
              {stats.learned} از {stats.totalWords} واژه یادگرفته شد
            </div>
          </div>

          {/* Vocabulary mastery */}
          {cards.length > 0 && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
              <h2 className="mb-4 text-lg font-semibold text-white">وضعیت واژگان</h2>
              <div className="space-y-2">
                {cards.slice(0, 8).map((card) => (
                  <div key={card.vocabId} className="flex items-center justify-between rounded-lg bg-neutral-800/50 px-3 py-2">
                    <span className="text-sm text-white" dir="ltr">{card.ru}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-400">{card.fa}</span>
                      <span className={`rounded px-2 py-0.5 text-xs ${
                        card.repetitions === 0 ? "bg-neutral-700 text-neutral-400" :
                        card.repetitions < 3 ? "bg-amber-900 text-amber-300" :
                        "bg-emerald-900 text-emerald-300"
                      }`}>
                        {card.repetitions === 0 ? "جدید" : card.repetitions < 3 ? "در حال یادگیری" : "تسلط"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="text-center">
            <a href="/practice" className="inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-500">
              شروع مرور واژگان
            </a>
          </div>
        </div>
    </main>
  );
}
