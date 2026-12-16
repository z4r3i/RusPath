'use client';

import { useState } from "react";
import { lessonMeta } from "@/data/lessons";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

interface Option {
  id: string;
  fa: string;
  en: string;
  cefr?: string;
  descFa?: string;
  descEn?: string;
}
interface Answer { goal: string; time: string; level: string; content: string }

const GOALS: Option[] = [
  { id: "travel", fa: "سفر", en: "Travel", descFa: "سفارش غذا، پرسیدن آدرس، گشت‌وگذار", descEn: "Order food, ask directions, get around" },
  { id: "work", fa: "کار", en: "Work", descFa: "ایمیل، جلسه و واژگان حرفه‌ای", descEn: "Emails, meetings, and professional vocabulary" },
  { id: "university", fa: "دانشگاه", en: "University", descFa: "خواندن متون آکادمیک، سخنرانی و مقاله", descEn: "Academic reading, lectures, and essays" },
  { id: "hobby", fa: "علاقه شخصی", en: "Personal interest", descFa: "کتاب، فیلم، موسیقی و فرهنگ", descEn: "Books, films, music, and culture" },
  { id: "immigration", fa: "مهاجرت", en: "Immigration", descFa: "زندگی روزمره، مدارک و کارهای اداری", descEn: "Everyday life, paperwork, and bureaucracy" },
];
const TIMES: Option[] = [
  { id: "5", fa: "۵ دقیقه", en: "5 minutes", descFa: "یک عادت روزانهٔ سبک", descEn: "A quick daily habit" },
  { id: "15", fa: "۱۵ دقیقه", en: "15 minutes", descFa: "پیشرفت پیوسته و پایدار", descEn: "Steady, sustainable progress" },
  { id: "30", fa: "۳۰ دقیقه", en: "30 minutes", descFa: "ریتم جدی یادگیری", descEn: "A serious learning pace" },
  { id: "60", fa: "۱ ساعت", en: "1 hour", descFa: "غوطه‌وری سریع در زبان", descEn: "Fast-track immersion" },
];
const LEVELS: Option[] = [
  { id: "zero", fa: "صفر", en: "Zero", cefr: "A1", descFa: "از الفبا شروع می‌کنم", descEn: "Start from the alphabet" },
  { id: "little", fa: "کمی", en: "A little", cefr: "A2", descFa: "چند واژه و عبارت می‌دانم", descEn: "I know some words and phrases" },
  { id: "medium", fa: "متوسط", en: "Intermediate", cefr: "B1", descFa: "می‌توانم مکالمهٔ ساده داشته باشم", descEn: "Can hold simple conversations" },
  { id: "advanced", fa: "پیشرفته", en: "Advanced", cefr: "C1", descFa: "در بیشتر موقعیت‌ها راحت هستم", descEn: "Comfortable in most situations" },
];
const CONTENTS: Option[] = [
  { id: "dialogues", fa: "دیالوگ‌ها", en: "Dialogues", descFa: "مکالمه‌های واقعی و کاربردی", descEn: "Real-life conversations" },
  { id: "grammar", fa: "دستور زبان", en: "Grammar", descFa: "قواعد همراه با مثال‌های روشن", descEn: "Rules explained with clear examples" },
  { id: "stories", fa: "داستان‌ها", en: "Stories", descFa: "متن‌ها و روایت‌های کوتاه", descEn: "Short texts and narratives" },
  { id: "news", fa: "اخبار", en: "News", descFa: "رویدادهای روز و رسانه", descEn: "Current affairs and media" },
  { id: "poetry", fa: "شعر و طنز", en: "Poetry & humor", descFa: "شعر، طنز و بازی با کلمات", descEn: "Poems, humor, and wordplay" },
];

const STEP_TITLES = [
  { fa: "هدف", en: "Goal" },
  { fa: "زمان", en: "Time" },
  { fa: "سطح", en: "Level" },
  { fa: "محتوا", en: "Content" },
];

