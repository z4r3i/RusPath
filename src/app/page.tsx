export default function Home() {
  const links = [
    { href: "/onboarding", label: "شروع یادگیری (تعیین سطح)", primary: true },
    { href: "/learn", label: "درس‌ها" },
    { href: "/practice", label: "مرور فلش‌کارت‌ها" },
    { href: "/chat", label: "گفتگو با معلم AI" },
    { href: "/tests", label: "آزمون A1" },
  ];
  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-2 text-sm font-medium text-emerald-400">RusPath</div>
      <h1 className="mb-3 text-4xl font-bold">آموزش زبان روسی</h1>
      <p className="mb-8 text-lg text-neutral-400">از صفر تا C2 — مبتنی بر چارچوب CEFR</p>
      <div className="flex w-full max-w-sm flex-col gap-3">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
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
