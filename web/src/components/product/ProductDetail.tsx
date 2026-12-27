"use client";

import Link from "next/link";
import { useState } from "react";
import { RAL_COLORS, type Product } from "@/lib/mock/catalog";
import { useRegion } from "@/lib/region-context";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/lib/favorites-context";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { productQuestion, whatsappLink } from "@/lib/whatsapp";
import { ProductArt, type ArtKind } from "./ProductArt";

const TIERS = [
  { from: 1, k: 1, label: "от 1" },
  { from: 100, k: 0.95, label: "от 100" },
  { from: 300, k: 0.9, label: "от 300" },
];
const PRO_K = 0.88;

export function Stepper({ value, onChange, unit, hint, size = "lg" }: { value: number; onChange: (v: number) => void; unit: string; hint?: string; size?: "md" | "lg" }) {
  const h = size === "lg" ? "h-[52px]" : "h-12";
  return (
    <div className={`flex ${h} shrink-0 items-center rounded-xl border border-line bg-white`}>
      <button type="button" aria-label="Меньше" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-10 place-items-center md:w-11">
        <Icon name="minus" size={18} strokeWidth={2} />
      </button>
      <label className="flex w-[72px] flex-col items-center md:w-20">
        <span className="sr-only">Количество</span>
        <span className="flex items-baseline gap-1">
          <input
            inputMode="numeric"
            value={value}
            onChange={(e) => onChange(Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1))}
            className="w-10 bg-transparent text-right font-medium outline-none"
          />
          <span className="text-sm font-medium">{unit}</span>
        </span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </label>
      <button type="button" aria-label="Больше" onClick={() => onChange(value + 1)} className="grid h-full w-10 place-items-center md:w-11">
        <Icon name="plus" size={18} strokeWidth={2} />
      </button>
    </div>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const { href, local, money } = useRegion();
  const { add } = useCart();
  const isSheet = product.unit === "м²";
  const [qty, setQty] = useState(isSheet ? 48 : 1);
  const [ral, setRal] = useState(product.ral ?? null);
  const [thick, setThick] = useState(product.thickness ?? null);
  const [length, setLength] = useState("3,65 м");
  const [shot, setShot] = useState(0);
  const [added, setAdded] = useState(false);
  const { has, toggle } = useFavorites();
  const fav = has(product.slug);

  const priceUsd = product.priceUsd ?? 0;
  const unitLocal = local(priceUsd);
  const tier = [...TIERS].reverse().find((t) => qty >= t.from) ?? TIERS[0];
  const unitPrice = Math.round(unitLocal * tier.k);
  const total = unitPrice * qty;
  const discount = product.oldPriceUsd ? Math.round((1 - priceUsd / product.oldPriceUsd) * 100) : 0;
  const ralInfo = RAL_COLORS.find((c) => c.code === ral);

  const shots: { kind: ArtKind; color?: string }[] = [
    { kind: product.art, color: ralInfo?.hex ? undefined : product.artColor },
    { kind: product.art, color: "#1F4D3A" },
    { kind: "soft" },
    { kind: "prof" },
  ];
  const artColor = shot === 0 ? (ralInfo && product.art === "tile" ? ralInfo.hex : product.artColor) : shots[shot].color;

  const addToCart = () => {
    add(product.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,640px)_1fr] lg:gap-10">
      {/* gallery */}
      <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto md:flex-col md:gap-3">
          {shots.map((s, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setShot(i)}
              aria-label={`Фото ${i + 1}`}
              className={`grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface md:size-[76px] ${shot === i ? "outline-2 outline-primary" : ""}`}
            >
              <ProductArt kind={s.kind} color={i === 0 ? product.artColor : s.color} className="w-[120%]" />
            </button>
          ))}
        </div>
        <div className="relative grid aspect-[548/520] flex-1 place-items-center overflow-hidden rounded-[20px] bg-surface md:rounded-3xl">
          <ProductArt kind={shots[shot].kind} color={artColor} className="w-[86%]" label={product.title} />
          {product.badge && (
            <Badge tone={product.badge.tone} className="absolute top-4 left-4 px-3 py-1.5">
              {product.badge.label}
            </Badge>
          )}
        </div>
      </div>

      {/* info */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1 font-medium">
            <span className="text-gold-light">★</span> {String(product.rating ?? "").replace(".", ",")}
          </span>
          <a href="#reviews" className="text-primary">
            {product.reviews} отзывов
          </a>
          <span className="text-muted">Арт. {product.sku}</span>
          <span className="ml-auto flex gap-2">
            <button type="button" aria-pressed={fav} aria-label={fav ? "Убрать из избранного" : "В избранное"} onClick={() => toggle(product.slug)} className={`grid size-10 place-items-center rounded-xl border border-line ${fav ? "text-danger" : ""}`}>
              <Icon name="heart" size={18} />
            </button>
          </span>
        </div>

        <h1 className="font-display text-[22px] leading-[30px] font-bold md:text-[28px] md:leading-9 xl:text-[32px] xl:leading-10">{product.title}</h1>

        {product.ral && (
          <div>
            <div className="mb-2.5 text-sm">
              <span className="text-muted">Цвет: </span>
              <span className="font-medium">
                RAL {ral} {ralInfo?.name}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {RAL_COLORS.map((c) => (
                <button
                  type="button"
                  key={c.code}
                  title={`RAL ${c.code}`}
                  aria-pressed={ral === c.code}
                  onClick={() => setRal(c.code)}
                  style={{ background: c.hex }}
                  className={`size-10 rounded-[10px] ${ral === c.code ? "outline-3 outline-offset-2 outline-gold" : "border border-line"}`}
                >
                  <span className="sr-only">RAL {c.code}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {product.thickness && (
          <OptionRow label="Толщина:" value={`${String(thick).replace(".", ",")} мм`} options={[0.45, 0.5, 0.55].map((t) => ({ key: String(t), label: `${String(t).replace(".", ",")} мм`, on: thick === t, pick: () => setThick(t) }))} />
        )}
        {isSheet && product.art === "tile" && (
          <OptionRow label="Длина листа:" value={length} options={["1,15 м", "2,25 м", "3,65 м", "По размеру"].map((l) => ({ key: l, label: l, on: length === l, pick: () => setLength(l) }))} />
        )}

        {/* price box */}
        <div className="flex flex-col gap-4 rounded-[20px] bg-surface p-4 md:p-6">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="price text-[30px] leading-9 md:text-[32px] md:leading-10">{money(unitPrice)}</span>
            <span className="text-muted">за {product.unit}</span>
            {product.oldPriceUsd && <s className="text-muted">{money(local(product.oldPriceUsd))}</s>}
            {discount > 0 && <span className="rounded-md bg-danger px-2 py-0.5 text-xs font-medium text-white">−{discount}%</span>}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {TIERS.map((t) => (
              <div key={t.from} className={`rounded-xl bg-white px-2.5 py-2 md:px-3 ${tier.from === t.from ? "outline-[1.5px] outline-primary" : ""}`}>
                <div className="text-xs text-muted">
                  {t.label} {product.unit}
                </div>
                <div className="text-[13px] font-medium md:text-sm">{money(Math.round(unitLocal * t.k))}</div>
              </div>
            ))}
            <Link href={href("/account")} className="rounded-xl bg-white px-2.5 py-2 md:px-3">
              <div className="text-xs text-muted">Профи</div>
              <div className="text-[13px] font-medium text-primary md:text-sm">{money(Math.round(unitLocal * PRO_K))}</div>
            </Link>
          </div>

          <div className="hidden gap-3 md:flex">
            <Stepper value={qty} onChange={setQty} unit={product.unit} hint={isSheet ? `≈ ${Math.ceil(qty / 4.015)} листов` : undefined} />
            <Button size="lg" className="flex-1" onClick={addToCart}>
              <Icon name={added ? "check" : "cart"} strokeWidth={2} />
              {added ? "Добавлено в корзину" : `В корзину · ${money(total)}`}
            </Button>
          </div>
          <a
            href={whatsappLink(productQuestion(product.title, product.sku))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-xl border-[1.5px] border-whatsapp font-semibold text-whatsapp transition hover:bg-whatsapp hover:text-white"
          >
            <Icon name="whatsapp" size={20} strokeWidth={2} /> Спросить в WhatsApp
          </a>
          {isSheet && (
            <Link href={href("/calculator")} className="flex items-center gap-2 font-medium text-primary">
              <Icon name="calc" size={18} /> Рассчитать количество в калькуляторе кровли
            </Link>
          )}
        </div>

        {/* stock */}
        <div className="overflow-hidden rounded-[20px] border border-line">
          <div className="flex items-center gap-2.5 px-5 py-4 font-medium">
            <Icon name="warehouse" className="text-primary" /> Наличие на складах
          </div>
          {product.stock.map((s) => (
            <div key={s.warehouse} className="flex items-center gap-3 border-t border-line px-5 py-3">
              <span className={`size-2 rounded-full ${s.inStock ? "bg-success" : "bg-muted"}`} />
              <span className="flex-1">{s.warehouse}</span>
              <span className={`font-medium ${s.inStock ? "text-success" : "text-muted"}`}>{s.amount}</span>
              <span className="hidden w-36 text-right text-xs text-muted sm:block">{s.when}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["truck", "Доставка длинномером", "Завтра, от 1 500 сом"],
            ["shield", "Гарантия 15 лет", "Сертификат ГОСТ, PDF"],
          ].map(([ic, t, s]) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl bg-primary-50 p-4">
              <Icon name={ic as "truck" | "shield"} size={22} className="text-primary" />
              <span>
                <span className="block font-medium">{t}</span>
                <span className="text-xs text-muted">{s}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* sticky buy bar on phones */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex gap-2.5 border-t border-line bg-white px-4 py-3 md:hidden">
        <Stepper value={qty} onChange={setQty} unit={product.unit} size="md" />
        <Button className="h-12 flex-1" onClick={addToCart}>
          <Icon name={added ? "check" : "cart"} size={18} strokeWidth={2} />
          {added ? "Добавлено" : money(total)}
        </Button>
      </div>
    </div>
  );
}

export function OptionRow({ label, value, options }: { label: string; value: string; options: { key: string; label: string; on: boolean; pick: () => void }[] }) {
  return (
    <div>
      <div className="mb-2.5 text-sm">
        <span className="text-muted">{label} </span>
        <span className="font-medium">{value}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            type="button"
            key={o.key}
            aria-pressed={o.on}
            onClick={o.pick}
            className={`h-10 rounded-[10px] px-4 text-sm font-medium ${o.on ? "border-[1.5px] border-primary bg-primary-50 text-primary" : "border border-line hover:border-primary/40"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
