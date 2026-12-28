"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, MEGA_MENU, NAV_CATEGORIES, getCategory, productCount } from "@/lib/mock/catalog";
import { useRegion } from "@/lib/region-context";
import { Icon, type IconName } from "@/components/ui/Icon";

const CAT_ICONS: Record<string, IconName> = {
  krovlya: "home",
  vodostoki: "chevronDown",
  instrument: "tool",
  elektrika: "bolt",
  santehnika: "drop",
  izolyaciya: "shield",
  krepezh: "ruler",
};

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const { href } = useRegion();
  const [active, setActive] = useState(NAV_CATEGORIES[0]);
  const groups = MEGA_MENU[active] ?? [];
  const activeCat = getCategory(active);

  return (
    <div className="container-page">
      <div className="flex overflow-hidden rounded-b-3xl bg-white text-ink shadow-pop">
        <nav className="w-[282px] shrink-0 border-r border-line p-4" aria-label="Категории">
          {NAV_CATEGORIES.map((slug) => {
            const c = CATEGORIES.find((x) => x.slug === slug)!;
            const on = slug === active;
            return (
              <Link
                key={slug}
                href={href(`/catalog/${slug}`)}
                onMouseEnter={() => setActive(slug)}
                onFocus={() => setActive(slug)}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 font-medium ${on ? "bg-primary-50 text-primary" : "hover:bg-surface"}`}
              >
                <Icon name={CAT_ICONS[slug] ?? "grid"} />
                {c.title}
                <Icon name="chevronRight" size={16} className="ml-auto text-muted" />
              </Link>
            );
          })}
          <Link href={href("/catalog/krovlya")} onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-3.5 py-3 font-medium text-danger">
            <Icon name="tag" /> Акции и распродажа
          </Link>
        </nav>

        <div className="grid flex-1 grid-cols-3 gap-x-8 gap-y-7 p-8">
          {groups.map((g) => (
            <div key={g.title}>
              <Link href={href(`/catalog/${g.slug ?? active}`)} onClick={onNavigate} className="h4 mb-2 block hover:text-primary">
                {g.title}
              </Link>
              {g.links.map((l) => (
                <Link key={l} href={href(`/catalog/${g.slug ?? active}`)} onClick={onNavigate} className="block leading-7 text-muted hover:text-primary">
                  {l}
                </Link>
              ))}
            </div>
          ))}
          <Link href={href("/calculator")} onClick={onNavigate} className="flex flex-col rounded-[20px] bg-navy p-6 text-white">
            <span className="mb-3.5 grid size-11 place-items-center rounded-xl bg-gold-gradient text-navy">
              <Icon name="calc" strokeWidth={2} />
            </span>
            <span className="h4">Посчитать кровлю</span>
            <span className="mt-1.5 mb-3.5 text-[13px] leading-5 text-on-dark-muted">Листы, доборы и крепёж под размеры вашей крыши</span>
            <span className="mt-auto font-medium text-gold-light">Открыть калькулятор →</span>
          </Link>
          {activeCat && (
            <Link href={href(`/catalog/${active}`)} onClick={onNavigate} className="col-span-3 font-medium text-primary">
              Все товары раздела «{activeCat.title}» · {productCount(active)} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
