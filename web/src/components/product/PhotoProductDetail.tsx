"use client";

import { useState } from "react";
import type { Product } from "@/lib/mock/catalog";
import { useRegion } from "@/lib/region-context";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/lib/favorites-context";
import { productQuestion, whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { OptionRow, Stepper } from "./ProductDetail";
import { ProductPicture } from "./ProductPicture";

/** Page of a product that is sold by the piece and has a photo card. */
export function PhotoProductDetail({ product }: { product: Product }) {
  const { local, money } = useRegion();
  const { add } = useCart();
  const { has, toggle } = useFavorites();
  const [qty, setQty] = useState(1);
  const [choice, setChoice] = useState(product.option?.values[0]);
  const [added, setAdded] = useState(false);
  const fav = has(product.slug);
  const unitPrice = product.priceUsd == null ? null : local(product.priceUsd);

  const addToCart = () => {
    add(product.slug, qty, choice);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };
  const buttonText = added ? "Добавлено" : unitPrice == null ? "В корзину" : `В корзину · ${money(unitPrice * qty)}`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] md:gap-8 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-12">
      <div className="aspect-[3/4] w-full self-start overflow-hidden rounded-[20px] bg-surface md:rounded-3xl">
        <ProductPicture product={product} full alt={product.title} />
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3 text-sm text-muted">
          Арт. {product.sku}
          <button
            type="button"
            aria-pressed={fav}
            aria-label={fav ? "Убрать из избранного" : "В избранное"}
            onClick={() => toggle(product.slug)}
            className={`ml-auto grid size-10 place-items-center rounded-xl border border-line ${fav ? "text-danger" : "text-ink"}`}
          >
            <Icon name="heart" size={18} />
          </button>
        </div>

        <h1 className="font-display text-[22px] leading-[30px] font-bold md:text-[28px] md:leading-9 xl:text-[32px] xl:leading-10">{product.title}</h1>

        {product.option && choice && (
          <OptionRow label={`${product.option.label}:`} value={choice} options={product.option.values.map((v) => ({ key: v, label: v, on: v === choice, pick: () => setChoice(v) }))} />
        )}

        <div className="flex flex-col gap-4 rounded-[20px] bg-surface p-4 md:p-6">
          {unitPrice == null ? (
            <div>
              <div className="price text-[24px] leading-8">Цена по запросу</div>
              <div className="text-muted">Менеджер назовёт цену и наличие в WhatsApp</div>
            </div>
          ) : (
            <div className="flex items-baseline gap-2.5">
              <span className="price text-[30px] leading-9 md:text-[32px] md:leading-10">{money(unitPrice)}</span>
              <span className="text-muted">за {product.unit}</span>
            </div>
          )}
          <div className="hidden flex-wrap gap-3 md:flex">
            <Stepper value={qty} onChange={setQty} unit={product.unit} />
            <Button size="lg" className="flex-1" onClick={addToCart}>
              <Icon name={added ? "check" : "cart"} strokeWidth={2} /> {buttonText}
            </Button>
          </div>
          <a
            href={whatsappLink(productQuestion(choice ? `${product.title}, ${choice.toLowerCase()}` : product.title, product.sku))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-xl border-[1.5px] border-whatsapp font-semibold text-whatsapp transition hover:bg-whatsapp hover:text-white"
          >
            <Icon name="whatsapp" size={20} strokeWidth={2} /> Спросить в WhatsApp
          </a>
        </div>

        {product.description && <p className="text-base leading-7">{product.description}</p>}

        <section>
          <h2 className="h3 mb-3">Характеристики</h2>
          <dl>
            {product.specs.map(([k, v], i) => (
              <div key={k} className={`flex gap-4 rounded-[10px] px-4 py-3 ${i % 2 === 0 ? "bg-surface" : ""}`}>
                <dt className="flex-1 text-muted">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* sticky buy bar on phones */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex gap-2.5 border-t border-line bg-white px-4 py-3 md:hidden">
        <Stepper value={qty} onChange={setQty} unit={product.unit} size="md" />
        <Button className="h-12 min-w-0 flex-1" onClick={addToCart}>
          <Icon name={added ? "check" : "cart"} size={18} strokeWidth={2} /> {buttonText}
        </Button>
      </div>
    </div>
  );
}
