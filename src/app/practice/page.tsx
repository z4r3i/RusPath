"use client";

import { useState, useEffect } from "react";
import { allLessons } from "@/data/lessons";
import { addCards, getDueCards, reviewCard, type SRSCard } from "@/lib/srs";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";
import { useHydrated } from "@/lib/clientStore";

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
  const { lang, dir, tf, tr } = useLanguage();
  const hydrated = useHydrated();
  const [cards, setCards] = useState<SRSCard[] | null>(null);
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ reviewed: 0, again: 0, good: 0, easy: 0 });

  useEffect(() => {
    if (!hydrated) return;
    addCards(allLessons.flatMap((l) => l.vocabulary));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCards(getDueCards());
  }, [hydrated]);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  const translate = (fa: string) => (lang === "fa" ? fa : tr(fa));

  const restart = () => {
    setCards(getDueCards());
    setCurrent(0);
    setRevealed(false);
    setStats({ reviewed: 0, again: 0, good: 0, easy: 0 });
  };

  if (cards === null) {
    return (
      <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-12">
        <div className="surface flex flex-col items-center gap-3 p-10 text-center">
          <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
          <span className="text-sm text-neutral-400">{tf("در حال آماده‌سازی کارت‌ها...", "Preparing your cards...")}</span>
        </div>
      </main>
    );
  }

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

  if (cards.length === 0) {
    return (
      <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-12">
        <div className="surface p-8 text-center sm:p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-3xl ring-1 ring-emerald-500/20">🎉</div>
          <h2 className="mb-2 text-2xl font-bold text-white">
            {stats.reviewed > 0
              ? tf("همه کارت‌ها مرور شد!", "All cards reviewed!")
              : tf("کارت‌های سررسید ندارید", "You have no cards due")}
          </h2>
          {stats.reviewed > 0 && (
            <div className="mb-4 text-neutral-400">
              {tf(
                `${stats.reviewed} کارت مرور شد · ${stats.easy} آسان · ${stats.good} خوب · ${stats.again} تکرار`,
                `${stats.reviewed} cards reviewed · ${stats.easy} easy · ${stats.good} good · ${stats.again} again`
              )}
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={appPath("/practice/speaking")} className="btn-secondary text-sm">
              {tf("تمرین تلفظ", "Pronunciation practice")}
            </a>
            <a href={appPath("/lesson")} className="btn-secondary text-sm">
              {tf("بازگشت به درس", "Back to lesson")}
            </a>
            <button onClick={restart} className="btn-primary !py-2.5 text-sm">
              {tf("مرور دوباره (تست)", "Review again (test)")}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const card = cards[current];
  const progress = ((current + 1) / cards.length) * 100;

  return (
    <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <header className="mb-6">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("مرور فلش‌کارت · SRS", "Flashcard review · SRS")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("تمرین واژگان", "Vocabulary practice")}</h1>
      </header>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="mb-1.5 flex justify-between text-xs text-neutral-500">
          <span>{tf(`کارت ${current + 1} از ${cards.length}`, `Card ${current + 1} of ${cards.length}`)}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Card */}
      <div className="relative mb-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.015] p-8 text-center shadow-2xl shadow-black/40 sm:p-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="relative">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-400" dir="ltr">
            <span>{card.ipa}</span>
          </div>
          <div className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl" dir="ltr">{card.ru}</div>

          {revealed ? (
            <div className="border-t border-white/10 pt-5">
              <div className="text-2xl font-medium text-emerald-300">{translate(card.fa)}</div>
            </div>
          ) : (
            <button
              onClick={() => setRevealed(true)}
              className="btn-primary !px-8"
            >
              {tf("نمایش معنی", "Show meaning")}
            </button>
          )}

          <div className="mt-5">
            <button
              onClick={() => speak(card.ru)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-neutral-300 transition hover:border-white/20 hover:text-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
              </svg>
              {tf("تلفظ", "Pronounce")}
            </button>
          </div>
        </div>
      </div>

      {/* Rating buttons */}
      {revealed && (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          <button onClick={() => handleReview(0)} className="rounded-xl border border-red-500/25 bg-red-500/10 px-2 py-3.5 text-sm font-medium text-red-200 transition hover:border-red-400/50 hover:bg-red-500/20">
            {tf("تکرار", "Again")}
          </button>
          <button onClick={() => handleReview(1)} className="rounded-xl border border-orange-500/25 bg-orange-500/10 px-2 py-3.5 text-sm font-medium text-orange-200 transition hover:border-orange-400/50 hover:bg-orange-500/20">
            {tf("سخت", "Hard")}
          </button>
          <button onClick={() => handleReview(2)} className="rounded-xl border border-blue-500/25 bg-blue-500/10 px-2 py-3.5 text-sm font-medium text-blue-200 transition hover:border-blue-400/50 hover:bg-blue-500/20">
            {tf("خوب", "Good")}
          </button>
          <button onClick={() => handleReview(3)} className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2 py-3.5 text-sm font-medium text-emerald-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/20">
            {tf("آسان", "Easy")}
          </button>
        </div>
      )}

      <div className="mt-6 text-center">
        <a href={appPath("/lesson")} className="text-sm text-neutral-500 transition hover:text-neutral-300">
          {tf("بازگشت به درس", "Back to lesson")}
        </a>
      </div>
    </main>
  );
}
