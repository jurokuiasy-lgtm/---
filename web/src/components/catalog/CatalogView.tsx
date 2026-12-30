"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RAL_COLORS, type Product } from "@/lib/mock/catalog";
import { useRegion } from "@/lib/region-context";
import { ProductCard } from "@/components/product/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { GOODS, plural } from "@/lib/plural";

type Sort = "popular" | "cheap" | "expensive" | "rating";
const SORTS: Record<Sort, string> = { popular: "По популярности", cheap: "Сначала дешевле", expensive: "Сначала дороже", rating: "По рейтингу" };

type Filters = { kind: string[]; size: string[]; ral: string[]; thickness: number[]; coating: string[]; brand: string[]; inStock: boolean; max: number | null };
const EMPTY: Filters = { kind: [], size: [], ral: [], thickness: [], coating: [], brand: [], inStock: false, max: null };

const leadingNumber = (v: string | number) => parseFloat(String(v).replace(",", "."));

/** «Длина ленты», «Ток»… — or null when the goods measure different things. */
function sizeLabel(products: Product[]): string | null {
  if (new Set(products.map((p) => p.category)).size > 1) return null;
  const p = products.find((x) => x.size);
  return p?.specs.find(([, v]) => v === p.size)?.[0] ?? null;
}

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Check({ on }: { on: boolean }) {
  return (
    <span className={`grid size-5 shrink-0 place-items-center rounded-md ${on ? "bg-primary text-white" : "border-[1.5px] border-muted/50 bg-white"}`}>
      {on && <Icon name="check" size={14} strokeWidth={2.6} />}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-line px-5 py-5 last:border-0">
      <legend className="float-left mb-3.5 w-full font-medium">{title}</legend>
      <div className="clear-both flex flex-col gap-3">{children}</div>
    </fieldset>
  );
}

function FilterPanel({ products, f, setF, onApply, resultCount }: { products: Product[]; f: Filters; setF: (f: Filters) => void; onApply?: () => void; resultCount: number }) {
  const { local, money } = useRegion();
  const facet = <K extends keyof Product>(key: K) => {
    const counts = new Map<NonNullable<Product[K]>, number>();
    for (const p of products) if (p[key] != null) counts.set(p[key] as NonNullable<Product[K]>, (counts.get(p[key] as NonNullable<Product[K]>) ?? 0) + 1);
    return [...counts.entries()];
  };
  const prices = products.flatMap((p) => (p.priceUsd == null ? [] : [local(p.priceUsd)]));
  const sizeTitle = sizeLabel(products);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const current = f.max ?? maxP;
  const rals = new Set(products.map((p) => p.ral).filter(Boolean));

  return (
    <div className="flex flex-col">
      {prices.length > 1 && (
      <Section title={`Цена, до ${money(current)}`}>
        <input
          type="range"
          min={minP}
          max={maxP}
          value={current}
          onChange={(e) => setF({ ...f, max: Number(e.target.value) })}
          className="w-full accent-primary"
          aria-label="Максимальная цена"
        />
        <div className="flex justify-between text-xs text-muted">
          <span>{money(minP)}</span>
          <span>{money(maxP)}</span>
        </div>
      </Section>
      )}

      {rals.size > 0 && (
        <Section title="Цвет RAL">
          <div className="flex flex-wrap gap-2">
            {RAL_COLORS.filter((c) => rals.has(c.code)).map((c) => {
              const on = f.ral.includes(c.code);
              return (
                <button
                  type="button"
                  key={c.code}
                  title={`RAL ${c.code} ${c.name}`}
                  aria-pressed={on}
                  onClick={() => setF({ ...f, ral: toggle(f.ral, c.code) })}
                  style={{ background: c.hex }}
                  className={`grid size-[38px] place-items-center rounded-[10px] text-white ${on ? "outline-3 outline-offset-2 outline-gold" : "border border-line"}`}
                >
                  {on && <Icon name="check" size={16} strokeWidth={2.6} />}
                  <span className="sr-only">RAL {c.code}</span>
                </button>
              );
            })}
          </div>
        </Section>
      )}

      {(["kind", "size", "thickness", "coating", "brand"] as const).map((key) => {
        const entries = facet(key);
        if (entries.length < 2 || (key === "size" && !sizeTitle)) return null;
        const title = { kind: "Вид", size: sizeTitle ?? "", thickness: "Толщина металла", coating: "Покрытие", brand: "Производитель" }[key];
        return (
          <Section key={key} title={title}>
            {entries
              .sort((a, b) => (key === "size" ? leadingNumber(a[0]) - leadingNumber(b[0]) : 0) || String(a[0]).localeCompare(String(b[0]), "ru"))
              .map(([value, count]) => {
                const list = f[key] as (string | number)[];
                const on = list.includes(value as string | number);
                return (
                  <button type="button" key={String(value)} onClick={() => setF({ ...f, [key]: toggle(list, value as string | number) })} className="flex items-center gap-2.5 text-left">
                    <Check on={on} />
                    <span className="flex-1">{key === "thickness" ? `${String(value).replace(".", ",")} мм` : String(value)}</span>
                    <span className="text-xs text-muted">{count}</span>
                  </button>
                );
              })}
          </Section>
        );
      })}

      {products.some((p) => p.stock.length > 0) && (
      <Section title="Наличие">
        <button type="button" role="switch" aria-checked={f.inStock} onClick={() => setF({ ...f, inStock: !f.inStock })} className="flex items-center gap-2.5">
          <span className="flex-1 text-left">Только в наличии</span>
          <span className={`flex h-6 w-11 items-center rounded-full p-[3px] transition ${f.inStock ? "justify-end bg-primary" : "bg-line"}`}>
            <span className="size-[18px] rounded-full bg-white" />
          </span>
        </button>
      </Section>
      )}

      {onApply && (
        <div className="sticky bottom-0 border-t border-line bg-white p-4">
          <button type="button" onClick={onApply} className="h-12 w-full rounded-xl bg-navy font-semibold text-white">
            Показать {resultCount} {plural(resultCount, GOODS)}
          </button>
        </div>
      )}
    </div>
  );
}

