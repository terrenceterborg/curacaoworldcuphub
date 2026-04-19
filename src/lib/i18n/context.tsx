"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { en } from "./en";
import { pap } from "./pap";

type Lang = "en" | "pap";
const translations = { en, pap };

const I18nContext = createContext<{
  lang: Lang;
  t: typeof en;
  setLang: (l: Lang) => void;
}>({ lang: "en", t: en, setLang: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <I18nContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
