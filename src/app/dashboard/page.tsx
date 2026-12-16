"use client";

import { useState, useEffect } from "react";
import { allLessons } from "@/data/lessons";
import { getCards, type SRSCard } from "@/lib/srs";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";
import { useHydrated } from "@/lib/clientStore";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const LEVEL_COLOR: Record<string, string> = {
  A1: "text-emerald-400",
  A2: "text-blue-400",
  B1: "text-amber-400",
  B2: "text-orange-400",
  C1: "text-rose-400",
  C2: "text-violet-400",
};

interface ClientData {
  cards: SRSCard[];
  dueCards: SRSCard[];
  learned: number;
  due: number;
  streak: number;
}

export default function DashboardPage() {
  const { lang, dir, tf, tr } = useLanguage();
  const hydrated = useHydrated();
  const totalWords = allLessons.reduce((n, l) => n + l.vocabulary.length, 0);
  const [client, setClient] = useState<ClientData | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    const c = getCards();
    const now = Date.now();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setClient({
      cards: c,
      dueCards: c.filter((x) => x.dueAt <= now),
      learned: c.filter((x) => x.repetitions > 0).length,
      due: c.filter((x) => x.dueAt <= now).length,
      streak: parseInt(localStorage.getItem("ruspath-streak") || "0", 10),
    });
  }, [hydrated]);

  const cards = client?.cards ?? [];
  const dueCards = client?.dueCards ?? [];
  const stats = {
    totalWords,
    learned: client?.learned ?? 0,
    due: client?.due ?? 0,
    streak: client?.streak ?? 0,
  };

  const translate = (fa: string) => (lang === "fa" ? fa : tr(fa));
  const progressPercent = stats.totalWords > 0 ? (stats.learned / stats.totalWords) * 100 : 0;

  const summary = [
    { value: stats.streak, label: tf("روز پیوسته", "day streak"), color: "text-emerald-400", ring: "from-emerald-400/20 to-emerald-600/5 ring-emerald-500/20", icon: "M12 3c1.5 3-2 4-2 7a4 4 0 0 0 8 0c0-1.5-.5-3-1.5-4.5 3 2 5.5 5 5.5 8.5a8 8 0 1 1-16 0C6 9.5 10.5 7 12 3Z" },
    { value: stats.learned, label: tf("واژه یادگرفته", "words learned"), color: "text-blue-400", ring: "from-blue-400/20 to-blue-600/5 ring-blue-500/20", icon: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" },
    { value: stats.due, label: tf("آماده مرور", "due for review"), color: "text-amber-400", ring: "from-amber-400/20 to-amber-600/5 ring-amber-500/20", icon: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" },
    { value: stats.totalWords, label: tf("کل واژگان", "total words"), color: "text-violet-400", ring: "from-violet-400/20 to-violet-600/5 ring-violet-500/20", icon: "M4 7h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2" },
  ];

  return (
    <main dir={dir} className="page-enter mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <header className="mb-7">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("پیشرفت شما", "Your progress")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("داشبورد", "Dashboard")}</h1>
      </header>

      <div className="stagger space-y-4">
        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {summary.map((s) => (
            <div key={s.label} className="surface p-4">
              <span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ${s.ring}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={s.color} aria-hidden="true">
                  <path d={s.icon} />
                </svg>
              </span>
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
              <div className="mt-0.5 text-xs text-neutral-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="surface p-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-sm text-neutral-300">{tf("پیشرفت واژگان", "Vocabulary progress")}</span>
            <span className="text-sm font-semibold text-emerald-400">{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="mt-2.5 text-xs text-neutral-500">
            {tf(
              `${stats.learned} از ${stats.totalWords} واژه یادگرفته شد`,
              `${stats.learned} of ${stats.totalWords} words learned`
            )}
          </div>
        </div>

        {/* Vocabulary mastery */}
        {cards.length > 0 && (
          <div className="surface p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              {tf("وضعیت واژگان", "Vocabulary status")}
            </h2>
            <div className="space-y-2">
              {cards.slice(0, 8).map((card) => (
                <div key={card.vocabId} className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5">
                  <span className="text-sm font-medium text-white" dir="ltr">{card.ru}</span>
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-xs text-neutral-400">{translate(card.fa)}</span>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${
                      card.repetitions === 0
                        ? "bg-white/[0.04] text-neutral-400 ring-white/10"
                        : card.repetitions < 3
                        ? "bg-amber-500/10 text-amber-300 ring-amber-500/20"
                        : "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20"
                    }`}>
                      {card.repetitions === 0
                        ? tf("جدید", "New")
                        : card.repetitions < 3
                        ? tf("در حال یادگیری", "Learning")
                        : tf("تسلط", "Mastered")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Per-level breakdown */}
        <div className="surface p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {tf("تفکیک سطوح", "Breakdown by level")}
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
            {LEVELS.map((lv) => {
              const lessons = allLessons.filter((l) => l.level === lv);
              const words = lessons.reduce((n, l) => n + l.vocabulary.length, 0);
              return (
                <a
                  key={lv}
                  href={appPath("/learn")}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-center transition hover:border-white/15 hover:bg-white/[0.05]"
                >
                  <div className={`text-xs font-bold ${LEVEL_COLOR[lv]}`}>{lv}</div>
                  <div className="mt-1 text-2xl font-bold text-white">{lessons.length}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-400">{tf(`درس`, `lessons`)}</div>
                  <div className="mt-1 text-[11px] text-neutral-500">{tf(`${words} واژه`, `${words} words`)}</div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Due today */}
        {dueCards.length > 0 && (
          <div className="surface p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              {tf("واژه‌های سررسید امروز", "Words due today")}
            </h2>
            <div className="space-y-2">
              {dueCards.slice(0, 6).map((card) => (
                <div key={card.vocabId} className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5">
                  <span className="text-sm font-medium text-white" dir="ltr">{card.ru}</span>
                  <span className="truncate text-xs text-neutral-400">{translate(card.fa)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <a href={appPath("/practice")} className="btn-secondary !py-2.5 text-sm">
                {tf("مرور این واژه‌ها", "Review these words")}
              </a>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <a href={appPath("/practice")} className="btn-primary">
            {tf("شروع مرور واژگان", "Start vocabulary review")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href={appPath("/tests")} className="btn-secondary">
            {tf("آزمون سطح", "Take a level test")}
          </a>
        </div>
      </div>
    </main>
  );
}
