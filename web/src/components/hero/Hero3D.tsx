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

const phrase = Playfair_Display({ subsets: ["latin", "cyrillic"], weight: "600", display: "swap", preload: false });

const LOGO_TIME = 1900; // the drawn mark builds up, then the gold one takes over

// the scene is asked for as soon as this file runs, not only after the page has come alive
const scenery = typeof window === "undefined" ? null : import("./stage");
scenery?.catch(() => {}); // the error is handled where the scene is needed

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
  const [still, setStill] = useState(false); // the phone asks for less motion: a picture and a play button
  const [flat, setFlat] = useState(false); // no 3D at all
  const [report, setReport] = useState<string | null>(null);

  useEffect(() => {
    let gone = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let timer = 0;
    let watch = 0;
    let trouble = "";
    // the address with #test shows on the phone itself what the scene is doing
    if (location.hash === "#test") watch = window.setInterval(() => setReport([`motion: ${reduced ? "reduced" : "ok"}`, `scene: ${scene.current ? scene.current.state() : "loading"}`, `after ${((performance.now() - t0) / 1000).toFixed(0)} s`, `error: ${trouble || "no"}`, navigator.userAgent].join("\n")), 500);
    setStill(reduced);
    const go = () => {
      if (gone) return;
      setStage("live");
      scene.current?.play();
    };
    (async () => {
      const font = getComputedStyle(document.documentElement).getPropertyValue("--font-manrope") || "sans-serif";
      try {
        const [{ createHero }] = await Promise.all([scenery ?? import("./stage"), document.fonts.load(`800 40px ${font}`, "КӨРКӨМ ЧАТЫР").catch(() => null)]);
        if (gone || !canvas.current) return;
        const s = await createHero(canvas.current, { font, reduced, onFocus: setNear, onTold: () => setTold(true), onEnd: setOver });
        if (gone) return s.dispose();
        scene.current = s;
        if (location.hash === "#film") Object.assign(window, { heroSeek: s.seek });
        timer = window.setTimeout(go, reduced ? 0 : Math.max(0, LOGO_TIME - (performance.now() - t0)));
      } catch (e) {
        console.error("3D scene is unavailable", e); // no WebGL: the text and buttons still work
        trouble = String(e).slice(0, 300);
        setFlat(true);
        setStill(false);
        setTold(true);
        go();
      }
    })();
    return () => {
      gone = true;
      window.clearTimeout(timer);
      window.clearInterval(watch);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const live = stage === "live";
  return (
    <section className={`hero3d ${live ? "is-live" : ""} ${told ? "is-told" : ""} ${over ? "is-over" : ""} ${flat ? "is-flat" : ""}`} aria-label="Көркөм Чатыр">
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
          <Link key={g.id} prefetch={false} href={g.href} className={g.id === near ? "is-near" : ""} tabIndex={g.id === near ? 0 : -1} aria-hidden={g.id !== near}>
            <span>{g.name}</span>
            <b>
              <Icon name="arrowRight" size={16} strokeWidth={2.4} />
            </b>
          </Link>
        ))}
      </div>

      <HeroBar />

      {report && <pre className="hero3d-report">{report}</pre>}

      {still && live && (
        <button
          type="button"
          className="hero3d-play"
          onClick={() => {
            setStill(false);
            scene.current?.start();
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M7 4v16l13-8Z" />
          </svg>
          Смотреть показ
        </button>
      )}

      <button
        type="button"
        hidden={still || flat}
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
