"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { COUNTRIES, LANGUAGE_NAMES } from "@/lib/regions";
import { useRegion } from "@/lib/region-context";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function RegionModal({ onClose }: { onClose: () => void }) {
  const { country, lang } = useRegion();
  const router = useRouter();
  const pathname = usePathname();
  const [code, setCode] = useState(country.code);
  const selected = COUNTRIES.find((c) => c.code === code)!;
  const [language, setLanguage] = useState<string>(selected.languages.includes(lang as never) ? lang : selected.languages[0]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const pick = (c: string) => {
    setCode(c);
    const next = COUNTRIES.find((x) => x.code === c)!;
    setLanguage(next.languages.includes(language as never) ? language : next.languages[0]);
  };

  const apply = () => {
    const rest = pathname.split("/").slice(3).join("/");
    router.push(`/${code}/${language}${rest ? `/${rest}` : ""}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/55 md:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="region-title"
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 text-ink shadow-pop md:w-[680px] md:rounded-[28px] md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center">
          <LogoMark size={40} background="#0F1F4B" />
          <button type="button" onClick={onClose} aria-label="Закрыть" className="ml-auto grid size-10 place-items-center rounded-xl bg-surface">
            <Icon name="close" />
          </button>
        </div>
        <h2 id="region-title" className="h2 mt-5">Выберите страну</h2>
        <p className="mt-1.5 text-muted">От страны зависят цены, валюта и ближайшие склады</p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {COUNTRIES.map((c) => {
            const on = c.code === code;
            return (
              <button
                type="button"
                key={c.code}
                onClick={() => pick(c.code)}
                className={`flex items-center gap-3.5 rounded-2xl px-4 py-3 text-left ${on ? "border-2 border-primary bg-primary-50" : "border border-line hover:border-primary/40"}`}
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy font-display text-sm font-extrabold text-white uppercase">{c.code}</span>
                <span className="flex-1">
                  <span className="block font-medium">{c.name}</span>
                  <span className="text-xs text-muted">
                    {c.symbol} · {c.currency}
                  </span>
                </span>
                {on && (
                  <span className="grid size-5 place-items-center rounded-md bg-primary text-white">
                    <Icon name="check" size={14} strokeWidth={2.6} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-4">
          <div>
            <div className="mb-1.5 text-xs font-medium text-muted">Язык</div>
            <div className="flex gap-1 rounded-xl bg-surface p-1">
              {selected.languages.map((l) => (
                <button
                  type="button"
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`h-9 rounded-[9px] px-4 text-sm font-medium ${language === l ? "bg-navy text-white" : "text-muted"}`}
                >
                  {LANGUAGE_NAMES[l]}
                </button>
              ))}
            </div>
          </div>
          <Button className="ml-auto w-full sm:w-auto" onClick={apply}>
            Продолжить
          </Button>
        </div>
      </div>
    </div>
  );
}
