'use client';

import { useState, useRef, useEffect } from "react";

interface Msg { role: "user" | "assistant"; content: string; fa?: string }

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [baseUrl, setBaseUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("");
  const [loaded, setLoaded] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const GREETING = "Здравствуйте! Меня зовут Анна. Давайте поговорим по-русски. (سلام! من آننا هستم. بیایید به روسی صحبت کنیم.)";

  useEffect(() => {
    setBaseUrl(localStorage.getItem("ruspath-chat-url") || "");
    setApiKey(localStorage.getItem("ruspath-chat-key") || "");
    setModel(localStorage.getItem("ruspath-chat-model") || "");
    setMessages([{ role: "assistant", content: GREETING }]);
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    if (!baseUrl || !model) { setError("ابتدا تنظیمات endpoint را تکمیل کنید."); setSettingsOpen(true); return; }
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
      const body = JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are Anna, a friendly Russian tutor. Chat in simple Russian (A1-B1). Keep replies short. After your Russian reply, add a line starting with FA: containing a Persian translation." },
          ...next.map((m) => ({ role: m.role, content: m.content }))
        ],
        temperature: 0.7
      });
      const res = await fetch(url, { method: "POST", headers, body });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const full: string = data.choices?.[0]?.message?.content ?? "";
      let ru = full;
      let fa: string | undefined;
      const faIdx = full.indexOf("FA:");
      if (faIdx !== -1) { ru = full.slice(0, faIdx).trim(); fa = full.slice(faIdx + 3).trim(); }
      setMessages((m) => [...m, { role: "assistant", content: ru, fa }]);
    } catch (e) {
      setError("خطا در ارتباط با سرور: " + (e as Error).message);
    } finally { setLoading(false); }
  }

  if (!loaded) return <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8"><div className="text-neutral-400">...</div></main>;

  return (
    <main dir="rtl" className="mx-auto flex max-w-2xl flex-col px-4" style={{ height: "calc(100vh - 64px)" }}>
      <header className="flex items-center justify-between py-4">
        <div>
          <div className="text-xs font-medium text-emerald-400">شبیه‌ساز مکالمه</div>
          <h1 className="text-2xl font-bold text-white">گفتگو با آننا</h1>
        </div>
        <button onClick={() => setSettingsOpen(!settingsOpen)} className="rounded-lg bg-neutral-800 px-3 py-1.5 text-xs text-neutral-300 hover:bg-neutral-700">تنظیمات</button>
      </header>

      {settingsOpen && (
        <div className="mb-4 space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <div className="text-sm text-neutral-300">endpoint سازگار با OpenAI (مثل hyperapi یا LM Studio)</div>
          <input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://.../v1" dir="ltr" className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" />
          <input value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="API Key (اختیاری)" type="password" dir="ltr" className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" />
          <input value={model} onChange={(e) => setModel(e.target.value)} placeholder="model name" dir="ltr" className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" />
          <button onClick={saveSettings} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">ذخیره</button>
        </div>
      )}

      <div className="flex-1 space-y-3 overflow-y-auto pb-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-start" : "flex justify-end"}>
            <div className={"max-w-[85%] rounded-2xl p-3 " + (m.role === "user" ? "bg-neutral-800 text-white" : "bg-emerald-950/60 text-white border border-emerald-900")}>
              {m.role === "assistant" && <div className="mb-1 text-xs text-emerald-400">Анна</div>}
              <div className="text-lg" dir={m.role === "user" ? "rtl" : "ltr"}>{m.content}</div>
              {m.fa && <div className="mt-1 text-sm text-neutral-400">{m.fa}</div>}
              {m.role === "assistant" && <button onClick={() => speak(m.content)} className="mt-2 text-xs text-neutral-500 hover:text-neutral-300">🔊 تلفظ</button>}
            </div>
          </div>
        ))}
        {loading && <div className="text-center text-sm text-neutral-500">آننا در حال نوشتن...</div>}
        {error && <div className="rounded-xl bg-red-950/50 p-3 text-center text-sm text-red-300">{error}</div>}
        <div ref={endRef} />
      </div>

      <div className="flex gap-2 border-t border-neutral-800 py-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="به روسی بنویسید..." dir="ltr" className="flex-1 rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-left text-white focus:border-emerald-500 focus:outline-none" />
        <button onClick={send} disabled={loading || !input.trim()} className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40">ارسال</button>
      </div>
    </main>
  );
}
