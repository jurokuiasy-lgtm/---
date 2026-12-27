/**
 * Mock catalog. Replace with API calls (NestJS /api/v1/catalog) later —
 * the shapes below are what the UI expects.
 */
import type { ArtKind } from "@/components/product/ProductArt";

export type BadgeTone = "gold" | "sale" | "new" | "pro";

export type Category = {
  slug: string;
  title: string;
  count: number;
  art: ArtKind;
  artColor?: string;
  parent?: string;
  children?: string[];
};

export type StockRow = { warehouse: string; amount: string; inStock: boolean; when: string };

export type Product = {
  slug: string;
  sku: string;
  title: string;
  category: string;
  series?: string;
  brand: string;
  /** price per unit in USD (base currency) */
  priceUsd: number;
  oldPriceUsd?: number;
  unit: string;
  badge?: { label: string; tone: BadgeTone };
  rating: number;
  reviews: number;
  art: ArtKind;
  artColor?: string;
  ral?: string;
  thickness?: number;
  coating?: string;
  stock: StockRow[];
  specs: [string, string][];
  description: string;
};

/** Mock prices are written in KGS for readability and converted to USD here. */
const kgs = (n: number) => n / 87.4;

const BISHKEK_STOCK: StockRow[] = [
  { warehouse: "Бишкек, Ала-Арча", amount: "1 840 м²", inStock: true, when: "Самовывоз сегодня" },
  { warehouse: "Бишкек, Аламедин", amount: "620 м²", inStock: true, when: "Самовывоз сегодня" },
  { warehouse: "Ош, ул. Курманжан Датка", amount: "Под заказ", inStock: false, when: "Через 3 дня" },
];

const ORDER_STOCK: StockRow[] = [
  { warehouse: "Бишкек, Ала-Арча", amount: "Под заказ", inStock: false, when: "Через 2–3 дня" },
];

const TILE_SPECS = (thickness: string, coating: string, brand: string): [string, string][] => [
  ["Профиль", "Монтеррей"],
  ["Толщина металла", thickness],
  ["Покрытие", coating],
  ["Цинкование", "140 г/м²"],
  ["Полная / полезная ширина", "1 190 / 1 100 мм"],
  ["Высота волны", "39 мм"],
  ["Шаг волны", "350 мм"],
  ["Производитель", brand],
  ["Гарантия", "15 лет"],
];

const TILE_TEXT =
  "Металлочерепица с классическим профилем, имитирующим натуральную черепицу. Подходит для крыш с уклоном от 14°. Полимерное покрытие защищает металл от коррозии и выгорания, лист нарезается по длине ската.";

export const CATEGORIES: Category[] = [
  { slug: "krovlya", title: "Кровля", count: 3480, art: "tile", children: ["metallocherepica", "profnastil", "myagkaya-krovlya", "dobornye"] },
  { slug: "metallocherepica", title: "Металлочерепица", count: 1240, art: "tile", parent: "krovlya" },
  { slug: "profnastil", title: "Профнастил", count: 860, art: "prof", parent: "krovlya" },
  { slug: "myagkaya-krovlya", title: "Мягкая кровля", count: 530, art: "soft", parent: "krovlya" },
  { slug: "dobornye", title: "Доборные элементы", count: 640, art: "prof", artColor: "#7A2630", parent: "krovlya" },
  { slug: "vodostoki", title: "Водостоки", count: 410, art: "gutter" },
  { slug: "izolyaciya", title: "Утеплители и изоляция", count: 390, art: "roll" },
  { slug: "krepezh", title: "Крепёж", count: 2100, art: "screw" },
  { slug: "stenovye", title: "Стеновые материалы", count: 720, art: "prof", artColor: "#8A8F99" },
  { slug: "sukhie-smesi", title: "Сухие смеси", count: 610, art: "roll", artColor: "#B8C0CC" },
];

export const NAV_CATEGORIES = ["krovlya", "vodostoki", "stenovye", "sukhie-smesi", "izolyaciya", "krepezh"];

export const MEGA_MENU: Record<string, { title: string; links: string[] }[]> = {
  krovlya: [
    { title: "Металлочерепица", links: ["Монтеррей", "Супермонтеррей", "Каскад", "Адаманте", "Модульная"] },
    { title: "Профнастил", links: ["Кровельный Н-60, НС-35", "Стеновой С-8, С-21", "Для заборов", "Оцинкованный"] },
    { title: "Мягкая кровля", links: ["Гибкая черепица", "Рулонная кровля", "Подкладочный ковёр", "Мастики"] },
    { title: "Доборные элементы", links: ["Коньки", "Планки карнизные и торцевые", "Ендовы", "Снегозадержатели"] },
    { title: "Ондулин и шифер", links: ["Ондулин", "Шифер волновой", "Поликарбонат"] },
  ],
  vodostoki: [
    { title: "Металлические", links: ["Желоба", "Трубы", "Воронки", "Кронштейны"] },
    { title: "ПВХ", links: ["Системы 125/90", "Системы 90/75", "Комплектующие"] },
  ],
  izolyaciya: [
    { title: "Утеплители", links: ["Минеральная вата", "Пенополистирол", "XPS"] },
    { title: "Плёнки", links: ["Гидроветрозащита", "Пароизоляция", "Ленты и скотчи"] },
  ],
  krepezh: [
    { title: "Саморезы", links: ["Кровельные", "По металлу", "По дереву"] },
    { title: "Анкеры и дюбели", links: ["Анкерные болты", "Дюбель-гвозди"] },
  ],
  stenovye: [{ title: "Блоки и кирпич", links: ["Газоблок", "Кирпич облицовочный", "Пеноблок"] }],
  "sukhie-smesi": [{ title: "Смеси", links: ["Штукатурки", "Шпаклёвки", "Клей для плитки", "Наливные полы"] }],
};

