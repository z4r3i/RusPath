"use client";

import { lessonMeta } from "@/data/lessons";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

const LEVELS = [
  {
    level: "A1",
    titleFa: "مبتدی",
    titleEn: "Beginner",
    descFa: "الفبا، سلام و احوالپرسی، اعداد، خانواده، حالت‌های پایه",
    descEn: "Alphabet, greetings, numbers, family, basic cases",
    color: "emerald",
  },
  {
    level: "A2",
    titleFa: "ابتدایی",
    titleEn: "Elementary",
    descFa: "حالت‌های شش‌گانه، افعال حرکتی، زمان گذشته",
    descEn: "Six cases, verbs of motion, past tense",
    color: "blue",
  },
  {
    level: "B1",
    titleFa: "متوسط",
    titleEn: "Intermediate",
    descFa: "جنبه فعل، افعال وجهی، متن‌های بلندتر",
    descEn: "Verb aspect, modal verbs, longer texts",
    color: "amber",
  },
  {
    level: "B2",
    titleFa: "متوسط پیشرفته",
    titleEn: "Upper Intermediate",
    descFa: "صفت‌های مرکب، وجوه شرطی، اخبار",
    descEn: "Compound adjectives, conditionals, news",
    color: "orange",
  },
  {
    level: "C1",
    titleFa: "پیشرفته",
    titleEn: "Advanced",
    descFa: "اصطلاحات، ادبیات، بحث آکادمیک",
    descEn: "Idioms, literature, academic discussion",
    color: "rose",
  },
  {
    level: "C2",
    titleFa: "تسلط کامل",
    titleEn: "Mastery",
    descFa: "فهم عمیق، طنز، متن‌های تخصصی",
    descEn: "Deep comprehension, humor, specialized texts",
    color: "violet",
  },
];

const COLOR_CLASSES: Record<string, { bg: string; text: string; border: string; bar: string; badge: string }> = {
  emerald: { bg: "bg-emerald-950/25", text: "text-emerald-400", border: "border-emerald-800/60", bar: "from-emerald-400 to-emerald-600", badge: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20" },
  blue: { bg: "bg-blue-950/25", text: "text-blue-400", border: "border-blue-800/60", bar: "from-blue-400 to-blue-600", badge: "bg-blue-500/10 text-blue-300 ring-blue-500/20" },
  amber: { bg: "bg-amber-950/25", text: "text-amber-400", border: "border-amber-800/60", bar: "from-amber-400 to-amber-600", badge: "bg-amber-500/10 text-amber-300 ring-amber-500/20" },
  orange: { bg: "bg-orange-950/25", text: "text-orange-400", border: "border-orange-800/60", bar: "from-orange-400 to-orange-600", badge: "bg-orange-500/10 text-orange-300 ring-orange-500/20" },
  rose: { bg: "bg-rose-950/25", text: "text-rose-400", border: "border-rose-800/60", bar: "from-rose-400 to-rose-600", badge: "bg-rose-500/10 text-rose-300 ring-rose-500/20" },
  violet: { bg: "bg-violet-950/25", text: "text-violet-400", border: "border-violet-800/60", bar: "from-violet-400 to-violet-600", badge: "bg-violet-500/10 text-violet-300 ring-violet-500/20" },
};

export default function LearnPage() {
  const { lang, dir, tf } = useLanguage();

  return (
    <main dir={dir} className="page-enter mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <header className="mb-8">
        <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("نقشه یادگیری", "Learning path")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("سطوح CEFR", "CEFR levels")}</h1>
        <p className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">
          {tf(
            "از مبتدی (A1) تا تسلط کامل (C2) — طبق چارچوب اروپایی مرجع",
            "From Beginner (A1) to Mastery (C2) — based on the Common European Framework"
          )}
        </p>
      </header>

      <div className="space-y-5">
        {LEVELS.map((lvl) => {
          const colors = COLOR_CLASSES[lvl.color];
          const lessons = lessonMeta.filter((m) => m.level === lvl.level);
          return (
            <section key={lvl.level} className={`relative overflow-hidden rounded-2xl border ${colors.border} ${colors.bg} p-5 sm:p-6`}>
              <div className={`absolute inset-y-0 start-0 w-1 bg-gradient-to-b ${colors.bar}`} />
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className={`rounded-xl px-3 py-1.5 text-xl font-bold ring-1 ${colors.badge}`}>{lvl.level}</span>
                <span className="text-lg font-semibold text-white">{tf(lvl.titleFa, lvl.titleEn)}</span>
                {lessons.length > 0 && (
                  <span className="ms-auto rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-neutral-400">
                    {tf(`${lessons.length} درس`, `${lessons.length} lessons`)}
                  </span>
                )}
              </div>
              <p className="mb-4 text-sm text-neutral-400">{tf(lvl.descFa, lvl.descEn)}</p>
              {lessons.length > 0 ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {lessons.map((les, i) => (
                    <a
                      key={les.id}
                      href={appPath(`/lesson?id=${les.id}`)}
                      className="group flex items-center gap-3 rounded-xl border border-white/5 bg-neutral-950/40 px-3.5 py-3 text-sm text-white transition hover:border-white/15 hover:bg-neutral-950/70"
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${colors.badge}`}>
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {lang === "fa" ? les.titleFa : les.title}
                        </span>
                        {lang === "fa" && (
                          <span className="block truncate text-xs text-neutral-500" dir="ltr">{les.title}</span>
                        )}
                      </span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 text-neutral-600 transition group-hover:text-emerald-300 ${dir === "rtl" ? "rotate-180" : ""}`}>
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-neutral-900/40 px-4 py-3 text-sm text-neutral-600">
                  {tf("به‌زودی...", "Coming soon...")}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
