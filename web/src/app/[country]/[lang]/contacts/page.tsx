import type { Metadata } from "next";
import { PHONE, PHONE_HREF, WHATSAPP } from "@/lib/contacts";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Доставка и контакты",
  description: "Как получить заказ и как с нами связаться: WhatsApp, телефон, Instagram.",
};

const CONTACTS: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "whatsapp", title: "WhatsApp", text: WHATSAPP, href: whatsappLink("Здравствуйте! У меня вопрос.") },
  { icon: "phone", title: "Телефон", text: PHONE, href: PHONE_HREF },
  { icon: "instagram", title: "Instagram", text: "@korkom_chatyr", href: "https://instagram.com/korkom_chatyr" },
];

// Only facts the company has confirmed. Addresses, hours and tariffs go here once we have them.
const SECTIONS: { id: string; icon: IconName; title: string; text: string; question: string }[] = [
  {
    id: "delivery",
    icon: "truck",
    title: "Доставка",
    text: "Выберите «Доставка» в корзине и укажите адрес объекта. Стоимость и день менеджер назовёт в WhatsApp: они зависят от адреса, веса и длины листов.",
    question: "Здравствуйте! Подскажите стоимость доставки. Адрес: ",
  },
  {
    id: "pickup",
    icon: "warehouse",
    title: "Самовывоз",
    text: "Выберите «Самовывоз» в корзине. Менеджер подтвердит, что заказ собран, и пришлёт адрес склада и время в WhatsApp.",
    question: "Здравствуйте! Хочу забрать заказ сам. Где и когда это можно сделать?",
  },
];

export default function ContactsPage() {
  return (
    <div className="container-page pt-6 pb-10 md:pt-10 md:pb-16">
      <h1 className="h1">Доставка и контакты</h1>

      <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
        {CONTACTS.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-[20px] border border-line p-5 transition hover:border-gold/50 hover:shadow-card"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-50 text-gold">
              <Icon name={c.icon} size={24} />
            </span>
            <span>
              <span className="block text-[13px] text-muted">{c.title}</span>
              <span className="block font-medium">{c.text}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="flex scroll-mt-6 flex-col items-start gap-3 rounded-[24px] bg-surface p-6 md:p-8">
            <Icon name={s.icon} size={28} className="text-primary" />
            <h2 className="h3">{s.title}</h2>
            <p className="text-muted">{s.text}</p>
            <a href={whatsappLink(s.question)} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center gap-2 pt-1 font-semibold text-primary hover:underline">
              <Icon name="whatsapp" size={18} strokeWidth={2} /> Уточнить в WhatsApp
            </a>
          </section>
        ))}
      </div>
    </div>
  );
}
