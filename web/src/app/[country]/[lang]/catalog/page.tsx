import type { Metadata } from "next";
import { CATEGORIES, NAV_CATEGORIES, getCategory } from "@/lib/mock/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CategoryTile } from "@/components/catalog/CategoryTile";

export const metadata: Metadata = { title: "Каталог" };

export default async function CatalogPage({ params }: { params: Promise<{ country: string; lang: string }> }) {
  const { country, lang } = await params;
  const base = `/${country}/${lang}`;
  const top = NAV_CATEGORIES.map((slug) => getCategory(slug)!);
  const groups = [
    ...top.filter((c) => c.children).map((c) => ({ title: c.title, items: CATEGORIES.filter((x) => x.parent === c.slug) })),
    { title: "Для крыши и монтажа", items: top.filter((c) => !c.children) },
  ];
  return (
    <div className="container-page pt-5 pb-10 md:pt-6 md:pb-16">
      <Breadcrumbs items={[{ label: "Главная", href: base }, { label: "Каталог" }]} />
      <h1 className="h1 mt-4 md:mt-5">Каталог</h1>
      {groups.map((g) => (
        <section key={g.title} className="mt-7 md:mt-9">
          <h2 className="h3 mb-4">{g.title}</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {g.items.map((c) => (
              <CategoryTile key={c.slug} category={c} base={base} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
