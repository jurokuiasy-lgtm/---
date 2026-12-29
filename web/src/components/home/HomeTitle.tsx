import Link from "next/link";
import { phrase } from "@/lib/fonts";
import { Icon } from "@/components/ui/Icon";

/** Section heading of the home page: a fine gold line and the font of the first screen. */
export function HomeTitle({ title, linkLabel, href }: { title: string; linkLabel?: string; href?: string }) {
  return (
    <div className="mb-6 flex items-end gap-4 md:mb-9">
      <div>
        <span aria-hidden="true" className="mb-3 block h-0.5 w-10 bg-gold-gradient md:mb-4 md:w-14" />
        <h2 className={`${phrase.className} text-[28px] leading-9 text-navy md:text-[42px] md:leading-[52px]`}>{title}</h2>
      </div>
      {linkLabel && href && (
        <Link href={href} className="group mb-1 ml-auto flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-navy md:mb-2 md:text-[15px]">
          {linkLabel}
          <Icon name="arrowRight" size={16} strokeWidth={2} className="text-gold transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
