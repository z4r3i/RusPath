"use client";

import { type ReactNode } from "react";
import { allLessons } from "@/data/lessons";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";
import { useStoredString } from "@/lib/clientStore";

interface Feature {
  href: string;
  fa: string;
  en: string;
  descFa: string;
  descEn: string;
  icon: ReactNode;
  accent: string;
}

const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Home() {
  const { dir, tf } = useLanguage();
  const level = useStoredString("ruspath-level", "A1") || "A1";

  const totalLessons = allLessons.length;
  const totalWords = allLessons.reduce((n, l) => n + l.vocabulary.length, 0);

  const features: Feature[] = [
    {
      href: "/learn", fa: "درس‌ها", en: "Lessons",
      descFa: "۹۶ درس ساخت‌یافته در شش سطح CEFR",
      descEn: "96 structured lessons across all six CEFR levels",
      icon: icon("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"),
      accent: "from-emerald-400/20 to-emerald-600/5 text-emerald-300 ring-emerald-500/20",
    },
    {
      href: "/practice", fa: "فلش‌کارت‌ها", en: "Flashcards",
      descFa: "مرور فاصله‌دار هوشمند با سیستم SRS",
      descEn: "Smart spaced repetition with SRS scheduling",
      icon: icon("M4 7h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"),
      accent: "from-blue-400/20 to-blue-600/5 text-blue-300 ring-blue-500/20",
    },
    {
      href: "/alphabet", fa: "الفبا", en: "Alphabet",
      descFa: "۳۳ حرف سیریلیک با تلفظ صوتی",
      descEn: "Master all 33 Cyrillic letters with audio",
      icon: icon("M5 7V5h14v2M12 5v14M9 19h6"),
      accent: "from-amber-400/20 to-amber-600/5 text-amber-300 ring-amber-500/20",
    },
    {
      href: "/dictionary", fa: "واژه‌نامه", en: "Dictionary",
      descFa: "جستجو در ۱٬۴۷۲ واژه با IPA و مثال",
      descEn: "Search 1,472 words with IPA and examples",
      icon: icon("M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM21 21l-4.8-4.8"),
      accent: "from-violet-400/20 to-violet-600/5 text-violet-300 ring-violet-500/20",
    },
    {
      href: "/library", fa: "دیالوگ‌ها", en: "Dialogues",
      descFa: "مکالمه‌های واقعی با پخش صوتی",
      descEn: "Real-life conversations with text-to-speech",
      icon: icon("M8 10h8M8 14h5M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"),
      accent: "from-rose-400/20 to-rose-600/5 text-rose-300 ring-rose-500/20",
    },
    {
      href: "/chat", fa: "معلم AI", en: "AI Tutor",
      descFa: "گفتگو با آننا، هم‌سطح سطح شما",
      descEn: "Chat with Anna, your level-aware Russian tutor",
      icon: icon("M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3ZM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"),
      accent: "from-cyan-400/20 to-cyan-600/5 text-cyan-300 ring-cyan-500/20",
    },
    {
      href: "/practice/speaking", fa: "تمرین تلفظ", en: "Pronunciation",
      descFa: "بلند بخوانید و بازخورد فوری بگیرید",
      descEn: "Speak aloud and get instant feedback",
      icon: icon("M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM19 11a7 7 0 0 1-14 0M12 18v3M8 21h8"),
      accent: "from-orange-400/20 to-orange-600/5 text-orange-300 ring-orange-500/20",
    },
    {
      href: "/tests", fa: "آزمون‌ها", en: "Tests",
      descFa: "ارزیابی سطح با ۲۰ سؤال در هر مقطع",
      descEn: "Check your progress with per-level assessments",
      icon: icon("M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6M9 13l2 2 4-4"),
      accent: "from-teal-400/20 to-teal-600/5 text-teal-300 ring-teal-500/20",
    },
    {
      href: "/dashboard", fa: "پیشرفت", en: "Progress",
      descFa: "پیگیری زنجیره، واژگان و مرورهای امروز",
      descEn: "Track streak, learned words and due reviews",
      icon: icon("M4 19V5M4 19h16M8 15l3-4 3 2 4-6"),
      accent: "from-indigo-400/20 to-indigo-600/5 text-indigo-300 ring-indigo-500/20",
    },
  ];

  return (
    <main dir={dir} className="page-enter mx-auto flex min-h-[calc(100vh-58px)] max-w-6xl flex-col px-4 py-10 sm:py-16">
      {/* Hero */}
      <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          {tf("چارچوب CEFR · از A1 تا C2", "CEFR framework · A1 to C2")}
        </div>
        <h1 className="gradient-text mb-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {tf("روسی را روان یاد بگیرید", "Learn Russian, beautifully")}
        </h1>
        <p className="mb-8 max-w-xl text-pretty text-base text-neutral-400 sm:text-lg">
          {tf(
            "دروس ساخت‌یافته، فلش‌کارت هوشمند، مکالمه و تمرین تلفظ — همه در یک مسیر یادگیری شخصی.",
            "Structured lessons, smart flashcards, real dialogues, and pronunciation practice — all in one personalized path."
          )}
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a href={appPath("/onboarding")} className="btn-primary w-full sm:w-auto">
            {tf("شروع یادگیری", "Start learning")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={dir === "rtl" ? "rotate-180" : ""}>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href={appPath("/learn")} className="btn-secondary w-full sm:w-auto">
            {tf("مشاهده درس‌ها", "Browse lessons")}
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-3">
          <div className="surface px-3 py-4">
            <div className="text-2xl font-bold text-emerald-400">{totalLessons}</div>
            <div className="mt-1 text-xs text-neutral-500">{tf("درس", "Lessons")}</div>
          </div>
          <div className="surface px-3 py-4">
            <div className="text-2xl font-bold text-blue-400">{totalWords}</div>
            <div className="mt-1 text-xs text-neutral-500">{tf("واژه", "Words")}</div>
          </div>
          <div className="surface px-3 py-4">
            <div className="text-2xl font-bold text-amber-400">{level}</div>
            <div className="mt-1 text-xs text-neutral-500">{tf("سطح فعلی", "Current level")}</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-widest text-emerald-400">
              {tf("بخش‌ها", "Explore")}
            </div>
            <h2 className="text-2xl font-bold text-white">{tf("هر چیزی که برای یادگیری نیاز دارید", "Everything you need to learn")}</h2>
          </div>
        </div>
        <div className="stagger grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <a
              key={f.href}
              href={appPath(f.href)}
              className="surface surface-hover group flex items-start gap-4 p-5"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ${f.accent}`}>
                {f.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">{tf(f.fa, f.en)}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`text-neutral-600 transition group-hover:text-emerald-300 ${dir === "rtl" ? "rotate-180" : ""}`}>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <span className="block text-sm leading-relaxed text-neutral-400">{tf(f.descFa, f.descEn)}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <footer className="mt-16 border-t border-white/5 pt-6 text-center text-xs text-neutral-600">
        RusPath · {tf("یادگیری زبان روسی بر پایه چارچوب CEFR", "Learn Russian with the CEFR framework")}
      </footer>
    </main>
  );
}
