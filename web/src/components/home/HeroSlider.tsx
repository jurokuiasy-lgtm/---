"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRegion } from "@/lib/region-context";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroHouse } from "./HeroHouse";
import { GOODS, plural } from "@/lib/plural";

const INTERVAL = 6000;

type Slide = {
  pill: string;
  title: string;
  text: string;
  cta: string;
  to: string;
  /** product codes for a fan of photo cards, or a drawing */
  art: "house" | "calc" | string[];
  bg: string;
};

export function HeroSlider({ fromPrice, toolCount }: { fromPrice: string; toolCount: number }) {
  const { href } = useRegion();
  const slides: Slide[] = [
    { pill: `${toolCount} ${plural(toolCount, GOODS)}`, title: "Инструмент для стройки и ремонта", text: "Отвёртки, рулетки, шпатели, кельмы и гладилки", cta: "Смотреть инструмент", to: "/catalog/instrument", art: ["0051", "0024", "0017"], bg: "from-navy to-primary" },
    { pill: "16, 32 и 63 А", title: "Силовые розетки и вилки", text: "Для стройплощадки, цеха и склада", cta: "Смотреть электрику", to: "/catalog/elektrika", art: ["0055", "0058", "0291"], bg: "from-[#1A2238] to-navy" },
    { pill: "Сезон кровли · −20%", title: `Металлочерепица от ${fromPrice} за м²`, text: "Доставка длинномером по городу от 1 дня", cta: "Выбрать кровлю", to: "/catalog/metallocherepica", art: "house", bg: "from-navy to-primary" },
    { pill: "Калькулятор", title: "Посчитайте кровлю за 2 минуты", text: "Листы, доборы и крепёж — сразу в корзину", cta: "Открыть калькулятор", to: "/calculator", art: "calc", bg: "from-navy-700 to-[#24408F]" },
  ];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, slides.length]);

  return (
    <section
      aria-roledescription="карусель"
      aria-label="Акции"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate h-[300px] overflow-hidden rounded-[24px] text-white md:h-[400px] md:rounded-[32px] lg:h-[460px] 3xl:h-[540px]"
    >
      {slides.map((s, i) => {
        const on = i === index;
        return (
          <div
            key={s.title}
            aria-hidden={!on}
            className={`absolute inset-0 bg-gradient-to-br ${s.bg} transition-opacity duration-700 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div className={`absolute right-0 bottom-0 w-[58%] transition-transform duration-[1200ms] ease-out md:w-[50%] ${on ? "translate-x-0" : "translate-x-8"}`}>
              {s.art === "house" && <HeroHouse className="w-full" />}
              {s.art === "calc" && <CalcArt />}
            </div>
            {Array.isArray(s.art) && <PhotoFan codes={s.art} on={on} eager={i === 0} />}
            <div className={`relative flex h-full max-w-[66%] flex-col items-start justify-center gap-3 p-6 md:max-w-[52%] md:gap-5 md:p-12 3xl:p-16 ${on ? "animate-fade-up" : ""}`}>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium whitespace-nowrap text-gold-light ring-1 ring-gold-light/40 backdrop-blur md:text-xs">{s.pill}</span>
              <h2 className="font-display text-[24px] leading-[30px] font-extrabold tracking-tight md:text-[40px] md:leading-[48px] 3xl:text-[52px] 3xl:leading-[60px]">{s.title}</h2>
              <p className="hidden text-on-dark-muted md:block md:text-base">{s.text}</p>
              <Link href={href(s.to)} tabIndex={on ? 0 : -1} className={buttonClass("gold", "md", "mt-1 md:h-[52px] md:px-7")}>
                {s.cta} <Icon name="arrowRight" size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-5 left-6 z-10 flex gap-2 md:bottom-8 md:left-12 3xl:left-16">
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.title}
            aria-label={`Слайд ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="relative h-1.5 w-8 overflow-hidden rounded-full bg-white/25 md:w-10"
          >
            {i === index && (
              <span
                key={`${index}-${paused}`}
                className="absolute inset-y-0 left-0 rounded-full bg-gold-gradient"
                style={{ width: paused ? "100%" : undefined, animation: paused ? undefined : `progress ${INTERVAL}ms linear forwards` }}
              />
            )}
          </button>
        ))}
      </div>
      <style>{`@keyframes progress{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}

/** One card on phones, three on wider screens. */
function PhotoFan({ codes, on, eager }: { codes: string[]; on: boolean; eager: boolean }) {
  const place = ["right-4 z-10 w-[86%] md:right-[27%] md:w-[42%]", "hidden md:block md:right-[2%] md:w-[36%] md:rotate-6", "hidden md:block md:right-[60%] md:w-[36%] md:-rotate-6"];
  return (
    <div aria-hidden="true" className={`absolute inset-y-0 right-0 w-[36%] transition-transform duration-[1200ms] ease-out md:w-[50%] ${on ? "translate-x-0" : "translate-x-8"}`}>
      {codes.map((code, i) => (
        <div key={code} className={`absolute top-1/2 -translate-y-1/2 ${place[i]}`}>
          <Image src={`/products/small/${code}.webp`} alt="" width={640} height={853} unoptimized priority={eager && i === 0} className="w-full rounded-2xl shadow-pop ring-1 ring-white/20 md:rounded-3xl" />
        </div>
      ))}
    </div>
  );
}

function CalcArt() {
  return (
    <svg viewBox="0 0 520 380" className="w-full" aria-hidden="true">
      <rect x="150" y="60" width="220" height="300" rx="28" fill="#16295E" />
      <rect x="176" y="88" width="168" height="70" rx="14" fill="#0B183D" />
      <text x="330" y="134" textAnchor="end" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="30" fill="#D9B866">
        129 м²
      </text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={176 + c * 60} y={180 + r * 56} width="48" height="42" rx="10" fill={r === 2 && c === 2 ? "#D9B866" : "#24408F"} />),
      )}
      <circle cx="420" cy="90" r="40" fill="#D9B866" opacity=".25" className="animate-float" />
      <circle cx="96" cy="300" r="26" fill="#D9B866" opacity=".2" />
    </svg>
  );
}
