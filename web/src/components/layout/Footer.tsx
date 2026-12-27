import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PHONE, PHONE_HREF } from "@/lib/contacts";
import { whatsappLink } from "@/lib/whatsapp";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: "Покупателям", links: [["Как заказать", "#how"], ["Доставка", "/contacts#delivery"], ["Самовывоз", "/contacts#pickup"], ["Избранное", "/favorites"]] },
  { title: "Каталог", links: [["Кровля", "/catalog/krovlya"], ["Водостоки", "/catalog/vodostoki"], ["Инструмент", "/catalog/instrument"], ["Электрика", "/catalog/elektrika"]] },
  { title: "Компания", links: [["Калькулятор кровли", "/calculator"], ["Для прорабов", "/account"], ["Контакты", "/contacts"]] },
];

const SOCIAL: { icon: IconName; label: string; href: string }[] = [
  { icon: "whatsapp", label: "WhatsApp", href: whatsappLink("Здравствуйте!") },
  { icon: "instagram", label: "Instagram @korkom_chatyr", href: "https://instagram.com/korkom_chatyr" },
  { icon: "phone", label: "Позвонить", href: PHONE_HREF },
];

export function Footer({ base }: { base: string }) {
  return (
    <footer className="bg-navy pb-24 text-white md:pb-0">
      <div className="container-page grid gap-10 pt-12 md:grid-cols-[1.4fr_repeat(3,1fr)] md:pt-16">
        <div className="flex flex-col gap-5">
          <Link href={base}>
            <Logo />
          </Link>
          <p className="text-on-dark-muted">«Көркөм чатыр — көркөм келечек»</p>
          <a href={PHONE_HREF} className="font-display text-2xl font-bold">
            {PHONE}
          </a>
          <div className="flex gap-2.5">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-xl bg-navy-700 text-gold-light transition hover:-translate-y-0.5 hover:bg-white/15">
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="h4 mb-3">{col.title}</h3>
            <ul className="space-y-2 text-on-dark-muted">
              {col.links.map(([label, path]) => (
                <li key={label}>
                  <Link href={`${base}${path === "/" ? "" : path}`} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-page mt-12 flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-on-dark-muted md:flex-row md:items-center">
        <span className="flex-1">© 2026 Көркөм Чатыр · 7 стран</span>
        <span className="flex items-center gap-1.5">
          <Icon name="whatsapp" size={14} /> Заказ и оплата — через WhatsApp, чек присылайте в чат
        </span>
      </div>
    </footer>
  );
}
