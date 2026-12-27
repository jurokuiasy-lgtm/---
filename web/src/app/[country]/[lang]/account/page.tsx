import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Личный кабинет" };

const ORDERS = [
  { id: "10482", date: "13 ноября", object: "Дом, мкр. Кок-Жар", status: "В доставке", tone: "bg-primary-50 text-primary", step: 4, sum: "88 762 сом" },
  { id: "10455", date: "10 ноября", object: "Коттедж, Ала-Арча", status: "Собирается", tone: "bg-gold-50 text-[#7A5C22]", step: 3, sum: "25 300 сом" },
  { id: "10391", date: "2 ноября", object: "Склад, Аламедин", status: "Выполнен", tone: "bg-success/10 text-success", step: 5, sum: "142 650 сом" },
];

// Mock cabinet for the «Профи» role. Auth (OTP via SMS/WhatsApp) is not wired yet.
export default async function AccountPage({ params }: { params: Promise<{ country: string; lang: string }> }) {
  const { country, lang } = await params;
  const base = `/${country}/${lang}`;
  return (
    <div className="bg-surface">
      <div className="container-page grid gap-6 pt-6 pb-12 md:pt-8 lg:grid-cols-[282px_1fr]">
        <aside className="self-start rounded-3xl bg-white p-6">
          <div className="flex items-center gap-3.5">
            <span className="grid size-14 place-items-center rounded-2xl bg-gold-gradient font-display text-xl font-extrabold text-navy">АТ</span>
            <span>
              <span className="block font-display text-base font-bold">Азамат Токтогулов</span>
              <span className="mt-1 inline-block rounded-md bg-navy px-2 py-0.5 text-xs font-medium text-gold-light">Профи · −12%</span>
            </span>
          </div>
          <div className="mt-5 rounded-2xl bg-gold-50 p-4">
            <div className="text-xs text-muted">До уровня «Профи+» (−15%)</div>
            <div className="font-display font-bold">осталось 212 400 сом</div>
            <div className="mt-2.5 h-1.5 rounded bg-[#EBDDC0]">
              <div className="h-1.5 w-[68%] rounded bg-gold-gradient" />
            </div>
          </div>
          <nav className="mt-5 flex flex-col gap-0.5 font-medium">
            {(
              [
                ["home", "Обзор", true],
                ["box", "Заказы", false],
                ["file", "Сметы и объекты", false],
                ["calc", "Сохранённые расчёты", false],
                ["star", "Бонусы", false],
                ["pin", "Адреса объектов", false],
              ] as const
            ).map(([ic, l, on]) => (
              <Link key={l} href={base + "/account"} className={`flex items-center gap-3 rounded-xl px-3.5 py-3 ${on ? "bg-primary-50 text-primary" : "hover:bg-surface"}`}>
                <Icon name={ic} /> {l}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="h1 flex-1">Добрый день, Азамат</h1>
            <ButtonLink href={`${base}/calculator`} variant="navy">
              <Icon name="plus" size={18} /> Новая смета
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
            {[
              ["Покупки за 2026", "787 600 сом", "+24% к 2025"],
              ["Сэкономлено с «Профи»", "94 512 сом", "скидка 12%"],
              ["Бонусы", "7 876", "1 бонус = 1 сом"],
              ["Активные объекты", "3", "2 сметы ждут заказчика"],
            ].map(([k, v, n]) => (
              <div key={k} className="rounded-[20px] bg-white p-4 md:p-5">
                <div className="text-xs text-muted">{k}</div>
                <div className="price text-xl leading-7 md:text-[26px] md:leading-[34px]">{v}</div>
                <div className="text-xs text-muted">{n}</div>
              </div>
            ))}
          </div>
          <section className="rounded-3xl bg-white p-5 md:p-7">
            <h2 className="h3 mb-4">Текущие заказы</h2>
            <ul className="flex flex-col">
              {ORDERS.map((o, i) => (
                <li key={o.id} className={`grid grid-cols-2 items-center gap-3 py-4 md:grid-cols-[120px_1fr_180px_140px_110px] lg:grid-cols-2 xl:grid-cols-[120px_1fr_180px_140px_110px] ${i ? "border-t border-line" : ""}`}>
                  <span>
                    <span className="block font-medium">№ {o.id}</span>
                    <span className="text-xs text-muted">{o.date}</span>
                  </span>
                  <span className="text-right md:text-left">{o.object}</span>
                  <span>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${o.tone}`}>
                      <i className="size-1.5 rounded-full bg-current" />
                      {o.status}
                    </span>
                    <span className="mt-1.5 flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <i key={s} className={`h-1 flex-1 rounded ${s <= o.step ? "bg-primary" : "bg-line"}`} />
                      ))}
                    </span>
                  </span>
                  <span className="price text-right text-base">{o.sum}</span>
                  <span className="text-right font-medium text-primary">{o.step === 5 ? "Повторить" : "Отследить"}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
