"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { appPath, BASE_PATH } from "@/lib/paths";

const NAV_ITEMS = [
  { href: "/alphabet", label: "الفبا" },
  { href: "/learn", label: "درس‌ها" },
  { href: "/practice", label: "تمرین" },
  { href: "/dictionary", label: "واژه‌نامه" },
  { href: "/library", label: "دیالوگ‌ها" },
  { href: "/chat", label: "گفتگو" },
  { href: "/tests", label: "آزمون" },
  { href: "/dashboard", label: "پیشرفت" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const currentPath = pathname?.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length) || "/"
    : pathname;

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <a href={appPath("/")} className="flex items-center gap-2">
          <span className="text-lg font-bold text-emerald-400">RusPath</span>
          <span className="text-sm text-neutral-500">روسی</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden gap-1 sm:flex flex-wrap">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
            return (
              <a
                key={item.href}
                href={appPath(item.href)}
                className={`rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? "bg-emerald-600/20 text-emerald-300"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 sm:hidden"
          aria-label="منو"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-neutral-800 px-4 py-2 sm:hidden grid grid-cols-2 gap-2">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
            return (
              <a
                key={item.href}
                href={appPath(item.href)}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm text-center ${
                  active ? "bg-emerald-600/20 text-emerald-300" : "text-neutral-400 hover:bg-neutral-800"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
