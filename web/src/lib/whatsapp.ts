/**
 * Orders and payment go through WhatsApp: the customer sends the cart as text,
 * the manager confirms stock and total, the customer pays by transfer and sends
 * a screenshot of the receipt in the same chat.
 */
import { WHATSAPP_NUMBER } from "./contacts";

export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export type OrderLine = { title: string; sku: string; qty: number; unit: string; price: string | null; sum: string | null };

export function buildOrderMessage(o: {
  lines: OrderLine[];
  /** sum of the lines that have a price */
  total: string;
  delivery: string;
  address?: string;
  name?: string;
  comment?: string;
  city: string;
}): string {
  const rows = o.lines.map((l, i) => `${i + 1}. ${l.title} (арт. ${l.sku})\n   ${l.price ? `${l.qty} ${l.unit} × ${l.price} = ${l.sum}` : `${l.qty} ${l.unit}, цену уточнить`}`);
  const unpriced = o.lines.filter((l) => !l.price).length;
  const details = [
    ...(unpriced === o.lines.length ? [] : [`Итого: ${o.total}${unpriced ? ` (без товаров, где цену нужно уточнить: ${unpriced})` : ""}`]),
    `Получение: ${o.delivery}${o.address ? `, ${o.address}` : ""} (${o.city})`,
    ...(o.name ? [`Имя: ${o.name}`] : []),
    ...(o.comment ? [`Комментарий: ${o.comment}`] : []),
  ];
  return [
    "Здравствуйте! Хочу оформить заказ с сайта Көркөм Чатыр:",
    "",
    ...rows,
    "",
    ...details,
    "",
    "Подтвердите, пожалуйста, наличие и сумму — чек об оплате пришлю в этот чат.",
  ].join("\n");
}

export function productQuestion(title: string, sku: string, url?: string): string {
  return `Здравствуйте! Интересует товар: ${title} (арт. ${sku}).${url ? `\n${url}` : ""}\nПодскажите наличие и срок доставки.`;
}
