"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Lang, Loc } from "@/lib/types";
import { dir } from "@/lib/i18n";

type Theme = "light" | "dark";

interface AppState {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
  t: (loc: Loc) => string;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = (localStorage.getItem("ap_lang") as Lang | null) ?? "fa";
    const savedTheme = (localStorage.getItem("ap_theme") as Theme | null) ?? "light";
    setLangState(savedLang);
    setTheme(savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir(lang);
    localStorage.setItem("ap_lang", lang);
  }, [lang, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");
    localStorage.setItem("ap_theme", theme);
  }, [theme, mounted]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleTheme = useCallback(() => setTheme((p) => (p === "dark" ? "light" : "dark")), []);
  const t = useCallback((loc: Loc) => loc[lang], [lang]);

  const value = useMemo(
    () => ({ lang, theme, setLang, toggleTheme, t }),
    [lang, theme, setLang, toggleTheme, t]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
