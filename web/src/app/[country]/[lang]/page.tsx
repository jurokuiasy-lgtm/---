import Link from "next/link";
import { BRANDS, CATEGORIES, getProduct } from "@/lib/mock/catalog";
import { whatsappLink } from "@/lib/whatsapp";
import { CategoryTile } from "@/components/catalog/CategoryTile";
import { Hero3D } from "@/components/hero/Hero3D";
import { Header } from "@/components/layout/Header";
import { HitsTabs } from "@/components/home/HitsTabs";
import { CountUp } from "@/components/home/CountUp";
import { SectionTitle } from "@/components/home/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

const QUICK: [IconName, string, string, string][] = [
  ["tool", "Инструмент", "Отвёртки, рулетки, угольники", "/catalog/instrument"],
  ["bolt", "Электрика", "Светильники, розетки, выключатели", "/catalog/elektrika"],
  ["ruler", "Кровля под ключ", "Замер, доставка, монтаж", "#turnkey"],
];

const BENEFITS: [IconName, string][] = [
  ["warehouse", "24 склада в 7 странах"],
  ["truck", "Доставка от 1 дня"],
  ["shield", "Гарантия до 50 лет"],
  ["clock", "Самовывоз за 2 часа"],
];

const HOW: [IconName, string, string][] = [
  ["cart", "Соберите корзину", "Выберите товары в каталоге и укажите количество"],
  ["whatsapp", "Отправьте в WhatsApp", "Список товаров уйдёт одним сообщением — менеджер подтвердит наличие и сумму"],
  ["card", "Оплатите и получите", "Переведите оплату, пришлите скриншот чека в чат — и мы привезём заказ"],
];

const STEPS: [string, string, IconName][] = [
  ["Замер", "Выезд специалиста бесплатно", "ruler"],
  ["Смета", "Расчёт материалов за 1 день", "file"],
  ["Доставка", "Длинномер и разгрузка", "truck"],
  ["Монтаж", "Бригада, гарантия 5 лет", "shield"],
];

