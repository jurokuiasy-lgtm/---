import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, getCategory, productsInCategory } from "@/lib/mock/catalog";
import { GOODS, plural } from "@/lib/plural";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogView } from "@/components/catalog/CatalogView";

type Params = Promise<{ country: string; lang: string; category: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  return { title: getCategory(category)?.title ?? "Каталог" };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { country, lang, category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const base = `/${country}/${lang}`;
  const parent = cat.parent ? getCategory(cat.parent) : null;
  const siblings = parent ? parent.children ?? [] : cat.children ?? [];
  const products = productsInCategory(cat.slug);

  return (
    <div className="container-page pt-5 md:pt-6">
      <Breadcrumbs
        items={[
          { label: "Главная", href: base },
          { label: "Каталог", href: `${base}/catalog` },
          ...(parent ? [{ label: parent.title, href: `${base}/catalog/${parent.slug}` }] : []),
          { label: cat.title },
        ]}
      />
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 md:mt-5">
        <h1 className="h1">{cat.title}</h1>
        <span className="text-muted">{products.length} {plural(products.length, GOODS)}</span>
      </div>

      {siblings.length > 0 && (
        <div className="no-scrollbar -mx-4 mt-4 mb-5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          {siblings.map((s) => {
            const c = CATEGORIES.find((x) => x.slug === s)!;
            const on = s === cat.slug;
            return (
              <Link key={s} href={`${base}/catalog/${s}`} className={`flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-medium ${on ? "bg-navy text-white" : "bg-surface hover:bg-primary-50"}`}>
                {c.title}
              </Link>
            );
          })}
        </div>
      )}
      {siblings.length === 0 && <div className="h-5" />}

      <CatalogView key={cat.slug} products={products} />
    </div>
  );
}
