"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { translations, type Dict, type Lang } from "./translations";

const STORAGE_KEY = "hs-lang";

type LangContext = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

const Ctx = createContext<LangContext>({ lang: "en", t: translations.en, setLang: () => {} });

function isLang(v: unknown): v is Lang {
  return v === "en" || v === "zh";
}

/**
 * Site language. Always renders English first (matching the server HTML), then
 * switches if the URL has ?lang=zh / ?lang=en or the visitor chose a language before.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let initial: Lang = "en";
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(fromUrl)) initial = fromUrl;
      else if (isLang(saved)) initial = saved;
    } catch {
      /* storage unavailable — stay on English */
    }
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  return <Ctx.Provider value={{ lang, t: translations[lang], setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
