"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { dictionaries, LOCALES, type Dict, type Locale } from "./dictionaries";
import { homepage, type HomeDict } from "./homepage";

const STORAGE_KEY = "nurnex-locale";
const LOCALE_EVENT = "nurnex-locale";

type Ctx = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dict;
  home: HomeDict;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<Ctx | null>(null);

function isLocale(v: string | null): v is Locale {
  return !!v && ["en", "az", "ru", "tr", "ar", "de", "es"].includes(v);
}

function readLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* ignore */
  }
  return "en";
}

function subscribeLocale(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_EVENT, onChange);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "en" as Locale);

  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const dir = LOCALES.find((l) => l.code === locale)?.dir ?? "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
      home: homepage[locale],
      dir,
    }),
    [locale, setLocale, dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
