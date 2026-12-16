'use client';

import { useState, useMemo } from "react";
import { alphabet, type Letter, type LetterType } from "@/lib/alphabet";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

type Tab = "all" | "vowel" | "consonant" | "sign";

const TYPE_STYLES: Record<LetterType, { badge: string; dot: string; hover: string }> = {
  vowel: {
    badge: "bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/25",
    dot: "bg-blue-400",
    hover: "hover:border-blue-500/50",
  },
  consonant: {
    badge: "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/25",
    dot: "bg-emerald-400",
    hover: "hover:border-emerald-500/50",
  },
  sign: {
    badge: "bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/25",
    dot: "bg-amber-400",
    hover: "hover:border-amber-500/50",
  },
};

export default function AlphabetPage() {
  const { lang, dir, tf } = useLanguage();
  const [tab, setTab] = useState<Tab>("all");
  const [active, setActive] = useState<Letter>(alphabet[0]);

  const typeLabel: Record<LetterType, string> = {
    vowel: tf("مصوت", "Vowel"),
    consonant: tf("صامت", "Consonant"),
    sign: tf("نشانه", "Sign"),
  };

  const tabs: { k: Tab; label: string }[] = [
    { k: "all", label: tf("همه (۳۳)", "All (33)") },
    { k: "vowel", label: tf("مصوت‌ها (۱۰)", "Vowels (10)") },
    { k: "consonant", label: tf("صامت‌ها (۲۱)", "Consonants (21)") },
    { k: "sign", label: tf("نشانه‌ها (۲)", "Signs (2)") },
  ];

  const legend = [
    { label: tf("مصوت", "Vowel"), dot: "bg-blue-400" },
    { label: tf("صامت", "Consonant"), dot: "bg-emerald-400" },
    { label: tf("نشانه", "Sign"), dot: "bg-amber-400" },
  ];

  const list = useMemo(() => (tab === "all" ? alphabet : alphabet.filter((l) => l.type === tab)), [tab]);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  return (
    <main dir={dir} className="page-enter mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <header className="mb-6">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("Алфавит · الفبا", "Алфавит · Alphabet")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {tf("الفبای روسی (۳۳ حرف)", "Russian alphabet (33 letters)")}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">
          {tf(
            "روی هر حرف کلیک کنید — شکل بزرگ و کوچک، تلفظ و واژهٔ نمونه",
            "Click any letter — upper/lowercase form, pronunciation, and example word"
          )}
        </p>
      </header>

      {/* Detail card */}
      <div className="surface relative mb-6 overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -top-24 -end-16 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          <div className="flex w-full shrink-0 items-center justify-center gap-4 rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-6 py-5 sm:w-44 sm:flex-col sm:gap-0 sm:py-6">
            <div className="text-6xl font-bold leading-none text-white sm:text-7xl" dir="ltr">{active.upper}</div>
            <div className="text-4xl font-medium leading-none text-neutral-400 sm:mt-2 sm:text-5xl" dir="ltr">{active.lower}</div>
          </div>

          <div className="flex-1 space-y-3 text-center sm:text-start">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="text-xl font-bold text-white" dir="ltr">{active.name}</span>
              <span className={"rounded-md px-2 py-0.5 text-[11px] font-medium " + TYPE_STYLES[active.type].badge}>
                {typeLabel[active.type]}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm sm:justify-start">
              <span className="text-neutral-400">
                {tf("معادل فارسی:", "Sound:")}{" "}
                <span className="font-medium text-neutral-100">{lang === "fa" ? active.fa : active.en}</span>
              </span>
              {active.ipa && (
                <span className="text-neutral-400">
                  {tf("تلفظ:", "IPA:")} <span className="font-medium text-neutral-100" dir="ltr">{active.ipa}</span>
                </span>
              )}
            </div>
            <button
              onClick={() => speak(active.lower)}
              className="btn-secondary !px-4 !py-2 text-sm"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
              </svg>
              {tf("شنیدن تلفظ حرف", "Hear letter pronunciation")}
            </button>
          </div>
        </div>

        <div className="relative mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
          <div className="min-w-0">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-widest text-emerald-400">{tf("واژهٔ نمونه", "Example word")}</div>
            <span className="text-neutral-300">{lang === "fa" ? active.example.fa : active.example.en}</span>
          </div>
          <button
            onClick={() => speak(active.example.ru)}
            className="group flex shrink-0 items-center gap-2 rounded-lg px-2 py-1 text-lg font-medium text-white transition hover:text-emerald-300 sm:text-xl"
            dir="ltr"
          >
            {active.example.ru}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-500 transition group-hover:text-emerald-300" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            className={`chip ${tab === t.k ? "chip-active" : ""}`}
          >
            {t.label}
          </button>
        ))}
        <a
          href={appPath("/alphabet/quiz")}
          className="ms-auto inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-300 ring-1 ring-amber-500/25 transition hover:bg-amber-500/25"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 13l2 2 4-4" />
          </svg>
          {tf("آزمون الفبا", "Alphabet quiz")}
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {list.map((letter) => {
          const isActive = active.order === letter.order;
          const st = TYPE_STYLES[letter.type];
          return (
            <button
              key={letter.order}
              onClick={() => { setActive(letter); speak(letter.lower); }}
              className={`group relative rounded-xl border p-2.5 text-center transition ${
                isActive
                  ? "border-emerald-500/60 bg-emerald-500/10 shadow-[0_10px_30px_-16px_rgba(16,185,129,0.8)]"
                  : "border-white/8 bg-white/[0.025] hover:bg-white/[0.05] " + st.hover
              }`}
            >
              <span className={"absolute end-1.5 top-1.5 h-1.5 w-1.5 rounded-full " + st.dot} />
              <div className={"text-2xl font-bold " + (isActive ? "text-emerald-200" : "text-white")} dir="ltr">{letter.upper}</div>
              <div className="text-base text-neutral-500" dir="ltr">{letter.lower}</div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-xs text-neutral-400">
        {legend.map((lg) => (
          <span key={lg.label} className="flex items-center gap-1.5">
            <span className={"h-2 w-2 rounded-full " + lg.dot} /> {lg.label}
          </span>
        ))}
      </div>
    </main>
  );
}