export function CatalogView({ products }: { products: Product[] }) {
  const { href, local } = useRegion();
  const [f, setF] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<Sort>("popular");
  const [sheet, setSheet] = useState(false);
  const isRoofing = products.some((p) => p.unit === "м²");
  const canSort = products.some((p) => p.priceUsd != null);

  const result = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!f.kind.length || (p.kind && f.kind.includes(p.kind))) &&
        (!f.size.length || (p.size && f.size.includes(p.size))) &&
        (!f.ral.length || (p.ral && f.ral.includes(p.ral))) &&
        (!f.thickness.length || (p.thickness && f.thickness.includes(p.thickness))) &&
        (!f.coating.length || (p.coating && f.coating.includes(p.coating))) &&
        (!f.brand.length || (p.brand && f.brand.includes(p.brand))) &&
        (!f.inStock || p.stock.some((s) => s.inStock)) &&
        (f.max == null || (p.priceUsd != null && local(p.priceUsd) <= f.max)),
    );
    const sorted = [...list];
    if (sort === "cheap") sorted.sort((a, b) => (a.priceUsd ?? Infinity) - (b.priceUsd ?? Infinity) || 0);
    if (sort === "expensive") sorted.sort((a, b) => (b.priceUsd ?? -1) - (a.priceUsd ?? -1));
    if (sort === "rating") sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    // goods with real photos go before the drawn mock ones
    if (sort === "popular") sorted.sort((a, b) => Number(!!b.image) - Number(!!a.image) || (b.reviews ?? 0) - (a.reviews ?? 0));
    return sorted;
  }, [products, f, sort, local]);

  const chips: { label: string; clear: () => void }[] = [
    ...f.kind.map((v) => ({ label: v, clear: () => setF({ ...f, kind: f.kind.filter((x) => x !== v) }) })),
    ...f.size.map((v) => ({ label: v, clear: () => setF({ ...f, size: f.size.filter((x) => x !== v) }) })),
    ...f.ral.map((v) => ({ label: `RAL ${v}`, clear: () => setF({ ...f, ral: f.ral.filter((x) => x !== v) }) })),
    ...f.thickness.map((v) => ({ label: `${String(v).replace(".", ",")} мм`, clear: () => setF({ ...f, thickness: f.thickness.filter((x) => x !== v) }) })),
    ...f.coating.map((v) => ({ label: v, clear: () => setF({ ...f, coating: f.coating.filter((x) => x !== v) }) })),
    ...f.brand.map((v) => ({ label: v, clear: () => setF({ ...f, brand: f.brand.filter((x) => x !== v) }) })),
    ...(f.inStock ? [{ label: "В наличии", clear: () => setF({ ...f, inStock: false }) }] : []),
    ...(f.max != null ? [{ label: "Цена", clear: () => setF({ ...f, max: null }) }] : []),
  ];

  return (
    <>
      {isRoofing && (
      <Link href={href("/calculator")} className="mb-5 flex items-center gap-3 rounded-2xl bg-gold-50 p-4 md:gap-4 md:px-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-gradient text-navy">
          <Icon name="calc" strokeWidth={2} />
        </span>
        <span className="flex-1">
          <span className="block font-medium">Не знаете, сколько листов нужно?</span>
          <span className="block text-xs text-muted">Калькулятор посчитает листы, доборные элементы и саморезы под размеры вашей крыши</span>
        </span>
        <span className="hidden items-center gap-1.5 font-semibold text-primary md:flex">
          Рассчитать кровлю <Icon name="chevronRight" size={18} strokeWidth={2} />
        </span>
      </Link>
      )}

      <div className="flex gap-6">
        <aside className="hidden w-[282px] shrink-0 self-start rounded-[20px] border border-line lg:block" aria-label="Фильтры">
          <div className="flex items-center gap-2 border-b border-line px-5 py-5">
            <Icon name="filter" />
            <span className="h4">Фильтры</span>
            <button type="button" onClick={() => setF(EMPTY)} className="ml-auto text-[13px] text-primary">
              Сбросить
            </button>
          </div>
          <FilterPanel products={products} f={f} setF={setF} resultCount={result.length} />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-2.5 md:mb-5">
            <button type="button" onClick={() => setSheet(true)} className="flex h-11 flex-1 items-center gap-2 rounded-xl bg-navy px-4 font-medium text-white sm:flex-none lg:hidden">
              <Icon name="filter" size={18} /> Фильтры
              {chips.length > 0 && <span className="ml-auto rounded-full bg-gold-gradient px-2 text-xs text-navy sm:ml-1">{chips.length}</span>}
            </button>
            <div className="hidden flex-wrap gap-2 lg:flex">
              {chips.map((c) => (
                <button type="button" key={c.label} onClick={c.clear} className="flex h-8 items-center gap-1 rounded-lg bg-primary-50 pr-2 pl-3 text-xs font-medium text-primary">
                  {c.label} <Icon name="close" size={14} strokeWidth={2} />
                </button>
              ))}
            </div>
            {canSort && (
            <label className="relative flex h-11 flex-1 items-center gap-2 rounded-xl border border-line px-3 font-medium sm:flex-none lg:ml-auto lg:border-0">
              <Icon name="sort" size={18} className="lg:hidden" />
              <span className="sr-only">Сортировка</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="appearance-none bg-transparent pr-6 outline-none">
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" size={16} strokeWidth={2} className="pointer-events-none absolute right-3" />
            </label>
            )}
          </div>

          {result.length ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6 3xl:grid-cols-4">
              {result.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-[20px] bg-surface p-10 text-center">
              <div className="h4">Ничего не нашлось</div>
              <p className="mt-1 text-muted">Попробуйте убрать часть фильтров</p>
              <button type="button" onClick={() => setF(EMPTY)} className="mt-4 font-semibold text-primary">
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>

      {sheet && (
        <div className="fixed inset-0 z-[60] flex items-end bg-navy/50 lg:hidden" onClick={() => setSheet(false)}>
          <div role="dialog" aria-modal="true" aria-label="Фильтры" className="flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white md:mx-auto md:max-w-xl" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mt-3 h-1 w-10 rounded bg-line" />
            <div className="flex items-center px-5 pt-3 pb-1">
              <span className="h3">Фильтры</span>
              <button type="button" onClick={() => setF(EMPTY)} className="ml-auto text-[13px] text-primary">
                Сбросить
              </button>
            </div>
            <div className="overflow-y-auto">
              <FilterPanel products={products} f={f} setF={setF} resultCount={result.length} onApply={() => setSheet(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