export const PRODUCTS: Product[] = [
  {
    slug: "monterrey-05-ral3005", sku: "104-552", title: "Металлочерепица Монтеррей 0,5 мм, RAL 3005 винно-красный",
    category: "metallocherepica", series: "Монтеррей", brand: "Grand Line", priceUsd: kgs(689), oldPriceUsd: kgs(790), unit: "м²",
    badge: { label: "Хит", tone: "gold" }, rating: 4.8, reviews: 126, art: "tile", artColor: "#7A2630", ral: "3005", thickness: 0.5, coating: "Полиэстер",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,5 мм", "Полиэстер, 25 мкм", "Grand Line, Россия"), description: TILE_TEXT,
  },
  {
    slug: "monterrey-045-ral6005", sku: "104-560", title: "Металлочерепица Монтеррей 0,45 мм, RAL 6005 зелёный мох",
    category: "metallocherepica", series: "Монтеррей", brand: "Металл Профиль", priceUsd: kgs(612), unit: "м²",
    rating: 4.7, reviews: 64, art: "tile", artColor: "#1F4D3A", ral: "6005", thickness: 0.45, coating: "Полиэстер",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,45 мм", "Полиэстер, 25 мкм", "Металл Профиль, Россия"), description: TILE_TEXT,
  },
  {
    slug: "kaskad-05-ral8017", sku: "104-611", title: "Металлочерепица Каскад 0,5 мм, матовый полиэстер, RAL 8017",
    category: "metallocherepica", series: "Каскад", brand: "Grand Line", priceUsd: kgs(745), unit: "м²",
    badge: { label: "Новинка", tone: "new" }, rating: 4.9, reviews: 12, art: "tile", artColor: "#4A3530", ral: "8017", thickness: 0.5, coating: "Матовый полиэстер",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,5 мм", "Матовый полиэстер, 30 мкм", "Grand Line, Россия"), description: TILE_TEXT,
  },
  {
    slug: "supermonterrey-05-ral3011", sku: "104-574", title: "Металлочерепица Супермонтеррей 0,5 мм, RAL 3011 коричнево-красный",
    category: "metallocherepica", series: "Супермонтеррей", brand: "Металл Профиль", priceUsd: kgs(702), oldPriceUsd: kgs(780), unit: "м²",
    badge: { label: "−10%", tone: "sale" }, rating: 4.6, reviews: 41, art: "tile", artColor: "#8A2A22", ral: "3011", thickness: 0.5, coating: "Полиэстер",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,5 мм", "Полиэстер, 25 мкм", "Металл Профиль, Россия"), description: TILE_TEXT,
  },
  {
    slug: "monterrey-045-ral3005", sku: "104-551", title: "Металлочерепица Монтеррей 0,45 мм, RAL 3005, Grand Line",
    category: "metallocherepica", series: "Монтеррей", brand: "Grand Line", priceUsd: kgs(589), unit: "м²",
    rating: 4.8, reviews: 210, art: "tile", artColor: "#6E2430", ral: "3005", thickness: 0.45, coating: "Полиэстер",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,45 мм", "Полиэстер, 25 мкм", "Grand Line, Россия"), description: TILE_TEXT,
  },
  {
    slug: "adamante-05-velur-6005", sku: "104-702", title: "Металлочерепица Адаманте 0,5 мм, Velur, RAL 6005",
    category: "metallocherepica", series: "Адаманте", brand: "Ruukki", priceUsd: kgs(890), unit: "м²",
    badge: { label: "Профи −12%", tone: "pro" }, rating: 4.9, reviews: 18, art: "tile", artColor: "#173F31", ral: "6005", thickness: 0.5, coating: "Velur",
    stock: BISHKEK_STOCK, specs: TILE_SPECS("0,5 мм", "Velur, 35 мкм", "Ruukki, Финляндия"), description: TILE_TEXT,
  },
  {
    slug: "profnastil-c21", sku: "201-021", title: "Профнастил С-21 оцинкованный, 0,45 мм, лист 2 м",
    category: "profnastil", brand: "Металл Профиль", priceUsd: kgs(455), unit: "м²",
    badge: { label: "Новинка", tone: "new" }, rating: 4.7, reviews: 34, art: "prof", artColor: "#5D6B7A", thickness: 0.45, coating: "Цинк",
    stock: BISHKEK_STOCK, specs: [["Профиль", "С-21"], ["Толщина", "0,45 мм"], ["Покрытие", "Цинк 140 г/м²"], ["Ширина полезная", "1 000 мм"], ["Длина листа", "2 м"]],
    description: "Универсальный профнастил для кровли, стен и заборов. Высота трапеции 21 мм.",
  },
  {
    slug: "shinglas-jive", sku: "301-118", title: "Гибкая черепица «Джайв», коричневая, упаковка 3 м²",
    category: "myagkaya-krovlya", brand: "ТехноНИКОЛЬ", priceUsd: kgs(820), oldPriceUsd: kgs(965), unit: "м²",
    badge: { label: "−15%", tone: "sale" }, rating: 4.8, reviews: 89, art: "soft", artColor: "#7A4E3A", coating: "Базальтовый гранулят",
    stock: BISHKEK_STOCK.slice(0, 2), specs: [["Форма нарезки", "Джайв"], ["Площадь в упаковке", "3 м²"], ["Уклон кровли", "от 12°"], ["Гарантия", "30 лет"]],
    description: "Многослойная гибкая черепица на стеклохолсте. Бесшумная, не боится града и перепадов температуры.",
  },
  {
    slug: "konek-r110-ral3005", sku: "210-118", title: "Конёк круглый R110 для металлочерепицы, RAL 3005",
    category: "dobornye", brand: "Grand Line", priceUsd: kgs(540), unit: "шт",
    rating: 4.7, reviews: 75, art: "prof", artColor: "#7A2630", ral: "3005",
    stock: BISHKEK_STOCK, specs: [["Радиус", "110 мм"], ["Длина", "2 м"], ["Цвет", "RAL 3005"]],
    description: "Круглый коньковый элемент закрывает верхний стык скатов.",
  },
  {
    slug: "samorez-48x35-ral3005", sku: "330-021", title: "Саморез кровельный 4,8×35 RAL 3005, 250 шт",
    category: "krepezh", brand: "Daxmer", priceUsd: kgs(1090), unit: "уп",
    rating: 4.9, reviews: 302, art: "screw", artColor: "#B8C0CC",
    stock: BISHKEK_STOCK, specs: [["Размер", "4,8 × 35 мм"], ["Шайба", "ЭПДМ"], ["В упаковке", "250 шт"]],
    description: "Кровельные саморезы с уплотнительной шайбой в цвет кровли.",
  },
  {
    slug: "izospan-am", sku: "402-007", title: "Гидроветрозащита «Изоспан AM», рулон 70 м²",
    category: "izolyaciya", brand: "Изоспан", priceUsd: kgs(2450), unit: "рулон",
    rating: 4.6, reviews: 54, art: "roll", artColor: "#C9A250",
    stock: ORDER_STOCK, specs: [["Площадь", "70 м²"], ["Паропроницаемость", "> 1 000 г/м²"], ["Назначение", "Кровля, стены"]],
    description: "Мембрана защищает утеплитель от ветра и влаги и выпускает пар наружу.",
  },
  {
    slug: "vodostok-125-90-ral8017", sku: "501-125", title: "Водосточная система 125/90 мм, RAL 8017 шоколад",
    category: "vodostoki", brand: "Grand Line", priceUsd: kgs(1150), unit: "пог. м",
    rating: 4.8, reviews: 57, art: "gutter", artColor: "#4A3A33", ral: "8017",
    stock: ORDER_STOCK, specs: [["Желоб / труба", "125 / 90 мм"], ["Материал", "Сталь с полимерным покрытием"], ["Гарантия", "15 лет"]],
    description: "Металлическая водосточная система для частных домов.",
  },
];

