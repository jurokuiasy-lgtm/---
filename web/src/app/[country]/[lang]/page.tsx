import { BRANDS, CATEGORIES, getProduct } from "@/lib/mock/catalog";
import { phrase } from "@/lib/fonts";
import { whatsappLink } from "@/lib/whatsapp";
import { Hero3D } from "@/components/hero/Hero3D";
import { Header } from "@/components/layout/Header";
import { HitsTabs } from "@/components/home/HitsTabs";
import { HomeTitle } from "@/components/home/HomeTitle";
import { PhotoTile } from "@/components/home/PhotoTile";
import { NearPhoto } from "@/components/ui/NearPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const HOW: [string, string][] = [
  ["Соберите корзину", "Выберите товары в каталоге и укажите количество."],
  ["Отправьте в WhatsApp", "Список уйдёт одним сообщением. Менеджер подтвердит наличие и сумму."],
  ["Оплатите и получите", "Переведите оплату, пришлите чек в чат — и мы привезём заказ."],
];

const TURNKEY = ["Замер", "Смета", "Доставка", "Монтаж"];

/** Each has a photo in /public/categories; the first one is shown large. */
const HOME_CATEGORIES = ["svetilniki", "otvertki", "ruletki", "shpateli", "ugolniki", "diski", "bity", "shchetki", "koronki", "dushevye-leyki", "fitingi", "domashnyaya-elektrika", "silovye-rozetki"];

/** Goods of the first screen: the scene in components/hero knows how each of them works. */
const SHOWN = [
  ["0001", "Отвёртка двусторонняя"],
  ["0254", "Точечный светильник Lumin'arte"],
  ["0038", "Рулетка TOTAL, 5 м"],
  ["0304", "Мастерок угловой Matrix"],
  ["0051", "Гладилка зубчатая TOTAL"],
];

const pick = (slugs: string[]) => slugs.map((s) => getProduct(s)!).filter(Boolean);

export default async function HomePage({ params }: { params: Promise<{ country: string; lang: string }> }) {
  const { country, lang } = await params;
  const base = `/${country}/${lang}`;
  const cats = HOME_CATEGORIES.map((s) => CATEGORIES.find((c) => c.slug === s)!);

  const tabs = [
    { id: "tools", label: "Инструмент", products: pick(["0024", "0051", "0017", "0041", "0035", "0304"]) },
    { id: "electric", label: "Электрика", products: pick(["0258", "0302", "0254", "0243", "0240", "0058"]) },
    { id: "water", label: "Сантехника", products: pick(["0106", "0111", "0359", "0198", "0110", "0227"]) },
  ];

  return (
    <>
      {/* the villa and the first product start to load together with the page */}
      <link rel="preload" as="image" href="/hero/garden-tall.webp" crossOrigin="anonymous" media="(max-width: 767px), (max-aspect-ratio: 95/100)" />
      <link rel="preload" as="image" href="/hero/garden-wide.webp" crossOrigin="anonymous" media="(min-width: 768px) and (min-aspect-ratio: 95/100)" />
      <link rel="preload" as="image" href="/hero/item-0001.webp" crossOrigin="anonymous" />
      <link rel="preload" as="image" href="/hero/depth-0001.png" crossOrigin="anonymous" />
      <Hero3D base={base} goods={SHOWN.map(([id, name]) => ({ id, name, href: `${base}/product/${id}` }))} />
      <Header onHome />

      <Reveal as="section" className="container-page mt-12 md:mt-20">
        <HomeTitle title="Категории" linkLabel="Весь каталог" href={`${base}/catalog`} />
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
          {cats.map((c, i) => (
            <PhotoTile key={c.slug} category={c} base={base} big={i === 0} />
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="container-page mt-16 md:mt-28">
        <HomeTitle title="Популярное" linkLabel="Смотреть все" href={`${base}/catalog`} />
        <HitsTabs tabs={tabs} />
      </Reveal>

      {/* HOW TO ORDER */}
      <section id="how" className="mt-16 scroll-mt-6 bg-[#0b1530] py-14 text-white md:mt-28 md:py-24">
        <Reveal className="container-page">
          <h2 className={`${phrase.className} text-[28px] leading-9 md:text-[42px] md:leading-[52px]`}>Заказать просто</h2>
          <p className="mt-2 text-on-dark-muted md:text-base">Без регистрации и онлайн-оплаты</p>
          <ol className="mt-9 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
            {HOW.map(([title, text], i) => (
              <li key={title} className="flex gap-5 border-t border-gold/40 pt-5 md:flex-col md:gap-4 md:pt-7">
                <span aria-hidden="true" className={`${phrase.className} w-9 shrink-0 bg-gold-gradient bg-clip-text text-[44px] leading-[48px] text-transparent md:w-auto md:text-[64px] md:leading-[72px]`}>
                  {i + 1}
                </span>
                <span>
                  <span className="h4 block md:text-xl">{title}</span>
                  <span className="mt-1.5 block max-w-sm text-on-dark-muted md:text-[15px]">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ButtonLink href={whatsappLink("Здравствуйте! Хочу сделать заказ.")} target="_blank" rel="noopener noreferrer" size="lg" className="mt-10 md:mt-14">
            <Icon name="whatsapp" strokeWidth={2} /> Написать в WhatsApp
          </ButtonLink>
        </Reveal>
      </section>

      {/* TURNKEY: the villa of the first screen */}
      <section id="turnkey" className="container-page mt-16 scroll-mt-6 md:mt-28">
        <Reveal className="relative isolate overflow-hidden rounded-[22px] bg-[#0b1530] text-white md:rounded-[28px]">
          <NearPhoto src="/hero/garden-wide.webp" width={1536} height={864} className="block w-full lg:absolute lg:inset-0 lg:size-full [&>img]:object-cover" />
          <span aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(to_right,#0b1530_12%,rgb(11_21_48/0.88)_38%,rgb(11_21_48/0)_72%)] lg:block" />
          <div className="relative flex flex-col items-start gap-4 p-6 md:gap-5 md:p-10 lg:max-w-[560px] lg:px-12 lg:py-20">
            <h2 className={`${phrase.className} text-[28px] leading-9 md:text-[42px] md:leading-[52px]`}>Кровля под ключ</h2>
            <p className="text-on-dark-muted md:text-base">Приедем, рассчитаем, привезём и смонтируем. Пришлите фото или чертёж крыши — ответим с ценой.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-medium md:text-base">
              {TURNKEY.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-light" /> {t}
                </li>
              ))}
            </ul>
            <ButtonLink href={whatsappLink("Здравствуйте! Нужна кровля под ключ. Прикладываю фото/чертёж.")} target="_blank" rel="noopener noreferrer" size="lg" className="mt-2">
              <Icon name="whatsapp" strokeWidth={2} /> Отправить фото крыши
            </ButtonLink>
          </div>
        </Reveal>
      </section>

      {/* BRANDS marquee */}
      <section className="mt-14 mb-14 overflow-hidden md:mt-24 md:mb-24" aria-label="Бренды в каталоге">
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} aria-hidden={i >= BRANDS.length} className="shrink-0 px-7 font-display text-lg font-bold text-navy/45 md:px-12 md:text-2xl">
              {b}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
