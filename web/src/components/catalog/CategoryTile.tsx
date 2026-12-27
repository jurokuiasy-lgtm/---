import Image from "next/image";
import Link from "next/link";
import { productCount, type Category } from "@/lib/mock/catalog";
import { GOODS, plural } from "@/lib/plural";
import { ProductArt } from "@/components/product/ProductArt";

export function CategoryTile({ category: c, base }: { category: Category; base: string }) {
  const count = productCount(c.slug);
  return (
    <Link href={`${base}/catalog/${c.slug}`} className="group relative flex h-40 flex-col overflow-hidden rounded-[20px] bg-surface px-4 pt-4 transition hover:bg-primary-50 md:h-52">
      <span className="font-medium md:text-base">{c.title}</span>
      <span className="text-xs text-muted">
        {count} {plural(count, GOODS)}
      </span>
      {c.image ? (
        <Image
          src={c.image.replace("/products/", "/products/small/")}
          alt=""
          width={640}
          height={853}
          unoptimized
          className="absolute right-3 -bottom-6 w-[38%] rounded-xl shadow-card transition duration-500 group-hover:-translate-y-2 md:-bottom-10 md:w-[44%]"
        />
      ) : (
        <ProductArt kind={c.art} color={c.artColor} className="mt-auto -mr-6 -mb-2 ml-auto w-[88%] transition duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-2" />
      )}
    </Link>
  );
}
