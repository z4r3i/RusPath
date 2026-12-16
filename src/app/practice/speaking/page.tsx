'use client';

import { useState, useRef, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import { appPath } from "@/lib/paths";
import { useLanguage } from "@/lib/i18n";
import { useHydrated } from "@/lib/clientStore";

interface SRWindow extends Window {
  webkitSpeechRecognition?: unknown;
  SpeechRecognition?: unknown;
}

const LEVELS = ["all", "A1", "A2", "B1", "B2", "C1", "C2"];

export default function SpeakingPage() {
  const { lang, dir, tf, tr } = useLanguage();
  const allPhrases = useMemo(
    () =>
      allLessons.flatMap((l) =>
        l.dialogue.lines.map((ln) => ({
          ru: ln.ru,
          translation: lang === "fa" ? ln.fa : tr(ln.fa),
          lesson: lang === "fa" ? l.titleFa : l.title,
          level: l.level,
        }))
      ),
    [lang, tr]
  );
  const [level, setLevel] = useState("all");
  const phrases = useMemo(() => level === "all" ? allPhrases : allPhrases.filter((p) => p.level === level), [allPhrases, level]);
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [result, setResult] = useState<{ score: number; ok: boolean } | null>(null);
  const hydrated = useHydrated();
  const supported =
    hydrated &&
    typeof window !== "undefined" &&
    (!!((window as SRWindow).webkitSpeechRecognition) || !!((window as SRWindow).SpeechRecognition));
  const recRef = useRef<null | { stop: () => void }>(null);

  const current = phrases[idx % phrases.length];

  function scoreSpeech(target: string, said: string) {
    const norm = (s: string) =>
      s.toLowerCase().replace(/[.,!?]/g, " ").replace(/\s+/g, " ").trim();
    const t = norm(target).split(" ");
    const s = norm(said).split(" ");
    let hits = 0;
    const used = new Set<number>();
    for (const w of t) {
      for (let i = 0; i < s.length; i++) {
        if (!used.has(i) && (s[i] === w || w.length > 3 && s[i].startsWith(w.slice(0, w.length - 2)))) {
          hits++; used.add(i); break;
        }
      }
    }
    const score = t.length ? Math.round((hits / t.length) * 100) : 0;
    return { score, ok: score >= 60 };
  }

  type AnyRec = { lang: string; interimResults: boolean; maxAlternatives: number; onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void; onerror: () => void; onend: () => void; start: () => void; stop: () => void };
  const startListening = () => {
    if (!supported) return;
    const W = window as unknown as { SpeechRecognition?: new () => AnyRec; webkitSpeechRecognition?: new () => AnyRec };
    const Rec = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!Rec) return;
    const rec = new Rec();
    rec.lang = "ru-RU";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recRef.current = rec;
    setHeard(""); setResult(null); setListening(true);
    rec.onresult = (e) => {
      const said = e.results[0][0].transcript;
      setHeard(said);
      setResult(scoreSpeech(current.ru, said));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const stopListening = () => { recRef.current?.stop(); setListening(false); };
  const speakModel = (text: string) => { const u = new SpeechSynthesisUtterance(text); u.lang = "ru-RU"; speechSynthesis.speak(u); };
  const nextPhrase = () => { setIdx((i) => (i + 1) % phrases.length); setHeard(""); setResult(null); };

  return (
    <main dir={dir} className="page-enter mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <header className="mb-6">
        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tf("تشخیص گفتار", "Speech recognition")}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{tf("تمرین تلفظ", "Pronunciation practice")}</h1>
        <p className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">
          {tf("جمله را بلند بخوانید — سیستم تلفظ شما را ارزیابی می‌کند", "Read the sentence aloud — the system will score your pronunciation")}
        </p>
      </header>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {LEVELS.map((lv) => (
          <button
            key={lv}
            onClick={() => { setLevel(lv); setIdx(0); setHeard(""); setResult(null); }}
            className={`chip !px-3 ${level === lv ? "chip-active" : ""}`}
          >
            {lv === "all" ? tf("همه", "All") : lv}
          </button>
        ))}
      </div>

      {!supported && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
            <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          </svg>
          <span>
            {tf(
              "مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند. از Chrome یا Edge استفاده کنید.",
              "Your browser does not support speech recognition. Please use Chrome or Edge."
            )}
          </span>
        </div>
      )}

      <div className="surface relative mb-5 overflow-hidden p-6 text-center sm:p-8">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-emerald-500/12 blur-3xl" />
        <div className="relative">
          <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-500">
            <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-300 ring-1 ring-emerald-500/20">{current.level}</span>
            <span>{tf("از درس:", "From lesson:")} {current.lesson}</span>
          </div>
          <div className="mb-2.5 text-2xl font-bold leading-snug text-white sm:text-3xl" dir="ltr">{current.ru}</div>
          <div className="mb-6 text-neutral-400">{current.translation}</div>
          <button onClick={() => speakModel(current.ru)} className="btn-secondary !px-4 !py-2 text-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
            </svg>
            {tf("شنیدن نمونه", "Hear sample")}
          </button>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {!listening ? (
              <button
                onClick={startListening}
                disabled={!supported}
                className="btn-primary w-full !rounded-2xl !px-7 !py-3.5 sm:w-auto"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM19 11a7 7 0 0 1-14 0M12 18v3M8 21h8" />
                </svg>
                {tf("شروع ضبط", "Start recording")}
              </button>
            ) : (
              <button
                onClick={stopListening}
                className="inline-flex w-full animate-pulse items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 px-7 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_-14px_rgba(244,63,94,0.9)] transition hover:brightness-110 sm:w-auto"
              >
                <span className="h-2.5 w-2.5 rounded-sm bg-white" />
                {tf("توقف", "Stop")}
              </button>
            )}
            <button onClick={nextPhrase} className="btn-secondary w-full !rounded-2xl !py-3.5 text-sm sm:w-auto">
              {tf("جمله بعدی", "Next sentence")}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          {listening && (
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-rose-300">
              <span className="h-2 w-2 animate-ping rounded-full bg-rose-400" />
              {tf("در حال گوش دادن...", "Listening...")}
            </div>
          )}
        </div>
      </div>

      {heard && (
        <div className="surface p-5 sm:p-6">
          <div className="mb-1.5 text-xs font-medium uppercase tracking-widest text-neutral-500">{tf("سیستم شنید:", "Recognized:")}</div>
          <div className="mb-4 text-lg text-white" dir="ltr">{heard}</div>
          {result && (
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-neutral-400">{tf("امتیاز تلفظ", "Pronunciation score")}</span>
                <span className={"text-lg font-bold " + (result.ok ? "text-emerald-400" : "text-amber-400")}>{result.score}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div className={result.ok ? "h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all" : "h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"} style={{ width: result.score + "%" }} />
              </div>
              <div className={"mt-4 flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold " + (result.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-300")}>
                {result.ok ? tf("✓ خوب بود!", "✓ Well done!") : tf("دوباره تلاش کنید", "Try again")}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 text-center">
        <a href={appPath("/practice")} className="text-sm text-neutral-500 transition hover:text-neutral-300">
          {tf("بازگشت به تمرین", "Back to practice")}
        </a>
      </div>
    </main>
  );
}
