"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, getProduct } from "@/lib/mock/catalog";
import { Icon } from "@/components/ui/Icon";
import { plural } from "@/lib/plural";
import { whatsappLink } from "@/lib/whatsapp";

type RoofType = "single" | "gable" | "hip" | "tent";

const ROOFS: { id: RoofType; title: string; path: string; slopes: number; factor: number }[] = [
  { id: "single", title: "Односкатная", path: "M8 40V24L56 10v30Z M4 40h56", slopes: 1, factor: 1 },
  { id: "gable", title: "Двускатная", path: "M10 40V24L32 8l22 16v16Z M4 40h56M26 40V30h12v10", slopes: 2, factor: 1 },
  { id: "hip", title: "Вальмовая", path: "M6 40 18 14h28l12 26Z M18 14l8 26M46 14l-8 26M2 40h60", slopes: 4, factor: 0.62 },
  { id: "tent", title: "Шатровая", path: "M6 40 32 8l26 32Z M32 8l-8 32M32 8l8 32M2 40h60", slopes: 4, factor: 0.5 },
];

const EXTRAS = [
  { id: "dobor", label: "Доборные элементы" },
  { id: "membrane", label: "Гидроизоляция" },
  { id: "gutter", label: "Водосточная система" },
] as const;

const SHEET_USEFUL_M2 = 1.1 * 3.65; // useful width × sheet length
const WASTE = 1.08;

function NumberField({ label, value, onChange, unit, active }: { label: string; value: string; onChange: (v: string) => void; unit: string; active?: boolean }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="text-xs font-medium text-muted">{label}</span>
      <span className={`flex h-12 items-center gap-2 rounded-xl border bg-white px-3.5 focus-within:border-2 focus-within:border-primary ${active ? "border-2 border-primary" : "border-line"}`}>
        <input value={value} inputMode="decimal" onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))} className="min-w-0 flex-1 bg-transparent text-base outline-none" />
        <span className="text-muted">{unit}</span>
      </span>
    </label>
  );
}

const num = (s: string) => Number(s.replace(",", ".")) || 0;