const HOME_CATEGORIES = ["otvertki", "ruletki", "shpateli", "ugolniki", "svetilniki", "domashnyaya-elektrika", "silovye-rozetki", "dushevye-leyki", "krepezh", "izolyaciya", "vodostoki", "metallocherepica"];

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
    { id: "roof", label: "Кровля", products: pick(["monterrey-05-ral3005", "profnastil-c21", "shinglas-jive", "vodostok-125-90-ral8017", "adamante-05-velur-6005", "izospan-am"]) },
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

      <div className="container-page pt-5 md:pt-8">
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {QUICK.map(([icon, title, text, to], i) => (
            <Reveal key={title} delay={i * 80}>
              <Link href={`${base}${to}`} className="group flex items-center gap-4 rounded-[20px] border border-line p-4 transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-card md:p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-50 text-gold transition group-hover:bg-gold-gradient group-hover:text-navy">
                  <Icon name={icon} size={24} />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{title}</span>
                  <span className="text-[13px] text-muted">{text}</span>
                </span>
                <Icon name="arrowRight" size={18} className="text-muted transition group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            </Reveal>
          ))}
        </div>

        <ul className="no-scrollbar mt-5 flex gap-6 overflow-x-auto text-[13px] text-muted md:justify-between md:text-sm">
          {BENEFITS.map(([icon, t]) => (
            <li key={t} className="flex shrink-0 items-center gap-2">
              <Icon name={icon} size={18} className="text-primary" /> {t}
            </li>
          ))}
        </ul>
      </div>

      {/* CATEGORIES */}
      <Reveal as="section" className="container-page mt-14 md:mt-20">
        <SectionTitle title="Категории" linkLabel="Весь каталог" href={`${base}/catalog`} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4 3xl:grid-cols-6">
          {cats.map((c) => (
            <CategoryTile key={c.slug} category={c} base={base} />
          ))}
        </div>
      </Reveal>

      {/* HITS */}
      <Reveal as="section" className="container-page mt-14 md:mt-20">
        <SectionTitle title="Популярное" linkLabel="Смотреть все" href={`${base}/catalog`} />
        <HitsTabs tabs={tabs} />
      </Reveal>

      {/* HOW TO ORDER */}
      <section id="how" className="container-page mt-14 scroll-mt-6 md:mt-20">
        <Reveal className="rounded-[28px] bg-surface p-6 md:p-10 lg:p-12">
          <div className="flex flex-col gap-2 md:flex-row md:items-end">
            <div className="flex-1">
              <span className="text-xs font-semibold tracking-[0.08em] text-gold uppercase">Без регистрации и онлайн-оплаты</span>
              <h2 className="h2 mt-1">Как заказать</h2>
            </div>
            <a href={whatsappLink("Здравствуйте! Хочу сделать заказ.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-whatsapp">
              <Icon name="whatsapp" size={20} strokeWidth={2} /> Написать сейчас
            </a>
          </div>
          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {HOW.map(([icon, title, text], i) => (
              <Reveal as="li" key={title} delay={i * 120} className="relative flex gap-4 md:flex-col">
                {i < HOW.length - 1 && <span aria-hidden="true" className="absolute top-7 left-[64px] hidden h-px w-[calc(100%-48px)] border-t-2 border-dashed border-gold/40 md:block" />}
                <span className={`relative grid size-14 shrink-0 place-items-center rounded-2xl ${i === 1 ? "bg-whatsapp text-white" : "bg-white text-navy"} shadow-card`}>
                  <Icon name={icon} size={26} strokeWidth={i === 1 ? 2 : 1.8} />
                  <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-navy">{i + 1}</span>
                </span>
                <span>
                  <span className="h4 block">{title}</span>
                  <span className="mt-1 block text-muted">{text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* TURNKEY */}
      <section id="turnkey" className="container-page mt-14 scroll-mt-6 md:mt-20">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-navy p-6 text-white md:p-10 lg:p-12">
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative grid items-center gap-8 xl:grid-cols-[1fr_auto] xl:gap-12">
            <div className="flex flex-col items-start gap-4">
              <h2 className="font-display text-[26px] leading-8 font-extrabold md:text-[36px] md:leading-[44px]">Кровля под ключ</h2>
              <p className="max-w-lg text-on-dark-muted md:text-base">Приедем, рассчитаем, привезём и смонтируем. Пришлите фото или чертёж — ответим с ценой в течение дня.</p>
              <ButtonLink href={whatsappLink("Здравствуйте! Нужна кровля под ключ. Прикладываю фото/чертёж.")} target="_blank" rel="noopener noreferrer" size="lg">
                <Icon name="whatsapp" strokeWidth={2} /> Отправить фото крыши
              </ButtonLink>
            </div>
            <ol className="grid grid-cols-2 gap-3 xl:w-[560px]">
              {STEPS.map(([t, s, icon], i) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10">
                  <Icon name={icon} size={22} className="mt-0.5 text-gold-light" />
                  <span>
                    <span className="block font-medium">
                      {i + 1}. {t}
                    </span>
                    <span className="text-xs leading-[18px] text-on-dark-muted">{s}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* STATS */}
      <Reveal as="section" className="container-page mt-14 md:mt-20">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {(
            [
              [7, "", "стран — от Бишкека до Москвы"],
              [24, "", "склада и пункта самовывоза"],
              [20000, "+", "товаров в каталоге"],
              [15, " лет", "на рынке кровли"],
            ] as const
          ).map(([n, suf, label]) => (
            <div key={label} className="border-l-2 border-gold/50 pl-4 md:pl-6">
              <div className="font-display text-[32px] leading-10 font-extrabold text-navy md:text-[44px] md:leading-[52px]">
                <CountUp to={n} suffix={suf} />
              </div>
              <div className="text-[13px] text-muted md:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* BRANDS marquee */}
      <section className="mt-14 mb-12 overflow-hidden md:mt-20 md:mb-20" aria-label="Бренды-партнёры">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused] md:gap-4">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} aria-hidden={i >= BRANDS.length} className="grid h-16 w-44 shrink-0 place-items-center rounded-2xl border border-line font-display text-[15px] font-bold text-muted md:h-20 md:w-52 md:text-[17px]">
              {b}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
