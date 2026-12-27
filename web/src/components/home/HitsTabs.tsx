"use client";

import { useState } from "react";
import type { Product } from "@/lib/mock/catalog";
import { ProductCard } from "@/components/product/ProductCard";

type Tab = { id: string; label: string; products: Product[] };

export function HitsTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;
  return (
    <>
      <div role="tablist" aria-label="Подборки" className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        {tabs.map((t) => (
          <button
            type="button"
            role="tab"
            key={t.id}
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={`h-10 shrink-0 rounded-full px-5 text-sm font-medium transition ${t.id === active ? "bg-navy text-white" : "bg-surface text-muted hover:text-ink"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={active} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6 3xl:grid-cols-5">
        {current.products.map((p, i) => (
          <div key={p.slug} className={`flex animate-fade-up ${i === 4 ? "lg:hidden 3xl:flex" : ""} ${i >= 5 ? "lg:hidden" : ""}`} style={{ animationDelay: `${i * 60}ms` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </>
  );
}
