"use client";

import { useState, useEffect } from "react";
import { allLessons } from "@/data/lessons";
import { addCards, getDueCards, reviewCard, type SRSCard } from "@/lib/srs";

function updateStreak() {
  if (typeof window === "undefined") return;
  const today = new Date().toLocaleDateString("en-CA");
  const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
  const prevDate = localStorage.getItem("ruspath-streak-date") || "";
  const prevCount = parseInt(localStorage.getItem("ruspath-streak") || "0", 10);
  let count = prevCount;
  if (prevDate === today) count = prevCount;
  else if (prevDate === yesterday) count = prevCount + 1;
  else count = 1;
  localStorage.setItem("ruspath-streak", String(count));
  localStorage.setItem("ruspath-streak-date", today);
}

export default function PracticePage() {
  const [cards, setCards] = useState<SRSCard[]>([]);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    addCards(allLessons.flatMap((l) => l.vocabulary));
    setCards(getDueCards());
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8 text-center text-neutral-400">
        در حال بارگذاری کارت‌ها...
      </main>
    );
  }
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ reviewed: 0, again: 0, good: 0, easy: 0 });

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  const handleReview = (quality: 0 | 1 | 2 | 3) => {
    if (cards.length === 0) return;
    const card = cards[current];
    reviewCard(card.vocabId, quality);
    updateStreak();
    setStats((s) => ({
      reviewed: s.reviewed + 1,
      again: s.again + (quality === 0 ? 1 : 0),
      good: s.good + (quality === 2 ? 1 : 0),
      easy: s.easy + (quality === 3 ? 1 : 0),
    }));
    setRevealed(false);
    if (current + 1 < cards.length) {
      setCurrent(current + 1);
    } else {
      setCards([]);
    }
  };

  const restart = () => {
    setCards(getDueCards());
    setCurrent(0);
    setRevealed(false);
    setStats({ reviewed: 0, again: 0, good: 0, easy: 0 });
  };

  if (cards.length === 0) {
    return (
      <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
          <div className="mb-3 text-5xl">🎉</div>
          <h2 className="mb-2 text-2xl font-bold text-white">
            {stats.reviewed > 0 ? "همه کارت‌ها مرور شد!" : "کارت‌های سررسید ندارید"}
          </h2>
          {stats.reviewed > 0 && (
            <div className="mb-4 text-neutral-400">
              {stats.reviewed} کارت مرور شد · {stats.easy} آسان · {stats.good} خوب · {stats.again} تکرار
            </div>
          )}
          <div className="mt-6 flex justify-center gap-3">
            <a href="/practice/speaking" className="rounded-xl bg-neutral-800 px-5 py-3 text-sm text-neutral-200 hover:bg-neutral-700">
              تمرین تلفظ
            </a>
            <a href="/lesson" className="rounded-xl bg-neutral-800 px-5 py-3 text-sm text-neutral-200 hover:bg-neutral-700">
              بازگشت به درس
            </a>
            <button onClick={restart} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500">
              مرور دوباره (تست)
            </button>
          </div>
        </div>
      </main>
    );
  }

  const card = cards[current];
  const progress = ((current + 1) / cards.length) * 100;

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">مرور فلش‌کارت · SRS</div>
        <h1 className="text-2xl font-bold text-white">تمرین واژگان</h1>
      </header>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-neutral-500">
          <span>کارت {current + 1} از {cards.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-800">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Card */}
      <div className="mb-6 rounded-2xl border border-neutral-800 bg-gradient-to-b from-neutral-900 to-neutral-900/50 p-8 text-center shadow-xl">
        <div className="mb-2 text-xs text-neutral-500" dir="ltr">{card.ipa}</div>
        <div className="mb-4 text-4xl font-bold text-white" dir="ltr">{card.ru}</div>

        {revealed ? (
          <div className="border-t border-neutral-800 pt-4">
            <div className="text-2xl text-emerald-400">{card.fa}</div>
          </div>
        ) : (
          <button
            onClick={() => setRevealed(true)}
            className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white hover:bg-emerald-500"
          >
            نمایش معنی
          </button>
        )}

        <button
          onClick={() => speak(card.ru)}
          className="mt-4 rounded-lg bg-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700"
        >
          🔊 تلفظ
        </button>
      </div>

      {/* Rating buttons */}
      {revealed && (
        <div className="grid grid-cols-4 gap-3">
          <button onClick={() => handleReview(0)} className="rounded-xl border border-red-800 bg-red-950 px-3 py-3 text-sm text-red-200 hover:bg-red-900">
            تکرار
          </button>
          <button onClick={() => handleReview(1)} className="rounded-xl border border-orange-800 bg-orange-950 px-3 py-3 text-sm text-orange-200 hover:bg-orange-900">
            سخت
          </button>
          <button onClick={() => handleReview(2)} className="rounded-xl border border-blue-800 bg-blue-950 px-3 py-3 text-sm text-blue-200 hover:bg-blue-900">
            خوب
          </button>
          <button onClick={() => handleReview(3)} className="rounded-xl border border-emerald-800 bg-emerald-950 px-3 py-3 text-sm text-emerald-200 hover:bg-emerald-900">
            آسان
          </button>
        </div>
      )}

      <div className="mt-6 text-center">
        <a href="/lesson" className="text-sm text-neutral-500 hover:text-neutral-300">بازگشت به درس</a>
      </div>
    </main>
  );
}
