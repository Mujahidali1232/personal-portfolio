import { useEffect, useState, type ReactNode } from "react";
import { DICT_REF as DICT, LangContext, type Lang, type LangCtx } from "@/i18n";

const STORAGE_KEY = "portfolio-lang";

// Arabic UI is switched off: the site always renders in English.
function initialLang(): Lang {
  return "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode — ignore */
    }
  }, [lang]);

  const t: LangCtx["t"] = (key) => DICT[lang][key] as (typeof DICT)["en"][typeof key];
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

