'use client';

import { useState, useRef, useMemo } from "react";
import { allLessons } from "@/data/lessons";
import { appPath } from "@/lib/paths";

interface SRWindow extends Window {
  webkitSpeechRecognition?: unknown;
  SpeechRecognition?: unknown;
}

export default function SpeakingPage() {
  const allPhrases = allLessons.flatMap((l) =>
    l.dialogue.lines.map((ln) => ({ ru: ln.ru, fa: ln.fa, lesson: l.titleFa, level: l.level }))
  );
  const [level, setLevel] = useState("all");
  const phrases = useMemo(() => level === "all" ? allPhrases : allPhrases.filter((p) => p.level === level), [allPhrases, level]);
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [result, setResult] = useState<{ score: number; ok: boolean } | null>(null);
  const [supported] = useState(() =>
    typeof window !== "undefined" &&
    (!!((window as SRWindow).webkitSpeechRecognition) || !!((window as SRWindow).SpeechRecognition))
  );
  const recRef = useRef<null | { stop: () => void }>(null);

  const current = phrases[idx];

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
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-6">
        <div className="mb-1 text-xs font-medium text-emerald-400">تشخیص گفتار</div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">تمرین تلفظ</h1>
        <p className="mt-2 text-sm text-neutral-400">جمله را بلند بخوانید — سیستم تلفظ شما را ارزیابی می‌کند</p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "A1", "A2", "B1", "B2", "C1", "C2"].map((lv) => (
          <button
            key={lv}
            onClick={() => { setLevel(lv); setIdx(0); }}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${
              level === lv ? "bg-emerald-600 text-white" : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            {lv === "all" ? "همه" : lv}
          </button>
        ))}
      </div>

      {!supported && (
        <div className="mb-6 rounded-xl border border-amber-800 bg-amber-950/40 p-4 text-sm text-amber-300">
          مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند. از Chrome یا Edge استفاده کنید.
        </div>
      )}

      <div className="mb-3 text-xs text-neutral-500">از درس: {current.lesson}</div>
      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 text-center">
        <div className="mb-2 text-2xl font-bold text-white" dir="ltr">{current.ru}</div>
        <div className="mb-6 text-neutral-400">{current.fa}</div>
        <button onClick={() => speakModel(current.ru)} className="mb-6 rounded-lg bg-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700">🔊 شنیدن نمونه</button>
        <div className="flex flex-wrap justify-center gap-3">
          {!listening ? (
            <button onClick={startListening} disabled={!supported} className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40">🎤 شروع ضبط</button>
          ) : (
            <button onClick={stopListening} className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-500 animate-pulse">■ توقف</button>
          )}
          <button onClick={nextPhrase} className="rounded-xl bg-neutral-800 px-5 py-3 text-sm text-neutral-200 hover:bg-neutral-700">جمله بعدی</button>
        </div>
      </div>

      {heard && (
        <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
          <div className="mb-2 text-sm text-neutral-400">سیستم شنید:</div>
          <div className="mb-4 text-lg text-white" dir="ltr">{heard}</div>
          {result && (
            <div>
              <div className="mb-1 flex justify-between text-sm"><span className="text-neutral-400">امتیاز تلفظ</span><span className={result.ok ? "text-emerald-400" : "text-amber-400"}>{result.score}%</span></div>
              <div className="h-2 rounded-full bg-neutral-800"><div className={result.ok ? "h-full rounded-full bg-emerald-500" : "h-full rounded-full bg-amber-500"} style={{ width: result.score + "%" }} /></div>
              <div className={result.ok ? "mt-3 text-center font-semibold text-emerald-400" : "mt-3 text-center font-semibold text-amber-400"}>{result.ok ? "خوب بود!" : "دوباره تلاش کنید"}</div>
            </div>
          )}
        </div>
      )}
      <div className="mt-6 text-center"><a href={appPath("/practice")} className="text-sm text-neutral-500 hover:text-neutral-300">بازگشت به تمرین</a></div>
    </main>
  );
}
