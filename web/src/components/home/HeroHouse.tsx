/** Illustrated house for the promo slider (stand-in for a campaign photo). */
export function HeroHouse({ className }: { className?: string }) {
  const lines = [132, 150, 168, 186, 204].map((y) => {
    const dx = ((y - 104) * 160) / 111;
    return <path key={y} d={`M${270 - dx} ${y}H${270 + dx}`} stroke="#4A1820" strokeWidth="2.5" opacity=".7" />;
  });
  return (
    <svg viewBox="0 0 520 380" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hh-sun" x1="350" y1="40" x2="450" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EED79C" />
          <stop offset=".5" stopColor="#D9B866" />
          <stop offset="1" stopColor="#B8913F" />
        </linearGradient>
        <linearGradient id="hh-roof" x1="270" y1="110" x2="270" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9B3340" />
          <stop offset="1" stopColor="#5E1F27" />
        </linearGradient>
      </defs>
      <circle cx="410" cy="86" r="52" fill="url(#hh-sun)" />
      <path d="M0 300 90 180l60 60 90-110 100 120 80-60 100 110Z" fill="#24408F" opacity=".55" />
      <path d="M240 130l24 30-12-3-12 13-10-15-12 6Z" fill="#fff" opacity=".8" />
      <rect y="300" width="520" height="80" fill="#0B183D" opacity=".55" />
      <ellipse cx="270" cy="342" rx="190" ry="12" fill="#0B183D" opacity=".5" />
      <rect x="336" y="120" width="28" height="60" fill="#4A1820" />
      <rect x="150" y="205" width="240" height="135" fill="#F3F5F9" />
      <rect x="330" y="205" width="60" height="135" fill="#DCE2EE" />
      <path d="M110 215 270 104l160 111Z" fill="url(#hh-roof)" />
      {lines}
      <path d="M104 219 270 101l166 118" fill="none" stroke="url(#hh-sun)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="176" y="240" width="54" height="48" rx="4" fill="#D9B866" />
      <path d="M203 240v48M176 264h54" stroke="#0F1F4B" strokeWidth="3" />
      <rect x="246" y="262" width="48" height="78" rx="4" fill="#0F1F4B" />
      <circle cx="284" cy="302" r="3" fill="#D9B866" />
      <rect x="316" y="240" width="54" height="48" rx="4" fill="#D9B866" opacity=".85" />
      <path d="M343 240v48M316 264h54" stroke="#0F1F4B" strokeWidth="3" />
    </svg>
  );
}
