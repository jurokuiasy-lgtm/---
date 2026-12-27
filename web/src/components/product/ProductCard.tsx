"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/mock/catalog";
import { useRegion } from "@/lib/region-context";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/lib/favorites-context";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ProductPicture } from "./ProductPicture";

export function ProductCard({ product }: { product: Product }) {
  const { href, price } = useRegion();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const { has, toggle } = useFavorites();
  const fav = has(product.slug);
  const inStock = product.stock.some((s) => s.inStock);
  const stockCount = product.stock.filter((s) => s.inStock).length;
  const url = href(`/product/${product.slug}`);

  return (
    <article className="group relative flex min-w-0 flex-col gap-2.5 rounded-2xl border border-line bg-white p-2 shadow-card transition hover:shadow-pop md:rounded-[18px] md:p-3">
      <div className="relative overflow-hidden rounded-xl bg-surface">
        <Link href={url} aria-label={product.title} className={`block ${product.image ? "aspect-[3/4]" : "aspect-[258/200]"}`}>
          <ProductPicture product={product} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" artClassName="h-full w-full p-2 transition duration-300 group-hover:scale-[1.04]" />
        </Link>
        {product.badge && (
          <Badge tone={product.badge.tone} className="absolute left-2 top-2 md:left-3 md:top-3">
            {product.badge.label}
          </Badge>
        )}
        <button
          type="button"
          onClick={() => toggle(product.slug)}
          aria-pressed={fav}
          aria-label={fav ? "Убрать из избранного" : "В избранное"}
          className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white md:right-3 md:top-3 md:size-9 ${fav ? "text-danger" : "text-ink"}`}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        {product.rating != null && (
          <div className="hidden items-center gap-1 text-xs font-medium md:flex">
            <span className="text-gold-light">★</span> {product.rating.toString().replace(".", ",")}
            <span className="text-muted">· {product.reviews} отзывов</span>
          </div>
        )}
        <Link href={url} className="line-clamp-2 h-[36px] text-[13px] leading-[18px] font-medium hover:text-primary md:h-11 md:text-sm md:leading-[22px]">
          {product.title}
        </Link>
        {product.stock.length > 0 && <div className={`hidden items-center gap-1.5 text-xs font-medium md:flex ${inStock ? "text-success" : "text-muted"}`}>
          <span className={`size-1.5 rounded-full ${inStock ? "bg-success" : "bg-muted"}`} />
          {inStock ? `В наличии · ${stockCount} ${stockCount === 1 ? "склад" : "склада"}` : product.stock[0]?.when ? `Под заказ · ${product.stock[0].when.toLowerCase()}` : "Под заказ"}
        </div>}
        <div className="flex flex-wrap items-baseline gap-x-1.5">
          {product.priceUsd == null ? (
            <span className="text-[13px] leading-6 font-medium text-muted md:text-sm md:leading-7">Цена по запросу</span>
          ) : (
            <>
              <span className="price text-[17px] leading-6 md:text-xl md:leading-7">{price(product.priceUsd)}</span>
              <span className="text-xs text-muted">/ {product.unit}</span>
            </>
          )}
          {product.oldPriceUsd && <s className="text-xs text-muted">{price(product.oldPriceUsd)}</s>}
        </div>
      </div>

      {product.option ? (
        <Link href={url} className="mt-auto inline-flex h-9 items-center justify-center rounded-[10px] border-[1.5px] border-navy text-xs font-semibold text-navy transition hover:bg-primary-50 md:h-11 md:rounded-xl md:text-[15px]">
          Выбрать {product.option.label.toLowerCase()}
        </Link>
      ) : (
      <button
        type="button"
        onClick={() => {
          add(product.slug, 1);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1600);
        }}
        className="mt-auto inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-gold-gradient text-xs font-semibold text-navy transition hover:brightness-105 md:h-11 md:rounded-xl md:text-[15px]"
      >
        <Icon name={added ? "check" : "cart"} size={18} strokeWidth={2} />
        {added ? "Добавлено" : "В корзину"}
      </button>
      )}
    </article>
  );
}