/** Counts quantities only: the roofing prices are still mock data, so the manager names the sum in WhatsApp. */
export function RoofCalculator() {
  const tiles = PRODUCTS.filter((p) => p.category === "metallocherepica" || p.category === "profnastil" || p.category === "myagkaya-krovlya");

  const [roof, setRoof] = useState<RoofType>("gable");
  const [a, setA] = useState("10,4");
  const [b, setB] = useState("6,2");
  const [angle, setAngle] = useState("35");
  const [material, setMaterial] = useState("monterrey-05-ral3005");
  const [extras, setExtras] = useState<string[]>(["dobor", "membrane", "gutter"]);

  const r = ROOFS.find((x) => x.id === roof)!;
  const calc = useMemo(() => {
    const area = Math.max(0, num(a) * num(b) * r.slopes * r.factor);
    const mat = getProduct(material)!;
    const lines: { slug: string; title: string; qty: number; unit: string }[] = [];
    if (area > 0) {
      lines.push({ slug: mat.slug, title: mat.title.split(", ")[0], qty: Math.ceil(area * WASTE), unit: mat.unit });
      if (extras.includes("dobor")) lines.push({ slug: "konek-r110-ral3005", title: "Конёк круглый R110", qty: Math.max(1, Math.ceil((num(a) * (r.slopes > 1 ? 1 : 0.5)) / 2)), unit: "шт" });
      if (extras.includes("membrane")) lines.push({ slug: "izospan-am", title: "Гидроветрозащита Изоспан AM", qty: Math.ceil((area * 1.15) / 70), unit: "рулон" });
      if (extras.includes("gutter")) lines.push({ slug: "vodostok-125-90-ral8017", title: "Водосточная система 125/90", qty: Math.ceil(num(a) * Math.min(r.slopes, 2) + 4), unit: "пог. м" });
    }
    return { area, sheets: mat.unit === "м²" ? Math.ceil((area * WASTE) / SHEET_USEFUL_M2) : 0, lines };
  }, [a, b, r, material, extras]);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 pb-32 md:gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:pb-0">
      <div className="flex min-w-0 flex-col gap-4 md:gap-5">
        <Step n={1} title="Тип крыши" done>
          <div role="radiogroup" aria-label="Тип крыши" className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
            {ROOFS.map((x) => {
              const on = x.id === roof;
              return (
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  key={x.id}
                  onClick={() => setRoof(x.id)}
                  className={`flex flex-col items-center gap-2.5 rounded-2xl px-2 py-4 md:py-5 ${on ? "border-2 border-primary bg-primary-50 text-primary" : "border border-line hover:border-primary/40"}`}
                >
                  <svg viewBox="0 0 64 48" className="h-11 w-16" aria-hidden="true">
                    <path d={x.path} fill={on ? "#DCE5F7" : "#F3F5F9"} stroke={on ? "#1E3A8A" : "#6B7280"} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                  <span className="text-sm font-medium">{x.title}</span>
                </button>
              );
            })}
          </div>
        </Step>

        <Step n={2} title="Размеры ската">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
            <SlopeDiagram a={a} b={b} angle={angle} />
            <div className="flex flex-col gap-3.5">
              <div className="flex gap-3">
                <NumberField label="A — длина по карнизу" value={a} onChange={setA} unit="м" active />
                <NumberField label="B — длина ската" value={b} onChange={setB} unit="м" />
              </div>
              <div className="flex gap-3">
                <NumberField label="α — угол наклона" value={angle} onChange={setAngle} unit="°" />
                <label className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="text-xs font-medium text-muted">Скатов</span>
                  <span className="flex h-12 items-center rounded-xl border border-line bg-surface px-3.5 text-base">{r.slopes}</span>
                </label>
              </div>
              <p className="flex items-center gap-2 rounded-xl bg-primary-50 p-3 text-xs text-primary">
                <Icon name="info" size={18} />
                Не знаете размеры? Напишите нам в WhatsApp — поможем посчитать
              </p>
            </div>
          </div>
        </Step>

        <Step n={3} title="Материал и комплектация">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted">Материал</span>
            <span className="relative">
              <select value={material} onChange={(e) => setMaterial(e.target.value)} className="h-12 w-full appearance-none rounded-xl border border-line bg-white pr-10 pl-3.5 font-medium outline-none focus:border-primary">
                {tiles.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" size={18} strokeWidth={2} className="pointer-events-none absolute top-[15px] right-3.5 text-muted" />
            </span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            {EXTRAS.map((x) => {
              const on = extras.includes(x.id);
              return (
                <button
                  type="button"
                  key={x.id}
                  aria-pressed={on}
                  onClick={() => setExtras(on ? extras.filter((e) => e !== x.id) : [...extras, x.id])}
                  className={`flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium ${on ? "bg-navy text-white" : "border border-line"}`}
                >
                  {on && <Icon name="check" size={16} strokeWidth={2.4} className="text-gold-light" />}
                  {x.label}
                </button>
              );
            })}
          </div>
        </Step>
      </div>

      {/* result: sticky sidebar on desktop, bottom sheet on phones */}
      <aside className="fixed inset-x-0 bottom-16 z-30 rounded-t-3xl bg-navy p-4 text-white shadow-pop md:bottom-0 lg:sticky lg:top-4 lg:bottom-auto lg:rounded-3xl lg:p-7">
        <h2 className="h3 hidden lg:block">Результат расчёта</h2>
        <div className="grid grid-cols-2 gap-3 lg:mt-4">
          <Stat value={`${calc.area.toFixed(0)} м²`} label="площадь кровли" />
          <Stat value={calc.sheets ? `${calc.sheets} ${plural(calc.sheets, ["лист", "листа", "листов"])}` : `${calc.lines[0]?.qty ?? 0} м²`} label={calc.sheets ? "по 3,65 м" : "с запасом 8%"} />
        </div>
        <ul className="mt-2 hidden lg:block">
          {calc.lines.map((l) => (
            <li key={l.slug} className="flex items-center gap-2 border-b border-white/10 py-2.5">
              <span className="flex-1">
                <span className="block text-[13px]">{l.title}</span>
                <span className="text-xs text-on-dark-muted">
                  {l.qty} {l.unit}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-on-dark-muted lg:mt-5 lg:text-[13px]">Цену и наличие назовёт менеджер в WhatsApp</p>
        <div className="mt-3 lg:mt-4">
          <a
            href={whatsappLink(
              [
                `Здравствуйте! Расчёт кровли с сайта: ${r.title.toLowerCase()} крыша, ${a} × ${b} м, угол ${angle}°.`,
                "",
                ...calc.lines.map((l, i) => `${i + 1}. ${l.title} — ${l.qty} ${l.unit}`),
                "",
                "Подскажите, пожалуйста, цену и наличие.",
              ].join("\n"),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 font-semibold text-white"
          >
            <Icon name="whatsapp" size={22} strokeWidth={2} /> Узнать цену в WhatsApp
          </a>
        </div>
      </aside>
    </div>
  );
}

function Step({ n, title, done, children }: { n: number; title: string; done?: boolean; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-[20px] bg-white p-4 md:gap-5 md:rounded-3xl md:p-7">
      <div className="flex items-center gap-3">
        <span className={`grid size-8 place-items-center rounded-full text-sm font-medium text-white ${done ? "bg-success" : "bg-navy"}`}>{done ? <Icon name="check" size={16} strokeWidth={2.6} /> : n}</span>
        <h2 className="h3">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-navy-700 px-4 py-3">
      <div className="price text-lg leading-6 text-gold-light lg:text-xl lg:leading-7">{value}</div>
      <div className="text-xs text-on-dark-muted">{label}</div>
    </div>
  );
}

function SlopeDiagram({ a, b, angle }: { a: string; b: string; angle: string }) {
  return (
    <svg viewBox="0 0 340 220" className="w-full rounded-2xl" role="img" aria-label={`Скат: длина ${a} м, ширина ${b} м, угол ${angle}°`}>
      <rect width="340" height="220" rx="16" fill="#F3F5F9" />
      <path d="M60 170 140 60h160l-80 110Z" fill="#7A2630" />
      <path d="M60 170 140 60 160 88 82 196Z" fill="#5E1F27" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${82 + i * 20} 170 ${162 + i * 20} 60`} stroke="#9B3340" strokeWidth="2" />
      ))}
      <path d="M226 170 306 60M60 182h160" stroke="#B8913F" strokeWidth="2.5" />
      <circle cx="226" cy="170" r="4" fill="#B8913F" />
      <circle cx="306" cy="60" r="4" fill="#B8913F" />
      <circle cx="60" cy="182" r="4" fill="#B8913F" />
      <circle cx="220" cy="182" r="4" fill="#B8913F" />
      <path d="M96 170a36 36 0 0 0-14-30" stroke="#1E3A8A" strokeWidth="2" fill="none" />
      <g fontFamily="Inter, sans-serif" fontSize="12" fontWeight="500" fill="#fff">
        <rect x="104" y="190" width="104" height="22" rx="6" fill="#0F1F4B" />
        <text x="112" y="205">A — {a} м</text>
        <rect x="250" y="102" width="80" height="22" rx="6" fill="#0F1F4B" />
        <text x="258" y="117">B — {b} м</text>
        <rect x="96" y="132" width="52" height="22" rx="6" fill="#0F1F4B" />
        <text x="104" y="147">α {angle}°</text>
      </g>
    </svg>
  );
}
