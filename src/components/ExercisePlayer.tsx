"use client";

import { useState, useCallback, useMemo } from "react";
import type { Exercise } from "@/lib/types";

interface Props {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  index: number;
  total: number;
}

export default function ExercisePlayer({ exercise, onAnswer, index, total }: Props) {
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

  const check = useCallback(() => {
    let ok = false;
    if (exercise.type === "multiple-choice") {
      ok = selected === exercise.answer;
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
  }, [selected, input, ordered, matchPicks, exercise, onAnswer]);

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

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6" dir="rtl">
      <div className="mb-2 text-xs text-neutral-500">
        تمرین {index + 1} از {total}
      </div>
      <div className="mb-4 text-lg font-medium text-white">{exercise.promptFa || exercise.prompt}</div>
      {exercise.context && (
        <div className="mb-3 rounded-xl bg-neutral-800/50 p-3 text-lg text-white" dir="ltr">{exercise.context}</div>
      )}
      {exercise.hint && !checked && <div className="mb-3 text-sm text-amber-400">راهنما: {exercise.hint}</div>}

      {exercise.audioText && (exercise.type === "multiple-choice" || exercise.type === "dictation") && (
        <div className="mb-4">
          <button onClick={() => speak(exercise.audioText!)} className="rounded-lg bg-emerald-950 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-900">🔊 پخش صدا</button>
        </div>
      )}
      {/* Multiple choice */}
      {exercise.type === "multiple-choice" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {exercise.options?.map((opt) => (
            <button
              key={opt}
              onClick={() => !checked && setSelected(opt)}
              className={`rounded-xl border px-4 py-3 text-right font-[system-ui] text-lg transition ${
                selected === opt
                  ? "border-emerald-500 bg-emerald-950 text-white"
                  : checked && opt === exercise.answer
                  ? "border-emerald-500 bg-emerald-900/50 text-white"
                  : checked && selected === opt
                  ? "border-red-500 bg-red-950 text-white"
                  : "border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-neutral-500"
              }`}
              dir="ltr"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Fill blank / Dictation */}
      {(exercise.type === "fill-blank" || exercise.type === "dictation") && (
        <div className="space-y-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={checked}
            dir="ltr"
            className="w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-left text-lg text-white focus:border-emerald-500 focus:outline-none"
            placeholder="پاسخ را بنویسید..."
          />
        </div>
      )}

      {/* Word order */}
      {exercise.type === "word-order" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 min-h-[48px] rounded-xl border border-dashed border-neutral-700 bg-neutral-800/50 p-3" dir="ltr">
            {ordered.map((w, i) => (
              <span key={i} className="rounded-lg bg-emerald-900 px-3 py-1 text-lg text-white">{w}</span>
            ))}
            {ordered.length === 0 && <span className="text-neutral-600">کلمات را به ترتیب انتخاب کنید</span>}
          </div>
          {!checked && (
            <div className="flex flex-wrap gap-2">
              {exercise.words?.map((w, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (!ordered.includes(w)) setOrdered([...ordered, w]);
                  }}
                  className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1 text-lg text-neutral-200 hover:border-emerald-500"
                  dir="ltr"
                >
                  {w}
                </button>
              ))}
            </div>
          )}
          {ordered.length > 0 && !checked && (
            <button onClick={() => setOrdered([])} className="text-sm text-neutral-500 hover:text-neutral-300">
              پاک کردن
            </button>
          )}
        </div>
      )}

      {/* Match */}
      {exercise.type === "match" && (
        <div className="space-y-3">
          <p className="text-sm text-neutral-400">اول واژهٔ روسی را انتخاب کنید، سپس معنی فارسی آن را</p>
          <div className="flex flex-wrap gap-2">
            {(exercise.pairs || []).map((pr) => (
              <button
                key={pr.left}
                onClick={() => !checked && setLeftPick(pr.left)}
                disabled={checked}
                className={`rounded-lg border px-3 py-2 text-lg transition ${
                  leftPick === pr.left
                    ? "border-emerald-500 bg-emerald-950 text-white"
                    : matchPicks[pr.left]
                    ? "border-emerald-800 bg-emerald-900/40 text-white"
                    : "border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-neutral-500"
                }`}
                dir="ltr"
              >
                {pr.left}
                {matchPicks[pr.left] && <span className="mr-2 text-sm text-emerald-400">→ {matchPicks[pr.left]}</span>}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {rightOrder.map((right) => (
              <button
                key={right}
                onClick={() => { if (leftPick) setMatchPicks((prev) => ({ ...prev, [leftPick!]: right })); }}
                disabled={checked}
                className={`rounded-lg border px-3 py-2 text-lg transition ${
                  Object.values(matchPicks).includes(right)
                    ? "border-emerald-800 bg-emerald-900/40 text-neutral-400"
                    : "border-neutral-700 bg-neutral-800 text-neutral-200 hover:border-neutral-500"
                }`}
              >
                {right}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      {checked && (
        <div className={`mt-4 rounded-xl p-4 ${correct ? "bg-emerald-950 border border-emerald-700" : "bg-red-950 border border-red-700"}`}>
          <div className="font-bold">{correct ? "✓ درست!" : "✗ نادرست"}</div>
          {!correct && <div className="mt-1 text-neutral-300" dir="ltr">پاسخ درست: {exercise.answer}</div>}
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
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            بررسی
          </button>
        ) : (
          <button onClick={next} className="rounded-xl bg-neutral-700 px-6 py-3 font-semibold text-white hover:bg-neutral-600">
            ادامه
          </button>
        )}
      </div>
    </div>
  );
}
