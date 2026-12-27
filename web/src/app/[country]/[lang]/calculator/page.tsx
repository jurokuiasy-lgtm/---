import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RoofCalculator } from "@/components/calculator/RoofCalculator";

export const metadata: Metadata = {
  title: "Калькулятор кровли",
  description: "Рассчитайте листы, доборные элементы, крепёж и водосток для своей крыши за 2 минуты.",
};

export default async function CalculatorPage({ params }: { params: Promise<{ country: string; lang: string }> }) {
  const { country, lang } = await params;
  const base = `/${country}/${lang}`;
  return (
    <div className="bg-surface">
      <div className="container-page pt-5 pb-10 md:pt-6 md:pb-16">
        <Breadcrumbs items={[{ label: "Главная", href: base }, { label: "Калькуляторы" }, { label: "Кровля" }]} />
        <div className="mt-4 mb-5 flex flex-col gap-4 md:mt-5 md:mb-6 xl:flex-row xl:items-end">
          <div className="flex-1">
            <h1 className="h1">Калькулятор кровли</h1>
            <p className="mt-2 max-w-2xl text-muted md:text-base">Выберите тип крыши и укажите размеры — посчитаем листы, доборные элементы, крепёж и водосток</p>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 md:mx-0 md:px-0">
            <div className="flex gap-1 rounded-xl bg-white p-1">
              {["Кровля", "Утеплитель", "Сухие смеси", "Гипсокартон", "Кирпич и блоки"].map((t, i) => (
                <span key={t} className={`shrink-0 rounded-[9px] px-3.5 py-2 text-sm font-medium ${i === 0 ? "bg-navy text-white" : "text-muted"}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <RoofCalculator />
      </div>
    </div>
  );
}
