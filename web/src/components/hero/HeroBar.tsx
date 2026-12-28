"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/lib/favorites-context";
import { useRegion } from "@/lib/region-context";
import { Icon, type IconName } from "@/components/ui/Icon";

/** Quiet navigation over the first screen; the full header stands right below it. */
export function HeroBar() {
  const { href } = useRegion();
  const { count } = useCart();
  const { slugs } = useFavorites();
  const items: { icon: IconName; label: string; to: string; count?: number; wide?: boolean }[] = [
    { icon: "grid", label: "Каталог", to: "/catalog", wide: true },
    { icon: "search", label: "Поиск", to: "/search" },
    { icon: "heart", label: "Избранное", to: "/favorites", count: slugs.length, wide: true },
    { icon: "cart", label: "Корзина", to: "/cart", count, wide: true },
  ];
  return (
    <nav className="hero3d-bar" aria-label="Быстрые ссылки">
      {items.map((i) => (
        <Link key={i.to} prefetch={false} href={href(i.to)} aria-label={i.label} title={i.label} className={i.wide ? "is-wide" : ""}>
          <Icon name={i.icon} size={20} />
          {i.count ? <em>{i.count}</em> : null}
        </Link>
      ))}
    </nav>
  );
}
