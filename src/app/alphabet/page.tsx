'use client';

import { useState, useMemo } from "react";
import { alphabet, type Letter, type LetterType } from "@/lib/alphabet";
import { appPath } from "@/lib/paths";

type Tab = "all" | "vowel" | "consonant" | "sign";

const TYPE_LABEL: Record<LetterType, string> = {
  vowel: "مصوت",
  consonant: "صامت",
  sign: "نشانه",
};

const TYPE_COLOR: Record<LetterType, string> = {
  vowel: "bg-blue-900/40 text-blue-300 border-blue-800",
  consonant: "bg-emerald-900/40 text-emerald-300 border-emerald-800",
  sign: "bg-amber-900/40 text-amber-300 border-amber-800",
}

const TABS: { k: Tab; label: string }[] = [
  { k: "all", label: "همه (۳۳)" },
  { k: "vowel", label: "مصوت‌ها (۱۰)" },
  { k: "consonant", label: "صامت‌ها (۲۱)" },
  { k: "sign", label: "نشانه‌ها (۲)" },
];

const LEGEND = [
  { label: "مصوت", color: "bg-blue-600" },
  { label: "صامت", color: "bg-emerald-600" },
  { label: "نشانه", color: "bg-amber-600" },
];
export default function AlphabetPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [active, setActive] = useState<Letter>(alphabet[0]);

  const list = useMemo(() => (tab === "all" ? alphabet : alphabet.filter((l) => l.type === tab)), [tab]);

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">Алфавит · الفبا</div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">الفبای روسی (۳۳ حرف)</h1>
        <p className="mt-2 text-sm text-neutral-400">روی هر حرف کلیک کنید — شکل بزرگ و کوچک، تلفظ و واژهٔ نمونه</p>
      </header>

      {/* Detail card */}
      <div className="mb-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="text-center">
            <div className="text-7xl font-bold text-white leading-none" dir="ltr">{active.upper}</div>
            <div className="mt-1 text-5xl text-neutral-400 leading-none" dir="ltr">{active.lower}</div>
          </div>
          <div className="flex-1 space-y-2 text-right">
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-white" dir="ltr">{active.name}</span>
              <span className={"rounded border px-2 py-0.5 text-xs " + TYPE_COLOR[active.type]}>{TYPE_LABEL[active.type]}</span>
            </div>
            <div className="text-sm text-neutral-400">معادل فارسی: <span className="text-neutral-200">{active.fa}</span></div>
            {active.ipa && <div className="text-sm text-neutral-400">تلفظ: <span className="text-neutral-200" dir="ltr">{active.ipa}</span></div>}
            <button
              onClick={() => speak(active.lower)}
              className="mt-1 rounded-lg bg-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700"
            >
              🔊 شنیدن تلفظ حرف
            </button>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-neutral-800/50 p-4">
          <div className="mb-1 text-xs text-emerald-400">واژهٔ نمونه</div>
          <div className="flex items-center justify-between">
            <button onClick={() => speak(active.example.ru)} className="text-xl font-medium text-white hover:text-emerald-300" dir="ltr">{active.example.ru}</button>
            <span className="text-neutral-300">{active.example.fa}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            className={"rounded-lg px-3 py-1.5 text-xs transition " + (tab === t.k ? "bg-emerald-600 text-white" : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700")}
          >
            {t.label}
          </button>
        ))}
        <a href={appPath("/alphabet/quiz")} className="mr-auto rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-500">
          آزمون الفبا
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {list.map((letter) => (
          <button
            key={letter.order}
            onClick={() => { setActive(letter); speak(letter.lower); }}
            className={"rounded-xl border p-2 text-center transition " + (active.order === letter.order ? "border-emerald-500 bg-emerald-950" : "border-neutral-800 bg-neutral-900 hover:border-neutral-600")}
          >
            <div className="text-2xl font-bold text-white" dir="ltr">{letter.upper}</div>
            <div className="text-lg text-neutral-500" dir="ltr">{letter.lower}</div>
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-3 text-xs">
        {LEGEND.map((lg) => (
          <span key={lg.label} className="flex items-center gap-1">
            <span className={"h-3 w-3 rounded " + lg.color}></span> {lg.label}
          </span>
        ))}
      </div>
    </main>
  );
}
