"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useRegion } from "@/lib/region-context";
import { useCart } from "@/lib/cart-context";
import { NAV_CATEGORIES, getCategory } from "@/lib/mock/catalog";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { MegaMenu } from "./MegaMenu";
import { RegionModal } from "./RegionModal";

const PHONE = "+996 507 444 477";

function SearchForm({ className = "" }: { className?: string }) {
  const { href } = useRegion();
  return (
    <form action={href("/catalog/krovlya")} role="search" className={`flex h-12 items-center gap-2.5 rounded-xl bg-white pr-1 pl-4 text-ink ${className}`}>
      <Icon name="search" className="text-muted" />
      <label htmlFor="q" className="sr-only">
        Поиск
      </label>
      <input
        id="q"
        name="q"
        placeholder="Поиск по товарам и артикулу"
        className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
      />
      <button type="submit" className="hidden h-10 rounded-[10px] bg-navy px-5 font-semibold text-white md:block">
        Найти
      </button>
    </form>
  );
}

function HeaderIcon({ icon, label, href, count, showLabel = true }: { icon: IconName; label: string; href: string; count?: number; showLabel?: boolean }) {
  return (
    <Link href={href} className="relative flex min-w-11 flex-col items-center gap-1 text-white hover:text-gold-light" aria-label={label}>
      <Icon name={icon} size={24} />
      {count ? (
        <span key={count} className="absolute -top-2 left-1/2 ml-1 h-[18px] min-w-[18px] animate-pop rounded-full bg-gold-gradient px-1.5 text-center text-[11px] leading-[18px] font-semibold text-navy">
          {count}
        </span>
      ) : null}
      {showLabel && <span className="hidden text-xs font-medium text-on-dark-muted xl:block">{label}</span>}
    </Link>
  );
}

export function Header() {
  const { href, country, lang } = useRegion();
  const { count } = useCart();
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);

  useEffect(() => setMegaOpen(false), [pathname]);

  const regionLabel = `${lang.toUpperCase()} · ${country.currency}`;

  return (
    <header className="relative z-40">
      {/* top bar */}
      <div className="hidden bg-navy-700 text-xs font-medium text-on-dark-muted md:block">
        <div className="container-page flex h-9 items-center gap-6">
          <button type="button" onClick={() => setRegionOpen(true)} className="flex items-center gap-1.5 text-white">
            <Icon name="pin" size={14} strokeWidth={2} className="text-gold-light" />
            {country.city}
            <Icon name="chevronDown" size={12} strokeWidth={2} className="text-on-dark-muted" />
          </button>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Информация">
            {[
              ["Как заказать", "#how"],
              ["Доставка", "/"],
              ["Для прорабов", "/account"],
              ["Монтаж кровли", "/calculator"],
            ].map(([l, p]) => (
              <Link key={l} href={href(p)} className="hover:text-white">
                {l}
              </Link>
            ))}
          </nav>
          <a href="tel:+996507444477" className="ml-auto flex items-center gap-1.5 text-white">
            <Icon name="phone" size={14} strokeWidth={2} className="text-gold-light" />
            {PHONE}
          </a>
          <button type="button" onClick={() => setRegionOpen(true)} className="flex items-center gap-1.5 text-white">
            <Icon name="globe" size={14} strokeWidth={2} className="text-on-dark-muted" />
            {regionLabel}
            <Icon name="chevronDown" size={12} strokeWidth={2} className="text-on-dark-muted" />
          </button>
        </div>
      </div>

      {/* main bar */}
      <div className="bg-navy text-white">
        <div className="container-page flex items-center gap-3 py-3 md:gap-6 lg:h-[84px] lg:gap-4 lg:py-0 xl:gap-6">
          <Link href={href("/")} aria-label="Көркөм Чатыр — на главную">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={() => setMegaOpen((v) => !v)}
            aria-expanded={megaOpen}
            className="hidden h-12 items-center gap-2.5 rounded-xl bg-gold-gradient px-5 font-semibold text-navy lg:inline-flex"
          >
            <Icon name={megaOpen ? "close" : "grid"} strokeWidth={2} />
            Каталог
          </button>
          <SearchForm className="hidden min-w-0 flex-1 lg:flex" />
          <div className="ml-auto flex items-center gap-2 md:gap-5 lg:ml-0 xl:gap-7">
            <a href="tel:+996507444477" aria-label="Позвонить" className="grid size-10 place-items-center rounded-xl bg-navy-700 md:hidden">
              <Icon name="phone" />
            </a>
            <Link href={href("/")} aria-label="Избранное" className="grid size-10 place-items-center rounded-xl bg-navy-700 md:hidden">
              <Icon name="heart" />
            </Link>
            <div className="hidden items-center gap-5 md:flex xl:gap-7">
              <span className="hidden lg:block">
                <HeaderIcon icon="calc" label="Калькулятор" href={href("/calculator")} />
              </span>
              <HeaderIcon icon="heart" label="Избранное" href={href("/")} />
              <HeaderIcon icon="user" label="Войти" href={href("/")} />
              <HeaderIcon icon="cart" label="Корзина" href={href("/cart")} count={count} />
            </div>
          </div>
        </div>

        {/* second row on phones & tablets */}
        <div className="container-page flex gap-3 pb-4 lg:hidden">
          <Link href={href("/catalog/krovlya")} className="hidden h-12 items-center gap-2.5 rounded-xl bg-gold-gradient px-5 font-semibold text-navy md:inline-flex">
            <Icon name="grid" strokeWidth={2} />
            Каталог
          </Link>
          <SearchForm className="flex-1" />
        </div>
        <button type="button" onClick={() => setRegionOpen(true)} className="container-page -mt-1 flex items-center gap-1.5 pb-4 text-xs font-medium md:hidden">
          <Icon name="pin" size={14} strokeWidth={2} className="text-gold-light" />
          {country.city} · {regionLabel}
          <Icon name="chevronDown" size={12} strokeWidth={2} className="text-on-dark-muted" />
        </button>
      </div>

      {/* category nav */}
      <nav className="hidden border-b border-line bg-white lg:block" aria-label="Каталог">
        <div className="container-page flex h-[52px] items-center gap-5 overflow-hidden xl:gap-7 font-medium whitespace-nowrap">
          {NAV_CATEGORIES.map((slug) => (
            <Link key={slug} href={href(`/catalog/${slug}`)} className="hover:text-primary">
              {getCategory(slug)!.title}
            </Link>
          ))}
          <span className="flex-1" />
          <Link href={href("/catalog/krovlya")} className="flex items-center gap-1.5 text-danger">
            <Icon name="tag" size={16} strokeWidth={2} /> Акции
          </Link>
          <Link href={href("/calculator")} className="hidden items-center gap-1.5 text-primary xl:flex">
            <Icon name="ruler" size={16} strokeWidth={2} /> Кровля под ключ
          </Link>
        </div>
      </nav>

      {megaOpen && (
        <>
          <div className="fixed inset-0 -z-10 hidden bg-navy/45 lg:block" onClick={() => setMegaOpen(false)} aria-hidden="true" />
          <div className="absolute inset-x-0 top-full hidden lg:block">
            <MegaMenu onNavigate={() => setMegaOpen(false)} />
          </div>
        </>
      )}

      {regionOpen && <RegionModal onClose={() => setRegionOpen(false)} />}
    </header>
  );
}
