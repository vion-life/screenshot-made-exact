import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { build } from "@/content/build";
import { en } from "@/content/en";
import { extra } from "@/content/extra";
import { more } from "@/content/more";
import { fr } from "@/content/fr";
import { nl, type Dict } from "@/content/nl";
import { signup } from "@/content/signup";
import { CARD_SERVICE_FEE_EUR, PROVISIONAL, RANGER_FEE_EUR, WERO_FEE_EUR, formatEuro } from "@/lib/fees";

export type Lang = "nl" | "fr" | "en";
export const LANGS: readonly Lang[] = ["nl", "fr", "en"];
const STORAGE_KEY = "vion-lang";
const dicts: Record<Lang, Dict> = { nl, fr, en };

function isLang(value: unknown): value is Lang {
  return value === "nl" || value === "fr" || value === "en";
}

type Ctx = { lang: Lang; setLang: (lang: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "nl", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  // Server and first client render use Dutch; the saved choice is applied after hydration.
  const [lang, setLangState] = useState<Lang>("nl");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Returns the dictionary plus f(), which fills {ranger}, {card} and {wero} with the amounts. */
export function useT() {
  const { lang } = useLang();
  const amounts: Record<string, string> = {
    ranger: formatEuro(RANGER_FEE_EUR, lang),
    card: formatEuro(CARD_SERVICE_FEE_EUR, lang),
    wero: formatEuro(WERO_FEE_EUR, lang),
    ebikeDay: formatEuro(PROVISIONAL.ebikeDay, lang),
    cargoDay: formatEuro(PROVISIONAL.cargoDay, lang),
  };
  const f = (text: string) => text.replace(/\{(\w+)\}/g, (match, key: string) => amounts[key] ?? match);
  return { t: dicts[lang], x: extra[lang], m: more[lang], b: build[lang], s: signup[lang], f, lang };
}
