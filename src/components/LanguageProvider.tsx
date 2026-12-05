"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

type Language = "id" | "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (value: Language) => void } | null>(null);
const EVENT_NAME = "nice-dream-language-change";
function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  return () => window.removeEventListener(EVENT_NAME, callback);
}
function getLanguage(): Language {
  return localStorage.getItem("nice-dream-language") === "en" ? "en" : "id";
}
function getServerLanguage(): Language { return "id"; }

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
  function changeLanguage(value: Language) {
    localStorage.setItem("nice-dream-language", value);
    document.documentElement.lang = value;
    window.dispatchEvent(new Event(EVENT_NAME));
  }
  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export function useT() {
  const { language } = useLanguage();
  return (id: string, en: string) => language === "id" ? id : en;
}
