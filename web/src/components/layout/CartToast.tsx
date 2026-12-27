"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProduct } from "@/lib/mock/catalog";
import { useCart } from "@/lib/cart-context";
import { useRegion } from "@/lib/region-context";
import { Icon } from "@/components/ui/Icon";
import { ProductArt } from "@/components/product/ProductArt";

/** Small confirmation that slides in after "В корзину". */
export function CartToast() {
  const { lastAdded } = useCart();
  const { href } = useRegion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const t = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(t);
  }, [lastAdded]);

  const p = lastAdded ? getProduct(lastAdded.slug) : null;
  if (!p) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-4 bottom-[156px] z-50 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-navy p-3 pr-4 text-white shadow-pop transition duration-300 md:right-6 md:bottom-24 md:left-auto md:mx-0 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
        <ProductArt kind={p.art} color={p.artColor} className="w-[130%]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-xs font-medium text-gold-light">
          <Icon name="check" size={14} strokeWidth={2.6} /> Добавлено в корзину
        </span>
        <span className="line-clamp-1 text-[13px]">{p.title}</span>
      </span>
      <Link href={href("/cart")} className="shrink-0 text-[13px] font-semibold text-gold-light">
        Корзина →
      </Link>
    </div>
  );
}
