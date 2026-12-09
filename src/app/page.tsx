"use client";

import { useState } from "react";
import { allLessons } from "@/data/lessons";
import { appPath } from "@/lib/paths";

export default function Home() {
  const [level] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("ruspath-level") || "A1" : "A1"
  );

  const totalLessons = allLessons.length;
  const totalWords = allLessons.reduce((n, l) => n + l.vocabulary.length, 0);

  const links = [
    { href: "/onboarding", label: "شروع یادگیری (تعیین سطح)", primary: true },
    { href: "/learn", label: "درس‌ها" },
    { href: "/practice", label: "مرور فلش‌کارت‌ها" },
    { href: "/chat", label: "گفتگو با معلم AI" },
    { href: "/tests", label: "آزمون" },
    { href: "/dashboard", label: "پیشرفت" },
    { href: "/library", label: "دیالوگ‌ها" },
    { href: "/dictionary", label: "واژه‌نامه" },
    { href: "/alphabet", label: "الفبا" },
    { href: "/practice/speaking", label: "تمرین تلفظ" },
  ];

  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-2 text-sm font-medium text-emerald-400">RusPath</div>
      <h1 className="mb-3 text-3xl font-bold sm:text-4xl">آموزش زبان روسی</h1>
      <p className="mb-4 text-lg text-neutral-400">از صفر تا C2 — مبتنی بر چارچوب CEFR</p>

      {/* Stats row */}
      <div className="mb-8 flex flex-wrap justify-center gap-3 text-sm">
        <div className="rounded-xl bg-neutral-800 px-4 py-2">
          <span className="text-emerald-400">{totalLessons}</span> <span className="text-neutral-400">درس</span>
        </div>
        <div className="rounded-xl bg-neutral-800 px-4 py-2">
          <span className="text-blue-400">{totalWords}</span> <span className="text-neutral-400">واژه</span>
        </div>
        <div className="rounded-xl bg-neutral-800 px-4 py-2">
          <span className="text-amber-400">{level}</span> <span className="text-neutral-400">سطح فعلی</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 w-full max-w-sm">
        {links.map((l) => (
          <a
            key={l.href}
            href={appPath(l.href)}
            className={l.primary
              ? "rounded-xl bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-500"
              : "rounded-xl border border-neutral-700 px-8 py-3 text-sm text-neutral-300 transition hover:border-neutral-500 hover:text-white"}
          >
            {l.label}
          </a>
        ))}
      </div>
    </main>
  );
}
