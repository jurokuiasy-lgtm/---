"use client";

import { createContext, useContext, useMemo } from "react";
import { formatMoney, formatPrice, getCountry, toLocal, type Country } from "./regions";

type RegionValue = {
  country: Country;
  lang: string;
  /** "/kg/ru" — prefix for all internal links */
  base: string;
  href: (path: string) => string;
  price: (usd: number) => string;
  local: (usd: number) => number;
  money: (local: number) => string;
};

const RegionContext = createContext<RegionValue | null>(null);

export function RegionProvider({ countryCode, lang, children }: { countryCode: string; lang: string; children: React.ReactNode }) {
  const value = useMemo<RegionValue>(() => {
    const country = getCountry(countryCode)!;
    const base = `/${country.code}/${lang}`;
    return {
      country,
      lang,
      base,
      href: (path) => `${base}${path === "/" ? "" : path}`,
      price: (usd) => formatPrice(usd, country),
      local: (usd) => toLocal(usd, country),
      money: (local) => formatMoney(local, country),
    };
  }, [countryCode, lang]);
  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error("useRegion must be used inside RegionProvider");
  return ctx;
}
