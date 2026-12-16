"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { faToEn } from "@/data/translations";

export type Lang = "fa" | "en";

const STORAGE_KEY = "ruspath-lang";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Lang {
  if (typeof window === "undefined") return "en";
  return localStorage.getItem(STORAGE_KEY) === "fa" ? "fa" : "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

function writeLang(next: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

interface LanguageContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick a UI string: tf("فارسی", "English") */
  tf: (fa: string, en: string) => string;
  /** Translate a Persian content string to the active language */
  tr: (fa: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    writeLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    writeLang(getSnapshot() === "en" ? "fa" : "en");
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const dir = lang === "fa" ? "rtl" : "ltr";
    return {
      lang,
      dir,
      setLang,
      toggleLang,
      tf: (fa, en) => (lang === "fa" ? fa : en),
      tr: (fa) => (lang === "fa" ? fa : faToEn[fa] ?? fa),
    };
  }, [lang, setLang, toggleLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}
