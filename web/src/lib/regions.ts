/**
 * Regions (countries) of the shop. Each country has its own currency, phone code
 * and interface languages; prices are stored in USD and converted with a daily rate.
 * Payment is not taken on the site — orders and receipts go through WhatsApp.
 * Rates below are mock values — later they come from the national banks' APIs.
 */
export type Country = {
  code: string;
  name: string;
  currency: string;
  symbol: string;
  /** local currency units per 1 USD */
  rate: number;
  /** round local prices to this step (e.g. 100 for UZS) */
  roundTo: number;
  phonePrefix: string;
  city: string;
  languages: readonly string[];
};

export const COUNTRIES = [
  { code: "kg", name: "Кыргызстан", currency: "KGS", symbol: "сом", rate: 87.4, roundTo: 1, phonePrefix: "+996", city: "Бишкек", languages: ["ru", "ky"] },
  { code: "kz", name: "Казахстан", currency: "KZT", symbol: "₸", rate: 512.4, roundTo: 10, phonePrefix: "+7", city: "Алматы", languages: ["ru", "kk"] },
  { code: "uz", name: "Узбекистан", currency: "UZS", symbol: "сум", rate: 12650, roundTo: 100, phonePrefix: "+998", city: "Ташкент", languages: ["ru", "uz"] },
  { code: "tj", name: "Таджикистан", currency: "TJS", symbol: "сомони", rate: 10.9, roundTo: 1, phonePrefix: "+992", city: "Душанбе", languages: ["ru", "tg"] },
  { code: "mn", name: "Монголия", currency: "MNT", symbol: "₮", rate: 3420, roundTo: 10, phonePrefix: "+976", city: "Улан-Батор", languages: ["mn", "en"] },
  { code: "cn", name: "Китай", currency: "CNY", symbol: "¥", rate: 7.2, roundTo: 1, phonePrefix: "+86", city: "Урумчи", languages: ["zh", "en"] },
  { code: "ru", name: "Россия", currency: "RUB", symbol: "₽", rate: 92, roundTo: 1, phonePrefix: "+7", city: "Москва", languages: ["ru"] },
] as const satisfies readonly Country[];

export const LANGUAGE_NAMES: Record<string, string> = {
  ru: "Русский",
  ky: "Кыргызча",
  kk: "Қазақша",
  uz: "Oʻzbekcha",
  tg: "Тоҷикӣ",
  mn: "Монгол",
  zh: "中文",
  en: "English",
};

export const DEFAULT_COUNTRY: Country = COUNTRIES[0];

export function getCountry(code: string): Country | null {
  return COUNTRIES.find((c) => c.code === code) ?? null;
}

export function toLocal(usd: number, country: Country): number {
  return Math.round((usd * country.rate) / country.roundTo) * country.roundTo;
}

const numberFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

export function formatMoney(local: number, country: Country): string {
  return `${numberFormat.format(local)} ${country.symbol}`;
}

export function formatPrice(usd: number, country: Country): string {
  return formatMoney(toLocal(usd, country), country);
}
