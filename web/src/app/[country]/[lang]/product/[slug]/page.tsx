import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getCategory, getProduct, relatedProducts } from "@/lib/mock/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductDetail } from "@/components/product/ProductDetail";
import { PhotoProductDetail } from "@/components/product/PhotoProductDetail";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionTitle } from "@/components/home/SectionTitle";

type Params = Promise<{ country: string; lang: string; slug: string }>;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p?.title ?? "Товар", description: p?.description, openGraph: p?.image ? { images: [p.image] } : undefined };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { country, lang, slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const base = `/${country}/${lang}`;
  const cat = getCategory(product.category)!;
  const parent = cat.parent ? getCategory(cat.parent) : null;

  return (
    <div className="container-page pt-5 pb-20 md:pt-6 md:pb-0">
      <Breadcrumbs
        items={[
          { label: "Главная", href: base },
          ...(parent ? [{ label: parent.title, href: `${base}/catalog/${parent.slug}` }] : []),
          { label: cat.title, href: `${base}/catalog/${cat.slug}` },
          ...(product.series ? [{ label: product.series }] : [{ label: product.sku }]),
        ]}
      />
      <div className="mt-5 md:mt-7">
        {product.image ? <PhotoProductDetail key={slug} product={product} /> : <ProductDetail product={product} />}
      </div>
      {!product.image && <ProductTabs product={product} />}
      <section className="mt-12 md:mt-14">
        <SectionTitle title={product.image ? "Похожие товары" : "С этим покупают"} />
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
          {relatedProducts(product).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
