"use client";

import { Suspense } from "react";
import LessonContent from "./LessonContent";
import { useLanguage } from "@/lib/i18n";

export default function LessonPage() {
  const { dir, tf } = useLanguage();
  return (
    <Suspense fallback={
      <main dir={dir} className="mx-auto max-w-3xl px-4 py-10">
        <div className="surface flex flex-col items-center gap-3 p-10 text-center">
          <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
          <span className="text-sm text-neutral-400">{tf("در حال بارگذاری درس...", "Loading lesson...")}</span>
        </div>
      </main>
    }>
      <LessonContent />
    </Suspense>
  );
}
