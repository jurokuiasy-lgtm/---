"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "@/lib/mock/catalog";
import { searchProducts } from "@/lib/search";
import { useRegion } from "@/lib/region-context";
import { Icon } from "@/components/ui/Icon";
import { ProductPicture } from "@/components/product/ProductPicture";

const MAX_SUGGESTIONS = 5;

export function SearchForm({ className = "" }: { className?: string }) {
  const { href, price } = useRegion();
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // keep the text on the results page, clear it elsewhere
  useEffect(() => {
    setOpen(false);
    setQuery(pathname.endsWith("/search") ? (new URLSearchParams(window.location.search).get("q") ?? "") : "");
  }, [pathname]);

  const trimmed = query.trim();
  const found = useMemo(() => (trimmed.length >= 2 ? searchProducts(PRODUCTS, CATEGORIES, trimmed) : []), [trimmed]);
  const resultsUrl = `${href("/search")}?q=${encodeURIComponent(trimmed)}`;

  return (
    <div
      className={`relative ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <form
        action={href("/search")}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!trimmed) return;
          setOpen(false);
          router.push(resultsUrl);
        }}
        className="flex h-12 items-center gap-2.5 rounded-xl bg-white pr-1 pl-4 text-ink"
      >
        <Icon name="search" className="text-muted" />
        <label htmlFor={id} className="sr-only">
          Поиск по товарам и артикулу
        </label>
        <input
          id={id}
          name="q"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Поиск по товарам и артикулу"
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted md:text-[15px]"
        />
        <button type="submit" className="hidden h-10 rounded-[10px] bg-navy px-5 font-semibold text-white md:block">
          Найти
        </button>
      </form>

      {open && trimmed.length >= 2 && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-white p-2 text-ink shadow-pop">
          {found.length ? (
            <>
              <ul>
                {found.slice(0, MAX_SUGGESTIONS).map((p) => (
                  <li key={p.slug}>
                    <Link href={href(`/product/${p.slug}`)} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface focus-visible:bg-surface">
                      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-surface">
                        <ProductPicture product={p} artClassName="w-[120%]" />
                      </span>
                      <span className="line-clamp-2 min-w-0 flex-1 text-[13px] leading-[18px] font-medium">{p.title}</span>
                      {p.priceUsd != null && <span className="price shrink-0 text-sm">{price(p.priceUsd)}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={resultsUrl} onClick={() => setOpen(false)} className="mt-1 block rounded-xl p-2.5 text-center text-[13px] font-semibold text-primary hover:bg-surface">
                Все результаты: {found.length}
              </Link>
            </>
          ) : (
            <p className="p-3 text-[13px] text-muted">Ничего не нашли. Проверьте запрос или спросите нас в WhatsApp.</p>
          )}
        </div>
      )}
    </div>
  );
}
