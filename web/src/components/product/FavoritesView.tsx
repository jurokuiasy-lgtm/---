"use client";

import { getProduct } from "@/lib/mock/catalog";
import { useFavorites } from "@/lib/favorites-context";
import { useRegion } from "@/lib/region-context";
import { GOODS, plural } from "@/lib/plural";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "./ProductCard";

export function FavoritesView() {
  const { slugs, ready } = useFavorites();
  const { href } = useRegion();
  const products = slugs.map(getProduct).filter((p) => p !== null);

  if (ready && !products.length) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center md:py-16">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-surface text-muted">
          <Icon name="heart" size={30} />
        </span>
        <h1 className="h2 mt-5">В избранном пусто</h1>
        <p className="mt-2 text-muted">Нажмите на сердечко у товара, и он появится здесь. Список хранится в этом браузере.</p>
        <ButtonLink href={href("/catalog/krovlya")} className="mt-6">
          В каталог
        </ButtonLink>
      </div>
    );
  }

  return (
    <>
      <div className="mb-5 flex items-baseline gap-3 md:mb-6">
        <h1 className="h1">Избранное</h1>
        {ready && (
          <span className="text-muted">
            {products.length} {plural(products.length, GOODS)}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6 3xl:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
