"use client";

import { useState, useCallback, useMemo } from "react";
import type { Exercise } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

interface Props {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  index: number;
  total: number;
}

export default function ExercisePlayer({ exercise, onAnswer, index, total }: Props) {
  const { lang, dir, tf } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [ordered, setOrdered] = useState<string[]>([]);
  const [matchPicks, setMatchPicks] = useState<Record<string, string>>({});
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const rightOrder = useMemo(() => {
    let s = 7;
    for (let i = 0; i < exercise.id.length; i++) s = (s * 31 + exercise.id.charCodeAt(i)) % 2147483647;
    if (s === 0) s = 42;
    const arr = (exercise.pairs || []).map((p) => p.right);
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 48271) % 2147483647;
      const j = Math.floor((s / 2147483647) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [exercise.id, exercise.pairs]);

  const normalize = (s: string) => s.trim().toLowerCase().replace(/ё/g, "е");

  const options = lang === "en" ? exercise.optionsEn ?? exercise.options : exercise.options;
  const answer = lang === "en" ? exercise.answerEn ?? exercise.answer : exercise.answer;
  const prompt = lang === "en" ? exercise.promptEn || exercise.prompt : exercise.promptFa || exercise.prompt;
  const hint = lang === "en" ? exercise.hintEn || exercise.hint : exercise.hint;

  const pairLabel = useCallback(
    (rightFa: string) => {
      if (lang !== "en") return rightFa;
      const pair = exercise.pairs?.find((p) => p.right === rightFa);
      return pair?.rightEn ?? rightFa;
    },
    [exercise.pairs, lang]
  );

  const check = useCallback(() => {
    let ok = false;
    if (exercise.type === "multiple-choice") {
      ok = selected === answer;
    } else if (exercise.type === "fill-blank" || exercise.type === "dictation") {
      ok = normalize(input) === normalize(exercise.answer);
    } else if (exercise.type === "word-order") {
      ok = ordered.join(" ").toLowerCase() === exercise.answer.toLowerCase();
    } else if (exercise.type === "match") {
      ok = (exercise.pairs || []).every((pr) => matchPicks[pr.left] === pr.right);
    }
    setCorrect(ok);
    setChecked(true);
    onAnswer(ok);
  }, [selected, input, ordered, matchPicks, exercise, onAnswer, answer]);

  const next = () => {
    setSelected(null);
    setInput("");
    setOrdered([]);
    setMatchPicks({});
    setLeftPick(null);
    setChecked(false);
    setCorrect(false);
  };

  const speak = (text: string) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ru-RU";
    speechSynthesis.speak(u);
  };

  const correctAnswerDisplay =
    exercise.type === "multiple-choice"
      ? answer
      : exercise.type === "match"
      ? (exercise.pairs || []).map((pr) => pr.left + " → " + pairLabel(pr.right)).join("; ")
      : exercise.answer;

  return (
    <div className="surface p-5 sm:p-6" dir={dir}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-lg bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-neutral-400">
          {tf(`تمرین ${index + 1} از ${total}`, `Exercise ${index + 1} of ${total}`)}
        </span>
        {exercise.audioText && (exercise.type === "multiple-choice" || exercise.type === "dictation") && (
          <button
            onClick={() => speak(exercise.audioText!)}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-300 ring-1 ring-emerald-500/20 transition hover:bg-emerald-500/20"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
            </svg>
            {tf("پخش صدا", "Play audio")}
          </button>
        )}
      </div>

      <div className="mb-4 text-lg font-medium leading-relaxed text-white">{prompt}</div>
      {exercise.context && (
        <div className="mb-3 rounded-xl border border-white/5 bg-white/[0.035] p-3.5 text-lg text-white" dir="ltr">{exercise.context}</div>
      )}
      {hint && !checked && (
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-1.5 text-sm text-amber-300">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 17h.01M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 4" />
            <circle cx="12" cy="12" r="9" />
          </svg>
          {tf("راهنما", "Hint")}: {hint}
        </div>
      )}

      {/* Multiple choice */}
      {exercise.type === "multiple-choice" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {options?.map((opt) => {
            const isAnswer = checked && opt === answer;
            const isWrongPick = checked && selected === opt && opt !== answer;
            return (
              <button
                key={opt}
                onClick={() => !checked && setSelected(opt)}
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-start text-lg transition ${
                  isWrongPick
                    ? "border-red-500/60 bg-red-500/10 text-white"
                    : selected === opt || isAnswer
                    ? "border-emerald-500/60 bg-emerald-500/10 text-white"
                    : "border-white/8 bg-white/[0.03] text-neutral-200 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
                dir={lang === "en" ? "ltr" : "rtl"}
              >
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                  isWrongPick
                    ? "border-red-400 bg-red-400/20"
                    : selected === opt || isAnswer
                    ? "border-emerald-400 bg-emerald-400/20"
                    : "border-white/20 group-hover:border-white/40"
                }`}>
                  {(selected === opt || isAnswer) && (
                    <span className={`h-2 w-2 rounded-full ${isWrongPick ? "bg-red-300" : "bg-emerald-300"}`} />
                  )}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fill blank / Dictation */}
      {(exercise.type === "fill-blank" || exercise.type === "dictation") && (
        <div className="space-y-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !checked && input.trim() !== "") check(); }}
            disabled={checked}
            dir="ltr"
            className="input-base text-left text-lg"
            placeholder={tf("پاسخ را بنویسید...", "Type your answer...")}
          />
        </div>
      )}

      {/* Word order */}
      {exercise.type === "word-order" && (
        <div className="space-y-3">
          <div className="flex min-h-[52px] flex-wrap gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.025] p-3" dir="ltr">
            {ordered.map((w, i) => (
              <span key={i} className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-lg font-medium text-emerald-100 ring-1 ring-emerald-500/30">{w}</span>
            ))}
            {ordered.length === 0 && (
              <span className="text-neutral-600">{tf("کلمات را به ترتیب انتخاب کنید", "Select the words in order")}</span>
            )}
          </div>
          {!checked && (
            <div className="flex flex-wrap gap-2">
              {exercise.words?.map((w, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (!ordered.includes(w)) setOrdered([...ordered, w]);
                  }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-lg text-neutral-200 transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
                  dir="ltr"
                >
                  {w}
                </button>
              ))}
            </div>
          )}
          {ordered.length > 0 && !checked && (
            <button onClick={() => setOrdered([])} className="text-sm text-neutral-500 transition hover:text-neutral-300">
              {tf("پاک کردن", "Clear")}
            </button>
          )}
        </div>
      )}

      {/* Match */}
      {exercise.type === "match" && (
        <div className="space-y-3">
          <p className="text-sm text-neutral-500">
            {tf(
              "اول واژهٔ روسی را انتخاب کنید، سپس معنی فارسی آن را",
              "First choose a Russian word, then its English meaning"
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {(exercise.pairs || []).map((pr) => (
              <button
                key={pr.left}
                onClick={() => !checked && setLeftPick(pr.left)}
                disabled={checked}
                className={`rounded-xl border px-3.5 py-2 text-lg transition ${
                  leftPick === pr.left
                    ? "border-emerald-500/60 bg-emerald-500/15 text-white"
                    : matchPicks[pr.left]
                    ? "border-emerald-800/60 bg-emerald-950/50 text-white"
                    : "border-white/10 bg-white/[0.04] text-neutral-200 hover:border-white/25"
                }`}
                dir="ltr"
              >
                {pr.left}
                {matchPicks[pr.left] && <span className="ms-2 text-sm text-emerald-400">→ {pairLabel(matchPicks[pr.left])}</span>}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {rightOrder.map((right) => (
              <button
                key={right}
                onClick={() => { if (leftPick && !checked) setMatchPicks((prev) => ({ ...prev, [leftPick!]: right })); }}
                disabled={checked}
                className={`rounded-xl border px-3.5 py-2 text-lg transition ${
                  Object.values(matchPicks).includes(right)
                    ? "border-emerald-800/50 bg-emerald-950/30 text-neutral-500"
                    : "border-white/10 bg-white/[0.04] text-neutral-200 hover:border-white/25"
                }`}
                dir={lang === "en" ? "ltr" : "rtl"}
              >
                {pairLabel(right)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      {checked && (
        <div className={`mt-4 rounded-xl border p-4 ${correct ? "border-emerald-500/40 bg-emerald-500/10" : "border-red-500/40 bg-red-500/10"}`}>
          <div className={`font-bold ${correct ? "text-emerald-300" : "text-red-300"}`}>
            {correct ? tf("✓ درست!", "✓ Correct!") : tf("✗ نادرست", "✗ Incorrect")}
          </div>
          {!correct && (
            <div className="mt-1 text-neutral-300" dir="auto">
              {tf("پاسخ درست:", "Correct answer:")} <span dir="ltr">{correctAnswerDisplay}</span>
            </div>
          )}
        </div>
      )}

      {/* Buttons */}
      <div className="mt-5 flex flex-wrap gap-3">
        {!checked ? (
          <button
            onClick={check}
            disabled={
              exercise.type === "multiple-choice" ? !selected :
              exercise.type === "word-order" ? ordered.length === 0 :
              exercise.type === "match" ? Object.keys(matchPicks).length < (exercise.pairs?.length || 0) :
              input.trim() === ""
            }
            className="btn-primary !px-6 !py-2.5 text-sm"
          >
            {tf("بررسی", "Check")}
          </button>
        ) : (
          <button onClick={next} className="btn-secondary !px-6 !py-2.5 text-sm">
            {tf("ادامه", "Continue")}
          </button>
        )}
      </div>
    </div>
  );
}
