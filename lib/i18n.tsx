"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dict, type DictKey, type Lang } from "./data";

type LangCtx = { lang: Lang; toggle: () => void; t: (k: DictKey) => string };

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("id");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === "id" ? "en" : "id")), []);
  const t = useCallback((k: DictKey) => dict[lang][k], [lang]);

  return <Ctx.Provider value={{ lang, toggle, t }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang harus dipakai di dalam <LangProvider>");
  return ctx;
}
