import { lessonMeta } from "@/data/lessons";
import { appPath } from "@/lib/paths";

const LEVELS = [
  { level: "A1", titleFa: "مبتدی", desc: "الفبا، سلام و احوالپرسی، اعداد، خانواده، حالت‌های پایه", color: "emerald" },
  { level: "A2", titleFa: "ابتدایی", desc: "حالت‌های شش‌گانه، افعال حرکتی، زمان گذشته", color: "blue" },
  { level: "B1", titleFa: "متوسط", desc: "جنبه فعل، افعال وجهی، متن‌های بلندتر", color: "amber" },
  { level: "B2", titleFa: "متوسط پیشرفته", desc: "صفت‌های مرکب، وجوه شرطی، اخبار", color: "orange" },
  { level: "C1", titleFa: "پیشرفته", desc: "اصطلاحات، ادبیات، بحث آکادمیک", color: "rose" },
  { level: "C2", titleFa: "تسلط کامل", desc: "فهم عمیق، طنز، متن‌های تخصصی", color: "violet" },
];

const COLOR_CLASSES: Record<string, { bg: string; text: string; border: string }> = {
  emerald: { bg: "bg-emerald-950/40", text: "text-emerald-400", border: "border-emerald-800" },
  blue: { bg: "bg-blue-950/40", text: "text-blue-400", border: "border-blue-800" },
  amber: { bg: "bg-amber-950/40", text: "text-amber-400", border: "border-amber-800" },
  orange: { bg: "bg-orange-950/40", text: "text-orange-400", border: "border-orange-800" },
  rose: { bg: "bg-rose-950/40", text: "text-rose-400", border: "border-rose-800" },
  violet: { bg: "bg-violet-950/40", text: "text-violet-400", border: "border-violet-800" },
};

export default function LearnPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8">
        <div className="mb-1 text-xs font-medium text-emerald-400">نقشه یادگیری</div>
        <h1 className="text-3xl font-bold text-white">سطوح CEFR</h1>
        <p className="mt-2 text-neutral-400">از مبتدی (A1) تا تسلط کامل (C2) — طبق چارچوب اروپایی مرجع</p>
      </header>

      <div className="space-y-4">
        {LEVELS.map((lvl) => {
          const colors = COLOR_CLASSES[lvl.color];
          const lessons = lessonMeta.filter((m) => m.level === lvl.level);
          return (
            <div key={lvl.level} className={`rounded-2xl border ${colors.border} ${colors.bg} p-5`}>
              <div className="mb-2 flex items-center gap-3">
                <span className={`text-2xl font-bold ${colors.text}`}>{lvl.level}</span>
                <span className="text-lg text-white">{lvl.titleFa}</span>
                {lessons.length > 0 && (
                  <span className="mr-auto text-xs text-neutral-500">{lessons.length} درس</span>
                )}
              </div>
              <p className="mb-4 text-sm text-neutral-400">{lvl.desc}</p>
              {lessons.length > 0 ? (
                <div className="space-y-2">
                  {lessons.map((les, i) => (
                    <a
                      key={les.id}
                      href={appPath(`/lesson?id=${les.id}`)}
                      className="flex items-center justify-between rounded-xl bg-neutral-900/60 px-4 py-3 text-sm text-white transition hover:bg-neutral-800"
                    >
                      <span>
                        <span className="text-neutral-500 ml-1">{i + 1}.</span> {les.titleFa}
                      </span>
                      <span className="text-xs text-neutral-500" dir="ltr">{les.title}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-neutral-900/40 px-4 py-3 text-sm text-neutral-600">به‌زودی...</div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
