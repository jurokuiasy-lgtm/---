import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function SectionTitle({ title, linkLabel, href, children }: { title: string; linkLabel?: string; href?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-4 md:mb-6">
      <h2 className="h2">{title}</h2>
      {children}
      {linkLabel && href && (
        <Link href={href} className="ml-auto flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-primary md:text-sm">
          {linkLabel}
          <Icon name="arrowRight" size={16} strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}