export default function OnboardingPage() {
  const { lang, dir, tf } = useLanguage();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const [level, setLevel] = useState("");
  const [content, setContent] = useState("");
  const [phase, setPhase] = useState<"questions" | "summary">("questions");

  const canNext = step === 0 ? !!goal : step === 1 ? !!time : step === 2 ? !!level : !!content;
  const label = (opt: Option) => (lang === "fa" ? opt.fa : opt.en);
  const desc = (opt: Option) => (lang === "fa" ? opt.descFa : opt.descEn);
  const labelOf = (opts: Option[], id: string) => {
    const o = opts.find((x) => x.id === id);
    return o ? label(o) : id;
  };

  const finish = () => {
    const data: Answer = {
      goal: labelOf(GOALS, goal),
      time: labelOf(TIMES, time),
      level: labelOf(LEVELS, level),
      content: labelOf(CONTENTS, content),
    };
    localStorage.setItem("ruspath-onboarding", JSON.stringify(data));
    localStorage.setItem("ruspath-content", content);
    const cefr = LEVELS.find((l) => l.id === level)?.cefr || "A1";
    localStorage.setItem("ruspath-level", cefr);
    const first = lessonMeta.find((m) => m.level === cefr);
    window.location.assign(appPath(first ? `/lesson?id=${first.id}` : "/learn"));
  };

  const questions = [
    { q: tf("چرا می‌خواهید روسی یاد بگیرید؟", "Why do you want to learn Russian?"), sub: tf("مسیر شما بر اساس هدفتان شخصی‌سازی می‌شود", "Your path is tailored to your goal"), opts: GOALS, val: goal, set: setGoal },
    { q: tf("روزانه چقدر وقت دارید؟", "How much time do you have each day?"), sub: tf("برای حفظ پیوستگی، زمان واقع‌بینانه انتخاب کنید", "Pick a realistic amount you can keep up with"), opts: TIMES, val: time, set: setTime },
    { q: tf("سطح فعلی شما؟", "What is your current level?"), sub: tf("سطح شروع را متناسب با دانش فعلی‌تان انتخاب می‌کنیم", "We will set your starting level based on your current knowledge"), opts: LEVELS, val: level, set: setLevel },
    { q: tf("نوع محتوای مورد علاقه؟", "What content do you prefer?"), sub: tf("یادگیری با موضوعی که دوست دارید بسیار مؤثرتر است", "Learning with content you enjoy is far more effective"), opts: CONTENTS, val: content, set: setContent },
  ];

  const q = questions[step];

  const logo = (
    <div className="mb-5 flex items-center justify-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 text-lg font-bold text-neutral-950 shadow-lg shadow-emerald-900/40">
        Я
      </span>
      <span className="text-lg font-bold tracking-tight text-white">RusPath</span>
    </div>
  );

  if (phase === "summary") {
    const rows = [
      { icon: "M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", label: tf("هدف", "Goal"), value: labelOf(GOALS, goal) },
      { icon: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", label: tf("وقت روزانه", "Daily time"), value: labelOf(TIMES, time) },
      { icon: "M4 19V5M4 19h16M8 15l3-4 3 2 4-6", label: tf("سطح", "Level"), value: labelOf(LEVELS, level) },
      { icon: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z", label: tf("محتوای مورد علاقه", "Preferred content"), value: labelOf(CONTENTS, content) },
    ];
    return (
      <main dir={dir} className="page-enter mx-auto flex min-h-[calc(100dvh-58px)] max-w-xl flex-col justify-center px-4 py-10">
        <div className="mb-8 text-center">
          {logo}
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {tf("مسیر یادگیری شما", "Your learning path")}
          </h1>
          <p className="mt-2 text-neutral-400">
            {tf("بر اساس جواب‌هایتان، این مسیر ساخته شد", "This path was built based on your answers")}
          </p>
        </div>

        <div className="surface mb-6 p-5 sm:p-6">
          <div className="space-y-2.5">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3">
                <span className="flex items-center gap-2.5 text-sm text-neutral-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400" aria-hidden="true">
                    <path d={r.icon} />
                  </svg>
                  {r.label}
                </span>
                <span className="text-sm font-semibold text-white sm:text-base">{r.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={finish} className="btn-primary w-full sm:w-auto">
            {tf("شروع یادگیری", "Start learning")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main dir={dir} className="page-enter mx-auto flex min-h-[calc(100dvh-58px)] max-w-xl flex-col justify-center px-4 py-10">
      <div className="mb-8 text-center">
        {logo}
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("خوش آمدید", "Welcome")}</h1>
        <p className="mt-2 text-neutral-400">
          {tf("چند سؤال کوتاه برای ساخت مسیر یادگیری شما", "A few short questions to build your learning path")}
        </p>
      </div>

      {/* Step progress */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-emerald-400">
            {tf(`مرحله ${step + 1} از ۴`, `Step ${step + 1} of 4`)} · {tf(STEP_TITLES[step].fa, STEP_TITLES[step].en)}
          </span>
          <span className="text-neutral-500">{Math.round(((step + 1) / 4) * 100)}%</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {STEP_TITLES.map((s, i) => (
            <div
              key={s.en}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i <= step ? "bg-gradient-to-r from-emerald-500 to-emerald-300" : "bg-white/[0.07]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="surface p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white sm:text-2xl">{q.q}</h2>
        <p className="mt-1 text-sm text-neutral-500">{q.sub}</p>

        <div className="stagger mt-5 space-y-2.5">
          {q.opts.map((opt) => {
            const selected = q.val === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => q.set(opt.id)}
                className={`group flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-start transition ${
                  selected
                    ? "border-emerald-500/60 bg-emerald-500/10 text-white shadow-[0_10px_35px_-18px_rgba(16,185,129,0.8)]"
                    : "border-white/8 bg-white/[0.03] text-neutral-200 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                    selected ? "border-emerald-400 bg-emerald-400/20" : "border-white/20 group-hover:border-white/40"
                  }`}
                >
                  {selected && <span className="h-2 w-2 rounded-full bg-emerald-300" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 font-medium">
                    {label(opt)}
                    {opt.cefr && (
                      <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-500/20">
                        {opt.cefr}
                      </span>
                    )}
                  </span>
                  {desc(opt) && <span className="mt-0.5 block text-xs text-neutral-500">{desc(opt)}</span>}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="btn-secondary !px-4 !py-2.5 text-sm"
          >
            {tf("قبلی", "Previous")}
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext}
              className="btn-primary !px-6 !py-2.5 text-sm"
            >
              {tf("بعدی", "Next")}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => setPhase("summary")}
              disabled={!canNext}
              className="btn-primary !px-6 !py-2.5 text-sm"
            >
              {tf("دیدن مسیر", "View path")}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
