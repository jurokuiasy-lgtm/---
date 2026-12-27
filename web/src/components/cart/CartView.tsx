"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getProduct } from "@/lib/mock/catalog";
import { lineKey, useCart } from "@/lib/cart-context";
import { useRegion } from "@/lib/region-context";
import { buildOrderMessage, whatsappLink } from "@/lib/whatsapp";
import { GOODS, plural } from "@/lib/plural";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ProductPicture } from "@/components/product/ProductPicture";

const DELIVERY: { id: string; icon: IconName; title: string; note: string }[] = [
  { id: "pickup", icon: "warehouse", title: "Самовывоз", note: "Склад Ала-Арча, сегодня" },
  { id: "delivery", icon: "truck", title: "Доставка", note: "Стоимость скажет менеджер" },
];

const STEPS = [
  ["whatsapp", "Отправьте заказ", "Список товаров уйдёт в WhatsApp одним сообщением"],
  ["check", "Менеджер подтвердит", "Проверит наличие, сумму и время доставки"],
  ["card", "Оплатите переводом", "Пришлите скриншот чека в тот же чат"],
] as const;

export function CartView() {
  const { lines, setQty, remove, clear, ready } = useCart();
  const { href, local, money, country } = useRegion();
  const [delivery, setDelivery] = useState("delivery");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  const items = useMemo(() => lines.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ ...l, key: lineKey(l), product, price: product.priceUsd == null ? null : local(product.priceUsd) }] : [];
  }), [lines, local]);
  const unpriced = items.filter((l) => l.price == null).length;
  const total = items.reduce((s, l) => s + (l.price ?? 0) * l.qty, 0);
  const deliveryOpt = DELIVERY.find((d) => d.id === delivery)!;

  const message = buildOrderMessage({
    lines: items.map(({ product: p, qty, option, price }) => ({
      title: option ? `${p.title}, ${option.toLowerCase()}` : p.title,
      sku: p.sku,
      qty,
      unit: p.unit,
      price: price == null ? null : money(price),
      sum: price == null ? null : money(price * qty),
    })),
    total: money(total),
    delivery: deliveryOpt.title,
    address: delivery === "delivery" ? address.trim() : "",
    name: name.trim(),
    comment: comment.trim(),
    city: country.city,
  });

  if (ready && items.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center md:py-16">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-surface text-muted">
          <Icon name="cart" size={30} />
        </span>
        <h1 className="h2 mt-5">Корзина пуста</h1>
        <p className="mt-2 text-muted">Добавьте товары из каталога или посчитайте кровлю — калькулятор добавит всё нужное сам.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={href("/catalog/krovlya")}>В каталог</ButtonLink>
          <ButtonLink href={href("/calculator")} variant="outline">
            Калькулятор кровли
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-baseline gap-3">
        <h1 className="h1">Корзина</h1>
        <span className="text-muted">
          {items.length} {plural(items.length, GOODS)}
        </span>
        <button type="button" onClick={clear} className="ml-auto text-[13px] text-muted hover:text-danger">
          Очистить
        </button>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_400px] lg:gap-10">
        {/* items */}
        <ul className="divide-y divide-line">
          {items.map(({ slug, key, qty, option, price, product: p }) => (
            <li key={key} className="flex gap-3 py-4 first:pt-0 md:items-center md:gap-5">
              <Link href={href(`/product/${slug}`)} className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-2xl bg-surface md:size-24">
                <ProductPicture product={p} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col gap-2.5 md:flex-row md:items-center md:gap-5">
                <div className="min-w-0 flex-1">
                  <Link href={href(`/product/${slug}`)} className="line-clamp-2 font-medium hover:text-primary">
                    {p.title}
                  </Link>
                  <div className="mt-0.5 text-xs text-muted">
                    {option && <span className="text-ink">{option} · </span>}
                    {price == null ? `Арт. ${p.sku}` : `${money(price)} / ${p.unit}`}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 items-center rounded-xl bg-surface">
                    <button type="button" aria-label="Меньше" onClick={() => setQty(key, qty - 1)} className="grid h-full w-9 place-items-center">
                      <Icon name="minus" size={16} strokeWidth={2} />
                    </button>
                    <span className="min-w-[60px] text-center text-sm font-medium tabular-nums">
                      {qty} {p.unit}
                    </span>
                    <button type="button" aria-label="Больше" onClick={() => setQty(key, qty + 1)} className="grid h-full w-9 place-items-center">
                      <Icon name="plus" size={16} strokeWidth={2} />
                    </button>
                  </div>
                  <span className="price ml-auto text-base tabular-nums md:w-32 md:text-right md:text-lg">{price == null ? <span className="text-[13px] font-medium text-muted">По запросу</span> : money(price * qty)}</span>
                  <button type="button" aria-label={`Удалить ${p.title}`} onClick={() => remove(key)} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-danger">
                    <Icon name="trash" size={18} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* order via WhatsApp */}
        <aside className="flex flex-col gap-5 rounded-3xl border border-line p-5 md:p-7 lg:sticky lg:top-6">
          <div className="flex items-baseline">
            <span className="flex-1 text-muted">Итого</span>
            <span className="price text-[28px] leading-9 tabular-nums">{unpriced === items.length ? "По запросу" : money(total)}</span>
          </div>
          {unpriced > 0 && <p className="-mt-3 text-[13px] text-muted">{unpriced === items.length ? "Цены менеджер назовёт в WhatsApp." : `Без ${unpriced} ${plural(unpriced, ["товара", "товаров", "товаров"])}: их цену менеджер назовёт в WhatsApp.`}</p>}

          <div role="radiogroup" aria-label="Способ получения" className="grid grid-cols-2 gap-2">
            {DELIVERY.map((d) => {
              const on = d.id === delivery;
              return (
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  key={d.id}
                  onClick={() => setDelivery(d.id)}
                  className={`flex flex-col items-start gap-1 rounded-2xl p-3 text-left transition ${on ? "bg-navy text-white" : "bg-surface hover:bg-primary-50"}`}
                >
                  <Icon name={d.icon} size={20} className={on ? "text-gold-light" : "text-primary"} />
                  <span className="text-sm font-medium">{d.title}</span>
                  <span className={`text-[11px] leading-4 ${on ? "text-on-dark-muted" : "text-muted"}`}>{d.note}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5">
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" className="h-12 rounded-xl bg-surface px-4 outline-none focus:ring-2 focus:ring-primary" />
            {delivery === "delivery" && (
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={`Адрес доставки, ${country.city}`} aria-label="Адрес доставки" className="h-12 rounded-xl bg-surface px-4 outline-none focus:ring-2 focus:ring-primary" />
            )}
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} placeholder="Комментарий (необязательно)" aria-label="Комментарий" className="resize-none rounded-xl bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
          </div>

          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setSent(true)}
            className="flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-whatsapp text-base font-semibold text-white shadow-card transition hover:brightness-105"
          >
            <Icon name="whatsapp" size={24} strokeWidth={2} />
            Отправить заказ в WhatsApp
          </a>

          {sent ? (
            <p className="flex gap-2 rounded-2xl bg-success/10 p-3 text-[13px] text-success" role="status">
              <Icon name="check" size={18} strokeWidth={2.4} />
              Сообщение с заказом открыто в WhatsApp. Отправьте его — менеджер ответит в течение 15 минут.
            </p>
          ) : (
            <ol className="flex flex-col gap-3">
              {STEPS.map(([icon, title, text], i) => (
                <li key={title} className="flex gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-50 text-gold">
                    <Icon name={icon} size={16} strokeWidth={2} />
                  </span>
                  <span className="text-[13px] leading-5">
                    <span className="font-medium">
                      {i + 1}. {title}
                    </span>
                    <span className="block text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}

          <details className="text-[13px] text-muted">
            <summary className="cursor-pointer select-none hover:text-ink">Что уйдёт в сообщении</summary>
            <pre className="mt-2 max-h-48 overflow-auto rounded-xl bg-surface p-3 font-sans text-xs leading-5 whitespace-pre-wrap text-ink">{message}</pre>
          </details>
        </aside>
      </div>
    </>
  );
}
