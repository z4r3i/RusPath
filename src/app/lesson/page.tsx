"use client";

import { Suspense } from "react";
import LessonContent from "./LessonContent";

export default function LessonPage() {
  return (
    <Suspense fallback={
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8 text-center text-neutral-400">
        در حال بارگذاری درس...
      </main>
    }>
      <LessonContent />
    </Suspense>
  );
}