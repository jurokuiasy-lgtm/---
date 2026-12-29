import Link from "next/link";
import { productCount, type Category } from "@/lib/mock/catalog";
import { GOODS, plural } from "@/lib/plural";
import { NearPhoto } from "@/components/ui/NearPhoto";
import { Icon } from "@/components/ui/Icon";

/** Category of the home page: a photo without captions from /public/categories, fading into navy under the name. */
export function PhotoTile({ category: c, base, big }: { category: Category; base: string; big?: boolean }) {
  const count = productCount(c.slug);
  return (
    <Link
      href={`${base}/catalog/${c.slug}`}
      className={`group relative block aspect-[1.19] overflow-hidden rounded-[18px] bg-[#0b1530] text-white shadow-card transition duration-500 hover:shadow-pop md:rounded-[22px] ${big ? "col-span-2 lg:row-span-2 lg:aspect-auto" : ""}`}
    >
      <NearPhoto src={`/categories/${c.slug}.webp`} width={840} height={705} className="absolute inset-0 size-full transition duration-700 ease-out group-hover:scale-[1.05] [&>img]:object-cover [&>img]:object-top" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#0b1530_4%,rgb(11_21_48/0.86)_24%,rgb(11_21_48/0)_58%)]" />
      <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] ring-1 ring-white/10 transition duration-500 ring-inset group-hover:ring-gold-light/70" />
      <span className={`absolute inset-x-0 bottom-0 flex items-end gap-2 p-3 md:p-5 ${big ? "p-4 md:p-7" : ""}`}>
        <span className="min-w-0 flex-1">
          <span className={`block font-display font-bold ${big ? "text-xl leading-7 md:text-[30px] md:leading-9" : "text-[14px] leading-[18px] md:text-lg md:leading-6"}`}>{c.title}</span>
          <span className={`block text-gold-light ${big ? "text-[13px] md:mt-1 md:text-base" : "text-[11px] leading-4 md:text-[13px] md:leading-5"}`}>
            {count} {plural(count, GOODS)}
          </span>
        </span>
        <Icon name="arrowRight" size={20} className="hidden shrink-0 text-gold-light transition duration-500 group-hover:translate-x-1 md:block" />
      </span>
    </Link>
  );
}
