import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/mock/catalog";
import { searchProducts } from "@/lib/search";
import { whatsappLink } from "@/lib/whatsapp";
import { GOODS, plural } from "@/lib/plural";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Поиск", robots: { index: false } };

type Props = {
  params: Promise<{ country: string; lang: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
};

export default async function SearchPage({ params, searchParams }: Props) {
  const { country, lang } = await params;
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 100);
  const base = `/${country}/${lang}`;
  const found = searchProducts(PRODUCTS, CATEGORIES, query);

  if (!found.length) {
    return (
      <div className="container-page">
        <div className="mx-auto max-w-lg py-10 text-center md:py-16">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-surface text-muted">
            <Icon name="search" size={30} />
          </span>
          <h1 className="h2 mt-5 break-words">{query ? `По запросу «${query}» ничего нет` : "Что будем искать?"}</h1>
          <p className="mt-2 text-muted">{query ? "Попробуйте другое слово или артикул. Или напишите нам — подскажем, есть ли товар." : "Введите название, цвет RAL или артикул в строке поиска."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href={`${base}/catalog/krovlya`}>В каталог</ButtonLink>
            {query && (
              <ButtonLink href={whatsappLink(`Здравствуйте! Ищу товар: ${query}. Есть ли он у вас?`)} target="_blank" rel="noopener noreferrer" variant="outline">
                <Icon name="whatsapp" /> Спросить в WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    );
  }

  const cats = [...new Set(found.map((p) => p.category))].map((slug) => CATEGORIES.find((c) => c.slug === slug)!);
  return (
    <div className="container-page pt-6 pb-10 md:pt-10">
      <h1 className="h1 break-words">«{query}»</h1>
      <p className="mt-1 text-muted">
        Нашли {found.length} {plural(found.length, GOODS)}
      </p>
      <div className="no-scrollbar -mx-4 mt-4 mb-5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        {cats.map((c) => (
          <Link key={c.slug} href={`${base}/catalog/${c.slug}`} className="flex h-10 shrink-0 items-center rounded-full bg-surface px-4 text-sm font-medium hover:bg-primary-50">
            {c.title}
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6 3xl:grid-cols-5">
        {found.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