export const RAL_COLORS: { code: string; hex: string; name: string }[] = [
  { code: "3005", hex: "#5E2129", name: "винно-красный" },
  { code: "8017", hex: "#45322E", name: "шоколад" },
  { code: "6005", hex: "#0F4336", name: "зелёный мох" },
  { code: "7024", hex: "#474A50", name: "графит" },
  { code: "5005", hex: "#1F3A93", name: "сигнальный синий" },
  { code: "3011", hex: "#781F19", name: "коричнево-красный" },
  { code: "9003", hex: "#F4F4F4", name: "белый" },
  { code: "1015", hex: "#E6D2B5", name: "слоновая кость" },
];

export const BRANDS = ["Grand Line", "Металл Профиль", "ТехноНИКОЛЬ", "Döcke", "Ruukki", "Knauf", "Изоспан", "Shinglas"];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function productsInCategory(slug: string): Product[] {
  const cat = getCategory(slug);
  if (!cat) return [];
  const slugs = new Set([slug, ...(cat.children ?? [])]);
  return PRODUCTS.filter((p) => slugs.has(p.category));
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const wanted = ["samorez-48x35-ral3005", "konek-r110-ral3005", "izospan-am", "vodostok-125-90-ral8017"];
  return wanted.filter((s) => s !== product.slug).map((s) => getProduct(s)!).slice(0, limit);
}
