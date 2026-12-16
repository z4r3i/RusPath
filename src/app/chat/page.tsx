'use client';

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";

interface Msg { role: "user" | "assistant"; content: string; fa?: string; en?: string }

const GREETING_RU = "Здравствуйте! Меня зовут Анна. Давайте поговорим по-русски.";
const GREETING_FA = "سلام! من آننا هستم. بیایید به روسی صحبت کنیم.";
const GREETING_EN = "Hello! I'm Anna. Let's speak Russian.";

const STARTERS = ["Привет!", "Как дела?", "Меня зовут...", "Я не понимаю."];

const readSetting = (key: string) => (typeof window !== "undefined" ? localStorage.getItem(key) || "" : "");

export default function ChatPage() {
  const { lang, dir, tf } = useLanguage();
  const [messages, setMessages] = useState<Msg[]>(() => [
    { role: "assistant", content: GREETING_RU, fa: GREETING_FA, en: GREETING_EN },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [baseUrl, setBaseUrl] = useState(() => readSetting("ruspath-chat-url"));
  const [apiKey, setApiKey] = useState(() => readSetting("ruspath-chat-key"));
  const [model, setModel] = useState(() => readSetting("ruspath-chat-model"));
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const saveSettings = () => {
    localStorage.setItem("ruspath-chat-url", baseUrl);
    localStorage.setItem("ruspath-chat-key", apiKey);
    localStorage.setItem("ruspath-chat-model", model);
    setSettingsOpen(false);
  };

  const speak = (text: string) => { const u = new SpeechSynthesisUtterance(text); u.lang = "ru-RU"; speechSynthesis.speak(u); };

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    if (!baseUrl || !model) {
      setError(tf("ابتدا تنظیمات endpoint را تکمیل کنید.", "Please fill in the endpoint settings first."));
      setSettingsOpen(true);
      return;
    }
    setError(null);
    setInput("");
    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);
    try {
      const url = baseUrl.replace(/\/$/, "") + "/chat/completions";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (apiKey) headers.Authorization = "Bearer " + apiKey;
      const lvl = readSetting("ruspath-level") || "A1";
      const marker = lang === "fa" ? "FA" : "EN";
      const translationLang = lang === "fa" ? "Persian" : "English";
      const body = JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: `You are Anna, a friendly Russian tutor. Chat in simple Russian at ${lvl} CEFR level. Keep replies short. After your Russian reply, add a line starting with ${marker}: containing a ${translationLang} translation.`,
          },
          ...next.map((m) => ({ role: m.role, content: m.content })),
        ],
        temperature: 0.7,
      });
      const res = await fetch(url, { method: "POST", headers, body });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const full: string = data.choices?.[0]?.message?.content ?? "";
      let ru = full;
      let translation: string | undefined;
      const markerWithColon = marker + ":";
      const tIdx = full.indexOf(markerWithColon);
      if (tIdx !== -1) {
        ru = full.slice(0, tIdx).trim();
        translation = full.slice(tIdx + markerWithColon.length).trim();
      }
      setMessages((m) => [
        ...m,
        lang === "fa"
          ? { role: "assistant", content: ru, fa: translation }
          : { role: "assistant", content: ru, en: translation },
      ]);
    } catch (e) {
      setError(tf("خطا در ارتباط با سرور: ", "Server connection error: ") + (e as Error).message);
    } finally { setLoading(false); }
  }

  const pickStarter = (text: string) => {
    setInput(text);
    inputRef.current?.focus();
  };

  return (
    <main dir={dir} className="page-enter mx-auto flex max-w-2xl flex-col px-4" style={{ height: "calc(100dvh - 58px)" }}>
      <header className="flex items-center justify-between gap-3 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-600 text-lg font-bold text-white shadow-lg shadow-rose-900/30">
            А
          </span>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-emerald-400">{tf("شبیه‌ساز مکالمه", "Conversation simulator")}</div>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{tf("گفتگو با آننا", "Chat with Anna")}</h1>
          </div>
        </div>
        <button
          onClick={() => setSettingsOpen(!settingsOpen)}
          className={`btn-secondary !px-3.5 !py-2 text-xs ${settingsOpen ? "!border-emerald-500/40 !text-emerald-300" : ""}`}
          aria-expanded={settingsOpen}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
          </svg>
          {tf("تنظیمات", "Settings")}
        </button>
      </header>

      {settingsOpen && (
        <div className="surface mb-4 space-y-3 p-4">
          <div className="text-sm text-neutral-300">
            {tf("endpoint سازگار با OpenAI (مثل hyperapi یا LM Studio)", "OpenAI-compatible endpoint (e.g. hyperapi or LM Studio)")}
          </div>
          <input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://.../v1" dir="ltr" className="input-base !py-2.5 text-sm" />
          <input value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder={tf("API Key (اختیاری)", "API Key (optional)")} type="password" dir="ltr" className="input-base !py-2.5 text-sm" />
          <input value={model} onChange={(e) => setModel(e.target.value)} placeholder="model name" dir="ltr" className="input-base !py-2.5 text-sm" />
          <button onClick={saveSettings} className="btn-primary !px-4 !py-2 text-sm">
            {tf("ذخیره", "Save")}
          </button>
        </div>
      )}

      <div className="flex-1 space-y-3.5 overflow-y-auto pb-4">
        {messages.map((m, i) => {
          const translation = lang === "fa" ? m.fa : m.en;
          const isUser = m.role === "user";
          return (
            <div key={i} className={isUser ? "flex justify-start gap-2.5" : "flex justify-end gap-2.5"}>
              {isUser && (
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-neutral-400">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                  </svg>
                </span>
              )}
              <div
                className={
                  "max-w-[82%] rounded-2xl px-4 py-3 " +
                  (isUser
                    ? "rounded-ss-md border border-white/8 bg-white/[0.06] text-white"
                    : "rounded-se-md border border-emerald-500/20 bg-emerald-500/10 text-white")
                }
              >
                {!isUser && (
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Анна
                  </div>
                )}
                <div className="text-lg leading-relaxed" dir={isUser ? "auto" : "ltr"}>{m.content}</div>
                {translation && (
                  <div className="mt-1.5 border-t border-white/8 pt-1.5 text-sm text-neutral-400">{translation}</div>
                )}
                {!isUser && (
                  <button onClick={() => speak(m.content)} className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.05] px-2.5 py-1 text-xs text-neutral-400 transition hover:bg-white/10 hover:text-emerald-300">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
                    </svg>
                    {tf("تلفظ", "Pronounce")}
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {loading && (
          <div className="flex justify-end gap-2.5">
            <div className="flex items-center gap-2 rounded-2xl rounded-se-md border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-neutral-400">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400" style={{ animationDelay: "120ms" }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400" style={{ animationDelay: "240ms" }} />
              </span>
              {tf("آننا در حال نوشتن...", "Anna is typing...")}
            </div>
          </div>
        )}
        {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-300">{error}</div>}
        <div ref={endRef} />
      </div>

      <div className="border-t border-white/5 pb-4 pt-3">
        {messages.length <= 1 && (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {STARTERS.map((s) => (
              <button
                key={s}
                onClick={() => pickStarter(s)}
                dir="ltr"
                className="chip !px-3 !py-1.5 !text-[13px]"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={tf("به روسی بنویسید...", "Write in Russian...")}
            dir="ltr"
            className="input-base flex-1 !rounded-2xl text-left"
          />
          <button onClick={send} disabled={loading || !input.trim()} className="btn-primary !rounded-2xl !px-5 !py-3">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dir === "rtl" ? "rotate-180" : ""} aria-hidden="true">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
            </svg>
            <span className="hidden sm:inline">{tf("ارسال", "Send")}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
