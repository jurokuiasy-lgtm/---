import Link from "next/link";
import { Icon } from "./Icon";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Хлебные крошки" className="no-scrollbar overflow-x-auto">
      <ol className="flex items-center gap-2 text-[13px] whitespace-nowrap text-muted">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <Icon name="chevronRight" size={14} strokeWidth={2} />}
            {it.href ? (
              <Link href={it.href} className="hover:text-primary">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
