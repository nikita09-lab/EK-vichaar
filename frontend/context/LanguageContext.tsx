"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Lang } from "@/lib/types";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (hi: string, mr: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "hi",
  setLang: () => {},
  t: (hi) => hi,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hi");

  useEffect(() => {
    const saved = localStorage.getItem("ev_lang") as Lang | null;
    if (saved && ["hi", "mr", "en"].includes(saved)) setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("ev_lang", l);
  };

  // Convenience translation helper
  const t = (hi: string, mr: string, en: string) => {
    if (lang === "mr") return mr || hi;
    if (lang === "en") return en || hi;
    return hi;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
