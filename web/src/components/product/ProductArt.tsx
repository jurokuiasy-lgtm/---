/**
 * Placeholder product illustrations (vector) used until real photos arrive from the CMS.
 * Generated as SVG markup from internal constants only.
 */
export type ArtKind = "tile" | "prof" | "soft" | "gutter" | "screw" | "roll";

const DEFAULT_COLORS: Record<ArtKind, string> = {
  tile: "#7A2630",
  prof: "#5D6B7A",
  soft: "#7A4E3A",
  gutter: "#4A3A33",
  screw: "#B8C0CC",
  roll: "#C9A250",
};

function shade(hex: string, amount: number) {
  const h = hex.replace("#", "");
  const target = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return (
    "#" +
    [0, 2, 4]
      .map((i) => {
        const c = parseInt(h.slice(i, i + 2), 16);
        return Math.round(c + (target - c) * p)
          .toString(16)
          .padStart(2, "0");
      })
      .join("")
  );
}

const xl = (y: number) => 30 + ((160 - y) * 25) / 130;
const xr = (y: number) => 190 + ((160 - y) * 25) / 130;
const sheet = (c: string) => `<path d="M30 160H190L215 30H55Z" fill="${c}"/>`;
const shadow = '<ellipse cx="122" cy="166" rx="100" ry="8" fill="#0F1F4B" opacity=".08"/>';

const BUILDERS: Record<ArtKind, (c: string) => string> = {
  tile: (c) => {
    let s = shadow + sheet(c);
    for (let x = 40; x < 190; x += 20) {
      s += `<path d="M${x} 160L${x + 25} 30" stroke="${shade(c, 0.25)}" stroke-width="5" opacity=".7"/><path d="M${x + 5} 160L${x + 30} 30" stroke="${shade(c, -0.3)}" stroke-width="2" opacity=".6"/>`;
    }
    for (const y of [56, 82, 108, 134]) {
      s += `<path d="M${xl(y)} ${y}H${xr(y)}" stroke="${shade(c, -0.45)}" stroke-width="3"/><path d="M${xl(y + 3)} ${y + 3}H${xr(y + 3)}" stroke="${shade(c, 0.2)}" stroke-width="1.5"/>`;
    }
    return s;
  },
  prof: (c) => {
    let s = shadow + sheet(c);
    for (let x = 36; x < 186; x += 24) {
      s += `<path d="M${x} 160L${x + 25} 30H${x + 35}L${x + 10} 160Z" fill="${shade(c, 0.22)}"/><path d="M${x + 10} 160L${x + 35} 30" stroke="${shade(c, -0.35)}" stroke-width="2"/>`;
    }
    return s;
  },
  soft: (c) => {
    let s = shadow + sheet(shade(c, -0.35));
    let row = 0;
    for (let y = 34; y < 142; y += 20, row++) {
      const off = row % 2 ? 13 : 0;
      for (let x = xl(y) + off; x + 24 <= xr(y + 18); x += 26) {
        if (x < xl(y)) continue;
        s += `<rect x="${x.toFixed(1)}" y="${y}" width="24" height="18" rx="5" fill="${shade(c, ((Math.round(x) * 7 + y) % 3) * 0.08)}"/>`;
      }
    }
    return s;
  },
  gutter: (c) =>
    shadow +
    `<rect x="40" y="34" width="170" height="26" rx="13" fill="${c}"/><rect x="40" y="34" width="170" height="8" rx="4" fill="${shade(c, 0.3)}"/><rect x="112" y="56" width="26" height="100" rx="4" fill="${shade(c, -0.1)}"/><rect x="112" y="56" width="8" height="100" fill="${shade(c, 0.25)}"/><path d="M112 150h26l14 12h-26Z" fill="${shade(c, -0.25)}"/><rect x="104" y="96" width="42" height="8" rx="3" fill="${shade(c, -0.35)}"/>`,
  screw: (c) => {
    let s = shadow;
    for (const [x, y] of [
      [70, 40],
      [120, 30],
      [170, 44],
    ]) {
      s += `<path d="M${x - 5} ${y + 18}h10l-2 92-3 10-3-10Z" fill="${shade(c, -0.1)}"/>`;
      for (let k = 0; k < 9; k++) s += `<path d="M${x - 6} ${y + 28 + k * 9}l12 -4" stroke="${shade(c, -0.4)}" stroke-width="2"/>`;
      s += `<rect x="${x - 16}" y="${y}" width="32" height="18" rx="5" fill="${c}"/><rect x="${x - 16}" y="${y}" width="32" height="6" rx="3" fill="${shade(c, 0.35)}"/><rect x="${x - 13}" y="${y + 14}" width="26" height="6" rx="3" fill="#1E3A8A"/>`;
    }
    return s;
  },
  roll: (c) =>
    shadow +
    `<rect x="70" y="40" width="130" height="120" rx="12" fill="${c}"/><rect x="70" y="40" width="130" height="20" rx="10" fill="${shade(c, 0.3)}"/><circle cx="80" cy="100" r="60" fill="${shade(c, 0.15)}"/><circle cx="80" cy="100" r="60" fill="none" stroke="${shade(c, -0.25)}" stroke-width="2"/><path d="M80 100m-12 0a12 12 0 1 1 24 0a24 24 0 1 1 -48 0a36 36 0 1 1 72 0a48 48 0 1 1 -96 0" fill="none" stroke="${shade(c, -0.25)}" stroke-width="3"/>`,
};

export function ProductArt({ kind, color, className, label }: { kind: ArtKind; color?: string; className?: string; label?: string }) {
  const markup = BUILDERS[kind](color ?? DEFAULT_COLORS[kind]);
  return (
    <svg
      viewBox="0 0 240 180"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
