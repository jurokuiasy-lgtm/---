"use client";

import { useState } from "react";
import type { Product } from "@/lib/mock/catalog";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

const DOCS = [
  "Сертификат соответствия",
  "Инструкция по монтажу",
  "Каталог цветов RAL",
];

export function ProductTabs({ product }: { product: Product }) {
  const tabs = ["Характеристики", "Описание", "Документы"] as const;
  const [tab, setTab] = useState(0);

  return (
    <section className="mt-10 md:mt-14">
      <div role="tablist" className="no-scrollbar flex gap-6 overflow-x-auto border-b border-line md:gap-8">
        {tabs.map((t, i) => (
          <button
            role="tab"
            type="button"
            key={t}
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={`shrink-0 border-b-[3px] pb-3.5 font-display text-base font-bold md:text-lg ${tab === i ? "border-gold text-ink" : "border-transparent text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="pt-6">
        {tab === 0 && (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
            <dl>
              {product.specs.map(([k, v], i) => (
                <div key={k} className={`flex gap-4 rounded-[10px] px-4 py-3.5 ${i % 2 === 0 ? "bg-surface" : ""}`}>
                  <dt className="flex-1 text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <DocList product={product} />
          </div>
        )}
        {tab === 1 && <p className="max-w-3xl text-base leading-7">{product.description}</p>}
        {tab === 2 && (
          <div className="max-w-xl">
            <DocList product={product} />
          </div>
        )}
      </div>
    </section>
  );
}

function DocList({ product }: { product: Product }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="h4">Документы</h3>
      {DOCS.map((n) => (
        <a key={n} href={whatsappLink(`Здравствуйте! Пришлите, пожалуйста, документ «${n}» на товар: ${product.title} (арт. ${product.sku}).`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[14px] border border-line p-4 hover:border-primary/40">
          <span className="grid size-10 place-items-center rounded-[10px] bg-primary-50 text-primary">
            <Icon name="file" />
          </span>
          <span>
            <span className="block font-medium">{n}</span>
            <span className="text-xs text-muted">Пришлём в WhatsApp по запросу</span>
          </span>
        </a>
      ))}
    </div>
  );
}
