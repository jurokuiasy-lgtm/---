"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRegion } from "@/lib/region-context";
import { useCart } from "@/lib/cart-context";
import { Icon, type IconName } from "@/components/ui/Icon";

const TABS: { icon: IconName; label: string; path: string }[] = [
  { icon: "home", label: "Главная", path: "/" },
  { icon: "grid", label: "Каталог", path: "/catalog/krovlya" },
  { icon: "cart", label: "Корзина", path: "/cart" },
  { icon: "calc", label: "Расчёт", path: "/calculator" },
  { icon: "user", label: "Профиль", path: "/account" },
];

/** Bottom navigation for phones (ТЗ: mobile-first, 5 tabs). */
export function MobileTabBar() {
  const { href, base } = useRegion();
  const { count } = useCart();
  const pathname = usePathname();

  return (
    <nav aria-label="Основная навигация" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="flex h-16">
        {TABS.map((t) => {
          const url = href(t.path);
          const active = t.path === "/" ? pathname === base : pathname.startsWith(`${base}${t.path.split("/").slice(0, 2).join("/")}`);
          return (
            <li key={t.label} className="flex-1">
              <Link href={url} aria-current={active ? "page" : undefined} className={`relative flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${active ? "text-primary" : "text-muted"}`}>
                <Icon name={t.icon} size={22} strokeWidth={active ? 2.1 : 1.8} />
                {t.label}
                {t.path === "/cart" && count > 0 && (
                  <span className="absolute top-1.5 left-1/2 ml-1.5 h-4 min-w-4 rounded-full bg-gold-gradient px-1 text-center text-[10px] leading-4 font-semibold text-navy">{count}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
