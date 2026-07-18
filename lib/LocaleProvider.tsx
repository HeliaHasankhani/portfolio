"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "./content";

type LocaleContextValue = {
  locale: Locale;
  toggle: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const toggle = () => setLocale((prev) => (prev === "en" ? "fa" : "en"));

  return (
    <LocaleContext.Provider value={{ locale, toggle }}>
      <div
        dir={locale === "fa" ? "rtl" : "ltr"}
        lang={locale}
        className={locale === "fa" ? "lang-fa" : "lang-en"}
      >
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
