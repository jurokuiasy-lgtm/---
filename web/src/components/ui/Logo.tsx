/** Brand mark: «К» whose upper arm is three slanted stripes — the roof slope. */
export function LogoMark({ size = 44, background = "#16295E" }: { size?: number; background?: string | null }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id="kc-gold" x1="8" y1="38" x2="40" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B8913F" />
          <stop offset=".55" stopColor="#EED79C" />
          <stop offset="1" stopColor="#C9A250" />
        </linearGradient>
      </defs>
      {background && <rect width="48" height="48" rx="12" fill={background} />}
      <g transform="translate(1.5 0)" fill="url(#kc-gold)">
        <rect x="9" y="10" width="5" height="28" rx="1" />
        <path d="M14 24 26 10h3.4L17.4 24Z" />
        <path d="M18.4 24 30.4 10h3.4L21.8 24Z" />
        <path d="M22.8 24 34.8 10h3.4L26.2 24Z" />
        <path d="M14 26.2h5.4L32 38h-5.4Z" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const onDark = tone === "dark";
  return (
    <span className="flex shrink-0 items-center gap-3 whitespace-nowrap">
      <LogoMark size={compact ? 38 : 44} background={onDark ? "#16295E" : "#0F1F4B"} />
      <span className="leading-none">
        <span className={`block font-display text-[15px] font-extrabold tracking-[0.06em] md:text-[17px] ${onDark ? "text-white" : "text-ink"}`}>
          КӨРКӨМ ЧАТЫР
        </span>
        <span className={`mt-1 block text-[11px] font-medium md:text-xs ${onDark ? "text-on-dark-muted" : "text-muted"}`}>
          стройматериалы и кровля
        </span>
      </span>
    </span>
  );
}
