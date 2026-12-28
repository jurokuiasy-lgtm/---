"use client";

import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/Button";
import { AnimatedLogo } from "./AnimatedLogo";
import { HeroBar } from "./HeroBar";
import { SLOGAN } from "./brand";
import type { HeroScene } from "./stage";
import "./hero.css";

const phrase = Playfair_Display({ subsets: ["latin", "cyrillic"], weight: "600", display: "swap" });

const LOGO_TIME = 1900; // the drawn mark builds up, then the gold one takes over

/** Goods that come close to the viewer one after another. */
export type Featured = { id: string; name: string; href: string };

export function Hero3D({ base, goods }: { base: string; goods: Featured[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HeroScene | null>(null);
  const [stage, setStage] = useState<"intro" | "live">("intro");
  const [told, setTold] = useState(false);
  const [over, setOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState<string | null>(null);

  useEffect(() => {
    let gone = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let timer = 0;
    const go = () => {
      if (gone) return;
      setStage("live");
      scene.current?.play();
    };
    (async () => {
      const font = getComputedStyle(document.documentElement).getPropertyValue("--font-manrope") || "sans-serif";
      try {
        const [{ createHero }] = await Promise.all([import("./stage"), document.fonts.load(`800 40px ${font}`, "КӨРКӨМ ЧАТЫР")]);
        if (gone || !canvas.current) return;
        const s = await createHero(canvas.current, { font, reduced, onFocus: setNear, onTold: () => setTold(true), onEnd: setOver });
        if (gone) return s.dispose();
        scene.current = s;
        if (location.hash === "#film") Object.assign(window, { heroSeek: s.seek });
        timer = window.setTimeout(go, reduced ? 0 : Math.max(0, LOGO_TIME - (performance.now() - t0)));
      } catch (e) {
        console.error("3D scene is unavailable", e); // no WebGL: the text and buttons still work
        setTold(true);
        go();
      }
    })();
    return () => {
      gone = true;
      window.clearTimeout(timer);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const live = stage === "live";
  return (
    <section className={`hero3d ${live ? "is-live" : ""} ${told ? "is-told" : ""} ${over ? "is-over" : ""}`} aria-label="Көркөм Чатыр">
      <div className="hero3d-bg" aria-hidden="true" />
      <canvas ref={canvas} className="hero3d-canvas" aria-hidden="true" />

      <div className="hero3d-intro" aria-hidden="true">
        <AnimatedLogo id="intro" className="w-[min(44vw,230px)]" loop={false} />
        <span className="hero3d-name">КӨРКӨМ ЧАТЫР</span>
        <span className="hero3d-slogan" lang="ky">
          {SLOGAN}
        </span>
      </div>

      <div className="hero3d-copy">
        {/* the gold name on the canvas is a picture, this one is for search engines and screen readers */}
        <h1 className="sr-only">Көркөм Чатыр — стройматериалы и кровля</h1>
        <p className={phrase.className}>
          Ваш дом <span>достоин лучшего!</span>
        </p>
        <Link href={`${base}/catalog`} className={buttonClass("gold", "lg")}>
          Выбрать сейчас <Icon name="arrowRight" size={18} strokeWidth={2} />
        </Link>
      </div>

      <div className="hero3d-goods">
        {goods.map((g) => (
          <Link key={g.id} href={g.href} className={g.id === near ? "is-near" : ""} tabIndex={g.id === near ? 0 : -1} aria-hidden={g.id !== near}>
            <span>{g.name}</span>
            <b>
              <Icon name="arrowRight" size={16} strokeWidth={2.4} />
            </b>
          </Link>
        ))}
      </div>

      <HeroBar />

      <button
        type="button"
        className="hero3d-pause"
        aria-label={paused ? "Включить анимацию" : "Остановить анимацию"}
        onClick={() => {
          setPaused(!paused);
          scene.current?.setPaused(!paused);
        }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M7 4v16l13-8Z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} />
        </svg>
      </button>
    </section>
  );
}
