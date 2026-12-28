import { MARK_H, MARK_K, MARK_STRIPES, MARK_W } from "./brand";

/** The mark builds itself: «К» rises, the slopes slide down one by one, light runs over the gold. */
export function AnimatedLogo({ id, className = "", loop = true }: { id: string; className?: string; loop?: boolean }) {
  return (
    <svg viewBox={`-6 -6 ${MARK_W + 12} ${MARK_H + 12}`} className={`kc-logo ${className}`} role="img" aria-label="Көркөм Чатыр">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbefc9" />
          <stop offset=".3" stopColor="#e0bd6c" />
          <stop offset=".62" stopColor="#a87a2c" />
          <stop offset="1" stopColor="#f0d896" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          {[MARK_K, ...MARK_STRIPES].map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
      </defs>
      <path d={MARK_K} fill={`url(#${id}-gold)`} className="kc-k" />
      {MARK_STRIPES.map((d, i) => (
        <path key={d} d={d} fill={`url(#${id}-gold)`} className="kc-slope" style={{ animationDelay: `${0.28 + i * 0.13}s` }} />
      ))}
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="-120" y="-10" width="90" height={MARK_H + 20} fill={`url(#${id}-sheen)`} className={loop ? "kc-sheen kc-sheen-loop" : "kc-sheen"} />
      </g>
    </svg>
  );
}
