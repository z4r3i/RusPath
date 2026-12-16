"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { appPath, BASE_PATH } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";

const NAV_ITEMS = [
  { href: "/alphabet", fa: "الفبا", en: "Alphabet" },
  { href: "/learn", fa: "درس‌ها", en: "Lessons" },
  { href: "/practice", fa: "تمرین", en: "Practice" },
  { href: "/dictionary", fa: "واژه‌نامه", en: "Dictionary" },
  { href: "/library", fa: "دیالوگ‌ها", en: "Dialogues" },
  { href: "/chat", fa: "گفتگو", en: "Chat" },
  { href: "/tests", fa: "آزمون", en: "Tests" },
  { href: "/dashboard", fa: "پیشرفت", en: "Progress" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, tf, toggleLang } = useLanguage();
  const currentPath = pathname?.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;

  return (
    <header className="glass-header sticky top-0 z-50 border-b border-white/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <a href={appPath("/")} className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 text-base font-bold text-neutral-950 shadow-lg shadow-emerald-900/40 transition group-hover:scale-105">
            Я
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white">RusPath</span>
            <span className="mt-0.5 text-[11px] text-neutral-500">{tf("آموزش روسی", "Learn Russian")}</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
            return (
              <a
                key={item.href}
                href={appPath(item.href)}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  active
                    ? "bg-emerald-500/12 text-emerald-300 ring-1 ring-emerald-500/25"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {tf(item.fa, item.en)}
              </a>
            );
          })}
          <button
            onClick={toggleLang}
            className="ms-1 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[13px] font-medium text-neutral-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
            title={tf("تغییر زبان به انگلیسی", "Switch language to Persian")}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9" />
            </svg>
            {lang === "fa" ? "English" : "فارسی"}
          </button>
        </nav>

        {/* Mobile buttons */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            onClick={toggleLang}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-neutral-300"
          >
            {lang === "fa" ? "EN" : "FA"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-neutral-400 transition hover:bg-white/5 hover:text-white"
            aria-label={tf("منو", "Menu")}
            aria-expanded={open}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-white/5 px-4 py-3 lg:hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
              return (
                <a
                  key={item.href}
                  href={appPath(item.href)}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-center text-sm font-medium transition ${
                    active
                      ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25"
                      : "bg-white/[0.03] text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {tf(item.fa, item.en)}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
